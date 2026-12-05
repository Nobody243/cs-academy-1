# Supabase setup

CS Academy runs without a database (see "Demo mode" in the README). This page covers connecting it to a real Supabase project.

## 1. Create the schema

Create a project at supabase.com, open the SQL editor and run [`supabase/schema.sql`](../supabase/schema.sql). The script is idempotent, so it is safe to run again after pulling changes.

It creates:

| Table             | Holds                                                         |
| ----------------- | ------------------------------------------------------------- |
| `profiles`        | One row per auth user: name, `role`, headline, bio, expertise |
| `courses`         | Course details, owned by a teacher (`instructor_id`)          |
| `lessons`         | Syllabus rows, grouped into modules by `module_position`      |
| `enrollments`     | Which student is in which course                              |
| `lesson_progress` | Lessons a student has completed                               |
| `assignments`     | Work set for a course, with due date and points               |
| `submissions`     | A student's work for an assignment, plus grade and feedback   |
| `events`          | Live sessions (per course) and public webinars                |

## 2. Configure the app

Copy `.env.example` to `.env.local` and set:

```
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your anon key>
```

Both are public values by design. Do not add the service-role key: the app does not use it.

In **Authentication → URL Configuration**, add `<your site URL>/auth/callback` as a redirect URL so that email confirmation links work.

## 3. Roles

`profiles.role` is one of `student`, `teacher` or `admin`.

- Every new account is a `student`. The trigger that creates the profile ignores any role sent from the client.
- Users cannot change their own role: `authenticated` only has column-level `UPDATE` on `full_name`, `headline`, `bio` and `expertise`.
- To make someone a teacher, run this in the SQL editor:

  ```sql
  update public.profiles set role = 'teacher' where id = '<auth user id>';
  ```

- `admin` accounts can use the teacher portal. There is no separate admin interface.

## 4. How access is enforced

The browser talks to Supabase directly with the anon key and the user's session. Row level security decides what each request can see or change:

- **Catalogue**: published courses, their lessons, teacher profiles and webinars are readable by anyone.
- **Students** can read and write only their own enrolments, progress and submissions, and can read assignments and sessions for courses they are enrolled in.
- **Teachers** can create courses (as themselves), edit their own courses, lessons, assignments and sessions, and read the enrolments, progress and submissions of students in their courses.
- **Grades**: a `guard_submission` trigger makes sure a student can never set or alter `grade`, `feedback` or `graded_at`, and that a grade cannot exceed the assignment's points. A student can edit a submission only while it is ungraded.
- `courses.featured` is not writable by teachers; set it in SQL.

Next.js middleware and the portal layouts additionally redirect signed-out users and users of the wrong role, but those checks are for navigation. The policies above are what protect the data.

## 5. Adding content

A new project starts empty. After promoting a teacher account, courses can be created in the teacher portal. Lessons do not have an editor yet, so add them in SQL:

```sql
insert into public.lessons (course_id, module_title, module_position, position, title, kind, minutes)
values
  ('<course id>', 'Analysis', 1, 1, 'What we count and why', 'video', 18),
  ('<course id>', 'Analysis', 1, 2, 'Asymptotic notation', 'video', 25);
```

Public webinars are rows in `events` with `kind = 'webinar'` and no `course_id`:

```sql
insert into public.events (kind, host_id, title, description, track, starts_at, minutes)
values ('webinar', '<teacher id>', 'Reading a query plan', 'A live walk-through.', 'Systems', now() + interval '7 days', 60);
```
