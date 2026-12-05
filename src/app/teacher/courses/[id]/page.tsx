import type { Metadata } from "next";
import { TeacherCourseDetail } from "@/components/teacher/course-detail";

export const metadata: Metadata = { title: "Manage course" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TeacherCourseDetail courseId={id} />;
}
