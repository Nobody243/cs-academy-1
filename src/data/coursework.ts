import type { Track } from "@/lib/data/types";

/**
 * Sample enrolments, assignments, submissions and events.
 * Dates are stored as day offsets from "today" so the demo never goes stale.
 */

export const seedEnrollments: {
  studentId: string;
  courseId: string;
  enrolledDaysAgo: number;
  /** Number of lessons, from the start of the course, already completed. */
  completedLessons: number;
}[] = [
  { studentId: "s-sam", courseId: "c-dsa", enrolledDaysAgo: 34, completedLessons: 9 },
  { studentId: "s-sam", courseId: "c-fullstack", enrolledDaysAgo: 12, completedLessons: 3 },
  { studentId: "s-sam", courseId: "c-sql", enrolledDaysAgo: 80, completedLessons: 11 },

  { studentId: "s-bea", courseId: "c-dsa", enrolledDaysAgo: 35, completedLessons: 8 },
  { studentId: "s-dmitri", courseId: "c-dsa", enrolledDaysAgo: 36, completedLessons: 13 },
  { studentId: "s-hana", courseId: "c-dsa", enrolledDaysAgo: 33, completedLessons: 10 },
  { studentId: "s-jonas", courseId: "c-dsa", enrolledDaysAgo: 30, completedLessons: 5 },
  { studentId: "s-meilin", courseId: "c-dsa", enrolledDaysAgo: 35, completedLessons: 9 },
  { studentId: "s-rafael", courseId: "c-dsa", enrolledDaysAgo: 28, completedLessons: 4 },
  { studentId: "s-tess", courseId: "c-dsa", enrolledDaysAgo: 21, completedLessons: 2 },

  { studentId: "s-dmitri", courseId: "c-os", enrolledDaysAgo: 24, completedLessons: 7 },
  { studentId: "s-jonas", courseId: "c-os", enrolledDaysAgo: 24, completedLessons: 4 },
  { studentId: "s-meilin", courseId: "c-os", enrolledDaysAgo: 23, completedLessons: 6 },
  { studentId: "s-yusuf", courseId: "c-os", enrolledDaysAgo: 22, completedLessons: 5 },
  { studentId: "s-bea", courseId: "c-os", enrolledDaysAgo: 20, completedLessons: 3 },
];

export const seedAssignments: {
  id: string;
  courseId: string;
  title: string;
  brief: string;
  dueInDays: number;
  points: number;
}[] = [
  {
    id: "a-dsa-1",
    courseId: "c-dsa",
    title: "Problem set 1: complexity analysis",
    brief:
      "Give tight bounds for the eight code fragments in the handout and justify each answer in two or three sentences.",
    dueInDays: -21,
    points: 100,
  },
  {
    id: "a-dsa-2",
    courseId: "c-dsa",
    title: "Lab: implement a hash map",
    brief:
      "Implement an open-addressing hash map with resizing. Include tests for collisions and deletion, and a short note on your choice of probe sequence.",
    dueInDays: -2,
    points: 100,
  },
  {
    id: "a-dsa-3",
    courseId: "c-dsa",
    title: "Lab: route planner",
    brief:
      "Using the provided road graph, implement Dijkstra's algorithm with a binary heap and report the shortest route between the listed pairs.",
    dueInDays: 5,
    points: 100,
  },
  {
    id: "a-dsa-4",
    courseId: "c-dsa",
    title: "Problem set 2: dynamic programming",
    brief:
      "Solve the five problems in the handout. For each, state the subproblem, the recurrence and the running time.",
    dueInDays: 19,
    points: 50,
  },
  {
    id: "a-os-1",
    courseId: "c-os",
    title: "Lab: build a shell",
    brief:
      "Write a shell in C that supports pipelines, redirection and background jobs. Submit your repository link and a description of how you handle SIGINT.",
    dueInDays: -4,
    points: 100,
  },
  {
    id: "a-os-2",
    courseId: "c-os",
    title: "Lab: scheduler simulation",
    brief:
      "Simulate round-robin and multi-level feedback queue scheduling on the supplied workloads and compare turnaround and response times.",
    dueInDays: 8,
    points: 100,
  },
  {
    id: "a-os-3",
    courseId: "c-os",
    title: "Report: page replacement policies",
    brief:
      "Measure FIFO, LRU and clock on the three traces and write a two-page report explaining the differences you observe.",
    dueInDays: 22,
    points: 50,
  },
  {
    id: "a-fs-1",
    courseId: "c-fullstack",
    title: "Stage 1: JSON API for notes",
    brief:
      "Implement create, read, update and delete endpoints for notes with input validation and correct status codes. Include an API description.",
    dueInDays: -1,
    points: 100,
  },
  {
    id: "a-fs-2",
    courseId: "c-fullstack",
    title: "Stage 2: persistence",
    brief:
      "Replace the in-memory store with PostgreSQL. Submit your migration files and explain one indexing decision.",
    dueInDays: 10,
    points: 100,
  },
  {
    id: "a-sql-1",
    courseId: "c-sql",
    title: "Query set: joins and aggregates",
    brief: "Answer the twelve questions about the library dataset with a single query each.",
    dueInDays: -52,
    points: 100,
  },
  {
    id: "a-sql-2",
    courseId: "c-sql",
    title: "Case study: schema design",
    brief:
      "Design a schema for the clinic booking brief. Submit the DDL and a paragraph on each normalisation trade-off you made.",
    dueInDays: -30,
    points: 100,
  },
];

