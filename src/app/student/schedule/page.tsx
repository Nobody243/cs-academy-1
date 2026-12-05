import type { Metadata } from "next";
import { StudentSchedule } from "@/components/student/schedule";

export const metadata: Metadata = { title: "Schedule" };

export default function Page() {
  return <StudentSchedule />;
}
