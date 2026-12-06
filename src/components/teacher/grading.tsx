"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardCheck, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { EmptyState, PageHeading, QueryBoundary } from "@/components/portal/states";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { usePortalMutation, useTeacherSubmissions } from "@/hooks/use-portal-data";
import type { TeacherSubmission } from "@/lib/data/types";
import { formatDateTime, relativeDay } from "@/lib/format";

interface GradeValues {
  grade: number;
  feedback: string;
}

function GradeDialog({ item, onClose }: { item: TeacherSubmission; onClose: () => void }) {
  const { submission, assignment, studentName } = item;

  const schema = useMemo(
    () =>
      z.object({
        grade: z
          .number({ error: "Enter a grade." })
          .int("Use a whole number.")
          .min(0, "The grade cannot be negative.")
          .max(assignment.points, `The maximum is ${assignment.points}.`),
        feedback: z
          .string()
          .trim()
          .min(10, "Give at least a sentence of feedback.")
          .max(2000, "Keep feedback under 2,000 characters."),
      }),
    [assignment.points],
  );

  const save = usePortalMutation<GradeValues>(
    (d, id, input) => d.gradeSubmission(id, submission.id, input.grade, input.feedback),
    "Grade saved.",
  );
  const form = useForm<GradeValues>({
    resolver: zodResolver(schema),
    defaultValues: { grade: submission.grade ?? Number.NaN, feedback: submission.feedback ?? "" },
  });

  return (
    <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">{assignment.title}</DialogTitle>
        <DialogDescription>
          {studentName} · {assignment.courseTitle} · submitted{" "}
          {formatDateTime(submission.submittedAt)}
        </DialogDescription>
      </DialogHeader>

      <div>
        <h3 className="eyebrow">Brief</h3>
        <p className="mt-2 text-sm text-muted-foreground">{assignment.brief}</p>
      </div>
      <div>
        <h3 className="eyebrow">Submission</h3>
        <p className="mt-2 whitespace-pre-wrap rounded-md border bg-muted/40 p-3 text-sm">
          {submission.content}
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((values) => save.mutate(values, { onSuccess: onClose }))}
          className="space-y-4"
          noValidate
        >
          <FormField
            control={form.control}
            name="grade"
            render={({ field }) => (
              <FormItem className="max-w-40">
                <FormLabel>Grade (out of {assignment.points})</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={assignment.points}
                    {...field}
                    value={Number.isNaN(field.value) ? "" : field.value}
                    onChange={(e) => field.onChange(e.target.valueAsNumber)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="feedback"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Feedback</FormLabel>
                <FormControl>
                  <Textarea rows={5} {...field} />
                </FormControl>
                <FormDescription>The student sees this next to their grade.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              {save.isPending && <Loader2 aria-hidden className="animate-spin" />}
              {submission.grade === null ? "Save grade" : "Update grade"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}

function SubmissionTable({
  items,
  empty,
  onOpen,
}: {
  items: TeacherSubmission[];
  empty: string;
  onOpen: (item: TeacherSubmission) => void;
}) {
  if (items.length === 0) {
    return <EmptyState icon={ClipboardCheck} title="Nothing here" description={empty} />;
  }
  return (
    <Card className="shadow-none">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Assignment</TableHead>
              <TableHead className="hidden md:table-cell">Submitted</TableHead>
              <TableHead className="text-right">Grade</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const { submission, assignment, studentName } = item;
              const late = submission.submittedAt > assignment.dueAt;
              return (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium">{studentName}</TableCell>
                  <TableCell className="min-w-[13rem] whitespace-normal">
                    <p>{assignment.title}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {assignment.courseTitle}
                    </p>
                  </TableCell>
                  <TableCell className="hidden whitespace-nowrap font-mono text-xs md:table-cell">
                    {relativeDay(submission.submittedAt)}
                    {late && <span className="ml-2 text-destructive">late</span>}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-right font-mono">
                    {submission.grade === null ? "–" : `${submission.grade} / ${assignment.points}`}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant={submission.grade === null ? "default" : "outline"}
                      onClick={() => onOpen(item)}
                    >
                      {submission.grade === null ? "Grade" : "Review"}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function TeacherGrading() {
  const submissions = useTeacherSubmissions();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <PageHeading
        title="Grading queue"
        description="Submissions from your courses, oldest first. Give a mark and written feedback."
      />
      <QueryBoundary query={submissions}>
        {(items) => {
          const pending = items.filter((s) => s.submission.grade === null);
          const graded = items.filter((s) => s.submission.grade !== null).reverse();
          const open = items.find((s) => s.submission.id === openId);
          return (
            <>
              <Tabs defaultValue="pending">
                <TabsList>
                  <TabsTrigger value="pending">Needs grading ({pending.length})</TabsTrigger>
                  <TabsTrigger value="graded">Graded ({graded.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="pending" className="mt-6">
                  <SubmissionTable
                    items={pending}
                    empty="You are up to date. New submissions will appear here."
                    onOpen={(s) => setOpenId(s.submission.id)}
                  />
                </TabsContent>
                <TabsContent value="graded" className="mt-6">
                  <SubmissionTable
                    items={graded}
                    empty="Submissions you have graded will appear here."
                    onOpen={(s) => setOpenId(s.submission.id)}
                  />
                </TabsContent>
              </Tabs>
              <Dialog open={!!open} onOpenChange={(next) => !next && setOpenId(null)}>
                {open && (
                  <GradeDialog
                    key={open.submission.id}
                    item={open}
                    onClose={() => setOpenId(null)}
                  />
                )}
              </Dialog>
            </>
          );
        }}
      </QueryBoundary>
    </>
  );
}
