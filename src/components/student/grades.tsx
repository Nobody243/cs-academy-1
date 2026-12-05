"use client";

import { GraduationCap } from "lucide-react";
import { EmptyState, PageHeading, QueryBoundary, StatCard } from "@/components/portal/states";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useStudentAssignments } from "@/hooks/use-portal-data";
import { average, percent } from "@/lib/data/helpers";
import { formatDate } from "@/lib/format";

export function StudentGrades() {
  const assignments = useStudentAssignments();

  return (
    <>
      <PageHeading title="Grades" description="Marks and feedback for everything graded so far." />
      <QueryBoundary query={assignments}>
        {(items) => {
          const graded = items
            .flatMap((i) =>
              i.submission && i.submission.grade !== null
                ? [
                    {
                      ...i,
                      grade: i.submission.grade,
                      pct: percent(i.submission.grade, i.assignment.points),
                    },
                  ]
                : [],
            )
            .sort((a, b) =>
              (b.submission?.gradedAt ?? "").localeCompare(a.submission?.gradedAt ?? ""),
            );

          if (graded.length === 0) {
            return (
              <EmptyState
                icon={GraduationCap}
                title="No grades yet"
                description="Once an instructor marks your work, the grade and feedback will appear here."
              />
            );
          }

          const byCourse = new Map<string, number[]>();
          for (const g of graded) {
            byCourse.set(g.assignment.courseTitle, [
              ...(byCourse.get(g.assignment.courseTitle) ?? []),
              g.pct,
            ]);
          }

          return (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                <StatCard
                  label="Overall average"
                  value={`${average(graded.map((g) => g.pct))}%`}
                  hint={`${graded.length} graded assignments`}
                />
                {[...byCourse.entries()].map(([course, values]) => (
                  <StatCard
                    key={course}
                    label={course}
                    value={`${average(values)}%`}
                    hint={`${values.length} graded`}
                  />
                ))}
              </div>

              <Card className="mt-8 shadow-none">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Assignment</TableHead>
                        <TableHead className="hidden md:table-cell">Graded</TableHead>
                        <TableHead className="text-right">Mark</TableHead>
                        <TableHead className="text-right">%</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {graded.map((g) => (
                        <TableRow key={g.assignment.id} className="align-top">
                          <TableCell className="max-w-xl whitespace-normal">
                            <p className="font-medium">{g.assignment.title}</p>
                            <p className="font-mono text-xs text-muted-foreground">
                              {g.assignment.courseTitle}
                            </p>
                            {g.submission?.feedback && (
                              <p className="mt-2 border-l-2 pl-3 text-sm text-muted-foreground">
                                {g.submission.feedback}
                              </p>
                            )}
                          </TableCell>
                          <TableCell className="hidden whitespace-nowrap font-mono text-xs md:table-cell">
                            {g.submission?.gradedAt ? formatDate(g.submission.gradedAt) : "–"}
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-right font-mono">
                            {g.grade} / {g.assignment.points}
                          </TableCell>
                          <TableCell className="text-right font-display text-2xl leading-none">
                            {g.pct}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          );
        }}
      </QueryBoundary>
    </>
  );
}
