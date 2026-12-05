import { cn } from "@/lib/utils";

/**
 * Static "terminal" illustration for the hero, in the spirit of Magic UI's
 * terminal component. Lines fade in one after another using CSS only.
 */
export interface TerminalLine {
  text: React.ReactNode;
  prompt?: boolean;
  className?: string;
}

export function Terminal({
  title,
  lines,
  className,
}: {
  title: string;
  lines: TerminalLine[];
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-lg border bg-card font-mono text-[13px] leading-6 shadow-[6px_6px_0_0_hsl(var(--foreground)/0.08)]",
        className,
      )}
    >
      <figcaption className="flex items-center gap-2 border-b px-4 py-2.5 text-xs text-muted-foreground">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full border border-foreground/25" />
          <span className="size-2.5 rounded-full border border-foreground/25" />
          <span className="size-2.5 rounded-full bg-primary" />
        </span>
        <span className="ml-2">{title}</span>
      </figcaption>
      <pre className="overflow-x-auto p-4 sm:p-5">
        <code>
          {lines.map((line, i) => (
            <span
              key={i}
              className={cn(
                "block animate-in fade-in slide-in-from-bottom-1 fill-mode-both duration-500",
                line.className,
              )}
              style={{ animationDelay: `${150 + i * 140}ms` }}
            >
              {line.prompt && <span className="select-none text-primary">$ </span>}
              {line.text || " "}
            </span>
          ))}
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-primary" aria-hidden />
        </code>
      </pre>
    </figure>
  );
}
