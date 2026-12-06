"use client";

import { BookOpen, Plus } from "lucide-react";
import Link from "next/link";
import { EmptyState, PageHeading, QueryBoundary } from "@/components/portal/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTeacherCourses } from "@/hooks/use-portal-data";

export function TeacherCourses() {
  const courses = useTeacherCourses();

  return (
    <>
      <PageHeading title="My courses" description="Create, edit and publish the courses you teach.">
        <Button asChild>
          <Link href="/teacher/courses/new">
            <Plus aria-hidden />
            New course
          </Link>
        </Button>
      </PageHeading>

      <QueryBoundary query={courses}>
        {(items) =>
          items.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No courses yet"
              description="Create a course, then publish it to open it for enrolment."
            >
              <Button asChild>
                <Link href="/teacher/courses/new">Create a course</Link>
              </Button>
            </EmptyState>
          ) : (
            <Card className="shadow-none">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden text-right sm:table-cell">Students</TableHead>
                      <TableHead className="hidden text-right md:table-cell">Avg. progress</TableHead>
                      <TableHead className="hidden text-right sm:table-cell">To grade</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map(({ course, studentCount, averageProgress, pendingSubmissions }) => (
                      <TableRow key={course.id}>
                        <TableCell className="min-w-[13rem] whitespace-normal">
                          <Link
                            href={`/teacher/courses/${course.id}`}
                            className="font-medium hover:underline"
                          >
                            {course.title}
                          </Link>
                          <p className="font-mono text-xs text-muted-foreground">
                            {[course.code, course.track, course.level].filter(Boolean).join(" · ")}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={course.published ? "secondary" : "outline"}
                            className="rounded-sm font-mono font-normal"
                          >
                            {course.published ? "Published" : "Draft"}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden text-right font-mono sm:table-cell">
                          {studentCount}
                        </TableCell>
                        <TableCell className="hidden text-right font-mono md:table-cell">
                          {studentCount > 0 ? `${averageProgress}%` : "–"}
                        </TableCell>
                        <TableCell className="hidden text-right font-mono sm:table-cell">
                          {pendingSubmissions}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="outline" size="sm">
                            <Link href={`/teacher/courses/${course.id}`}>Manage</Link>
                          </Button>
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
    </>
  );
}
