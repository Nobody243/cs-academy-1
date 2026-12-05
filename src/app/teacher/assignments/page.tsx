import type { Metadata } from "next";
import { TeacherAssignments } from "@/components/teacher/assignments";

export const metadata: Metadata = { title: "Assignments" };

export default function Page() {
  return <TeacherAssignments />;
}
