import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursePlayer } from "@/components/student/course-player";

export const metadata: Metadata = { title: "Course" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <Suspense>
      <CoursePlayer slug={slug} />
    </Suspense>
  );
}
