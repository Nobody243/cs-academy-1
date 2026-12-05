"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardList, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { EmptyState, PageHeading, QueryBoundary } from "@/components/portal/states";
import { StatusBadge } from "@/components/portal/status-badge";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { usePortalMutation, useStudentAssignments } from "@/hooks/use-portal-data";
import type { StudentAssignment } from "@/lib/data/types";
import { formatDateTime, relativeDay } from "@/lib/format";

const schema = z.object({
  content: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters describing your submission.")
    .max(5000, "Keep it under 5,000 characters."),
});

type Values = z.infer<typeof schema>;

function AssignmentDialog({
  item,
  onClose,
}: {
  item: StudentAssignment;
  onClose: () => void;
}) {
  const { assignment, submission, status } = item;
  const submit = usePortalMutation<Values>(
    (d, id, input) => d.submitAssignment(id, assignment.id, input.content),
    "Submission received.",
  );
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { content: submission?.content ?? "" },
  });
  const graded = status === "graded" && submission;

  return (
    <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
      <DialogHeader>
        <DialogTitle className="font-serif text-2xl font-normal">{assignment.title}</DialogTitle>
        <DialogDescription>
          {assignment.courseTitle} · {assignment.points} points · due{" "}
          {formatDateTime(assignment.dueAt)}
        </DialogDescription>
      </DialogHeader>

      <div>
        <h3 className="eyebrow">Brief</h3>
        <p className="mt-2 text-sm leading-relaxed">{assignment.brief}</p>
      </div>

      {graded ? (
        <div className="space-y-4">
          <div>
            <h3 className="eyebrow">Your submission</h3>
            <p className="mt-2 whitespace-pre-wrap rounded-md border bg-muted/40 p-3 text-sm">
              {submission.content}
            </p>
          </div>
          <div className="rounded-md border border-success/40 p-4">
            <p className="font-serif text-4xl leading-none">
              {submission.grade}
              <span className="text-xl text-muted-foreground"> / {assignment.points}</span>
            </p>
            <h3 className="eyebrow mt-4">Feedback</h3>
            <p className="mt-2 text-sm leading-relaxed">
              {submission.feedback || "No written feedback was given."}
            </p>
          </div>
        </div>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((values) => submit.mutate(values, { onSuccess: onClose }))}
            className="space-y-4"
            noValidate
          >
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your submission</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={7}
                      placeholder="Paste a repository link, your answers, or notes for the instructor."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {submission
                      ? "You can update your submission until it has been graded."
                      : status === "overdue"
                        ? "This is past its due date. Late submissions are still accepted."
                        : "You can update your submission until it has been graded."}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={submit.isPending}>
                {submit.isPending && <Loader2 aria-hidden className="animate-spin" />}
                {submission ? "Update submission" : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      )}
    </DialogContent>
  );
}

function AssignmentList({
  items,
  empty,
  onOpen,
}: {
  items: StudentAssignment[];
  empty: string;
  onOpen: (item: StudentAssignment) => void;
}) {
  if (items.length === 0) {
    return <EmptyState icon={ClipboardList} title="Nothing here" description={empty} />;
  }
  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const { assignment, submission, status } = item;
        return (
          <li key={assignment.id}>
            <Card className="shadow-none">
              <CardContent className="flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
                <div className="min-w-0 flex-1 basis-64">
                  <p className="font-mono text-xs text-muted-foreground">{assignment.courseTitle}</p>
                  <h2 className="mt-1 font-medium">{assignment.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Due {formatDateTime(assignment.dueAt)} ({relativeDay(assignment.dueAt)}) ·{" "}
                    {assignment.points} points
                  </p>
                </div>
                {status === "graded" && submission && (
                  <p className="font-serif text-3xl leading-none">
                    {submission.grade}
                    <span className="text-base text-muted-foreground">/{assignment.points}</span>
                  </p>
                )}
                <StatusBadge status={status} />
                <Button
                  variant={status === "todo" || status === "overdue" ? "default" : "outline"}
                  onClick={() => onOpen(item)}
                >
                  {status === "graded"
                    ? "View feedback"
                    : status === "submitted"
                      ? "Edit submission"
                      : "Submit work"}
                </Button>
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

export function StudentAssignments() {
  const assignments = useStudentAssignments();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <PageHeading
        title="Assignments"
        description="Submit work, check what is waiting to be marked and read your feedback."
      />
      <QueryBoundary query={assignments}>
        {(items) => {
          const todo = items.filter((i) => i.status === "todo" || i.status === "overdue");
          const submitted = items.filter((i) => i.status === "submitted");
          const graded = items.filter((i) => i.status === "graded").reverse();
          const open = items.find((i) => i.assignment.id === openId);
          return (
            <>
              <Tabs defaultValue="todo">
                <TabsList>
                  <TabsTrigger value="todo">To do ({todo.length})</TabsTrigger>
                  <TabsTrigger value="submitted">Submitted ({submitted.length})</TabsTrigger>
                  <TabsTrigger value="graded">Graded ({graded.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="todo" className="mt-6">
                  <AssignmentList
                    items={todo}
                    empty="You have no outstanding assignments."
                    onOpen={(i) => setOpenId(i.assignment.id)}
                  />
                </TabsContent>
                <TabsContent value="submitted" className="mt-6">
                  <AssignmentList
                    items={submitted}
                    empty="Nothing is waiting to be marked."
                    onOpen={(i) => setOpenId(i.assignment.id)}
                  />
                </TabsContent>
                <TabsContent value="graded" className="mt-6">
                  <AssignmentList
                    items={graded}
                    empty="Graded work will appear here."
                    onOpen={(i) => setOpenId(i.assignment.id)}
                  />
                </TabsContent>
              </Tabs>
              <Dialog open={!!open} onOpenChange={(next) => !next && setOpenId(null)}>
                {open && (
                  <AssignmentDialog
                    key={open.assignment.id}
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
