import type { DemoState, DemoStore, StoredCourse } from "./demo-state";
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
  DataSource,
  Instructor,
  ScheduleEvent,
} from "./types";

/**
 * DataSource backed by the sample data in `src/data`.
 * `latencyMs` adds a short artificial delay in the browser so loading states
 * behave as they would against a real backend.
 */
export function createDemoSource(store: DemoStore, latencyMs = 0): DataSource {
  const read = async (): Promise<DemoState> => {
    if (latencyMs > 0) await new Promise((r) => setTimeout(r, latencyMs));
    return store.read();
  };

  const mutate = async <T>(fn: (draft: DemoState) => T): Promise<T> => {
    const draft = structuredClone(await read());
    const result = fn(draft);
    store.write(draft);
    return result;
  };

  const personName = (s: DemoState, id: string) =>
    s.people.find((p) => p.id === id)?.name ?? "Unknown";

  const toCourse = (s: DemoState, c: StoredCourse): Course => {
    const { modules, ...rest } = c;
    return {
      ...rest,
      instructorName: personName(s, c.instructorId),
      lessonCount: flattenLessons(modules).length,
    };
  };

  const toInstructor = (s: DemoState, id: string): Instructor | null => {
    const p = s.people.find((x) => x.id === id && x.role === "teacher");
    if (!p) return null;
    return {
      id: p.id,
      name: p.name,
      headline: p.headline,
      bio: p.bio,
      expertise: p.expertise,
      courseCount: s.courses.filter((c) => c.instructorId === p.id && c.published).length,
    };
  };

  const toDetail = (s: DemoState, c: StoredCourse): CourseDetail => ({
    ...toCourse(s, c),
    modules: c.modules,
    instructor: toInstructor(s, c.instructorId),
  });

  const toAssignment = (s: DemoState, a: DemoState["assignments"][number]): Assignment => {
    const course = s.courses.find((c) => c.id === a.courseId);
    return {
      ...a,
      courseTitle: course?.title ?? "Unknown course",
      courseSlug: course?.slug ?? "",
    };
  };

  const completedIn = (s: DemoState, studentId: string, course: StoredCourse) => {
    const done = new Set(
      s.progress.filter((p) => p.studentId === studentId).map((p) => p.lessonId),
    );
    return flattenLessons(course.modules).filter((l) => done.has(l.id));
  };

  const ownedCourse = (s: DemoState, teacherId: string, courseId: string) => {
    const course = s.courses.find((c) => c.id === courseId);
    if (!course || course.instructorId !== teacherId) {
      throw new Error("You can only manage your own courses.");
    }
    return course;
  };

  const applyInput = (course: StoredCourse, input: CourseInput) => {
    Object.assign(course, {
      title: input.title.trim(),
      code: input.code.trim(),
      summary: input.summary.trim(),
      description: input.description.trim(),
      track: input.track,
      level: input.level,
      weeks: input.weeks,
      hoursPerWeek: input.hoursPerWeek,
      topics: input.topics,
      published: input.published,
    });
  };

  const startOfToday = () => {
    const d = new Date();
    d.setUTCHours(0, 0, 0, 0);
    return d.toISOString();
  };

  return {
    async listCourses() {
      const s = await read();
      return s.courses.filter((c) => c.published).map((c) => toCourse(s, c));
    },

    async getCourse(slug) {
      const s = await read();
      const course = s.courses.find((c) => c.slug === slug && c.published);
      return course ? toDetail(s, course) : null;
    },

    async listInstructors() {
      const s = await read();
      return s.people
        .filter((p) => p.role === "teacher")
        .map((p) => toInstructor(s, p.id))
        .filter((i): i is Instructor => i !== null);
    },

    async listWebinars() {
      const s = await read();
      const from = startOfToday();
      return s.webinars
        .filter((w) => w.startsAt >= from)
        .map(({ hostId, ...w }) => ({ ...w, hostName: personName(s, hostId) }))
        .sort(byStart);
    },

    async listEnrolledCourses(userId) {
      const s = await read();
      return s.enrollments
        .filter((e) => e.studentId === userId)
        .flatMap((e) => {
          const course = s.courses.find((c) => c.id === e.courseId);
          if (!course) return [];
          const lessons = flattenLessons(course.modules);
          const done = new Set(completedIn(s, userId, course).map((l) => l.id));
          return [
            {
              course: toCourse(s, course),
              enrolledAt: e.enrolledAt,
              completedLessons: done.size,
              progress: percent(done.size, lessons.length),
              nextLesson: lessons.find((l) => !done.has(l.id)) ?? null,
            },
          ];
        });
    },

    async getCoursePlayer(userId, slug) {
      const s = await read();
      const course = s.courses.find((c) => c.slug === slug);
      if (!course) return null;
      const enrolled = s.enrollments.some(
        (e) => e.studentId === userId && e.courseId === course.id,
      );
      if (!enrolled) return null;
      return {
        course: toDetail(s, course),
        completedLessonIds: completedIn(s, userId, course).map((l) => l.id),
      };
    },

    async setLessonComplete(userId, lessonId, done) {
      await mutate((s) => {
        s.progress = s.progress.filter(
          (p) => !(p.studentId === userId && p.lessonId === lessonId),
        );
        if (done) s.progress.push({ studentId: userId, lessonId });
      });
    },

    async enroll(userId, courseId) {
      await mutate((s) => {
        if (!s.courses.some((c) => c.id === courseId && c.published)) {
          throw new Error("This course is not open for enrolment.");
        }
        const exists = s.enrollments.some(
          (e) => e.studentId === userId && e.courseId === courseId,
        );
        if (!exists) {
          s.enrollments.push({
            studentId: userId,
            courseId,
            enrolledAt: new Date().toISOString(),
          });
        }
      });
    },

    async listStudentAssignments(userId) {
      const s = await read();
      const courseIds = new Set(
        s.enrollments.filter((e) => e.studentId === userId).map((e) => e.courseId),
      );
      return s.assignments
        .filter((a) => courseIds.has(a.courseId))
        .map((a) => {
          const submission =
            s.submissions.find((x) => x.assignmentId === a.id && x.studentId === userId) ?? null;
          return {
            assignment: toAssignment(s, a),
            submission,
            status: submissionStatus(a.dueAt, submission),
          };
        })
        .sort((a, b) => a.assignment.dueAt.localeCompare(b.assignment.dueAt));
    },

    async submitAssignment(userId, assignmentId, content) {
      await mutate((s) => {
        const assignment = s.assignments.find((a) => a.id === assignmentId);
        const enrolled =
          assignment &&
          s.enrollments.some(
            (e) => e.studentId === userId && e.courseId === assignment.courseId,
          );
        if (!assignment || !enrolled) throw new Error("Assignment not found.");
        const existing = s.submissions.find(
          (x) => x.assignmentId === assignmentId && x.studentId === userId,
        );
        if (existing?.grade != null) {
          throw new Error("This assignment has already been graded.");
        }
        if (existing) {
          existing.content = content;
          existing.submittedAt = new Date().toISOString();
        } else {
          s.submissions.push({
            id: newId("sub"),
            assignmentId,
            studentId: userId,
            content,
            submittedAt: new Date().toISOString(),
            grade: null,
            feedback: null,
            gradedAt: null,
          });
        }
      });
    },

    async listStudentSchedule(userId) {
      const s = await read();
      const from = startOfToday();
      const courseIds = new Set(
        s.enrollments.filter((e) => e.studentId === userId).map((e) => e.courseId),
      );
      const title = (courseId: string) =>
        s.courses.find((c) => c.id === courseId)?.title ?? null;

      const sessions: ScheduleEvent[] = s.sessions
        .filter((x) => courseIds.has(x.courseId))
        .map((x) => ({
          id: x.id,
          kind: "session",
          title: x.title,
          startsAt: x.startsAt,
          minutes: x.minutes,
          courseTitle: title(x.courseId),
          detail: null,
        }));
      const deadlines: ScheduleEvent[] = s.assignments
        .filter((a) => courseIds.has(a.courseId))
        .filter(
          (a) => !s.submissions.some((x) => x.assignmentId === a.id && x.studentId === userId),
        )
        .map((a) => ({
          id: a.id,
          kind: "deadline",
          title: a.title,
          startsAt: a.dueAt,
          minutes: null,
          courseTitle: title(a.courseId),
          detail: `${a.points} points`,
        }));
      const webinars: ScheduleEvent[] = s.webinars.map((w) => ({
        id: w.id,
        kind: "webinar",
        title: w.title,
        startsAt: w.startsAt,
        minutes: w.minutes,
        courseTitle: null,
        detail: `Hosted by ${personName(s, w.hostId)}`,
      }));
      return [...sessions, ...deadlines, ...webinars]
        .filter((e) => e.startsAt >= from)
        .sort(byStart);
    },

    async listTeacherCourses(teacherId) {
      const s = await read();
      return s.courses
        .filter((c) => c.instructorId === teacherId)
        .map((c) => {
          const lessons = flattenLessons(c.modules);
          const students = s.enrollments.filter((e) => e.courseId === c.id);
          const assignmentIds = new Set(
            s.assignments.filter((a) => a.courseId === c.id).map((a) => a.id),
          );
          const progress = students.map((e) =>
            percent(completedIn(s, e.studentId, c).length, lessons.length),
          );
          return {
            course: toCourse(s, c),
            studentCount: students.length,
            averageProgress: average(progress) ?? 0,
            pendingSubmissions: s.submissions.filter(
              (x) => assignmentIds.has(x.assignmentId) && x.grade === null,
            ).length,
          };
        });
    },

    async getTeacherCourse(teacherId, courseId) {
      const s = await read();
      const course = s.courses.find((c) => c.id === courseId && c.instructorId === teacherId);
      return course ? toDetail(s, course) : null;
    },

    async createCourse(teacherId, input) {
      return mutate((s) => {
        const base = slugify(input.title) || "course";
        let slug = base;
        for (let n = 2; s.courses.some((c) => c.slug === slug); n++) slug = `${base}-${n}`;
        const course: StoredCourse = {
          id: newId("c"),
          slug,
          code: "",
          title: "",
          summary: "",
          description: "",
          track: input.track,
          level: input.level,
          weeks: input.weeks,
          hoursPerWeek: input.hoursPerWeek,
          topics: [],
          outcomes: [],
          published: false,
          featured: false,
          instructorId: teacherId,
          modules: [],
        };
        applyInput(course, input);
        s.courses.push(course);
        return toCourse(s, course);
      });
    },

    async updateCourse(teacherId, courseId, input) {
      return mutate((s) => {
        const course = ownedCourse(s, teacherId, courseId);
        applyInput(course, input);
        return toCourse(s, course);
      });
    },

    async listRoster(teacherId, courseId) {
      const s = await read();
      const course = ownedCourse(s, teacherId, courseId);
      const lessons = flattenLessons(course.modules);
      const assignmentIds = new Set(
        s.assignments.filter((a) => a.courseId === courseId).map((a) => a.id),
      );
      return s.enrollments
        .filter((e) => e.courseId === courseId)
        .map((e) => {
          const person = s.people.find((p) => p.id === e.studentId);
          const subs = s.submissions.filter(
            (x) => x.studentId === e.studentId && assignmentIds.has(x.assignmentId),
          );
          const grades = subs.flatMap((x) => {
            const points = s.assignments.find((a) => a.id === x.assignmentId)?.points ?? 100;
            return x.grade === null ? [] : [percent(x.grade, points)];
          });
          return {
            studentId: e.studentId,
            name: person?.name ?? "Unknown",
            email: person?.email ?? "",
            enrolledAt: e.enrolledAt,
            progress: percent(completedIn(s, e.studentId, course).length, lessons.length),
            submitted: subs.length,
            averageGrade: average(grades),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
    },

    async listTeacherAssignments(teacherId) {
      const s = await read();
      const courseIds = new Set(
        s.courses.filter((c) => c.instructorId === teacherId).map((c) => c.id),
      );
      return s.assignments
        .filter((a) => courseIds.has(a.courseId))
        .map((a) => {
          const subs = s.submissions.filter((x) => x.assignmentId === a.id);
          return {
            assignment: toAssignment(s, a),
            submitted: subs.length,
            graded: subs.filter((x) => x.grade !== null).length,
            enrolled: s.enrollments.filter((e) => e.courseId === a.courseId).length,
          };
        })
        .sort((a, b) => a.assignment.dueAt.localeCompare(b.assignment.dueAt));
    },

    async createAssignment(teacherId, input) {
      await mutate((s) => {
        ownedCourse(s, teacherId, input.courseId);
        s.assignments.push({
          id: newId("a"),
          courseId: input.courseId,
          title: input.title.trim(),
          brief: input.brief.trim(),
          dueAt: input.dueAt,
          points: input.points,
        });
      });
    },

    async listTeacherSubmissions(teacherId) {
      const s = await read();
      const courseIds = new Set(
        s.courses.filter((c) => c.instructorId === teacherId).map((c) => c.id),
      );
      return s.submissions
        .flatMap((submission) => {
          const a = s.assignments.find((x) => x.id === submission.assignmentId);
          if (!a || !courseIds.has(a.courseId)) return [];
          return [
            {
              submission,
              assignment: toAssignment(s, a),
              studentName: personName(s, submission.studentId),
            },
          ];
        })
        .sort((a, b) => a.submission.submittedAt.localeCompare(b.submission.submittedAt));
    },

    async gradeSubmission(teacherId, submissionId, grade, feedback) {
      await mutate((s) => {
        const submission = s.submissions.find((x) => x.id === submissionId);
        const assignment = s.assignments.find((a) => a.id === submission?.assignmentId);
        if (!submission || !assignment) throw new Error("Submission not found.");
        ownedCourse(s, teacherId, assignment.courseId);
        if (!Number.isFinite(grade) || grade < 0 || grade > assignment.points) {
          throw new Error(`Grade must be between 0 and ${assignment.points}.`);
        }
        submission.grade = grade;
        submission.feedback = feedback.trim();
        submission.gradedAt = new Date().toISOString();
      });
    },

    async listTeacherSchedule(teacherId) {
      const s = await read();
      const from = startOfToday();
      const courses = s.courses.filter((c) => c.instructorId === teacherId);
      const courseIds = new Set(courses.map((c) => c.id));
      const title = (courseId: string) => courses.find((c) => c.id === courseId)?.title ?? null;

      const sessions: ScheduleEvent[] = s.sessions
        .filter((x) => courseIds.has(x.courseId))
        .map((x) => ({
          id: x.id,
          kind: "session",
          title: x.title,
          startsAt: x.startsAt,
          minutes: x.minutes,
          courseTitle: title(x.courseId),
          detail: null,
        }));
      const deadlines: ScheduleEvent[] = s.assignments
        .filter((a) => courseIds.has(a.courseId))
        .map((a) => ({
          id: a.id,
          kind: "deadline",
          title: a.title,
          startsAt: a.dueAt,
          minutes: null,
          courseTitle: title(a.courseId),
          detail: "Submissions close",
        }));
      const webinars: ScheduleEvent[] = s.webinars
        .filter((w) => w.hostId === teacherId)
        .map((w) => ({
          id: w.id,
          kind: "webinar",
          title: w.title,
          startsAt: w.startsAt,
          minutes: w.minutes,
          courseTitle: null,
          detail: "You are hosting",
        }));
      return [...sessions, ...deadlines, ...webinars]
        .filter((e) => e.startsAt >= from)
        .sort(byStart);
    },

    async createSession(teacherId, input) {
      await mutate((s) => {
        ownedCourse(s, teacherId, input.courseId);
        s.sessions.push({
          id: newId("ses"),
          courseId: input.courseId,
          title: input.title.trim(),
          startsAt: input.startsAt,
          minutes: input.minutes,
        });
      });
    },

    async getProfile(userId) {
      const s = await read();
      const p = s.people.find((x) => x.id === userId);
      if (!p) return null;
      return {
        id: p.id,
        name: p.name,
        email: p.email,
        role: p.role,
        headline: p.headline,
        bio: p.bio,
      };
    },

    async updateProfile(userId, input) {
      await mutate((s) => {
        const p = s.people.find((x) => x.id === userId);
        if (!p) throw new Error("Profile not found.");
        p.name = input.name.trim();
        p.headline = input.headline.trim();
        p.bio = input.bio.trim();
      });
    },
  };
}
