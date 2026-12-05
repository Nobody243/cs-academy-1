import { DEMO_STUDENT_ID, DEMO_TEACHER_ID, seedPeople } from "@/data/people";
import type { SessionUser } from "@/lib/data/types";

/**
 * Demo sessions. With no Supabase project configured there are no real
 * accounts, so "signing in" just records which sample persona the visitor
 * picked. The cookie holds nothing but that choice and is ignored entirely
 * when Supabase is configured.
 */
export const DEMO_COOKIE = "csa_demo_session";

export type DemoRole = "student" | "teacher";

export function parseDemoRole(value: string | undefined): DemoRole | null {
  return value === "student" || value === "teacher" ? value : null;
}

export function demoUser(role: DemoRole): SessionUser {
  const id = role === "teacher" ? DEMO_TEACHER_ID : DEMO_STUDENT_ID;
  const person = seedPeople.find((p) => p.id === id)!;
  return { id, name: person.name, email: person.email, role, isDemo: true };
}
