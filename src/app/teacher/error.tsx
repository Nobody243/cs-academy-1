"use client";

import { ErrorState } from "@/components/portal/states";

export default function PortalError({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorState error={error} onRetry={reset} />;
}
