"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  ListChecks,
  Loader2,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmptyState, QueryBoundary } from "@/components/portal/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useCoursePlayer, usePortalMutation } from "@/hooks/use-portal-data";
import { flattenLessons, percent } from "@/lib/data/helpers";
import type { CoursePlayer as PlayerData, LessonKind } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const kinds: Record<LessonKind, { icon: typeof PlayCircle; label: string; note: string }> = {
  video: {
    icon: PlayCircle,
    label: "Video lesson",
    note: "The lecture video would play here.",
  },
  reading: {
    icon: FileText,
    label: "Reading",
    note: "The reading for this lesson would be shown here.",
  },
  lab: {
    icon: FlaskConical,
    label: "Lab",
    note: "The lab handout and starter code would be linked here.",
  },
  quiz: {
    icon: ListChecks,
    label: "Quiz",
    note: "The checkpoint questions would appear here.",
  },
};

function Player({ data }: { data: PlayerData }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { course } = data;
  const lessons = flattenLessons(course.modules);
  const done = new Set(data.completedLessonIds);

  const toggle = usePortalMutation<{ lessonId: string; done: boolean }>((d, id, input) =>
    d.setLessonComplete(id, input.lessonId, input.done),
  );

  if (lessons.length === 0) {
    return (
      <EmptyState
        title="No lessons yet"
        description="The instructor has not published the syllabus for this course."
      />
    );
  }

  const requested = params.get("lesson");
  const index = Math.max(
    0,
    lessons.findIndex((l) =>
      requested ? l.id === requested : !done.has(l.id),
    ),
  );
  const lesson = lessons[index];
  const kind = kinds[lesson.kind];
  const isDone = done.has(lesson.id);
  const next = lessons[index + 1];
  const previous = lessons[index - 1];
  const progress = percent(done.size, lessons.length);

  const go = (lessonId: string) =>
    router.replace(`${pathname}?lesson=${lessonId}`, { scroll: false });

  const complete = () =>
    toggle.mutate(
      { lessonId: lesson.id, done: !isDone },
      { onSuccess: () => !isDone && next && go(next.id) },
    );

  return (
    <>
      <div className="mb-6">
        <Link
          href="/student/courses"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden className="size-3" />
          My courses
        </Link>
        <p className="mt-4 font-mono text-xs text-primary">{course.code}</p>
        <h1 className="display mt-1 text-4xl sm:text-5xl">{course.title}</h1>
        <div className="mt-4 flex max-w-md items-center gap-3">
          <Progress value={progress} className="h-1.5" aria-label="Course progress" />
          <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
            {done.size}/{lessons.length} · {progress}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0">
          <div className="bg-grid grid aspect-video place-items-center rounded-lg border bg-card">
            <div className="max-w-xs px-6 text-center">
              <kind.icon aria-hidden className="mx-auto size-10 text-primary" />
              <p className="mt-4 text-sm font-medium">{kind.note}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                Placeholder: the sample data has no lesson media.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="rounded-sm font-mono font-normal">
                  {kind.label}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  Lesson {index + 1} of {lessons.length} · {lesson.minutes} min
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl leading-tight">{lesson.title}</h2>
            </div>
            <Button
              onClick={complete}
              variant={isDone ? "outline" : "default"}
              disabled={toggle.isPending}
            >
              {toggle.isPending ? (
                <Loader2 aria-hidden className="animate-spin" />
              ) : (
                <Check aria-hidden />
              )}
              {isDone ? "Mark as not done" : "Mark complete"}
            </Button>
          </div>

          <div className="mt-8 flex justify-between gap-3 border-t pt-5">
            <Button variant="ghost" disabled={!previous} onClick={() => previous && go(previous.id)}>
              <ArrowLeft aria-hidden />
              Previous
            </Button>
            <Button variant="ghost" disabled={!next} onClick={() => next && go(next.id)}>
              Next
              <ArrowRight aria-hidden />
            </Button>
          </div>
        </article>

        <Card className="shadow-none lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto">
          <CardContent className="p-0">
            <nav aria-label="Lessons">
              {course.modules.map((module, mi) => (
                <section key={module.title} className="border-b last:border-b-0">
                  <h3 className="flex items-baseline gap-3 bg-muted/50 px-4 py-2.5 text-sm font-medium">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(mi + 1).padStart(2, "0")}
                    </span>
                    {module.title}
                  </h3>
                  <ul>
                    {module.lessons.map((item) => {
                      const current = item.id === lesson.id;
                      const complete = done.has(item.id);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => go(item.id)}
                            aria-current={current ? "true" : undefined}
                            className={cn(
                              "flex w-full items-start gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none",
                              current && "bg-accent font-medium shadow-[inset_2px_0_0_hsl(var(--primary))]",
                            )}
                          >
                            {complete ? (
                              <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
                            ) : (
                              <Circle aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" />
                            )}
                            <span className="flex-1">{item.title}</span>
                            <span className="sr-only">{complete ? "(completed)" : "(not completed)"}</span>
                            <span className="font-mono text-xs text-muted-foreground">
                              {item.minutes}m
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </nav>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export function CoursePlayer({ slug }: { slug: string }) {
  const player = useCoursePlayer(slug);

  return (
    <QueryBoundary
      query={player}
      skeleton={
        <div className="space-y-6" aria-busy="true" aria-label="Loading course">
          <Skeleton className="h-24 w-2/3" />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Skeleton className="aspect-video w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      }
    >
      {(data) =>
        data ? (
          <Player data={data} />
        ) : (
          <EmptyState
            title="You are not enrolled in this course"
            description="Enrol from the course page to open its lessons."
          >
            <div className="flex gap-3">
              <Button asChild>
                <Link href={`/courses/${slug}`}>View course page</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/student/courses">My courses</Link>
              </Button>
            </div>
          </EmptyState>
        )
      }
    </QueryBoundary>
  );
}
