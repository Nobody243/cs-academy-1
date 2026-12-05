"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Textarea } from "@/components/ui/textarea";
import { usePortalMutation } from "@/hooks/use-portal-data";
import { LEVELS, TRACKS, type Course, type CourseInput } from "@/lib/data/types";

const schema = z.object({
  title: z.string().trim().min(4, "Give the course a title of at least 4 characters.").max(80),
  code: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{2,5} ?\d{2,4}$/, "Use a code such as CS 201."),
  summary: z
    .string()
    .trim()
    .min(20, "Write a one or two sentence summary (20 characters or more).")
    .max(220, "Keep the summary under 220 characters."),
  description: z.string().trim().min(40, "Describe the course in at least 40 characters.").max(2000),
  track: z.enum(TRACKS, { error: "Choose a track." }),
  level: z.enum(["Beginner", "Intermediate", "Advanced"], { error: "Choose a level." }),
  weeks: z
    .number({ error: "Enter a number of weeks." })
    .int("Use a whole number.")
    .min(1, "At least 1 week.")
    .max(52, "At most 52 weeks."),
  hoursPerWeek: z
    .number({ error: "Enter the weekly workload." })
    .int("Use a whole number.")
    .min(1, "At least 1 hour.")
    .max(40, "At most 40 hours."),
  topics: z
    .string()
    .trim()
    .refine((v) => v.split(",").filter((t) => t.trim()).length <= 8, "List at most 8 topics."),
  published: z.boolean(),
});

type Values = z.infer<typeof schema>;

function toInput(values: Values): CourseInput {
  return {
    ...values,
    code: values.code.toUpperCase().replace(/^([A-Z]+) ?(\d+)$/, "$1 $2"),
    topics: values.topics
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
  };
}

/** Create a course when `course` is omitted, otherwise edit it. */
export function CourseForm({ course }: { course?: Course }) {
  const router = useRouter();
  const save = usePortalMutation<CourseInput, Course>(
    (d, id, input) => (course ? d.updateCourse(id, course.id, input) : d.createCourse(id, input)),
    course ? "Course saved." : "Course created.",
  );

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: course?.title ?? "",
      code: course?.code ?? "",
      summary: course?.summary ?? "",
      description: course?.description ?? "",
      track: course?.track ?? "Foundations",
      level: course?.level ?? "Beginner",
      weeks: course?.weeks ?? 8,
      hoursPerWeek: course?.hoursPerWeek ?? 6,
      topics: course?.topics.join(", ") ?? "",
      published: course?.published ?? false,
    },
  });

  const onSubmit = (values: Values) =>
    save.mutate(toInput(values), {
      onSuccess: (saved) => {
        if (course) form.reset(values);
        else router.push(`/teacher/courses/${saved.id}`);
      },
    });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="grid gap-6 sm:grid-cols-[1fr_10rem]">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Compilers" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Course code</FormLabel>
                <FormControl>
                  <Input placeholder="CS 340" className="font-mono" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Summary</FormLabel>
              <FormControl>
                <Textarea rows={2} {...field} />
              </FormControl>
              <FormDescription>Shown on course cards in the catalogue.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea rows={5} {...field} />
              </FormControl>
              <FormDescription>
                Who the course is for, how it is taught and how it is assessed.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FormField
            control={form.control}
            name="track"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Track</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {TRACKS.map((track) => (
                      <SelectItem key={track} value={track}>
                        {track}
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
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Level</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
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
            name="weeks"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Length (weeks)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={52}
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
            name="hoursPerWeek"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hours per week</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={40}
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

        <FormField
          control={form.control}
          name="topics"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topics</FormLabel>
              <FormControl>
                <Input placeholder="Parsing, Type checking, Code generation" {...field} />
              </FormControl>
              <FormDescription>Comma-separated, up to eight.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="published"
          render={({ field }) => (
            <FormItem className="flex items-start gap-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Published</FormLabel>
                <FormDescription>
                  Published courses are open for enrolment. Drafts are visible only to you.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <div className="flex gap-3">
          <Button type="submit" disabled={save.isPending || (!!course && !form.formState.isDirty)}>
            {save.isPending && <Loader2 aria-hidden className="animate-spin" />}
            {course ? "Save changes" : "Create course"}
          </Button>
          <Button type="button" variant="ghost" onClick={() => router.push("/teacher/courses")}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
