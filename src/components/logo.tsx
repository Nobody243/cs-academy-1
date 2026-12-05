import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm font-mono text-sm font-medium tracking-tight",
        className,
      )}
      aria-label="CS Academy home"
    >
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-sm bg-foreground text-[13px] text-background"
      >
        <span>
          cs<span className="text-primary">_</span>
        </span>
      </span>
      <span>
        CS<span className="text-muted-foreground">/</span>Academy
      </span>
    </Link>
  );
}
