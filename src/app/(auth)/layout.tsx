import Link from "next/link";
import { Logo } from "@/components/logo";
import { DemoBanner } from "@/components/site/demo-banner";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <DemoBanner />
      <header className="container flex h-14 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2">
          <Link href="/courses" className="px-3 text-sm text-muted-foreground hover:text-foreground">
            Courses
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main id="main" className="relative flex flex-1 items-start justify-center px-5 py-10 sm:py-16">
        <div
          aria-hidden
          className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div className="relative w-full max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
