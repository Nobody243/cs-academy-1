import { Check, ChevronRight, FileText, FlaskConical, ListChecks, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnrollButton } from "@/components/site/enroll-button";
import { InitialsAvatar } from "@/components/site/initials-avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { courseImage } from "@/data/media";
import { flattenLessons } from "@/lib/data/helpers";
import { loadPublic } from "@/lib/data/server";
import type { LessonKind } from "@/lib/data/types";
import { formatDuration } from "@/lib/format";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

const kindIcon: Record<LessonKind, typeof PlayCircle> = {
  video: PlayCircle,
  reading: FileText,
  lab: FlaskConical,
  quiz: ListChecks,
};

export async function generateStaticParams() {
  const courses = await loadPublic((d) => d.listCourses(), []);
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await loadPublic((d) => d.getCourse(slug), null);
  return course ? { title: course.title, description: course.summary } : { title: "Course not found" };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = await loadPublic((d) => d.getCourse(slug), null);
  if (!course) notFound();

  const lessons = flattenLessons(course.modules);
  const totalMinutes = lessons.reduce((n, l) => n + l.minutes, 0);
  const facts = [
    { label: "Track", value: course.track },
    { label: "Level", value: course.level },
    { label: "Length", value: `${course.weeks} weeks` },
    { label: "Workload", value: `${course.hoursPerWeek} hours / week` },
    { label: "Lessons", value: `${lessons.length} (${formatDuration(totalMinutes)})` },
  ];

  return (
    <>
      <section className="border-b">
        <div className="container grid items-end gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Link href="/courses" className="hover:text-foreground">
              Courses
            </Link>
            <ChevronRight aria-hidden className="size-3" />
            <span>{course.track}</span>
          </nav>
          <p className="mt-8"><span className="rounded-full bg-highlight px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-highlight-foreground">{course.code}</span></p>
          <h1 className="display mt-5 max-w-4xl text-6xl sm:text-7xl lg:text-8xl">{course.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{course.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Topics">
            {course.topics.map((topic) => (
              <li key={topic}>
                <Badge variant="secondary" className="rounded-full font-mono font-normal">
                  {topic}
                </Badge>
              </li>
            ))}
          </ul>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:aspect-[4/3]">
            <Image
              src={courseImage(course)}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_22rem] lg:py-16">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="eyebrow">
              About this course
            </h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{course.description}</p>
          </section>

          {course.outcomes.length > 0 && (
            <section aria-labelledby="outcomes-heading">
              <h2 id="outcomes-heading" className="eyebrow">
                By the end you will be able to
              </h2>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-sm leading-relaxed">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="syllabus-heading">
            <h2 id="syllabus-heading" className="eyebrow">
              Syllabus
            </h2>
            {course.modules.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                The syllabus for this course has not been published yet.
              </p>
            ) : (
              <Accordion type="multiple" defaultValue={["module-0"]} className="mt-4 border-t">
                {course.modules.map((module, i) => (
                  <AccordionItem key={module.title} value={`module-${i}`}>
                    <AccordionTrigger className="gap-4 py-5 hover:no-underline">
                      <span className="flex flex-1 items-baseline gap-4 text-left">
                        <span className="font-mono text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-2xl leading-tight">{module.title}</span>
                      </span>
                      <span className="hidden font-mono text-xs font-normal text-muted-foreground sm:block">
                        {module.lessons.length} lessons
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="ml-0 divide-y rounded-2xl border sm:ml-9">
                        {module.lessons.map((lesson) => {
                          const Icon = kindIcon[lesson.kind];
                          return (
                            <li key={lesson.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                              <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                              <span className="flex-1">{lesson.title}</span>
                              <span className="font-mono text-xs capitalize text-muted-foreground">
                                {lesson.kind} · {lesson.minutes} min
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <Card className="rounded-3xl shadow-none">
            <CardContent className="space-y-5 p-6">
              <EnrollButton courseId={course.id} slug={course.slug} />
              <dl className="divide-y border-t text-sm">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="text-right font-mono text-xs leading-5">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          {course.instructor && (
            <Card className="rounded-3xl shadow-none">
              <CardContent className="p-6">
                <h2 className="eyebrow">Instructor</h2>
                <div className="mt-4 flex items-center gap-3">
                  <InitialsAvatar name={course.instructor.name} className="size-11" />
                  <div>
                    <p className="font-display text-xl leading-tight">{course.instructor.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {course.instructor.headline}
                    </p>
                  </div>
                </div>
                {course.instructor.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {course.instructor.bio}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </>
  );
}
