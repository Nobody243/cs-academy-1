import type { Track } from "@/lib/data/types";

/**
 * Photography for the public site. Files live in /public/images and come from
 * Unsplash (unsplash.com/license). They are matched by course slug and by
 * person name, so nothing about them has to be stored in the database.
 */

const courseImages: Record<string, string> = {
  "programming-with-python": "/images/courses/python.jpg",
  "data-structures-and-algorithms": "/images/courses/algorithms.jpg",
  "frontend-engineering-with-react": "/images/courses/react.jpg",
  "full-stack-web-development": "/images/courses/fullstack.jpg",
  "databases-and-sql": "/images/courses/databases.jpg",
  "operating-systems": "/images/courses/os.jpg",
  "distributed-systems": "/images/courses/distributed.jpg",
  "machine-learning-foundations": "/images/courses/ml.jpg",
  "applied-security": "/images/courses/security.jpg",
};

export const trackImages: Record<Track, string> = {
  Foundations: "/images/courses/algorithms.jpg",
  "Web Engineering": "/images/courses/react.jpg",
  Systems: "/images/courses/os.jpg",
  "Data & ML": "/images/courses/ml.jpg",
  Security: "/images/courses/security.jpg",
};

/** A course created in the teacher portal has no photo, so it gets its track's. */
export function courseImage(course: { slug: string; track: Track }): string {
  return courseImages[course.slug] ?? trackImages[course.track];
}

const personPhotos: Record<string, { src: string; position?: string }> = {
  "Mara Lindqvist": { src: "/images/people/mara.jpg", position: "50% 30%" },
  "Idris Calloway": { src: "/images/people/idris.jpg", position: "50% 25%" },
  "Priya Nandakumar": { src: "/images/people/priya.jpg", position: "50% 30%" },
  "Tobias Reinholt": { src: "/images/people/tobias.jpg", position: "50% 25%" },
  "Lucia Ferreyra": { src: "/images/people/lucia.jpg", position: "50% 20%" },
  "Kenji Morioka": { src: "/images/people/kenji.jpg", position: "50% 25%" },
};

export function personPhoto(name: string) {
  return personPhotos[name] ?? null;
}

export const scenes = {
  students: "/images/scenes/students.jpg",
  group: "/images/scenes/group.jpg",
  library: "/images/scenes/library.jpg",
  writing: "/images/scenes/writing.jpg",
  notes: "/images/scenes/notes.jpg",
  hall: "/images/scenes/hall.jpg",
  desk: "/images/scenes/desk.jpg",
  seminar: "/images/scenes/seminar.jpg",
} as const;
