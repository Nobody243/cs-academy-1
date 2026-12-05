import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Course } from "@/lib/data/types";
import { InitialsAvatar } from "./initials-avatar";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden shadow-none transition-colors focus-within:border-foreground/50 hover:border-foreground/50">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-focus-within:scale-x-100 group-hover:scale-x-100"
      />
      <CardHeader className="space-y-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-primary">{course.code}</span>
          <span className="eyebrow">{course.track}</span>
        </div>
        <h3 className="font-serif text-[1.7rem] leading-[1.1] tracking-tight">
          <Link
            href={`/courses/${course.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {course.title}
          </Link>
        </h3>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{course.summary}</p>
        <dl className="grid grid-cols-3 border-y font-mono text-xs">
          <div className="py-2.5">
            <dt className="text-muted-foreground">Level</dt>
            <dd className="mt-0.5">{course.level}</dd>
          </div>
          <div className="border-x px-3 py-2.5">
            <dt className="text-muted-foreground">Length</dt>
            <dd className="mt-0.5">{course.weeks} weeks</dd>
          </div>
          <div className="py-2.5 pl-3">
            <dt className="text-muted-foreground">Effort</dt>
            <dd className="mt-0.5">{course.hoursPerWeek} h/week</dd>
          </div>
        </dl>
        <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
          {course.topics.slice(0, 4).map((topic) => (
            <li key={topic}>
              <Badge variant="secondary" className="rounded-sm font-mono font-normal">
                {topic}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <InitialsAvatar name={course.instructorName} className="size-7" />
          <span className="truncate text-sm">{course.instructorName}</span>
        </div>
        <ArrowUpRight
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        />
      </CardFooter>
    </Card>
  );
}
