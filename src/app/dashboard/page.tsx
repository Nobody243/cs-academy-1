import { redirect } from "next/navigation";
import { getSessionUser, portalPath } from "@/lib/auth/session";

/** Legacy URL: send each user to the portal for their role. */
export default async function DashboardRedirect() {
  const user = await getSessionUser();
  redirect(user ? portalPath(user.role) : "/auth/signin");
}
