import { redirect } from "next/navigation";
import { getSessionUser, portalPath } from "@/lib/auth/session";

/** Legacy URL: profile editing now lives in each portal's settings page. */
export default async function ProfileRedirect() {
  const user = await getSessionUser();
  redirect(user ? `${portalPath(user.role)}/settings` : "/auth/signin");
}
