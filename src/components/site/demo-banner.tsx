import { site } from "@/data/site";

export function DemoBanner() {
  return (
    <div className="border-b bg-foreground text-background">
      <p className="container py-1.5 text-center font-mono text-[11px] leading-relaxed sm:text-xs">
        <span className="mr-2 rounded-sm bg-primary px-1.5 py-0.5 font-medium uppercase tracking-wider text-primary-foreground">
          Demo
        </span>
        {site.demoNotice}
      </p>
    </div>
  );
}