export const seedSubmissions: {
  id: string;
  assignmentId: string;
  studentId: string;
  content: string;
  submittedDaysAgo: number;
  grade?: number;
  feedback?: string;
}[] = [
  {
    id: "sub-1",
    assignmentId: "a-dsa-1",
    studentId: "s-sam",
    content:
      "Answers attached in order. For fragment 6 I argued O(n log n) because the inner loop halves j each iteration.",
    submittedDaysAgo: 22,
    grade: 88,
    feedback:
      "Clear reasoning throughout. Fragment 7 is O(n), not O(n log n): the inner loop's total work is bounded by a geometric series. Revisit the amortised argument from week 2.",
  },
  {
    id: "sub-2",
    assignmentId: "a-dsa-2",
    studentId: "s-sam",
    content:
      "Repository: git.csacademy.example/sam.avery/hashmap. Linear probing with tombstones; resize at load factor 0.7. All 24 tests pass.",
    submittedDaysAgo: 3,
  },
  {
    id: "sub-3",
    assignmentId: "a-sql-1",
    studentId: "s-sam",
    content: "All twelve queries in queries.sql, one per question, with comments.",
    submittedDaysAgo: 54,
    grade: 92,
    feedback: "Excellent. Q9 works but a window function would avoid the correlated subquery.",
  },
  {
    id: "sub-4",
    assignmentId: "a-sql-2",
    studentId: "s-sam",
    content: "DDL and write-up attached. I kept appointment status denormalised for reporting.",
    submittedDaysAgo: 31,
    grade: 85,
    feedback:
      "A sound design. The denormalised status is defensible, but say how you would keep it consistent.",
  },
  {
    id: "sub-5",
    assignmentId: "a-dsa-1",
    studentId: "s-bea",
    content: "Solutions attached as a PDF.",
    submittedDaysAgo: 21,
    grade: 76,
    feedback: "Good on the iterative fragments. The recursive ones need a recurrence, not an intuition.",
  },
  {
    id: "sub-6",
    assignmentId: "a-dsa-1",
    studentId: "s-dmitri",
    content: "Solutions with recurrences for fragments 5 to 8.",
    submittedDaysAgo: 24,
    grade: 94,
    feedback: "Very thorough.",
  },
  {
    id: "sub-7",
    assignmentId: "a-dsa-1",
    studentId: "s-hana",
    content: "Answers and justifications attached.",
    submittedDaysAgo: 22,
    grade: 81,
    feedback: "Mostly right. Watch the difference between O and Theta when the question asks for a tight bound.",
  },
  {
    id: "sub-8",
    assignmentId: "a-dsa-1",
    studentId: "s-jonas",
    content: "Completed fragments 1 to 6; ran out of time on 7 and 8.",
    submittedDaysAgo: 21,
    grade: 67,
    feedback: "What you submitted is correct. Come to office hours and we will go through the last two.",
  },
  {
    id: "sub-9",
    assignmentId: "a-dsa-2",
    studentId: "s-bea",
    content:
      "Quadratic probing, table size kept at a power of two. Deletion uses tombstones. Notes in README.",
    submittedDaysAgo: 2,
  },
  {
    id: "sub-10",
    assignmentId: "a-dsa-2",
    studentId: "s-dmitri",
    content:
      "Robin Hood hashing with backward-shift deletion, so no tombstones are needed. Benchmarks included.",
    submittedDaysAgo: 4,
  },
  {
    id: "sub-11",
    assignmentId: "a-dsa-2",
    studentId: "s-hana",
    content: "Linear probing with lazy deletion and resize at 0.75. Test suite attached.",
    submittedDaysAgo: 5,
    grade: 90,
    feedback: "Clean implementation and good tests. Consider what happens to probe lengths as tombstones accumulate.",
  },
  {
    id: "sub-12",
    assignmentId: "a-dsa-2",
    studentId: "s-meilin",
    content: "Double hashing. I was not sure how to test the resize path, so there is a note about that.",
    submittedDaysAgo: 2,
  },
  {
    id: "sub-13",
    assignmentId: "a-dsa-3",
    studentId: "s-dmitri",
    content: "Early submission. Routes for all ten pairs in routes.txt; heap implemented from scratch.",
    submittedDaysAgo: 1,
  },
  {
    id: "sub-14",
    assignmentId: "a-os-1",
    studentId: "s-dmitri",
    content: "Shell supports pipelines of any length, redirection and job control with fg and bg.",
    submittedDaysAgo: 6,
    grade: 91,
    feedback: "Solid. You leak a file descriptor in the parent when a pipeline has more than two stages.",
  },
  {
    id: "sub-15",
    assignmentId: "a-os-1",
    studentId: "s-jonas",
    content: "Pipelines and redirection work. Background jobs are started but never reaped.",
    submittedDaysAgo: 4,
  },
  {
    id: "sub-16",
    assignmentId: "a-os-1",
    studentId: "s-meilin",
    content: "All required features. SIGINT is forwarded to the foreground process group.",
    submittedDaysAgo: 5,
    grade: 78,
    feedback: "Works, but the parser fails on quoted arguments containing a pipe character.",
  },
  {
    id: "sub-17",
    assignmentId: "a-os-1",
    studentId: "s-yusuf",
    content: "Repository link in the README. I added command history as an extra.",
    submittedDaysAgo: 4,
  },
];

