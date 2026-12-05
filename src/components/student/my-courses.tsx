"use client";

import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { EmptyState, PageHeading, QueryBoundary } from "@/components/portal/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEnrolledCourses } from "@/hooks/use-portal-data";
import type { EnrolledCourse } from "@/lib/data/types";
import { formatDate } from "@/lib/format";

function EnrolledCard({ item }: { item: EnrolledCourse }) {
  const { course } = item;
  const complete = item.progress >= 100;
  return (
    <Card className="flex h-full flex-col shadow-none">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-primary">{course.code}</span>
          {complete ? (
            <Badge variant="outline" className="rounded-sm border-success/50 font-mono font-normal text-success">
              <CheckCircle2 aria-hidden className="mr-1 size-3" />
              Completed
            </Badge>
          ) : (
            <span className="eyebrow">{course.level}</span>
          )}
        </div>
        <h2 className="font-display text-2xl leading-tight">{course.title}</h2>
        <p className="text-sm text-muted-foreground">{course.instructorName}</p>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex items-center gap-3">
          <Progress value={item.progress} className="h-1.5" aria-label={`${course.title} progress`} />
          <span className="font-mono text-xs">{item.progress}%</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {item.completedLessons} of {course.lessonCount} lessons · enrolled{" "}
          {formatDate(item.enrolledAt)}
        </p>
        {item.nextLesson && (
          <p className="truncate text-sm">
            <span className="text-muted-foreground">Next: </span>
            {item.nextLesson.title}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild variant={complete ? "outline" : "default"} className="w-full">
          <Link href={`/student/courses/${course.slug}`}>
            {complete ? "Review course" : item.completedLessons > 0 ? "Continue" : "Start course"}
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

function CourseGrid({ items, empty }: { items: EnrolledCourse[]; empty: string }) {
  if (items.length === 0) {
    return (
      <EmptyState icon={BookOpen} title="Nothing here" description={empty}>
        <Button asChild variant="outline">
          <Link href="/courses">Browse the catalogue</Link>
        </Button>
      </EmptyState>
    );
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.course.id}>
          <EnrolledCard item={item} />
        </li>
      ))}
    </ul>
  );
}

export function StudentCourses() {
  const courses = useEnrolledCourses();

  return (
    <>
      <PageHeading title="My courses" description="Everything you are enrolled in.">
        <Button asChild variant="outline">
          <Link href="/courses">Find a course</Link>
        </Button>
      </PageHeading>
      <QueryBoundary
        query={courses}
        skeleton={
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-72" />
            ))}
          </div>
        }
      >
        {(items) => {
          const active = items.filter((i) => i.progress < 100);
          const done = items.filter((i) => i.progress >= 100);
          return (
            <Tabs defaultValue="active">
              <TabsList>
                <TabsTrigger value="active">In progress ({active.length})</TabsTrigger>
                <TabsTrigger value="done">Completed ({done.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="active" className="mt-6">
                <CourseGrid items={active} empty="You have no courses in progress." />
              </TabsContent>
              <TabsContent value="done" className="mt-6">
                <CourseGrid items={done} empty="Courses you finish will appear here." />
              </TabsContent>
            </Tabs>
          );
        }}
      </QueryBoundary>
    </>
  );
}
