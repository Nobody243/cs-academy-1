import type { Metadata } from "next";
import { TeacherSchedule } from "@/components/teacher/schedule";

export const metadata: Metadata = { title: "Schedule" };

export default function Page() {
  return <TeacherSchedule />;
}
