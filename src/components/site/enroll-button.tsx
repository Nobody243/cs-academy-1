"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/hooks/use-session";
import { getBrowserData } from "@/lib/data/browser";

export function EnrollButton({ courseId, slug }: { courseId: string; slug: string }) {
  const session = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const isStudent = session?.role === "student";

  const enrolled = useQuery({
    queryKey: ["portal", session?.id, "enrolled"],
    queryFn: () => getBrowserData().listEnrolledCourses(session!.id),
    enabled: isStudent,
    select: (list) => list.some((item) => item.course.id === courseId),
  });

  const enroll = useMutation({
    mutationFn: () => getBrowserData().enroll(session!.id, courseId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal"] });
      toast.success("You are enrolled.");
      router.push(`/student/courses/${slug}`);
    },
    onError: (error) => toast.error(error.message),
  });

  if (session === undefined || (isStudent && enrolled.isPending)) {
    return <Skeleton className="h-10 w-full" />;
  }

  if (!session) {
    return (
      <div className="space-y-2">
        <Button asChild size="lg" className="w-full">
          <Link href={`/auth/signin?next=/courses/${slug}`}>Sign in to enrol</Link>
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          No account needed: pick a demo role on the sign-in page.
        </p>
      </div>
    );
  }

  if (!isStudent) {
    return (
      <div className="space-y-2">
        <Button asChild size="lg" variant="outline" className="w-full">
          <Link href="/teacher/courses">Go to the teacher portal</Link>
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          You are signed in as a teacher. Only students can enrol.
        </p>
      </div>
    );
  }

  if (enrolled.data) {
    return (
      <Button asChild size="lg" className="w-full">
        <Link href={`/student/courses/${slug}`}>
          Continue course
          <ArrowRight aria-hidden />
        </Link>
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      className="w-full"
      disabled={enroll.isPending}
      onClick={() => enroll.mutate()}
    >
      {enroll.isPending && <Loader2 aria-hidden className="animate-spin" />}
      Enrol in this course
    </Button>
  );
}
