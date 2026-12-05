import type { SupabaseClient } from "@supabase/supabase-js";
import {
  average,
  byStart,
  flattenLessons,
  newId,
  percent,
  slugify,
  submissionStatus,
} from "./helpers";
import type {
  Assignment,
  Course,
  CourseDetail,
  CourseInput,
  CourseModule,
  DataSource,
  Instructor,
  Level,
  LessonKind,
  Role,
  ScheduleEvent,
  Submission,
  Track,
} from "./types";

/**
 * DataSource backed by Supabase (see `supabase/schema.sql`).
 *
 * All access goes through the anon key and the signed-in user's session, so
 * the row level security policies in the schema are what actually enforce who
 * can read or change a row. The `userId` arguments are only used as filters.
 */

interface ProfileRow {
  id: string;
  full_name: string | null;
  role: Role;
  headline: string | null;
  bio: string | null;
  expertise: string[] | null;
}

interface LessonRow {
  id: string;
  module_title: string;
  module_position: number;
  position: number;
  title: string;
  kind: LessonKind;
  minutes: number;
}

interface CourseRow {
  id: string;
  slug: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  track: Track;
  level: Level;
  weeks: number;
  hours_per_week: number;
  topics: string[] | null;
  outcomes: string[] | null;
  published: boolean;
  featured: boolean;
  instructor_id: string;
  instructor?: Partial<ProfileRow> | null;
  lessons?: Partial<LessonRow>[] | { count: number }[];
}

interface AssignmentRow {
  id: string;
  course_id: string;
  title: string;
  brief: string;
  due_at: string;
  points: number;
  course?: { title: string; slug: string; instructor_id?: string } | null;
}

interface SubmissionRow {
  id: string;
  assignment_id: string;
  student_id: string;
  content: string;
  submitted_at: string;
  grade: number | null;
  feedback: string | null;
  graded_at: string | null;
}

interface EventRow {
  id: string;
  kind: "session" | "webinar";
  course_id: string | null;
  host_id: string | null;
  title: string;
  description: string | null;
  track: Track | null;
  starts_at: string;
  minutes: number;
  host?: { full_name: string | null } | null;
  course?: { title: string } | null;
}

const COURSE_LIST = "*, instructor:profiles!instructor_id(full_name), lessons(count)";
const COURSE_FULL =
  "*, instructor:profiles!instructor_id(id, full_name, headline, bio, expertise), lessons(id, module_title, module_position, position, title, kind, minutes)";

function rows<T>(result: { data: unknown; error: { message: string } | null }): T[] {
  if (result.error) throw new Error(result.error.message);
  return (result.data ?? []) as T[];
}

function lessonCount(row: CourseRow): number {
  const lessons = row.lessons ?? [];
  const first = lessons[0];
  if (first && "count" in first) return first.count;
  return lessons.length;
}

function toCourse(row: CourseRow): Course {
  return {
    id: row.id,
    slug: row.slug,
    code: row.code,
    title: row.title,
    summary: row.summary,
    description: row.description,
    track: row.track,
    level: row.level,
    weeks: row.weeks,
    hoursPerWeek: row.hours_per_week,
    topics: row.topics ?? [],
    outcomes: row.outcomes ?? [],
    published: row.published,
    featured: row.featured,
    instructorId: row.instructor_id,
    instructorName: row.instructor?.full_name ?? "Instructor",
    lessonCount: lessonCount(row),
  };
}

function toModules(lessons: LessonRow[]): CourseModule[] {
  const sorted = [...lessons].sort(
    (a, b) => a.module_position - b.module_position || a.position - b.position,
  );
  const modules = new Map<number, CourseModule>();
  for (const l of sorted) {
    const m = modules.get(l.module_position) ?? { title: l.module_title, lessons: [] };
    m.lessons.push({ id: l.id, title: l.title, kind: l.kind, minutes: l.minutes });
    modules.set(l.module_position, m);
  }
  return [...modules.values()];
}

function toInstructor(row: Partial<ProfileRow>, courseCount: number): Instructor {
  return {
    id: row.id ?? "",
    name: row.full_name ?? "Instructor",
    headline: row.headline ?? "",
    bio: row.bio ?? "",
    expertise: row.expertise ?? [],
    courseCount,
  };
}

