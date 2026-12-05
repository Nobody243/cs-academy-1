import type { Metadata } from "next";
import { TeacherCourses } from "@/components/teacher/courses";

export const metadata: Metadata = { title: "My courses" };

export default function Page() {
  return <TeacherCourses />;
}
