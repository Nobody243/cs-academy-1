import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee, adapted from Magic UI (magicui.design).
 * Pure CSS; pauses on hover and respects reduced-motion preferences.
 */
export function Marquee({
  children,
  className,
  repeat = 3,
}: {
  children: React.ReactNode;
  className?: string;
  repeat?: number;
}) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--duration:45s] [--gap:2.5rem] [gap:var(--gap)]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className="flex shrink-0 animate-marquee items-center justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {children}
        </div>
      ))}
    </div>
  );
}
