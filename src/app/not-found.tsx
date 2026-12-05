import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md">
        <Logo />
        <p className="mt-10 font-mono text-sm text-primary">404</p>
        <h1 className="display mt-2 text-6xl">Page not found.</h1>
        <p className="mt-4 text-muted-foreground">
          The page you asked for does not exist, or the course may have been unpublished.
        </p>
        <div className="mt-8 flex gap-3">
          <Button asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/courses">Browse courses</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
