"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md">
        <p className="font-mono text-sm text-primary">Error</p>
        <h1 className="display mt-2 text-6xl">Something went wrong.</h1>
        <p className="mt-4 text-muted-foreground">
          The page failed to load. You can try again, or head back to the home page.
        </p>
        {error.digest && (
          <p className="mt-2 font-mono text-xs text-muted-foreground">Reference: {error.digest}</p>
        )}
        <div className="mt-8 flex gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline">
            {/* A full reload is intentional here to recover from a broken client state. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/">Home</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
