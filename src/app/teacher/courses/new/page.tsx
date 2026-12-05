import type { Metadata } from "next";
import { NewCourse } from "@/components/teacher/new-course";

export const metadata: Metadata = { title: "New course" };

export default function Page() {
  return <NewCourse />;
}
