import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RevealText } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  label: string;
  title: string;
  /** A phrase inside `title` to run the highlighter through. */
  mark?: string;
  description?: string;
  action?: { href: string; label: string };
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  mark,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-5", className)}>
      <div className="max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-current opacity-70">
          {index && <span>{index}</span>}
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
          {label}
        </p>
        <h2 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
          <RevealText text={title} mark={mark} />
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-relaxed opacity-70 sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex h-11 items-center gap-2 rounded-full border border-current/25 px-5 text-sm font-medium transition-colors hover:border-highlight hover:bg-highlight hover:text-highlight-foreground"
        >
          {action.label}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({
  label,
  title,
  mark,
  description,
  image,
  children,
}: {
  label: string;
  title: string;
  mark?: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b">
      <div
        className={cn(
          "container grid items-end gap-10 py-14 sm:py-20",
          image && "lg:grid-cols-[1.4fr_1fr]",
        )}
      >
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-foreground/40" />
            {label}
          </p>
          <h1 className="display mt-5 max-w-4xl text-6xl sm:text-7xl lg:text-8xl">
            <RevealText text={title} mark={mark} onMount />
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
            <Image src={image} alt="" fill priority sizes="480px" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
