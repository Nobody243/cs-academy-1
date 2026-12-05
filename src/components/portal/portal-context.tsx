"use client";

import { createContext, useContext } from "react";
import type { SessionUser } from "@/lib/data/types";

const PortalUserContext = createContext<SessionUser | null>(null);

export function PortalUserProvider({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  return <PortalUserContext.Provider value={user}>{children}</PortalUserContext.Provider>;
}

/** The signed-in user. Only valid inside a portal layout, which guarantees one. */
export function usePortalUser(): SessionUser {
  const user = useContext(PortalUserContext);
  if (!user) throw new Error("usePortalUser must be used inside a portal layout.");
  return user;
}
