import { seedCourses } from "@/data/courses";
import {
  seedAssignments,
  seedEnrollments,
  seedSessions,
  seedSubmissions,
  seedWebinars,
} from "@/data/coursework";
import { seedPeople, type SeedPerson } from "@/data/people";
import { DAY_MS, flattenLessons } from "./helpers";
import type { Course, CourseModule, Submission, Track } from "./types";

export type StoredCourse = Omit<Course, "instructorName" | "lessonCount"> & {
  modules: CourseModule[];
};

export interface DemoState {
  version: number;
  seededAt: string;
  people: SeedPerson[];
  courses: StoredCourse[];
  enrollments: { studentId: string; courseId: string; enrolledAt: string }[];
  progress: { studentId: string; lessonId: string }[];
  assignments: {
    id: string;
    courseId: string;
    title: string;
    brief: string;
    dueAt: string;
    points: number;
  }[];
  submissions: Submission[];
  sessions: { id: string; courseId: string; title: string; startsAt: string; minutes: number }[];
  webinars: {
    id: string;
    title: string;
    description: string;
    startsAt: string;
    minutes: number;
    hostId: string;
    track: Track;
  }[];
}

export interface DemoStore {
  read(): DemoState;
  write(state: DemoState): void;
}

const STATE_VERSION = 1;
const STORAGE_KEY = "csa-demo-state";
/** Stored demo data is discarded after a week so relative dates stay sensible. */
const MAX_AGE_MS = 7 * DAY_MS;

function at(now: Date, dayOffset: number, hourUtc = 23, minute = hourUtc === 23 ? 59 : 0): string {
  const d = new Date(now.getTime() + dayOffset * DAY_MS);
  d.setUTCHours(hourUtc, minute, 0, 0);
  return d.toISOString();
}

/** Materialise the sample data relative to `now`. */
export function createSeedState(now = new Date()): DemoState {
  const courses: StoredCourse[] = seedCourses.map((c) => ({
    id: c.id,
    slug: c.slug,
    code: c.code,
    title: c.title,
    summary: c.summary,
    description: c.description,
    track: c.track,
    level: c.level,
    weeks: c.weeks,
    hoursPerWeek: c.hoursPerWeek,
    topics: c.topics,
    outcomes: c.outcomes,
    published: true,
    featured: c.featured ?? false,
    instructorId: c.instructorId,
    modules: c.modules.map(([title, lessons], mi) => ({
      title,
      lessons: lessons.map((raw, li) => {
        const [lessonTitle, kind, minutes] = raw.split("|");
        return {
          id: `${c.id}-${mi + 1}-${li + 1}`,
          title: lessonTitle,
          kind: kind as CourseModule["lessons"][number]["kind"],
          minutes: Number(minutes),
        };
      }),
    })),
  }));

  const lessonsByCourse = new Map(courses.map((c) => [c.id, flattenLessons(c.modules)]));

  return {
    version: STATE_VERSION,
    seededAt: now.toISOString(),
    people: seedPeople.map((p) => ({ ...p })),
    courses,
    enrollments: seedEnrollments.map((e) => ({
      studentId: e.studentId,
      courseId: e.courseId,
      enrolledAt: at(now, -e.enrolledDaysAgo, 9),
    })),
    progress: seedEnrollments.flatMap((e) =>
      (lessonsByCourse.get(e.courseId) ?? [])
        .slice(0, e.completedLessons)
        .map((lesson) => ({ studentId: e.studentId, lessonId: lesson.id })),
    ),
    assignments: seedAssignments.map((a) => ({
      id: a.id,
      courseId: a.courseId,
      title: a.title,
      brief: a.brief,
      dueAt: at(now, a.dueInDays),
      points: a.points,
    })),
    submissions: seedSubmissions.map((s) => ({
      id: s.id,
      assignmentId: s.assignmentId,
      studentId: s.studentId,
      content: s.content,
      submittedAt: at(now, -s.submittedDaysAgo, 18, 30),
      grade: s.grade ?? null,
      feedback: s.feedback ?? null,
      gradedAt: s.grade === undefined ? null : at(now, -Math.max(0, s.submittedDaysAgo - 2), 11),
    })),
    sessions: seedSessions.map((s) => ({
      id: s.id,
      courseId: s.courseId,
      title: s.title,
      startsAt: at(now, s.inDays, s.hourUtc),
      minutes: s.minutes,
    })),
    webinars: seedWebinars.map((w) => ({
      id: w.id,
      title: w.title,
      description: w.description,
      startsAt: at(now, w.inDays, w.hourUtc),
      minutes: w.minutes,
      hostId: w.hostId,
      track: w.track,
    })),
  };
}

/** Read-only store used on the server: always the pristine sample data. */
export function createSeedStore(): DemoStore {
  return {
    read: () => createSeedState(),
    write: () => {
      throw new Error("Demo data is read-only on the server.");
    },
  };
}

/** Browser store: sample data plus the visitor's changes, kept in localStorage. */
export function createBrowserStore(): DemoStore {
  let cache: DemoState | null = null;

  const load = (): DemoState => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoState;
        const fresh = Date.now() - new Date(parsed.seededAt).getTime() < MAX_AGE_MS;
        if (parsed.version === STATE_VERSION && fresh) return parsed;
      }
    } catch {
      // Storage unavailable or corrupted: fall back to the sample data.
    }
    return createSeedState();
  };

  return {
    read() {
      cache ??= load();
      return cache;
    },
    write(state) {
      cache = state;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Private browsing or quota exceeded: keep the change in memory only.
      }
    },
  };
}

export function clearBrowserDemoState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}
