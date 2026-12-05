import type { Metadata } from "next";
import { StudentGrades } from "@/components/student/grades";

export const metadata: Metadata = { title: "Grades" };

export default function Page() {
  return <StudentGrades />;
}
