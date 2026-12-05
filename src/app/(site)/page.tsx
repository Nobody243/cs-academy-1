import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/site/course-card";
import { InstructorCard } from "@/components/site/instructor-card";
import { Marquee } from "@/components/site/marquee";
import { SectionHeading } from "@/components/site/section-heading";
import { Terminal } from "@/components/site/terminal";
import { WebinarList } from "@/components/site/webinar-list";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs, howItWorks, tracks } from "@/data/site";
import { loadPublic } from "@/lib/data/server";

// Sample dates are relative to "today", so regenerate the page periodically.
export const revalidate = 3600;

export default async function HomePage() {
  const [courses, instructors, webinars] = await Promise.all([
    loadPublic((d) => d.listCourses(), []),
    loadPublic((d) => d.listInstructors(), []),
    loadPublic((d) => d.listWebinars(), []),
  ]);

  const featured = courses.filter((c) => c.featured).slice(0, 3);
  const shown = featured.length > 0 ? featured : courses.slice(0, 3);
  const topics = [...new Set(courses.flatMap((c) => c.topics))];
  const facts = [
    { value: courses.length, label: "courses" },
    { value: tracks.length, label: "tracks" },
    { value: courses.reduce((n, c) => n + c.lessonCount, 0), label: "lessons" },
    { value: instructors.length, label: "instructors" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        />
        <div className="container relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="text-primary">{"//"}</span> a course platform demo
            </p>
            <h1 className="display mt-5 text-[clamp(3rem,8vw,6rem)]">
              Computer science, taught <em className="text-primary">properly</em>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Short lessons, real assignments and written feedback. Browse the catalogue, then
              step into the student or teacher portal to see how a term actually runs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/courses">
                  Browse courses
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/auth/signin">Try the portals</Link>
              </Button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-4 border-t pt-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dd className="font-serif text-4xl">{fact.value}</dd>
                  <dt className="eyebrow mt-1">{fact.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              Counts from the sample catalogue.
            </p>
          </div>

          <Terminal
            title="student@cs-academy: ~"
            lines={[
              { prompt: true, text: "academy enrol cs-201" },
              { text: "enrolled: Data Structures and Algorithms", className: "text-muted-foreground" },
              { text: "" },
              { prompt: true, text: "academy status" },
              { text: "progress   ████████░░░░░░░░  47%" },
              { text: "next       Balancing: red-black trees", className: "text-muted-foreground" },
              { text: "due        Lab: route planner (in 5 days)", className: "text-muted-foreground" },
              { text: "" },
              { prompt: true, text: "academy submit lab-hash-map ./src" },
              { text: "submitted. feedback usually arrives within 3 days.", className: "text-muted-foreground" },
            ]}
          />
        </div>

        {topics.length > 0 && (
          <div className="relative border-t bg-card py-3">
            <Marquee className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {topics.map((topic) => (
                <span key={topic} className="flex items-center [gap:var(--gap)]">
                  {topic}
                  <span aria-hidden className="text-primary">
                    /
                  </span>
                </span>
              ))}
            </Marquee>
          </div>
        )}
      </section>

      {/* Featured courses */}
      <section className="container py-20 sm:py-24">
        <SectionHeading
          index="01"
          label="Featured courses"
          title="Start with one of these."
          action={{ href: "/courses", label: "All courses" }}
        />
        {shown.length > 0 ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
            No courses have been published yet.
          </p>
        )}
      </section>

      {/* Tracks */}
      <section className="border-y bg-card">
        <div className="container py-20 sm:py-24">
          <SectionHeading
            index="02"
            label="Learning tracks"
            title="Five ways through the catalogue."
            description="Each track is a sequence of courses that build on one another. Take one course or follow the whole path."
          />
          <ol className="mt-10 border-t">
            {tracks.map((track, i) => (
              <li key={track.name}>
                <Link
                  href={`/courses?track=${encodeURIComponent(track.name)}`}
                  className="group grid items-baseline gap-x-8 gap-y-2 border-b py-6 transition-colors hover:bg-background sm:grid-cols-[3rem_14rem_1fr_auto] sm:px-3"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-3xl leading-none">{track.name}</span>
                  <span className="text-sm text-muted-foreground">{track.blurb}</span>
                  <span className="flex items-center gap-3 font-mono text-xs">
                    {track.path}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-20 sm:py-24">
        <SectionHeading index="03" label="How it works" title="From first lesson to feedback." />
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <li key={step.title} className="bg-background p-6">
              <span className="font-mono text-xs text-primary">step {i + 1}</span>
              <h3 className="mt-6 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Instructors */}
      {instructors.length > 0 && (
        <section className="border-t">
          <div className="container py-20 sm:py-24">
            <SectionHeading
              index="04"
              label="Instructors"
              title="Taught by people who mark your work."
              description="Sample profiles. The instructors shown here are fictional."
              action={{ href: "/instructors", label: "Meet the instructors" }}
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {instructors.slice(0, 3).map((instructor) => (
                <li key={instructor.id}>
                  <InstructorCard instructor={instructor} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Webinars */}
      <section id="webinars" className="scroll-mt-16 border-t bg-card">
        <div className="container py-20 sm:py-24">
          <SectionHeading
            index="05"
            label="Upcoming webinars"
            title="Open sessions, one topic each."
            description="Live sessions run by instructors. In this demo they are schedule entries only."
          />
          <div className="mt-10">
            <WebinarList webinars={webinars.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container scroll-mt-16 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading index="06" label="Questions" title="What you are looking at." />
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="py-5 text-left text-base">{faq.q}</AccordionTrigger>
                <AccordionContent className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-foreground text-background">
        <div className="container flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-background/60">
              No sign-up required
            </p>
            <h2 className="display mt-3 max-w-2xl text-4xl sm:text-6xl">
              See it from both sides of the classroom.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/auth/signin">Open the demo portals</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/30 bg-transparent text-background hover:bg-background hover:text-foreground"
            >
              <Link href="/courses">Browse courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
