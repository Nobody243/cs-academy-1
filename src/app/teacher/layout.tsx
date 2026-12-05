import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: { default: "Teacher portal", template: "%s · Teacher portal · CS Academy" },
  robots: { index: false },
};

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("teacher");
  return (
    <PortalShell user={user} portal="teacher">
      {children}
    </PortalShell>
  );
}
