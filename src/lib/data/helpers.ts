import type {
  CourseModule,
  Lesson,
  Submission,
  SubmissionStatus,
} from "./types";

export const DAY_MS = 24 * 60 * 60 * 1000;

export function flattenLessons(modules: CourseModule[]): Lesson[] {
  return modules.flatMap((m) => m.lessons);
}

export function percent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}

export function submissionStatus(
  dueAt: string,
  submission: Pick<Submission, "grade"> | null,
  now = Date.now(),
): SubmissionStatus {
  if (submission) return submission.grade === null ? "submitted" : "graded";
  return new Date(dueAt).getTime() < now ? "overdue" : "todo";
}

export function average(values: number[]): number | null {
  if (values.length === 0) return null;
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function byStart<T extends { startsAt: string }>(a: T, b: T): number {
  return a.startsAt.localeCompare(b.startsAt);
}

export function newId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}
