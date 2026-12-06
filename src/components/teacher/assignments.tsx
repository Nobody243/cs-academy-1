"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardList, Loader2, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  usePortalMutation,
  useTeacherAssignments,
  useTeacherCourses,
} from "@/hooks/use-portal-data";
import type { AssignmentInput } from "@/lib/data/types";
import { formatDate, relativeDay } from "@/lib/format";

const schema = z.object({
  courseId: z.string().min(1, "Choose a course."),
  title: z.string().trim().min(4, "Give the assignment a title.").max(120),
  brief: z.string().trim().min(20, "Describe the task in at least 20 characters.").max(2000),
  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a due date.")
    .refine((v) => v >= new Date().toISOString().slice(0, 10), "The due date cannot be in the past."),
  points: z
    .number({ error: "Enter the points available." })
    .int("Use a whole number.")
    .min(1, "At least 1 point.")
    .max(1000, "At most 1,000 points."),
});

type Values = z.infer<typeof schema>;

function NewAssignmentDialog() {
  const [open, setOpen] = useState(false);
  const courses = useTeacherCourses();
  const create = usePortalMutation<AssignmentInput>(
    (d, id, input) => d.createAssignment(id, input),
    "Assignment created.",
  );
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { courseId: "", title: "", brief: "", dueDate: "", points: 100 },
  });

  const onSubmit = ({ dueDate, ...values }: Values) =>
    create.mutate(
      // Assignments close at the end of the chosen day, UTC.
      { ...values, dueAt: `${dueDate}T23:59:00.000Z` },
      {
        onSuccess: () => {
          form.reset();
          setOpen(false);
        },
      },
    );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button disabled={!courses.data?.length}>
          <Plus aria-hidden />
          New assignment
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">New assignment</DialogTitle>
          <DialogDescription>Students in the course will see it straight away.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <FormField
              control={form.control}
              name="courseId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {(courses.data ?? []).map(({ course }) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="brief"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brief</FormLabel>
                  <FormControl>
                    <Textarea rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Due date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="points"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Points</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={1000}
                        {...field}
                        value={Number.isNaN(field.value) ? "" : field.value}
                        onChange={(e) => field.onChange(e.target.valueAsNumber)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={create.isPending}>
                {create.isPending && <Loader2 aria-hidden className="animate-spin" />}
                Create assignment
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export function TeacherAssignments() {
  const assignments = useTeacherAssignments();

  return (
    <>
      <PageHeading
        title="Assignments"
        description="Everything you have set, with how much has come in and how much is marked."
      >
        <Button asChild variant="outline">
          <Link href="/teacher/grading">Grading queue</Link>
        </Button>
        <NewAssignmentDialog />
      </PageHeading>

      <QueryBoundary query={assignments}>
        {(items) =>
          items.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No assignments yet"
              description="Set an assignment for one of your courses to start collecting work."
            />
          ) : (
            <Card className="shadow-none">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Due</TableHead>
                      <TableHead className="hidden text-right sm:table-cell">Points</TableHead>
                      <TableHead className="text-right">Submitted</TableHead>
                      <TableHead className="text-right">Graded</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map(({ assignment, submitted, graded, enrolled }) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="min-w-[13rem] whitespace-normal">
                          <p className="font-medium">{assignment.title}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {assignment.courseTitle}
                          </p>
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          <span className="font-mono text-xs">{formatDate(assignment.dueAt)}</span>
                          <span className="block text-xs text-muted-foreground">
                            {relativeDay(assignment.dueAt)}
                          </span>
                        </TableCell>
                        <TableCell className="hidden text-right font-mono sm:table-cell">
                          {assignment.points}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {submitted}/{enrolled}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {graded}/{submitted}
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