export const seedSessions: {
  id: string;
  courseId: string;
  title: string;
  inDays: number;
  hourUtc: number;
  minutes: number;
}[] = [
  { id: "ses-1", courseId: "c-dsa", title: "Lecture: shortest paths", inDays: 1, hourUtc: 15, minutes: 75 },
  { id: "ses-2", courseId: "c-dsa", title: "Problem session: graph traversal", inDays: 3, hourUtc: 15, minutes: 60 },
  { id: "ses-3", courseId: "c-dsa", title: "Lecture: minimum spanning trees", inDays: 8, hourUtc: 15, minutes: 75 },
  { id: "ses-4", courseId: "c-os", title: "Lecture: multi-level feedback queues", inDays: 2, hourUtc: 13, minutes: 90 },
  { id: "ses-5", courseId: "c-os", title: "Lab hours: scheduler simulation", inDays: 6, hourUtc: 13, minutes: 120 },
  { id: "ses-6", courseId: "c-fullstack", title: "Code review: stage 1 APIs", inDays: 2, hourUtc: 17, minutes: 60 },
  { id: "ses-7", courseId: "c-fullstack", title: "Workshop: migrations", inDays: 9, hourUtc: 17, minutes: 90 },
];

export const seedWebinars: {
  id: string;
  title: string;
  description: string;
  inDays: number;
  hourUtc: number;
  minutes: number;
  hostId: string;
  track: Track;
}[] = [
  {
    id: "w-1",
    title: "Reading a query plan",
    description:
      "A live walk through EXPLAIN ANALYZE output on a slow reporting query, and the two indexes that fix it.",
    inDays: 4,
    hourUtc: 16,
    minutes: 60,
    hostId: "t-lucia",
    track: "Systems",
  },
  {
    id: "w-2",
    title: "How to study algorithms without memorising them",
    description:
      "A practical session on working problems from first principles, with three worked examples.",
    inDays: 7,
    hourUtc: 15,
    minutes: 45,
    hostId: "t-mara",
    track: "Foundations",
  },
  {
    id: "w-3",
    title: "Threat modelling a small web app",
    description:
      "We take a typical three-tier application and build its threat model together in under an hour.",
    inDays: 13,
    hourUtc: 17,
    minutes: 60,
    hostId: "t-tobias",
    track: "Security",
  },
  {
    id: "w-4",
    title: "Baselines first: evaluating a model honestly",
    description:
      "Why the first model you train should be embarrassingly simple, and how to tell whether the complicated one earned its keep.",
    inDays: 20,
    hourUtc: 16,
    minutes: 60,
    hostId: "t-priya",
    track: "Data & ML",
  },
];
