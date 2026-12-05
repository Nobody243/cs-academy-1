"use client";

import { useQuery } from "@tanstack/react-query";
import type { SessionUser } from "@/lib/data/types";

export type PublicSession = Pick<SessionUser, "id" | "name" | "role" | "isDemo">;

/** Current user for public pages. `undefined` while loading, `null` if signed out. */
export function useSession(): PublicSession | null | undefined {
  const { data } = useQuery({
    queryKey: ["session"],
    queryFn: async (): Promise<PublicSession | null> => {
      const res = await fetch("/api/session", { cache: "no-store" });
      if (!res.ok) return null;
      return ((await res.json()) as { user: PublicSession | null }).user;
    },
    staleTime: 60_000,
  });
  return data;
}
