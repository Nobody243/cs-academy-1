"use client";

import { ArrowLeft, ExternalLink, Users } from "lucide-react";
import Link from "next/link";
import { usePortalUser } from "@/components/portal/portal-context";
import { EmptyState, QueryBoundary } from "@/components/portal/states";
import { InitialsAvatar } from "@/components/site/initials-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRoster, useTeacherCourse } from "@/hooks/use-portal-data";
import type { CourseDetail } from "@/lib/data/types";
import { formatDate } from "@/lib/format";
import { CourseForm } from "./course-form";

function Roster({ courseId }: { courseId: string }) {
  const roster = useRoster(courseId);

  return (
    <QueryBoundary query={roster}>
      {(students) =>
        students.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No students yet"
            description="Students appear here as soon as they enrol in this course."
          />
        ) : (
          <Card className="shadow-none">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead className="hidden md:table-cell">Enrolled</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead className="hidden text-right sm:table-cell">Submitted</TableHead>
                    <TableHead className="text-right">Avg. grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.studentId}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <InitialsAvatar name={student.name} className="size-8" />
                          <div className="min-w-0">
                            <p className="font-medium">{student.name}</p>
                            {student.email && (
                              <p className="hidden truncate font-mono text-xs text-muted-foreground lg:block">
                                {student.email}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap font-mono text-xs md:table-cell">
                        {formatDate(student.enrolledAt)}
                      </TableCell>
                      <TableCell>
                        <div className="flex min-w-28 items-center gap-2">
                          <Progress
                            value={student.progress}
                            className="h-1.5"
                            aria-label={`${student.name} progress`}
                          />
                          <span className="font-mono text-xs">{student.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-right font-mono sm:table-cell">
                        {student.submitted}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {student.averageGrade === null ? "–" : `${student.averageGrade}%`}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )
      }
    </QueryBoundary>
  );
}

function Syllabus({ course }: { course: CourseDetail }) {
  const user = usePortalUser();
  if (course.modules.length === 0) {
    return (
      <EmptyState
        title="No syllabus yet"
        description={
          user.isDemo
            ? "Courses created in the demo start without lessons. Lesson authoring is not part of this demo."
            : "Add rows to the lessons table for this course to build its syllabus."
        }
      />
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {course.modules.map((module, i) => (
        <Card key={module.title} className="shadow-none">
          <CardHeader className="pb-3">
            <CardDescription className="font-mono text-xs">
              Module {String(i + 1).padStart(2, "0")}
            </CardDescription>
            <CardTitle className="font-serif text-2xl font-normal">{module.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="divide-y border-t text-sm">
              {module.lessons.map((lesson) => (
                <li key={lesson.id} className="flex justify-between gap-3 py-2">
                  <span>{lesson.title}</span>
                  <span className="whitespace-nowrap font-mono text-xs capitalize text-muted-foreground">
                    {lesson.kind} · {lesson.minutes}m
                  </span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function TeacherCourseDetail({ courseId }: { courseId: string }) {
  const user = usePortalUser();
  const course = useTeacherCourse(courseId);

  return (
    <QueryBoundary
      query={course}
      skeleton={
        <div className="space-y-6" aria-busy="true" aria-label="Loading course">
          <Skeleton className="h-20 w-2/3" />
          <Skeleton className="h-96 w-full" />
        </div>
      }
    >
      {(data) =>
        data ? (
          <>
            <Link
              href="/teacher/courses"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-3" />
              My courses
            </Link>
            <div className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-primary">{data.code}</span>
                  <Badge
                    variant={data.published ? "secondary" : "outline"}
                    className="rounded-sm font-mono font-normal"
                  >
                    {data.published ? "Published" : "Draft"}
                  </Badge>
                </div>
                <h1 className="display mt-2 text-4xl sm:text-5xl">{data.title}</h1>
              </div>
              {data.published && !user.isDemo && (
                <Button asChild variant="outline">
                  <Link href={`/courses/${data.slug}`}>
                    <ExternalLink aria-hidden />
                    Public page
                  </Link>
                </Button>
              )}
            </div>

            <Tabs defaultValue="roster">
              <TabsList>
                <TabsTrigger value="roster">Roster</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
              </TabsList>
              <TabsContent value="roster" className="mt-6">
                <Roster courseId={data.id} />
              </TabsContent>
              <TabsContent value="details" className="mt-6">
                <Card className="max-w-3xl shadow-none">
                  <CardContent className="p-6">
                    <CourseForm key={data.id} course={data} />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="syllabus" className="mt-6">
                <Syllabus course={data} />
              </TabsContent>
            </Tabs>
          </>
        ) : (
          <EmptyState
            title="Course not found"
            description="This course does not exist or is not one of yours."
          >
            <Button asChild variant="outline">
              <Link href="/teacher/courses">Back to my courses</Link>
            </Button>
          </EmptyState>
        )
      }
    </QueryBoundary>
  );
}
