"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Course } from "@/lib/data/types";
import { CourseCard } from "./course-card";

/**
 * On wide screens the section pins and vertical scrolling drives the cards
 * sideways. On touch-sized screens, or with reduced motion, it is an ordinary
 * swipeable row.
 */
export function CourseRail({ courses, children }: { courses: Course[]; children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const wide = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const measure = () => {
      const overflow = track.scrollWidth - track.clientWidth;
      setDistance(wide.matches && !reduce ? Math.max(0, overflow) : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    wide.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", measure);
    };
  }, [reduce, courses.length]);

  const pinned = distance > 0;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["8%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10"
            : "py-20 sm:py-24"
        }
      >
        <div className="container">{children}</div>
        <motion.ul
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={
            "mt-10 flex gap-5 px-5 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))] " +
            (pinned
              ? "will-change-transform"
              : "snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden")
          }
        >
          {courses.map((course) => (
            <li
              key={course.id}
              className="w-[82vw] shrink-0 snap-center sm:w-[24rem] lg:h-[min(31rem,58vh)] lg:w-[25rem]"
            >
              <CourseCard course={course} />
            </li>
          ))}
        </motion.ul>
        {pinned && (
          <div className="container mt-8">
            <div className="h-px w-full bg-border">
              <motion.div className="h-px bg-foreground" style={{ width: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
