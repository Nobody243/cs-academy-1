import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Role, SessionUser } from "@/lib/data/types";
import { getServerSupabase } from "@/lib/supabase/server";
import { DEMO_COOKIE, demoUser, parseDemoRole } from "./demo";

export function portalPath(role: Role): "/student" | "/teacher" {
  return role === "student" ? "/student" : "/teacher";
}

/** The signed-in user for this request, or null. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const supabase = await getServerSupabase();

  if (!supabase) {
    const role = parseDemoRole((await cookies()).get(DEMO_COOKIE)?.value);
    return role ? demoUser(role) : null;
  }

  // getUser() validates the token with Supabase rather than trusting the cookie.
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", data.user.id)
    .maybeSingle();

  const role: Role =
    profile?.role === "teacher" || profile?.role === "admin" ? profile.role : "student";

  return {
    id: data.user.id,
    name: profile?.full_name || data.user.email?.split("@")[0] || "Member",
    email: data.user.email ?? "",
    role,
    isDemo: false,
  };
});

/**
 * Guard for portal layouts. Sends visitors to sign-in, and signed-in users of
 * the other role to their own portal. Admins may use the teacher portal.
 */
export async function requireRole(portal: "student" | "teacher"): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect(`/auth/signin?next=/${portal}`);
  const allowed = portal === "student" ? user.role === "student" : user.role !== "student";
  if (!allowed) redirect(portalPath(user.role));
  return user;
}
