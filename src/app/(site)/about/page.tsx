import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { scenes } from "@/data/media";
import { principles } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "What CS Academy is: a portfolio project demonstrating a course platform.",
};

const stack = [
  ["Framework", "Next.js App Router, React, TypeScript"],
  ["Interface", "Tailwind CSS, shadcn/ui on Radix primitives"],
  ["Data", "Supabase (Postgres, Auth, row level security)"],
  ["Demo mode", "Built-in sample data, cookie session, browser storage"],
  ["Forms", "React Hook Form with Zod validation"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title="A school that exists to show how one could work."
        mark="how one could work."
        image={scenes.library}
        description="CS Academy is a portfolio project: a complete course platform built around a fictional computer science school."
      />

      <section className="container grid gap-12 py-14 lg:grid-cols-[1fr_1.3fr] lg:py-20">
        <SectionHeading label="The idea" title="What this project demonstrates." className="lg:self-start" />
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          <p>
            Course platforms have three audiences with very different needs: a visitor deciding
            what to study, a student trying to keep up with the week, and a teacher with a queue
            of work to mark. This project builds all three views on one data model.
          </p>
          <p className="text-muted-foreground">
            The public site is a catalogue with search and filters. The student portal covers
            lessons, progress, assignments, grades and a schedule. The teacher portal covers
            course authoring, rosters, a grading queue and session scheduling.
          </p>
          <p className="text-muted-foreground">
            Nothing here is real: there is no school, no staff and no students. The names,
            courses, grades and dates are sample data written for the demo.
          </p>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="container py-14 lg:py-20">
          <SectionHeading
            label="Teaching principles"
            title="How the fictional academy teaches."
            description="The sample courses were written to follow a consistent approach."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2">
            {principles.map((principle, i) => (
              <li key={principle.title} className="bg-background p-6 sm:p-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-6 text-4xl leading-none">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {principle.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container grid gap-12 py-14 lg:grid-cols-[1fr_1.3fr] lg:py-20">
        <SectionHeading label="Under the hood" title="How it is built." className="lg:self-start" />
        <div>
          <dl className="divide-y border-y">
            {stack.map(([term, detail]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="eyebrow pt-0.5">{term}</dt>
                <dd className="text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/auth/signin">Try the portals</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/courses">Browse courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
