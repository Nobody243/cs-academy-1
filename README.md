# CS Academy

A course platform for a fictional computer science school: a public catalogue, a student portal and a teacher portal, built with Next.js, shadcn/ui and Supabase.

**Live demo:** https://cs-academy-sepia.vercel.app

> **Portfolio project.** CS Academy is not a real school. Every course, instructor, student, grade and date in the app is fictional sample data.

## What it does

**Public site**

- Home page, course catalogue with search and filters (track, level, duration), course detail pages with syllabus and instructor, instructors, about and contact pages
- Statically rendered and revalidated hourly; light and dark themes; responsive

**Student portal** (`/student`)

- Overview: continue learning, progress, work due, upcoming sessions
- My courses with progress, and a lesson-by-lesson course view with completion tracking
- Assignments: submit or update work, see status (to do, overdue, submitted, graded)
- Grades with written feedback, schedule (sessions, webinars, deadlines), profile settings

**Teacher portal** (`/teacher`)

- Overview: students, active courses, submissions waiting for a grade
- My courses: create and edit courses with validated forms, publish or keep as draft
- Course roster with per-student progress and average grade
- Assignments, and a grading queue for marking with written feedback
- Schedule live sessions, profile settings

Both portals share one app shell (sidebar, top bar, mobile drawer) and are guarded by role: a student cannot open `/teacher` and vice versa.

## Screenshots

| Home | Catalogue |
| --- | --- |
| ![Home](docs/screenshots/home.jpg) | ![Course catalogue](docs/screenshots/courses.jpg) |

| Course page | Teacher portal |
| --- | --- |
| ![Course detail](docs/screenshots/course.jpg) | ![Teacher portal overview](docs/screenshots/teacher.jpg) |

| Intro | Student portal |
| --- | --- |
| ![Opening animation: the name decoded from scrambled characters](docs/screenshots/intro.jpg) | ![Student portal overview](docs/screenshots/student.jpg) |

## Tech stack

| Area      | Choice                                                            |
| --------- | ----------------------------------------------------------------- |
| Framework | Next.js 15 (App Router), React 19, TypeScript                     |
| UI        | Tailwind CSS 3, shadcn/ui (Radix primitives), lucide-react        |
| Data      | Supabase (Postgres, Auth, row level security) via `@supabase/ssr` |
| Client    | TanStack Query, React Hook Form, Zod                              |
| Motion    | Motion (illustrated multi-layer parallax hero, reveals), Lenis smooth scrolling       |
| Fonts     | Archivo (variable width), IBM Plex Mono                           |
| Images    | Unsplash photographs, stored in `public/images`                   |

## Demo mode

If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not set, the app runs entirely on built-in sample data. Nothing needs to be configured.

To try each role, open **Sign in** and choose:

- **Continue as demo student** — signs you in as the sample student (three enrolled courses, work to submit, grades to read)
- **Continue as demo teacher** — signs you in as the sample teacher (two courses, a roster, a grading queue)

How it works:

- The choice is stored in an HTTP-only cookie, `csa_demo_session`, with the value `student` or `teacher`. There are no credentials. The cookie is ignored when Supabase is configured.
- Changes you make (submitting work, grading, creating a course, marking lessons complete, editing your profile) are saved to `localStorage` in your browser and never sent to a server. They expire after a week, or you can reset them from **Settings**.
- Because that state is per browser, you can submit an assignment as the student, exit, sign in as the teacher and grade it, then switch back to read the feedback.
- Courses created in demo mode appear in the teacher portal only; the public catalogue is rendered on the server from the original sample data.

## Running locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. With no environment variables the app starts in demo mode.

Other scripts:

```bash
npm run build       # production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run type-check  # tsc --noEmit
```

## Environment variables

Copy `.env.example` to `.env.local`. All variables are optional.

| Variable                        | Purpose                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL. Leave unset for demo mode.               |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (publishable) key. Leave unset for demo mode.    |
| `NEXT_PUBLIC_SITE_URL`          | Public URL for metadata and the sitemap. Detected on Vercel.   |

The app never uses a service-role key. All database access goes through the anon key and the signed-in user's session, and is authorised by row level security.

## Using Supabase

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates the tables, triggers and row level security policies.
3. Set the two Supabase variables in `.env.local` and restart.
4. Sign up through `/auth/signup`. New accounts are always students; promote a teacher with SQL.

Details, including how roles and policies work and how to add content, are in [`docs/supabase.md`](docs/supabase.md).

Note: the Supabase path is implemented against the schema in this repository but has had less testing than demo mode, which is what the live deployment uses.

## Project structure

```
src/
  app/
    (site)/          public pages: home, courses, instructors, about, contact
    (auth)/auth/     sign in, sign up
    student/         student portal routes
    teacher/         teacher portal routes
    api/session/     who is signed in (for static public pages)
    auth/callback/   Supabase email confirmation
  components/
    ui/              shadcn/ui primitives
    site/            public site components
    portal/          shared portal shell, states, schedule, settings
    student/         student portal screens
    teacher/         teacher portal screens
    auth/            sign-in components
  data/              sample data (people, courses, coursework) and site copy
  hooks/             session and portal data hooks
  lib/
    data/            the data layer (see below)
    auth/            session resolution, role guard, demo session, server actions
    supabase/        browser and server clients
  middleware.ts      keeps signed-out visitors out of the portals
supabase/schema.sql  database schema and RLS policies
```

### Data layer

All reads and writes go through one interface, `DataSource` (`src/lib/data/types.ts`), which has two implementations:

- `demo-source.ts` — the sample data in `src/data`, plus the visitor's changes
- `supabase-source.ts` — the same operations as Supabase queries

`src/lib/data/server.ts` and `src/lib/data/browser.ts` pick the implementation based on whether Supabase is configured. Pages and components only ever call the interface, so there are no demo-mode branches in the UI.

## Deploying

The project deploys to Vercel with no configuration. Leave the Supabase variables unset for a demo deployment, or add them in the Vercel project settings to use a real database.