function toDetail(row: CourseRow): CourseDetail {
  return {
    ...toCourse(row),
    modules: toModules((row.lessons ?? []) as LessonRow[]),
    instructor: row.instructor ? toInstructor({ ...row.instructor, id: row.instructor_id }, 0) : null,
  };
}

function toAssignment(row: AssignmentRow): Assignment {
  return {
    id: row.id,
    courseId: row.course_id,
    courseTitle: row.course?.title ?? "",
    courseSlug: row.course?.slug ?? "",
    title: row.title,
    brief: row.brief,
    dueAt: row.due_at,
    points: row.points,
  };
}

function toSubmission(row: SubmissionRow): Submission {
  return {
    id: row.id,
    assignmentId: row.assignment_id,
    studentId: row.student_id,
    content: row.content,
    submittedAt: row.submitted_at,
    grade: row.grade,
    feedback: row.feedback,
    gradedAt: row.graded_at,
  };
}

function toEvent(row: EventRow, detail: string | null): ScheduleEvent {
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    startsAt: row.starts_at,
    minutes: row.minutes,
    courseTitle: row.course?.title ?? null,
    detail,
  };
}

function startOfToday(): string {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

function courseColumns(input: CourseInput) {
  return {
    title: input.title.trim(),
    code: input.code.trim(),
    summary: input.summary.trim(),
    description: input.description.trim(),
    track: input.track,
    level: input.level,
    weeks: input.weeks,
    hours_per_week: input.hoursPerWeek,
    topics: input.topics,
    published: input.published,
  };
}

export function createSupabaseSource(db: SupabaseClient): DataSource {
  const enrolledCourseIds = async (userId: string) =>
    rows<{ course_id: string }>(
      await db.from("enrollments").select("course_id").eq("student_id", userId),
    ).map((e) => e.course_id);

  const completedLessonIds = async (userId: string) =>
    new Set(
      rows<{ lesson_id: string }>(
        await db.from("lesson_progress").select("lesson_id").eq("student_id", userId),
      ).map((p) => p.lesson_id),
    );

  const ownCourses = async (teacherId: string) =>
    rows<CourseRow>(
      await db.from("courses").select(COURSE_FULL).eq("instructor_id", teacherId).order("code"),
    );

  return {
    async listCourses() {
      return rows<CourseRow>(
        await db.from("courses").select(COURSE_LIST).eq("published", true).order("code"),
      ).map(toCourse);
    },

    async getCourse(slug) {
      const [row] = rows<CourseRow>(
        await db.from("courses").select(COURSE_FULL).eq("slug", slug).eq("published", true).limit(1),
      );
      return row ? toDetail(row) : null;
    },

    async listInstructors() {
      const [profiles, courses] = await Promise.all([
        db
          .from("profiles")
          .select("id, full_name, role, headline, bio, expertise")
          .eq("role", "teacher")
          .order("full_name"),
        db.from("courses").select("instructor_id").eq("published", true),
      ]);
      const counts = new Map<string, number>();
      for (const c of rows<{ instructor_id: string }>(courses)) {
        counts.set(c.instructor_id, (counts.get(c.instructor_id) ?? 0) + 1);
      }
      return rows<ProfileRow>(profiles).map((p) => toInstructor(p, counts.get(p.id) ?? 0));
    },

    async listWebinars() {
      return rows<EventRow>(
        await db
          .from("events")
          .select("*, host:profiles!host_id(full_name)")
          .eq("kind", "webinar")
          .gte("starts_at", startOfToday())
          .order("starts_at"),
      ).map((w) => ({
        id: w.id,
        title: w.title,
        description: w.description ?? "",
        startsAt: w.starts_at,
        minutes: w.minutes,
        hostName: w.host?.full_name ?? "CS Academy",
        track: w.track ?? "Foundations",
      }));
    },

    async listEnrolledCourses(userId) {
      const [enrollments, done] = await Promise.all([
        db
          .from("enrollments")
          .select(`enrolled_at, course:courses(${COURSE_FULL})`)
          .eq("student_id", userId),
        completedLessonIds(userId),
      ]);
      return rows<{ enrolled_at: string; course: CourseRow | null }>(enrollments).flatMap((e) => {
        if (!e.course) return [];
        const detail = toDetail(e.course);
        const lessons = flattenLessons(detail.modules);
        const completed = lessons.filter((l) => done.has(l.id)).length;
        return [
          {
            course: { ...toCourse(e.course), lessonCount: lessons.length },
            enrolledAt: e.enrolled_at,
            completedLessons: completed,
            progress: percent(completed, lessons.length),
            nextLesson: lessons.find((l) => !done.has(l.id)) ?? null,
          },
        ];
      });
    },

    async getCoursePlayer(userId, slug) {
      const [row] = rows<CourseRow>(
        await db.from("courses").select(COURSE_FULL).eq("slug", slug).limit(1),
      );
      if (!row) return null;
      const enrolled = (await enrolledCourseIds(userId)).includes(row.id);
      if (!enrolled) return null;
      const course = toDetail(row);
      const done = await completedLessonIds(userId);
      return {
        course,
        completedLessonIds: flattenLessons(course.modules)
          .filter((l) => done.has(l.id))
          .map((l) => l.id),
      };
    },

    async setLessonComplete(userId, lessonId, done) {
      const result = done
        ? await db
            .from("lesson_progress")
            .upsert({ student_id: userId, lesson_id: lessonId }, { ignoreDuplicates: true })
        : await db
            .from("lesson_progress")
            .delete()
            .eq("student_id", userId)
            .eq("lesson_id", lessonId);
      rows(result);
    },

    async enroll(userId, courseId) {
      rows(
        await db
          .from("enrollments")
          .upsert({ student_id: userId, course_id: courseId }, { ignoreDuplicates: true }),
      );
    },

    async listStudentAssignments(userId) {
      const courseIds = await enrolledCourseIds(userId);
      if (courseIds.length === 0) return [];
      const [assignments, submissions] = await Promise.all([
        db
          .from("assignments")
          .select("*, course:courses(title, slug)")
          .in("course_id", courseIds)
          .order("due_at"),
        db.from("submissions").select("*").eq("student_id", userId),
      ]);
      const mine = rows<SubmissionRow>(submissions);
      return rows<AssignmentRow>(assignments).map((a) => {
        const row = mine.find((s) => s.assignment_id === a.id);
        const submission = row ? toSubmission(row) : null;
        return {
          assignment: toAssignment(a),
          submission,
          status: submissionStatus(a.due_at, submission),
        };
      });
    },

    async submitAssignment(userId, assignmentId, content) {
      rows(
        await db.from("submissions").upsert(
          {
            assignment_id: assignmentId,
            student_id: userId,
            content,
            submitted_at: new Date().toISOString(),
          },
          { onConflict: "assignment_id,student_id" },
        ),
      );
    },

    async listStudentSchedule(userId) {
      const from = startOfToday();
      const courseIds = await enrolledCourseIds(userId);
      const [events, assignments, submissions] = await Promise.all([
        db
          .from("events")
          .select("*, host:profiles!host_id(full_name), course:courses(title)")
          .gte("starts_at", from),
        db
          .from("assignments")
          .select("*, course:courses(title, slug)")
          .in("course_id", courseIds)
          .gte("due_at", from),
        db.from("submissions").select("assignment_id").eq("student_id", userId),
      ]);
      const submitted = new Set(
        rows<{ assignment_id: string }>(submissions).map((s) => s.assignment_id),
      );
      const fromEvents = rows<EventRow>(events)
        .filter((e) => e.kind === "webinar" || (e.course_id && courseIds.includes(e.course_id)))
        .map((e) =>
          toEvent(
            e,
            e.kind === "webinar" && e.host?.full_name ? `Hosted by ${e.host.full_name}` : null,
          ),
        );
      const deadlines = rows<AssignmentRow>(assignments)
        .filter((a) => !submitted.has(a.id))
        .map(
          (a): ScheduleEvent => ({
            id: a.id,
            kind: "deadline",
            title: a.title,
            startsAt: a.due_at,
            minutes: null,
            courseTitle: a.course?.title ?? null,
            detail: `${a.points} points`,
          }),
        );
      return [...fromEvents, ...deadlines].sort(byStart);
    },

    async listTeacherCourses(teacherId) {
      const courses = await ownCourses(teacherId);
      if (courses.length === 0) return [];
      const ids = courses.map((c) => c.id);
      const [enrollments, assignments] = await Promise.all([
        db.from("enrollments").select("course_id, student_id").in("course_id", ids),
        db.from("assignments").select("id, course_id, submissions(grade)").in("course_id", ids),
      ]);
      const lessonIds = courses.flatMap((c) => (c.lessons as LessonRow[]).map((l) => l.id));
      const progress = rows<{ student_id: string; lesson_id: string }>(
        lessonIds.length
          ? await db.from("lesson_progress").select("student_id, lesson_id").in("lesson_id", lessonIds)
          : { data: [], error: null },
      );
      const enrolled = rows<{ course_id: string; student_id: string }>(enrollments);
      const assigned = rows<{ course_id: string; submissions: { grade: number | null }[] }>(
        assignments,
      );
      return courses.map((row) => {
        const lessons = new Set((row.lessons as LessonRow[]).map((l) => l.id));
        const students = enrolled.filter((e) => e.course_id === row.id);
        const perStudent = students.map((s) =>
          percent(
            progress.filter((p) => p.student_id === s.student_id && lessons.has(p.lesson_id)).length,
            lessons.size,
          ),
        );
        return {
          course: toCourse(row),
          studentCount: students.length,
          averageProgress: average(perStudent) ?? 0,
          pendingSubmissions: assigned
            .filter((a) => a.course_id === row.id)
            .flatMap((a) => a.submissions)
            .filter((s) => s.grade === null).length,
        };
      });
    },

    async getTeacherCourse(teacherId, courseId) {
      const [row] = rows<CourseRow>(
        await db
          .from("courses")
          .select(COURSE_FULL)
          .eq("id", courseId)
          .eq("instructor_id", teacherId)
          .limit(1),
      );
      return row ? toDetail(row) : null;
    },

    async createCourse(teacherId, input) {
      const base = slugify(input.title) || "course";
      for (const slug of [base, `${base}-${newId("x").slice(2)}`]) {
        const result = await db
          .from("courses")
          .insert({ ...courseColumns(input), slug, instructor_id: teacherId })
          .select(COURSE_LIST);
        // 23505 = unique violation on the slug; retry once with a suffix.
        if (result.error?.code === "23505") continue;
        const [row] = rows<CourseRow>(result);
        if (row) return toCourse(row);
      }
      throw new Error("Could not create the course. Try a different title.");
    },

    async updateCourse(teacherId, courseId, input) {
      const [row] = rows<CourseRow>(
        await db
          .from("courses")
          .update({ ...courseColumns(input), updated_at: new Date().toISOString() })
          .eq("id", courseId)
          .eq("instructor_id", teacherId)
          .select(COURSE_LIST),
      );
      if (!row) throw new Error("You can only manage your own courses.");
      return toCourse(row);
    },

    async listRoster(teacherId, courseId) {
      const course = await this.getTeacherCourse(teacherId, courseId);
      if (!course) throw new Error("You can only manage your own courses.");
      const lessons = flattenLessons(course.modules).map((l) => l.id);
      const [enrollments, assignments, progress] = await Promise.all([
        db
          .from("enrollments")
          .select("student_id, enrolled_at, student:profiles!student_id(full_name)")
          .eq("course_id", courseId),
        db
          .from("assignments")
          .select("points, submissions(student_id, grade)")
          .eq("course_id", courseId),
        lessons.length
          ? db.from("lesson_progress").select("student_id, lesson_id").in("lesson_id", lessons)
          : Promise.resolve({ data: [], error: null }),
      ]);
      const done = rows<{ student_id: string }>(progress);
      const work = rows<{
        points: number;
        submissions: { student_id: string; grade: number | null }[];
      }>(assignments);
      return rows<{
        student_id: string;
        enrolled_at: string;
        student: { full_name: string | null } | null;
      }>(enrollments)
        .map((e) => {
          const subs = work.flatMap((a) =>
            a.submissions
              .filter((s) => s.student_id === e.student_id)
              .map((s) => ({ ...s, points: a.points })),
          );
          return {
            studentId: e.student_id,
            name: e.student?.full_name ?? "Student",
            email: "",
            enrolledAt: e.enrolled_at,
            progress: percent(
              done.filter((p) => p.student_id === e.student_id).length,
              lessons.length,
            ),
            submitted: subs.length,
            averageGrade: average(
              subs.flatMap((s) => (s.grade === null ? [] : [percent(s.grade, s.points)])),
            ),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
    },

    async listTeacherAssignments(teacherId) {
      const courses = await ownCourses(teacherId);
      if (courses.length === 0) return [];
      const ids = courses.map((c) => c.id);
      const [assignments, enrollments] = await Promise.all([
        db
          .from("assignments")
          .select("*, course:courses(title, slug), submissions(grade)")
          .in("course_id", ids)
          .order("due_at"),
        db.from("enrollments").select("course_id").in("course_id", ids),
      ]);
      const enrolled = rows<{ course_id: string }>(enrollments);
      return rows<AssignmentRow & { submissions: { grade: number | null }[] }>(assignments).map(
        (a) => ({
          assignment: toAssignment(a),
          submitted: a.submissions.length,
          graded: a.submissions.filter((s) => s.grade !== null).length,
          enrolled: enrolled.filter((e) => e.course_id === a.course_id).length,
        }),
      );
    },

    async createAssignment(_teacherId, input) {
      rows(
        await db.from("assignments").insert({
          course_id: input.courseId,
          title: input.title.trim(),
          brief: input.brief.trim(),
          due_at: input.dueAt,
          points: input.points,
        }),
      );
    },

    async listTeacherSubmissions(teacherId) {
      const result = await db
        .from("submissions")
        .select(
          "*, student:profiles!student_id(full_name), assignment:assignments(*, course:courses(title, slug, instructor_id))",
        )
        .order("submitted_at");
      return rows<
        SubmissionRow & {
          student: { full_name: string | null } | null;
          assignment: AssignmentRow | null;
        }
      >(result).flatMap((row) => {
        if (!row.assignment || row.assignment.course?.instructor_id !== teacherId) return [];
        return [
          {
            submission: toSubmission(row),
            assignment: toAssignment(row.assignment),
            studentName: row.student?.full_name ?? "Student",
          },
        ];
      });
    },

    async gradeSubmission(_teacherId, submissionId, grade, feedback) {
      const updated = rows<{ id: string }>(
        await db
          .from("submissions")
          .update({ grade, feedback: feedback.trim(), graded_at: new Date().toISOString() })
          .eq("id", submissionId)
          .select("id"),
      );
      if (updated.length === 0) throw new Error("Submission not found.");
    },

    async listTeacherSchedule(teacherId) {
      const from = startOfToday();
      const courses = await ownCourses(teacherId);
      const ids = courses.map((c) => c.id);
      const [events, assignments] = await Promise.all([
        db.from("events").select("*, course:courses(title)").gte("starts_at", from),
        db
          .from("assignments")
          .select("*, course:courses(title, slug)")
          .in("course_id", ids)
          .gte("due_at", from),
      ]);
      const fromEvents = rows<EventRow>(events)
        .filter((e) =>
          e.kind === "webinar"
            ? e.host_id === teacherId
            : e.course_id !== null && ids.includes(e.course_id),
        )
        .map((e) => toEvent(e, e.kind === "webinar" ? "You are hosting" : null));
      const deadlines = rows<AssignmentRow>(assignments).map(
        (a): ScheduleEvent => ({
          id: a.id,
          kind: "deadline",
          title: a.title,
          startsAt: a.due_at,
          minutes: null,
          courseTitle: a.course?.title ?? null,
          detail: "Submissions close",
        }),
      );
      return [...fromEvents, ...deadlines].sort(byStart);
    },

    async createSession(teacherId, input) {
      rows(
        await db.from("events").insert({
          kind: "session",
          course_id: input.courseId,
          host_id: teacherId,
          title: input.title.trim(),
          starts_at: input.startsAt,
          minutes: input.minutes,
        }),
      );
    },

    async getProfile(userId) {
      const [[row], auth] = await Promise.all([
        db
          .from("profiles")
          .select("id, full_name, role, headline, bio, expertise")
          .eq("id", userId)
          .limit(1)
          .then((r) => rows<ProfileRow>(r)),
        db.auth.getUser(),
      ]);
      if (!row) return null;
      return {
        id: row.id,
        name: row.full_name ?? "",
        email: auth.data.user?.id === userId ? (auth.data.user.email ?? "") : "",
        role: row.role,
        headline: row.headline ?? "",
        bio: row.bio ?? "",
      };
    },

    async updateProfile(userId, input) {
      rows(
        await db
          .from("profiles")
          .update({
            full_name: input.name.trim(),
            headline: input.headline.trim(),
            bio: input.bio.trim(),
          })
          .eq("id", userId),
      );
    },
  };
}
