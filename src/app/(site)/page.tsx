import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Counter } from "@/components/motion/counter";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { CourseMap } from "@/components/site/course-map";
import { CourseRail } from "@/components/site/course-rail";
import { Hero } from "@/components/site/hero";
import { Intro } from "@/components/site/intro";
import { InstructorCard } from "@/components/site/instructor-card";
import { Journey } from "@/components/site/journey";
import { Marquee } from "@/components/site/marquee";
import { SectionHeading } from "@/components/site/section-heading";
import { TrackList } from "@/components/site/track-list";
import { Wave } from "@/components/site/wave";
import { WebinarList } from "@/components/site/webinar-list";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { scenes } from "@/data/media";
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

  // Featured courses lead the rail; the rest of the catalogue follows.
  const rail = [...courses].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
  const topics = [...new Set(courses.flatMap((c) => c.topics))];
  const facts = [
    { value: courses.length, label: "courses" },
    { value: tracks.length, label: "tracks" },
    { value: courses.reduce((n, c) => n + c.lessonCount, 0), label: "lessons" },
    { value: instructors.length, label: "instructors" },
  ];

  return (
    <>
      <Intro />
      <Hero />

      {/* The hero's ground carries straight on into this band. */}
      <section className="board relative">
        <div className="container pb-14 pt-6 sm:pb-20 sm:pt-10">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <p className="display max-w-2xl text-balance text-4xl sm:text-5xl lg:text-6xl">
              One sample term, built to be{" "}
              <span className="text-highlight">clicked through.</span>
            </p>
            <dl className="grid grid-cols-4 gap-3 sm:gap-10">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dd className="display text-5xl text-highlight sm:text-6xl">
                    <Counter value={fact.value} />
                  </dd>
                  <dt className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] opacity-70 sm:text-xs sm:tracking-[0.14em]">
                    {fact.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {topics.length > 0 && (
          <div className="relative z-10 -rotate-1 scale-[1.02] bg-highlight py-4 text-highlight-foreground">
            <Marquee className="display text-3xl uppercase sm:text-4xl">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="flex items-center [gap:var(--gap)]"
                >
                  {topic}
                  <span
                    aria-hidden
                    className="size-2.5 rounded-full bg-current"
                  />
                </span>
              ))}
            </Marquee>
          </div>
        )}
        <Wave className="fill-background" />
      </section>

      {/* Courses */}
      {rail.length > 0 ? (
        <CourseRail courses={rail}>
          <SectionHeading
            index="01"
            label="The catalogue"
            title="Start with one of these."
            mark="one of these."
            action={{ href: "/courses", label: "All courses" }}
          />
        </CourseRail>
      ) : (
        <section className="container py-20">
          <SectionHeading
            index="01"
            label="The catalogue"
            title="Start with one of these."
          />
          <p className="mt-10 rounded-3xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No courses have been published yet.
          </p>
        </section>
      )}

      {/* Tracks */}
      <Wave shape={1} className="fill-[hsl(var(--board))]" />
      <section className="board">
        <div className="container pb-20 pt-10 sm:pb-24 sm:pt-14">
          <SectionHeading
            index="02"
            label="Learning tracks"
            title="Five ways through the catalogue."
            mark="Five ways"
            description="Each track is a line on the map: a sequence of courses that build on one another. Pick a stop, or follow a line to the end."
          />
          {courses.length > 0 ? (
            <div className="mt-12">
              <CourseMap
                courses={courses}
                tracks={tracks.map((track) => track.name)}
              />
            </div>
          ) : null}
          <div className="mt-16">
            <TrackList tracks={tracks} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="board">
          <Wave shape={2} flip className="fill-background" />
        </div>
        <div>
          <div className="container pb-20 pt-10 sm:pb-28 sm:pt-14">
            <SectionHeading
              index="03"
              label="How it works"
              title="From first lesson to feedback."
              mark="feedback."
              description="One week in a course, start to finish. Keep scrolling."
            />
            <div className="mt-12">
              <Journey steps={howItWorks} />
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="container grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <ParallaxImage
          src={scenes.group}
          alt="Students working through a problem together around a laptop"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[4/5] rounded-[2rem] sm:aspect-[4/3] lg:aspect-[4/5]"
        />
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-foreground/40" />
            The approach
          </p>
          <p className="display mt-6 text-4xl sm:text-5xl lg:text-6xl">
            <RevealText
              text="You build the hash map before you import one. Libraries make more sense once you know what they are saving you from."
              mark="before you import one."
            />
          </p>
          <Reveal delay={0.2}>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group mt-10 border-foreground/25"
            >
              <Link href="/about">
                How the academy teaches
                <ArrowRight
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Instructors */}
      {instructors.length > 0 && (
        <section>
          <div className="container pb-20 pt-6 sm:pb-28 sm:pt-10">
            <SectionHeading
              index="04"
              label="Instructors"
              title="Taught by the people who mark your work."
              mark="mark your work."
              description="Sample profiles. The instructors are fictional; the portraits are stock photography."
              action={{ href: "/instructors", label: "Meet all six" }}
            />
            <ul className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {instructors.slice(0, 4).map((instructor, i) => (
                <Reveal
                  as="li"
                  key={instructor.id}
                  delay={i * 0.08}
                  className={i % 2 ? "lg:mt-14" : ""}
                >
                  <InstructorCard instructor={instructor} compact />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Webinars */}
      <Wave shape={1} flip className="fill-secondary" />
      <section id="webinars" className="scroll-mt-16 bg-secondary">
        <div className="container pb-16 pt-10 sm:pb-20 sm:pt-14">
          <SectionHeading
            index="05"
            label="Upcoming webinars"
            title="Open sessions, one topic each."
            mark="one topic each."
            description="Live sessions run by instructors. In this demo they are schedule entries only."
          />
          <Reveal className="mt-12">
            <WebinarList webinars={webinars.slice(0, 4)} />
          </Reveal>
        </div>
        <Wave shape={0} className="fill-background" />
      </section>

      {/* FAQ */}
      <section id="faq" className="container scroll-mt-16 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            index="06"
            label="Questions"
            title="What you are looking at."
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="font-display py-6 text-left text-2xl hover:no-underline sm:text-3xl">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-prose text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="board relative overflow-hidden rounded-[2.5rem]">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 size-80 rounded-full bg-highlight sm:size-[28rem]"
          />
          <div className="container relative py-20 sm:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] opacity-70">
              No sign-up required
            </p>
            <h2 className="display mt-5 max-w-4xl text-6xl sm:text-8xl">
              <RevealText
                text="See it from both sides of the classroom."
                mark="both sides"
              />
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="highlight">
                <Link href="/auth/signin">Open the demo portals</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 text-inherit hover:bg-white hover:text-[hsl(var(--board))]"
              >
                <Link href="/courses">Browse courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
