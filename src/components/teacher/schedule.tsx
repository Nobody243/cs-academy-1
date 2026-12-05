"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ScheduleList } from "@/components/portal/schedule-list";
import { PageHeading, QueryBoundary } from "@/components/portal/states";
import { Button } from "@/components/ui/button";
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
  FormDescription,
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
  usePortalMutation,
  useTeacherCourses,
  useTeacherSchedule,
} from "@/hooks/use-portal-data";
import type { SessionInput } from "@/lib/data/types";

const schema = z.object({
  courseId: z.string().min(1, "Choose a course."),
  title: z.string().trim().min(4, "Give the session a title.").max(120),
  startsAt: z
    .string()
    .min(1, "Choose a date and time.")
    .refine((v) => !Number.isNaN(Date.parse(v)), "Choose a valid date and time.")
    .refine((v) => Date.parse(v) > Date.now(), "The session must be in the future."),
  minutes: z
    .number({ error: "Enter a duration." })
    .int("Use a whole number.")
    .min(15, "At least 15 minutes.")
    .max(240, "At most 4 hours."),
});

type Values = z.infer<typeof schema>;

function NewSessionDialog() {
  const [open, setOpen] = useState(false);
  const courses = useTeacherCourses();
  const create = usePortalMutation<SessionInput>(
    (d, id, input) => d.createSession(id, input),
    "Session scheduled.",
  );
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { courseId: "", title: "", startsAt: "", minutes: 60 },
  });

  const onSubmit = (values: Values) =>
    create.mutate(
      { ...values, startsAt: new Date(values.startsAt).toISOString() },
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
          Schedule session
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal">Schedule a session</DialogTitle>
          <DialogDescription>
            Live sessions appear on the schedule of every student in the course.
          </DialogDescription>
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
                    <Input placeholder="Lecture: heaps" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
              <FormField
                control={form.control}
                name="startsAt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Starts</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormDescription>In your local time; shown to everyone in UTC.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="minutes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minutes</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={15}
                        max={240}
                        step={15}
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
                Schedule
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export function TeacherSchedule() {
  const schedule = useTeacherSchedule();

  return (
    <>
      <PageHeading
        title="Schedule"
        description="Your live sessions, the webinars you host and assignment deadlines. Times are in UTC."
      >
        <NewSessionDialog />
      </PageHeading>
      <QueryBoundary query={schedule}>
        {(events) => (
          <ScheduleList events={events} emptyText="You have nothing scheduled. Add a live session." />
        )}
      </QueryBoundary>
    </>
  );
}
