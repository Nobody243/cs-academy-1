"use client";

import { BookOpen, ClipboardCheck, Users } from "lucide-react";
import Link from "next/link";
import { usePortalUser } from "@/components/portal/portal-context";
import { ScheduleList } from "@/components/portal/schedule-list";
import {
  EmptyState,
  ListSkeleton,
  PageHeading,
  QueryBoundary,
  StatCard,
} from "@/components/portal/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useTeacherCourses,
  useTeacherSchedule,
  useTeacherSubmissions,
} from "@/hooks/use-portal-data";
import { relativeDay } from "@/lib/format";

export function TeacherOverview() {
  const user = usePortalUser();
  const courses = useTeacherCourses();
  const submissions = useTeacherSubmissions();
  const schedule = useTeacherSchedule();

  return (
    <>
      <PageHeading
        title={`Hello, ${user.name.split(" ")[0]}.`}
        description="Your courses, students and marking at a glance."
      >
        <Button asChild>
          <Link href="/teacher/courses/new">New course</Link>
        </Button>
      </PageHeading>

      <QueryBoundary
        query={courses}
        skeleton={
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        }
      >
        {(items) => (
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            <StatCard
              label="Students"
              value={items.reduce((n, c) => n + c.studentCount, 0)}
              hint="enrolments across your courses"
              icon={Users}
            />
            <StatCard
              label="Active courses"
              value={items.filter((c) => c.course.published).length}
              hint={`${items.filter((c) => !c.course.published).length} in draft`}
              icon={BookOpen}
            />
            <StatCard
              label="Pending submissions"
              value={items.reduce((n, c) => n + c.pendingSubmissions, 0)}
              hint="waiting for a grade"
              icon={ClipboardCheck}
            />
          </div>
        )}
      </QueryBoundary>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:gap-8">
        <Card className="shadow-none">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Needs grading</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/teacher/grading">Open queue</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <QueryBoundary query={submissions} skeleton={<ListSkeleton rows={4} />}>
              {(items) => {
                const pending = items.filter((s) => s.submission.grade === null);
                return pending.length === 0 ? (
                  <EmptyState
                    icon={ClipboardCheck}
                    title="Queue is empty"
                    description="Every submission has been graded."
                  />
                ) : (
                  <ul className="divide-y">
                    {pending.slice(0, 5).map(({ submission, assignment, studentName }) => (
                      <li key={submission.id} className="flex items-center gap-3 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{studentName}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {assignment.title}
                          </p>
                        </div>
                        <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                          {relativeDay(submission.submittedAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                );
              }}
            </QueryBoundary>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Your courses</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/teacher/courses">Manage</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <QueryBoundary query={courses} skeleton={<ListSkeleton rows={3} />}>
              {(items) =>
                items.length === 0 ? (
                  <EmptyState
                    icon={BookOpen}
                    title="No courses yet"
                    description="Create your first course to get started."
                  />
                ) : (
                  <ul className="divide-y">
                    {items.map(({ course, studentCount, averageProgress }) => (
                      <li key={course.id} className="py-3">
                        <div className="flex items-center justify-between gap-3">
                          <Link
                            href={`/teacher/courses/${course.id}`}
                            className="truncate text-sm font-medium hover:underline"
                          >
                            {course.title}
                          </Link>
                          <Badge
                            variant={course.published ? "secondary" : "outline"}
                            className="rounded-sm font-mono font-normal"
                          >
                            {course.published ? "Published" : "Draft"}
                          </Badge>
                        </div>
                        <div className="mt-2 flex items-center gap-3">
                          <Progress
                            value={averageProgress}
                            className="h-1.5"
                            aria-label={`Average progress in ${course.title}`}
                          />
                          <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                            {studentCount} students · avg {averageProgress}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              }
            </QueryBoundary>
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby="upcoming-heading" className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="upcoming-heading" className="eyebrow">
            Coming up
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/teacher/schedule">Full schedule</Link>
          </Button>
        </div>
        <QueryBoundary query={schedule} skeleton={<ListSkeleton rows={3} />}>
          {(events) => (
            <ScheduleList
              events={events}
              limit={5}
              emptyText="No sessions or deadlines are coming up."
            />
          )}
        </QueryBoundary>
      </section>
    </>
  );
}
