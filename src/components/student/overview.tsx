"use client";

import { ArrowRight, BookOpen, ClipboardList, GraduationCap, ListChecks } from "lucide-react";
import Link from "next/link";
import { usePortalUser } from "@/components/portal/portal-context";
import { ScheduleList } from "@/components/portal/schedule-list";
import {
  EmptyState,
  ErrorState,
  ListSkeleton,
  PageHeading,
  QueryBoundary,
  StatCard,
} from "@/components/portal/states";
import { StatusBadge } from "@/components/portal/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useEnrolledCourses,
  useStudentAssignments,
  useStudentSchedule,
} from "@/hooks/use-portal-data";
import { average, percent } from "@/lib/data/helpers";
import { formatDate, relativeDay } from "@/lib/format";

export function StudentOverview() {
  const user = usePortalUser();
  const courses = useEnrolledCourses();
  const assignments = useStudentAssignments();
  const schedule = useStudentSchedule();

  const enrolled = courses.data ?? [];
  const work = assignments.data ?? [];
  const active = enrolled.filter((c) => c.progress < 100);
  const resume = [...active].sort((a, b) => b.progress - a.progress)[0];
  const open = work.filter((w) => w.status === "todo" || w.status === "overdue");
  const grades = work.flatMap((w) =>
    w.submission?.grade != null ? [percent(w.submission.grade, w.assignment.points)] : [],
  );
  const avg = average(grades);
  const statsLoading = courses.isPending || assignments.isPending;

  return (
    <>
      <PageHeading
        title={`Hello, ${user.name.split(" ")[0]}.`}
        description="Here is where things stand this week."
      />

      {courses.isError || assignments.isError ? (
        <ErrorState
          error={courses.error ?? assignments.error}
          onRetry={() => {
            void courses.refetch();
            void assignments.refetch();
          }}
        />
      ) : statsLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard
            label="Active courses"
            value={active.length}
            hint={`${enrolled.length - active.length} completed`}
            icon={BookOpen}
          />
          <StatCard
            label="Lessons done"
            value={enrolled.reduce((n, c) => n + c.completedLessons, 0)}
            hint={`of ${enrolled.reduce((n, c) => n + c.course.lessonCount, 0)} enrolled`}
            icon={ListChecks}
          />
          <StatCard
            label="Work due"
            value={open.length}
            hint={`${open.filter((w) => w.status === "overdue").length} overdue`}
            icon={ClipboardList}
          />
          <StatCard
            label="Average grade"
            value={avg === null ? "–" : `${avg}%`}
            hint={`${grades.length} graded`}
            icon={GraduationCap}
          />
        </div>
      )}

      <section aria-labelledby="continue-heading" className="mt-10">
        <h2 id="continue-heading" className="eyebrow mb-3">
          Continue learning
        </h2>
        <QueryBoundary query={courses} skeleton={<Skeleton className="h-40 w-full" />}>
          {() =>
            resume ? (
              <Card className="shadow-none">
                <CardContent className="grid items-center gap-6 p-6 md:grid-cols-[1fr_auto]">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-primary">{resume.course.code}</p>
                    <h3 className="mt-1 font-display text-3xl leading-tight">
                      {resume.course.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Next lesson:{" "}
                      <span className="text-foreground">
                        {resume.nextLesson?.title ?? "All lessons complete"}
                      </span>
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <Progress
                        value={resume.progress}
                        className="h-1.5 max-w-sm"
                        aria-label={`${resume.course.title} progress`}
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        {resume.completedLessons}/{resume.course.lessonCount} · {resume.progress}%
                      </span>
                    </div>
                  </div>
                  <Button asChild size="lg">
                    <Link
                      href={`/student/courses/${resume.course.slug}${
                        resume.nextLesson ? `?lesson=${resume.nextLesson.id}` : ""
                      }`}
                    >
                      Resume
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <EmptyState
                icon={BookOpen}
                title={enrolled.length > 0 ? "You are all caught up" : "No courses yet"}
                description={
                  enrolled.length > 0
                    ? "Every lesson in your courses is complete. Pick something new from the catalogue."
                    : "Enrol in a course to start learning."
                }
              >
                <Button asChild variant="outline">
                  <Link href="/courses">Browse the catalogue</Link>
                </Button>
              </EmptyState>
            )
          }
        </QueryBoundary>
      </section>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:gap-8">
        <Card className="shadow-none">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Due next</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/student/assignments">All assignments</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <QueryBoundary query={assignments} skeleton={<ListSkeleton rows={3} />}>
              {() =>
                open.length === 0 ? (
                  <EmptyState title="Nothing due" description="You have no outstanding work." />
                ) : (
                  <ul className="divide-y">
                    {open.slice(0, 4).map(({ assignment, status }) => (
                      <li key={assignment.id} className="flex items-center gap-3 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{assignment.title}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {assignment.courseTitle} · due {formatDate(assignment.dueAt)} (
                            {relativeDay(assignment.dueAt)})
                          </p>
                        </div>
                        <StatusBadge status={status} />
                      </li>
                    ))}
                  </ul>
                )
              }
            </QueryBoundary>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Coming up</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/student/schedule">Full schedule</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <QueryBoundary query={schedule} skeleton={<ListSkeleton rows={3} />}>
              {(events) => (
                <ScheduleList
                  events={events.filter((e) => e.kind !== "deadline")}
                  limit={4}
                  emptyText="No sessions or webinars are coming up."
                />
              )}
            </QueryBoundary>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
