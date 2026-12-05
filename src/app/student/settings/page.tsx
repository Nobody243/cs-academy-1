import type { Metadata } from "next";
import { SettingsPage } from "@/components/portal/settings-form";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return <SettingsPage />;
}
