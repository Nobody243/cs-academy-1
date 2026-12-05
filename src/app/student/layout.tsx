import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: { default: "Student portal", template: "%s · Student portal · CS Academy" },
  robots: { index: false },
};

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("student");
  return (
    <PortalShell user={user} portal="student">
      {children}
    </PortalShell>
  );
}
