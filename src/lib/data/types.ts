export type Role = "student" | "teacher" | "admin";

export type Level = "Beginner" | "Intermediate" | "Advanced";

export const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced"];

export const TRACKS = [
  "Foundations",
  "Web Engineering",
  "Systems",
  "Data & ML",
  "Security",
] as const;

export type Track = (typeof TRACKS)[number];

export type LessonKind = "video" | "reading" | "lab" | "quiz";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  isDemo: boolean;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: Role;
  headline: string;
  bio: string;
}

export interface Instructor {
  id: string;
  name: string;
  headline: string;
  bio: string;
  expertise: string[];
  courseCount: number;
}

export interface Lesson {
  id: string;
  title: string;
  kind: LessonKind;
  minutes: number;
}

export interface CourseModule {
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  track: Track;
  level: Level;
  weeks: number;
  hoursPerWeek: number;
  topics: string[];
  outcomes: string[];
  published: boolean;
  featured: boolean;
  instructorId: string;
  instructorName: string;
  lessonCount: number;
}

export interface CourseDetail extends Course {
  modules: CourseModule[];
  instructor: Instructor | null;
}

export interface Webinar {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  minutes: number;
  hostName: string;
  track: Track;
}

export interface EnrolledCourse {
  course: Course;
  enrolledAt: string;
  completedLessons: number;
  progress: number;
  nextLesson: Lesson | null;
}

export interface CoursePlayer {
  course: CourseDetail;
  completedLessonIds: string[];
}

export type SubmissionStatus = "todo" | "overdue" | "submitted" | "graded";

export interface Assignment {
  id: string;
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  title: string;
  brief: string;
  dueAt: string;
  points: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  content: string;
  submittedAt: string;
  grade: number | null;
  feedback: string | null;
  gradedAt: string | null;
}

export interface StudentAssignment {
  assignment: Assignment;
  submission: Submission | null;
  status: SubmissionStatus;
}

export interface TeacherCourse {
  course: Course;
  studentCount: number;
  averageProgress: number;
  pendingSubmissions: number;
}

export interface RosterEntry {
  studentId: string;
  name: string;
  email: string;
  enrolledAt: string;
  progress: number;
  submitted: number;
  averageGrade: number | null;
}

export interface TeacherSubmission {
  submission: Submission;
  assignment: Assignment;
  studentName: string;
}

export interface TeacherAssignment {
  assignment: Assignment;
  submitted: number;
  graded: number;
  enrolled: number;
}

export type ScheduleKind = "session" | "webinar" | "deadline";

export interface ScheduleEvent {
  id: string;
  kind: ScheduleKind;
  title: string;
  startsAt: string;
  minutes: number | null;
  courseTitle: string | null;
  detail: string | null;
}

export interface CourseInput {
  title: string;
  code: string;
  summary: string;
  description: string;
  track: Track;
  level: Level;
  weeks: number;
  hoursPerWeek: number;
  topics: string[];
  published: boolean;
}

export interface AssignmentInput {
  courseId: string;
  title: string;
  brief: string;
  dueAt: string;
  points: number;
}

export interface SessionInput {
  courseId: string;
  title: string;
  startsAt: string;
  minutes: number;
}

export interface ProfileInput {
  name: string;
  headline: string;
  bio: string;
}

/**
 * The single contract the UI talks to. Two implementations exist:
 * `demo-source.ts` (sample data, browser storage) and `supabase-source.ts`.
 * Methods that take a `userId` are additionally enforced by row level
 * security when backed by Supabase.
 */
export interface DataSource {
  // Public catalogue
  listCourses(): Promise<Course[]>;
  getCourse(slug: string): Promise<CourseDetail | null>;
  listInstructors(): Promise<Instructor[]>;
  listWebinars(): Promise<Webinar[]>;

  // Student
  listEnrolledCourses(userId: string): Promise<EnrolledCourse[]>;
  getCoursePlayer(userId: string, slug: string): Promise<CoursePlayer | null>;
  setLessonComplete(userId: string, lessonId: string, done: boolean): Promise<void>;
  enroll(userId: string, courseId: string): Promise<void>;
  listStudentAssignments(userId: string): Promise<StudentAssignment[]>;
  submitAssignment(userId: string, assignmentId: string, content: string): Promise<void>;
  listStudentSchedule(userId: string): Promise<ScheduleEvent[]>;

  // Teacher
  listTeacherCourses(teacherId: string): Promise<TeacherCourse[]>;
  getTeacherCourse(teacherId: string, courseId: string): Promise<CourseDetail | null>;
  createCourse(teacherId: string, input: CourseInput): Promise<Course>;
  updateCourse(teacherId: string, courseId: string, input: CourseInput): Promise<Course>;
  listRoster(teacherId: string, courseId: string): Promise<RosterEntry[]>;
  listTeacherAssignments(teacherId: string): Promise<TeacherAssignment[]>;
  createAssignment(teacherId: string, input: AssignmentInput): Promise<void>;
  listTeacherSubmissions(teacherId: string): Promise<TeacherSubmission[]>;
  gradeSubmission(
    teacherId: string,
    submissionId: string,
    grade: number,
    feedback: string,
  ): Promise<void>;
  listTeacherSchedule(teacherId: string): Promise<ScheduleEvent[]>;
  createSession(teacherId: string, input: SessionInput): Promise<void>;

  // Profile
  getProfile(userId: string): Promise<Profile | null>;
  updateProfile(userId: string, input: ProfileInput): Promise<void>;
}
