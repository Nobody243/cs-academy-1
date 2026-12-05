import type { Track } from "@/lib/data/types";

/** Copy for the public site. Kept apart from the pages so it is easy to edit. */

export const site = {
  name: "CS Academy",
  tagline: "Computer science, taught properly.",
  description:
    "A demo course platform for a fictional computer science school, with a public catalogue, a student portal and a teacher portal.",
  demoNotice:
    "Portfolio project. CS Academy is not a real school; all courses, people and figures are fictional sample data.",
};

export const tracks: { name: Track; blurb: string; path: string }[] = [
  {
    name: "Foundations",
    blurb: "Programming, data structures and the analysis that underpins everything else.",
    path: "CS 101 → CS 201",
  },
  {
    name: "Web Engineering",
    blurb: "From semantic HTML to a deployed, authenticated full-stack application.",
    path: "WEB 110 → WEB 240",
  },
  {
    name: "Systems",
    blurb: "Databases, operating systems and what happens when one machine becomes many.",
    path: "SYS 120 → SYS 310 → SYS 420",
  },
  {
    name: "Data & ML",
    blurb: "Statistics-first machine learning with honest evaluation.",
    path: "DATA 230",
  },
  {
    name: "Security",
    blurb: "Find, exploit and fix real vulnerability classes in a sandbox.",
    path: "SEC 250",
  },
];

export const howItWorks = [
  {
    title: "Pick a course",
    body: "Each course states its prerequisites, weekly workload and what you will be able to do at the end. No surprises in week three.",
  },
  {
    title: "Learn in short units",
    body: "Lessons are twenty to thirty minutes. Every module ends in a lab or problem session where you apply what you just covered.",
  },
  {
    title: "Submit real work",
    body: "Assignments are programs, reports and problem sets, submitted through the student portal with a clear due date.",
  },
  {
    title: "Get written feedback",
    body: "Instructors grade from a queue in the teacher portal and return a mark with comments you can act on.",
  },
];

export const faqs = [
  {
    q: "Is CS Academy a real school?",
    a: "No. This site is a portfolio project that demonstrates a course platform. The courses, instructors, students and schedules are fictional sample data, and nobody can actually enrol or pay for anything.",
  },
  {
    q: "How do I look around the portals?",
    a: "Go to Sign in and choose “Continue as demo student” or “Continue as demo teacher”. No account or password is needed. You can switch roles at any time by signing out.",
  },
  {
    q: "Will my changes be saved?",
    a: "In demo mode, actions such as submitting an assignment, grading a submission or creating a course are stored in your browser only. They are never sent to a server, and you can reset them from Settings.",
  },
  {
    q: "What can a student do?",
    a: "Follow enrolled courses lesson by lesson, track progress, submit assignments, read feedback and grades, and see upcoming sessions and deadlines.",
  },
  {
    q: "What can a teacher do?",
    a: "Create and edit courses, review the roster for each course, set assignments, grade submissions with written feedback, and schedule live sessions.",
  },
  {
    q: "Can it run against a real database?",
    a: "Yes. With Supabase environment variables set, the same interface reads and writes a Postgres database protected by row level security, with email and password sign-in.",
  },
];

export const principles = [
  {
    title: "Build it yourself first",
    body: "You implement the hash map before you import one. Libraries make more sense when you know what they are saving you from.",
  },
  {
    title: "Small units, frequent practice",
    body: "Short lessons followed by a lab beat a three-hour lecture. Every module ends with something you have made.",
  },
  {
    title: "Feedback you can act on",
    body: "A grade without a comment is not much use. Every marked submission comes back with written notes.",
  },
  {
    title: "Honest about workload",
    body: "Each course lists the hours per week it really takes, so you can plan around the rest of your life.",
  },
];
