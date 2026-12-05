-- CS Academy: database schema for Supabase (Postgres).
--
-- Run this once in the Supabase SQL editor of a new project. It creates the
-- tables the app reads and writes through `src/lib/data/supabase-source.ts`,
-- and the row level security (RLS) policies that enforce access.
--
-- Every new account is a student. To make someone a teacher, run:
--   update public.profiles set role = 'teacher' where id = '<auth user id>';

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  role        text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  headline    text not null default '',
  bio         text not null default '',
  expertise   text[] not null default '{}',
  created_at  timestamptz not null default now()
);

create table if not exists public.courses (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  code            text not null default '',
  title           text not null,
  summary         text not null default '',
  description     text not null default '',
  track           text not null check (track in ('Foundations', 'Web Engineering', 'Systems', 'Data & ML', 'Security')),
  level           text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  weeks           int  not null check (weeks between 1 and 52),
  hours_per_week  int  not null check (hours_per_week between 1 and 40),
  topics          text[] not null default '{}',
  outcomes        text[] not null default '{}',
  published       boolean not null default false,
  featured        boolean not null default false,
  instructor_id   uuid not null references public.profiles (id) on delete restrict,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.lessons (
  id               uuid primary key default gen_random_uuid(),
  course_id        uuid not null references public.courses (id) on delete cascade,
  module_title     text not null,
  module_position  int  not null,
  position         int  not null,
  title            text not null,
  kind             text not null default 'video' check (kind in ('video', 'reading', 'lab', 'quiz')),
  minutes          int  not null default 20 check (minutes > 0),
  unique (course_id, module_position, position)
);

create table if not exists public.enrollments (
  student_id   uuid not null references public.profiles (id) on delete cascade,
  course_id    uuid not null references public.courses (id) on delete cascade,
  enrolled_at  timestamptz not null default now(),
  primary key (student_id, course_id)
);

create table if not exists public.lesson_progress (
  student_id    uuid not null references public.profiles (id) on delete cascade,
  lesson_id     uuid not null references public.lessons (id) on delete cascade,
  completed_at  timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

create table if not exists public.assignments (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references public.courses (id) on delete cascade,
  title       text not null,
  brief       text not null default '',
  due_at      timestamptz not null,
  points      int not null default 100 check (points between 1 and 1000),
  created_at  timestamptz not null default now()
);

create table if not exists public.submissions (
  id             uuid primary key default gen_random_uuid(),
  assignment_id  uuid not null references public.assignments (id) on delete cascade,
  student_id     uuid not null references public.profiles (id) on delete cascade,
  content        text not null,
  submitted_at   timestamptz not null default now(),
  grade          int check (grade >= 0),
  feedback       text,
  graded_at      timestamptz,
  unique (assignment_id, student_id)
);

-- Live sessions belong to a course; webinars are public and have no course.
create table if not exists public.events (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('session', 'webinar')),
  course_id    uuid references public.courses (id) on delete cascade,
  host_id      uuid references public.profiles (id) on delete set null,
  title        text not null,
  description  text,
  track        text,
  starts_at    timestamptz not null,
  minutes      int not null default 60 check (minutes > 0),
  check ((kind = 'session') = (course_id is not null))
);

create index if not exists courses_instructor_idx     on public.courses (instructor_id);
create index if not exists lessons_course_idx         on public.lessons (course_id);
create index if not exists enrollments_course_idx     on public.enrollments (course_id);
create index if not exists assignments_course_idx     on public.assignments (course_id);
create index if not exists submissions_student_idx    on public.submissions (student_id);
create index if not exists events_starts_at_idx       on public.events (starts_at);

-- ---------------------------------------------------------------------------
-- Helper functions
--
-- SECURITY DEFINER so policies can consult other tables without recursing
-- into those tables' own policies. Each one only answers a yes/no question
-- about the calling user.
-- ---------------------------------------------------------------------------

create or replace function public.current_user_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.teaches_course(course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.courses c where c.id = course and c.instructor_id = auth.uid()
  );
$$;

create or replace function public.is_enrolled(course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.enrollments e where e.course_id = course and e.student_id = auth.uid()
  );
$$;

create or replace function public.teaches_student(student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from public.enrollments e
    join public.courses c on c.id = e.course_id
    where e.student_id = student and c.instructor_id = auth.uid()
  );
$$;

create or replace function public.course_is_published(course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.courses c where c.id = course and c.published);
$$;

-- Create a profile for every new auth user. The role is always 'student'
-- here: it is never taken from client-supplied sign-up metadata.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Students may edit the text of their own ungraded submission but must never
-- be able to set or change a grade; only the course teacher can.
create or replace function public.guard_submission()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  course uuid;
  max_points int;
begin
  -- Service role and SQL editor sessions have no auth.uid(); leave them alone.
  if auth.uid() is null then
    return new;
  end if;

  select a.course_id, a.points into course, max_points
  from public.assignments a where a.id = new.assignment_id;

  if public.teaches_course(course) then
    if new.grade is not null and new.grade > max_points then
      raise exception 'Grade cannot exceed % points', max_points;
    end if;
    if tg_op = 'UPDATE' then
      new.content := old.content;
      new.student_id := old.student_id;
      new.assignment_id := old.assignment_id;
    end if;
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.grade := null;
    new.feedback := null;
    new.graded_at := null;
  else
    new.grade := old.grade;
    new.feedback := old.feedback;
    new.graded_at := old.graded_at;
    new.student_id := old.student_id;
    new.assignment_id := old.assignment_id;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_submission on public.submissions;
create trigger guard_submission
  before insert or update on public.submissions
  for each row execute function public.guard_submission();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles        enable row level security;
alter table public.courses         enable row level security;
alter table public.lessons         enable row level security;
alter table public.enrollments     enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.assignments     enable row level security;
alter table public.submissions     enable row level security;
alter table public.events          enable row level security;

-- profiles: teacher profiles are public (they appear on the instructors
-- page); everyone can read their own; teachers can read their students.
-- Email addresses live in auth.users and are never exposed here.
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles for select
  using (role = 'teacher' or id = auth.uid() or public.teaches_student(id));

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

-- Column-level privileges: a user can edit their own descriptive fields but
-- cannot change `role` (or `id`). Roles are changed by an admin in SQL.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name, headline, bio, expertise) on public.profiles to authenticated;

