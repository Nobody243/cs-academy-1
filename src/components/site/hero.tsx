"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight, Hand, MessageSquare, Mic, Video } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Counter } from "@/components/motion/counter";
import { Button } from "@/components/ui/button";
import { DepthScene } from "./depth-scene";

const EASE = [0.22, 1, 0.36, 1] as const;

type Facts = { value: number; label: string }[];

function usePointer(still: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 50, damping: 16 });
  const pointerY = useSpring(rawY, { stiffness: 50, damping: 16 });
  const handlers = {
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (still || event.pointerType !== "mouse") return;
      const box = event.currentTarget.getBoundingClientRect();
      rawX.set((event.clientX - box.left) / box.width - 0.5);
      rawY.set((event.clientY - box.top) / box.height - 0.5);
    },
    onPointerLeave: () => {
      rawX.set(0);
      rawY.set(0);
    },
  };
  return { pointerX, pointerY, handlers };
}

/** The strip of call controls that makes the shrunken scene read as a live lesson. */
function CallChrome({ opacity, big }: { opacity?: MotionValue<number>; big?: boolean }) {
  const scale = big ? "text-[1.7rem] gap-5 p-8" : "text-[11px] gap-2 p-3";
  const pill = big ? "gap-4 px-7 py-3.5" : "gap-1.5 px-2.5 py-1";
  const icon = big ? "size-8" : "size-3.5";
  const button = big ? "size-[4.5rem]" : "size-7";

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute inset-0 flex flex-col justify-between font-mono ${scale}`}
      style={{ opacity }}
    >
      <div className="flex items-start justify-between">
        <span className={`flex items-center rounded-full bg-black/60 text-white backdrop-blur ${pill}`}>
          <span className="relative flex size-[0.6em]">
            <span className="absolute inset-0 animate-ping rounded-full bg-highlight opacity-70" />
            <span className="relative size-full rounded-full bg-highlight" />
          </span>
          LIVE · CS 201 · Lecture 7
        </span>
        <span className={`rounded-full bg-black/60 text-white backdrop-blur ${pill}`}>24 watching</span>
      </div>
      <div className="flex justify-center">
        <div className={`flex items-center rounded-full bg-black/60 text-white backdrop-blur ${pill}`}>
          {[Mic, Video, Hand, MessageSquare].map((Icon, i) => (
            <span
              key={i}
              className={`grid place-items-center rounded-full ${button} ${
                i === 2 ? "bg-highlight text-highlight-foreground" : "bg-white/15"
              }`}
            >
              <Icon className={icon} />
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Pitch({ facts, headingId }: { facts: Facts; headingId?: string }) {
  return (
    <>
      <p className="eyebrow flex items-center gap-3">
        <span aria-hidden className="h-px w-10 bg-foreground/40" />A course platform demo
      </p>
      <p id={headingId} className="display mt-5 text-[clamp(3.25rem,6.4vw,6.5rem)]">
        Computer science, taught <span className="mark">properly.</span>
      </p>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
        Short lessons, real assignments and written feedback. Browse the catalogue, then step
        into the student or teacher portal to see how a term actually runs.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="highlight" className="group">
          <Link href="/courses">
            Browse courses
            <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-foreground/25">
          <Link href="/auth/signin">Try the portals</Link>
        </Button>
      </div>
      <dl className="mt-10 grid max-w-md grid-cols-4 gap-4 border-t border-foreground/15 pt-6">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dd className="display text-5xl xl:text-6xl">
              <Counter value={fact.value} />
            </dd>
            <dt className="eyebrow mt-2 !text-[10px] sm:!text-xs">{fact.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-[11px] text-muted-foreground">
        Counts from the sample catalogue.
      </p>
    </>
  );
}

function Headline({ still }: { still: boolean }) {
  return (
    <span aria-hidden className="display block text-[clamp(3.4rem,7.6vw,7.5rem)] text-foreground">
      {["Computer science,", "taught properly."].map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.14em] [margin-bottom:-0.14em]">
          <motion.span
            className="block"
            initial={still ? false : { y: "108%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.55 + i * 0.12 }}
          >
            {i === 1 ? (
              <>
                taught <span className="mark">properly.</span>
              </>
            ) : (
              line
            )}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Wide screens: the classroom fills the viewport, then scrolling pulls the
 * camera back until the room sits inside a laptop as a live online lesson,
 * while the pitch slides in beside it.
 */
function PinnedHero({ facts }: { facts: Facts }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const { pointerX, pointerY, handlers } = usePointer(still);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const spring = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const settled = useMotionValue(1);
  const p = still ? settled : spring;

  const scale = useTransform(p, [0, 0.72], [1, 0.47], { clamp: true });
  const x = useTransform(p, [0, 0.72], ["0vw", "23.5vw"], { clamp: true });
  const y = useTransform(p, [0, 0.72], ["0vh", "-3vh"], { clamp: true });
  const radius = useTransform(p, [0, 0.5], [0, 36], { clamp: true });
  const bezel = useTransform(p, [0.15, 0.6], [0, 30], { clamp: true });
  const frame = useMotionTemplate`0 0 0 ${bezel}px hsl(var(--bezel)), 0 60px 90px -20px rgb(0 0 0 / 0.45)`;
  const baseOpacity = useTransform(p, [0.5, 0.72], [0, 1]);
  const chromeOpacity = useTransform(p, [0.45, 0.7], [0, 1]);
  const introOpacity = useTransform(p, [0, 0.2], [1, 0]);
  const introY = useTransform(p, [0, 0.2], [0, -60]);
  const pitchOpacity = useTransform(p, [0.42, 0.74], [0, 1]);
  const pitchX = useTransform(p, [0.42, 0.74], [-48, 0]);
  const pitchEvents = useTransform(p, (v) => (v > 0.55 ? "auto" : "none"));
  // The title floats nearest the camera, so it slides the most against the pointer.
  const titleX = useTransform(pointerX, (v) => v * -46);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className={still ? "relative hidden h-screen lg:block" : "relative hidden h-[240vh] lg:block"}
      {...handlers}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* The room, which becomes the laptop screen. */}
        <motion.div className="absolute inset-0 origin-center" style={{ scale, x, y }}>
          <motion.div
            className="absolute inset-0 overflow-hidden"
            style={{ borderRadius: radius, boxShadow: frame }}
          >
            <DepthScene pointerX={pointerX} pointerY={pointerY} progress={p} still={still} />
            {/* Wash on the glass wall so the title reads; gone once the room is a screen. */}
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/50 via-30% to-transparent to-60%"
              style={{ opacity: introOpacity }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-background/0 dark:bg-background/35"
              style={{ opacity: introOpacity }}
            />
            <CallChrome opacity={chromeOpacity} big />
          </motion.div>
          {/* Laptop base */}
          <motion.div
            aria-hidden
            className="absolute -inset-x-[9%] top-[calc(100%+30px)] h-11 rounded-b-[2.5rem] rounded-t-md bg-[hsl(var(--bezel))]"
            style={{ opacity: baseOpacity }}
          >
            <span className="absolute left-1/2 top-0 h-3 w-48 -translate-x-1/2 rounded-b-xl bg-black/25" />
          </motion.div>
        </motion.div>

        {/* Opening title, over the room. */}
        <motion.div
          className="container pointer-events-none absolute inset-x-0 bottom-[11vh]"
          style={{ opacity: introOpacity, y: introY, x: titleX }}
        >
          <motion.p
            aria-hidden
            className="eyebrow mb-5 flex items-center gap-3 !text-foreground/70"
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative size-full rounded-full bg-primary" />
            </span>
            CS 201 · Lecture 7 · in session
          </motion.p>
          <Headline still={still} />
          <motion.p
            aria-hidden
            className="mt-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground/70"
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <span className="grid size-9 animate-bounce place-items-center rounded-full border border-current/40">
              <ArrowDown className="size-4" />
            </span>
            Scroll to take the class online
          </motion.p>
        </motion.div>

        {/* The pitch, once the room has become a screen. */}
        <motion.div
          className="container absolute inset-0 flex items-center"
          style={{ opacity: pitchOpacity, x: pitchX, pointerEvents: pitchEvents }}
        >
          <div className="w-[44%] pt-10">
            <h1 className="sr-only">Computer science, taught properly.</h1>
            <Pitch facts={facts} headingId="hero-heading" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Phones and tablets: the same scene in a device frame, with the pitch underneath. */
function StackedHero({ facts }: { facts: Facts }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const { pointerX, pointerY, handlers } = usePointer(still);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section ref={ref} className="lg:hidden" {...handlers}>
      <div className="px-3 pt-3 sm:px-5">
        <motion.div
          className="relative aspect-[16/11] origin-top overflow-hidden rounded-[1.75rem] border-[6px] border-[hsl(var(--bezel))]"
          style={still ? undefined : { scale }}
        >
          <DepthScene pointerX={pointerX} pointerY={pointerY} progress={scrollYProgress} still={still} />
          <CallChrome />
        </motion.div>
      </div>
      <div className="container pb-16 pt-10">
        <h1 className="sr-only">Computer science, taught properly.</h1>
        <Pitch facts={facts} />
      </div>
    </section>
  );
}

export function Hero({ facts }: { facts: Facts }) {
  return (
    <>
      <PinnedHero facts={facts} />
      <StackedHero facts={facts} />
    </>
  );
}
