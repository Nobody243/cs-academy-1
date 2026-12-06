"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import type { Course, Level } from "@/lib/data/types";
import { cn } from "@/lib/utils";

type MapCourse = Pick<
  Course,
  "slug" | "code" | "title" | "track" | "level" | "weeks" | "lessonCount"
>;

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced"];

/** One colour per line, in the order the tracks are listed. */
const LINES = ["#FFC933", "#FF7A59", "#9D92F5", "#5ED3C3", "#F28BD0"];

const EASE = [0.22, 1, 0.36, 1] as const;

const number = (code: string) => Number(code.replace(/\D/g, "")) || 0;

/**
 * The catalogue drawn like a transit map: one line per track, one stop per
 * course, placed left to right by level. On wide screens the stops sit under
 * three level columns; on narrow ones they simply follow each other.
 */
export function CourseMap({
  courses,
  tracks,
}: {
  courses: MapCourse[];
  tracks: string[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const still = useReducedMotion();

  const lanes = tracks
    .map((track, index) => ({
      track,
      colour: LINES[index % LINES.length],
      stops: courses
        .filter((course) => course.track === track)
        .sort((a, b) => number(a.code) - number(b.code)),
    }))
    .filter((lane) => lane.stops.length > 0);

  if (lanes.length === 0) return null;

  return (
    <div onPointerLeave={() => setActive(null)}>
      <div className="hidden grid-cols-[13rem_1fr] border-b border-current/20 pb-4 lg:grid">
        <p className="font-mono text-xs uppercase tracking-[0.14em] opacity-60">
          Track
        </p>
        <div className="grid grid-cols-3">
          {LEVELS.map((level) => (
            <p
              key={level}
              className="font-mono text-xs uppercase tracking-[0.14em] opacity-60"
            >
              {level}
            </p>
          ))}
        </div>
      </div>

      <ol className="grid gap-y-9 pt-2 lg:gap-y-0 lg:pt-0">
        {lanes.map((lane, row) => (
          <li
            key={lane.track}
            onPointerEnter={(event) =>
              event.pointerType === "mouse" && setActive(lane.track)
            }
            className="grid gap-4 transition-opacity duration-300 lg:grid-cols-[13rem_1fr] lg:gap-0 lg:border-b lg:border-current/10 lg:py-7"
            style={{ opacity: active && active !== lane.track ? 0.35 : 1 }}
          >
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] lg:h-5">
              <span
                aria-hidden
                className="h-0.5 w-6 rounded-full"
                style={{ background: lane.colour }}
              />
              {lane.track}
            </p>

            <div className="relative">
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-[9px] h-0.5 origin-left rounded-full"
                style={{ background: lane.colour }}
                initial={still ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 1.1, ease: EASE, delay: row * 0.12 }}
              />
              <ul className="relative flex gap-3 sm:gap-6 lg:grid lg:grid-cols-3 lg:gap-0">
                {LEVELS.map((level) => {
                  const stops = lane.stops.filter(
                    (course) => course.level === level,
                  );
                  return (
                    <li
                      key={level}
                      className={cn(
                        "gap-3 sm:gap-6",
                        stops.length > 0 ? "flex" : "hidden lg:flex",
                      )}
                    >
                      {stops.map((course) => {
                        const order = lane.stops.indexOf(course);
                        return (
                          <motion.div
                            key={course.slug}
                            initial={still ? false : { opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-12% 0px" }}
                            transition={{
                              duration: 0.6,
                              ease: EASE,
                              delay: 0.35 + row * 0.12 + order * 0.18,
                            }}
                          >
                            <Link
                              href={`/courses/${course.slug}`}
                              className="group/stop grid w-[5.4rem] gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-offset-4 focus-visible:ring-offset-[hsl(var(--board))] sm:w-32 lg:w-36"
                            >
                              <span
                                aria-hidden
                                className="size-5 rounded-full border-[3px] bg-[hsl(var(--board))] transition-[background-color,transform] duration-300 group-hover/stop:scale-125 group-hover/stop:bg-[var(--line)] group-focus-visible/stop:bg-[var(--line)]"
                                style={
                                  {
                                    borderColor: lane.colour,
                                    "--line": lane.colour,
                                  } as React.CSSProperties
                                }
                              />
                              <span className="font-mono text-xs">
                                {course.code}
                              </span>
                              <span className="text-[11px] leading-snug opacity-70 transition-opacity group-hover/stop:opacity-100 sm:text-xs">
                                {course.title}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-50 lg:opacity-0 lg:transition-opacity lg:group-hover/stop:opacity-60 lg:group-focus-visible/stop:opacity-60">
                                <span className="lg:hidden">
                                  {course.level} ·{" "}
                                </span>
                                {course.weeks} wk · {course.lessonCount} lessons
                              </span>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