-- courses
drop policy if exists "courses_select" on public.courses;
create policy "courses_select" on public.courses for select
  using (published or instructor_id = auth.uid() or public.is_enrolled(id));

drop policy if exists "courses_insert" on public.courses;
create policy "courses_insert" on public.courses for insert to authenticated
  with check (
    instructor_id = auth.uid() and public.current_user_role() in ('teacher', 'admin')
  );

drop policy if exists "courses_update" on public.courses;
create policy "courses_update" on public.courses for update to authenticated
  using (instructor_id = auth.uid()) with check (instructor_id = auth.uid());

drop policy if exists "courses_delete" on public.courses;
create policy "courses_delete" on public.courses for delete to authenticated
  using (instructor_id = auth.uid());

-- `featured` is editorial and must not be self-assigned by teachers.
revoke insert, update on public.courses from anon, authenticated;
grant insert (slug, code, title, summary, description, track, level, weeks, hours_per_week, topics, outcomes, published, instructor_id)
  on public.courses to authenticated;
grant update (code, title, summary, description, track, level, weeks, hours_per_week, topics, outcomes, published, updated_at)
  on public.courses to authenticated;

-- lessons: the syllabus of a published course is public.
drop policy if exists "lessons_select" on public.lessons;
create policy "lessons_select" on public.lessons for select
  using (public.course_is_published(course_id) or public.teaches_course(course_id) or public.is_enrolled(course_id));

drop policy if exists "lessons_write" on public.lessons;
create policy "lessons_write" on public.lessons for all to authenticated
  using (public.teaches_course(course_id)) with check (public.teaches_course(course_id));

-- enrollments
drop policy if exists "enrollments_select" on public.enrollments;
create policy "enrollments_select" on public.enrollments for select to authenticated
  using (student_id = auth.uid() or public.teaches_course(course_id));

drop policy if exists "enrollments_insert" on public.enrollments;
create policy "enrollments_insert" on public.enrollments for insert to authenticated
  with check (student_id = auth.uid() and public.course_is_published(course_id));

drop policy if exists "enrollments_delete" on public.enrollments;
create policy "enrollments_delete" on public.enrollments for delete to authenticated
  using (student_id = auth.uid());

-- lesson_progress
drop policy if exists "progress_select" on public.lesson_progress;
create policy "progress_select" on public.lesson_progress for select to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.lessons l
      where l.id = lesson_id and public.teaches_course(l.course_id)
    )
  );

drop policy if exists "progress_insert" on public.lesson_progress;
create policy "progress_insert" on public.lesson_progress for insert to authenticated
  with check (
    student_id = auth.uid()
    and exists (
      select 1 from public.lessons l
      where l.id = lesson_id and public.is_enrolled(l.course_id)
    )
  );

drop policy if exists "progress_delete" on public.lesson_progress;
create policy "progress_delete" on public.lesson_progress for delete to authenticated
  using (student_id = auth.uid());

-- assignments
drop policy if exists "assignments_select" on public.assignments;
create policy "assignments_select" on public.assignments for select to authenticated
  using (public.is_enrolled(course_id) or public.teaches_course(course_id));

drop policy if exists "assignments_write" on public.assignments;
create policy "assignments_write" on public.assignments for all to authenticated
  using (public.teaches_course(course_id)) with check (public.teaches_course(course_id));

-- submissions (see also the guard_submission trigger above)
drop policy if exists "submissions_select" on public.submissions;
create policy "submissions_select" on public.submissions for select to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.assignments a
      where a.id = assignment_id and public.teaches_course(a.course_id)
    )
  );

drop policy if exists "submissions_insert" on public.submissions;
create policy "submissions_insert" on public.submissions for insert to authenticated
  with check (
    student_id = auth.uid()
    and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and public.is_enrolled(a.course_id)
    )
  );

drop policy if exists "submissions_update_student" on public.submissions;
create policy "submissions_update_student" on public.submissions for update to authenticated
  using (student_id = auth.uid() and grade is null)
  with check (student_id = auth.uid());

drop policy if exists "submissions_update_teacher" on public.submissions;
create policy "submissions_update_teacher" on public.submissions for update to authenticated
  using (
    exists (
      select 1 from public.assignments a
      where a.id = assignment_id and public.teaches_course(a.course_id)
    )
  );

-- events
drop policy if exists "events_select" on public.events;
create policy "events_select" on public.events for select
  using (
    kind = 'webinar'
    or public.is_enrolled(course_id)
    or public.teaches_course(course_id)
  );

drop policy if exists "events_insert" on public.events;
create policy "events_insert" on public.events for insert to authenticated
  with check (kind = 'session' and host_id = auth.uid() and public.teaches_course(course_id));

drop policy if exists "events_delete" on public.events;
create policy "events_delete" on public.events for delete to authenticated
  using (kind = 'session' and public.teaches_course(course_id));
