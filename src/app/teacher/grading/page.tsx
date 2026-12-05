import type { Metadata } from "next";
import { TeacherGrading } from "@/components/teacher/grading";

export const metadata: Metadata = { title: "Grading queue" };

export default function Page() {
  return <TeacherGrading />;
}
