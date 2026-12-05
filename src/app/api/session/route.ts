import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";

/**
 * Tells client components on otherwise static public pages who is signed in.
 * Returns only what the UI needs.
 */
export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json(
    { user: user ? { id: user.id, name: user.name, role: user.role, isDemo: user.isDemo } : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
