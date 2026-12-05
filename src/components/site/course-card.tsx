import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { courseImage } from "@/data/media";
import type { Course } from "@/lib/data/types";
import { InitialsAvatar } from "./initials-avatar";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-[border-color,box-shadow,transform] duration-500 focus-within:border-foreground/40 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-[0_24px_48px_-28px_hsl(var(--foreground)/0.45)]">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-muted lg:aspect-auto lg:h-[46%]">
        <Image
          src={courseImage(course)}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 90vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 font-mono text-[11px] font-medium uppercase tracking-wider">
          <span className="rounded-full bg-highlight px-2.5 py-1 text-highlight-foreground">
            {course.code}
          </span>
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-foreground backdrop-blur">
            {course.level}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">
          {course.track} · {course.weeks} weeks · {course.hoursPerWeek} h/week
        </p>
        <h3 className="font-display mt-3 text-[1.75rem] leading-[1.02] sm:text-3xl">
          <Link
            href={`/courses/${course.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {course.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {course.summary}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <InitialsAvatar name={course.instructorName} className="size-8" />
            <span className="truncate text-sm">
              <span className="text-muted-foreground">with </span>
              {course.instructorName}
            </span>
          </div>
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </article>
  );
}
