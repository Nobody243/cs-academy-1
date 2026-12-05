"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/env";
import { getServerSupabase } from "@/lib/supabase/server";
import { DEMO_COOKIE, parseDemoRole } from "./demo";

/** Only allow redirects to local paths, never to another origin. */
function safeNext(next: FormDataEntryValue | null, fallback: string): string {
  return typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : fallback;
}

export async function signInDemo(formData: FormData): Promise<void> {
  const role = parseDemoRole(String(formData.get("role") ?? ""));
  if (!isDemoMode || !role) redirect("/auth/signin");

  (await cookies()).set(DEMO_COOKIE, role, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  const home = `/${role}`;
  const next = safeNext(formData.get("next"), home);
  // Ignore a `next` that points into the other role's portal.
  redirect(next.startsWith(home) ? next : home);
}

export async function signOut(): Promise<void> {
  (await cookies()).delete(DEMO_COOKIE);
  const supabase = await getServerSupabase();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
