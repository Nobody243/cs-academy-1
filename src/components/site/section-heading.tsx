import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  label: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-4", className)}>
      <div className="max-w-2xl">
        <p className="eyebrow">
          {index && <span className="mr-2 text-primary">{index}</span>}
          {label}
        </p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-muted-foreground">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-1.5 font-mono text-sm link-underline"
        >
          {action.label}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative border-b">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="container relative py-14 sm:py-20">
        <p className="eyebrow">{label}</p>
        <h1 className="display mt-4 max-w-3xl text-5xl sm:text-6xl">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}
