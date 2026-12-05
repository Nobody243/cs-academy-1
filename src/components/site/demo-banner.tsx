import { site } from "@/data/site";

export function DemoBanner() {
  return (
    <div className="board">
      <p className="container py-1.5 text-center font-mono text-[11px] leading-relaxed sm:text-xs">
        <span className="mr-2 rounded-full bg-highlight px-2 py-0.5 font-medium uppercase tracking-wider text-highlight-foreground">
          Demo
        </span>
        {site.demoNotice}
      </p>
    </div>
  );
}
