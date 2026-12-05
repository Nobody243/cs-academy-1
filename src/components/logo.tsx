import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5 rounded-full", className)}
      aria-label="CS Academy home"
    >
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-full bg-highlight font-display text-[15px] leading-none text-highlight-foreground transition-transform duration-500 group-hover:rotate-[360deg]"
      >
        cs
      </span>
      <span className="font-display text-xl leading-none">CS Academy</span>
    </Link>
  );
}
