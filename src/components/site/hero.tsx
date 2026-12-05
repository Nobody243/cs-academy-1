"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Counter } from "@/components/motion/counter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type Facts = { value: number; label: string }[];

type Depth = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  progress: MotionValue<number>;
  still: boolean;
};

/**
 * One thing floating in the hero. `depth` is how near it is to the reader:
 * nearer things slide further against the pointer and leave faster on scroll,
 * which is what makes the collage read as layers rather than a flat picture.
 */
function Floating({
  pointerX,
  pointerY,
  progress,
  still,
  depth,
  rotate = 0,
  order = 0,
  className,
  children,
}: Depth & {
  depth: number;
  rotate?: number;
  order?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const x = useTransform(pointerX, (v) => v * -depth * 1.1);
  const y = useTransform([pointerY, progress], ([py, p]: number[]) => py * -depth * 0.7 - p * depth * 5.5);
  const tilt = useTransform(pointerX, (v) => rotate + v * depth * 0.05);

  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={still ? { rotate } : { x, y, rotate: tilt }}
    >
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.72, y: 70 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.15, ease: EASE, delay: 0.25 + order * 0.09 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Photo({ src, ratio, near }: { src: string; ratio: string; near?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.4rem] bg-muted ring-1 ring-foreground/10",
        near
          ? "shadow-[0_40px_70px_-25px_rgb(0_0_0/0.55)]"
          : "shadow-[0_24px_45px_-22px_rgb(0_0_0/0.45)]",
      )}
      style={{ aspectRatio: ratio }}
    >
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" priority />
    </div>
  );
}

/** Round stamp with text set on a circle, turning slowly. */
function Stamp() {
  return (
    <div className="relative grid size-[7.5rem] place-items-center rounded-full bg-highlight text-highlight-foreground shadow-xl xl:size-36">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path id="hero-stamp" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-current font-mono text-[8.6px] uppercase tracking-[0.2em]">
          <textPath href="#hero-stamp">Sample term · nine courses · five tracks ·</textPath>
        </text>
      </svg>
      <span className="display text-4xl xl:text-5xl">CS</span>
    </div>
  );
}

function CodeChip() {
  return (
    <div className="board rounded-2xl px-5 py-3.5 font-mono text-sm shadow-2xl ring-1 ring-white/10 xl:text-base">
      <span className="text-highlight">while</span> curious: <span className="text-highlight">learn</span>()
    </div>
  );
}

function FeedbackNote() {
  return (
    <div className="w-60 rounded-2xl border bg-card p-4 text-card-foreground shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="eyebrow !text-[10px]">Lab 3 · marked</span>
        <span className="grid size-6 place-items-center rounded-full bg-highlight text-highlight-foreground">
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      </div>
      <p className="mt-3 text-sm leading-snug">
        “Clean recursion. Name the base case and this is a model answer.”
      </p>
      <div className="mt-3 flex items-end justify-between border-t pt-3">
        <span className="font-mono text-[11px] text-muted-foreground">Written feedback</span>
        <span className="display text-3xl">92%</span>
      </div>
    </div>
  );
}

function Headline({ still }: { still: boolean }) {
  return (
    <h1 className="display text-[clamp(3.3rem,9.4vw,10.25rem)]">
      <span className="sr-only">Computer science, taught properly.</span>
      <span aria-hidden>
        {["Computer science,", "taught properly."].map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.26em] [margin-bottom:-0.26em]">
            <motion.span
              className="block"
              initial={still ? false : { y: "115%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.12 }}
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
    </h1>
  );
}

/**
 * Opening section: a very large headline in the middle of a collage of
 * photographs, a stamp, a line of code and a marked assignment. Every piece
 * sits at its own depth and answers the pointer and the scroll.
 */
export function Hero({ facts }: { facts: Facts }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 46, damping: 15 });
  const pointerY = useSpring(rawY, { stiffness: 46, damping: 15 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const depth = { pointerX, pointerY, progress, still };

  const titleX = useTransform(pointerX, (v) => v * 14);
  const titleY = useTransform(progress, (v) => v * 90);
  const titleOpacity = useTransform(progress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      onPointerMove={(event) => {
        if (still || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        rawX.set((event.clientX - box.left) / box.width - 0.5);
        rawY.set((event.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]" />

      {/* Collage, wide screens: far pieces first, nearest last. */}
      <div className="absolute inset-0 hidden lg:block">
        <Floating {...depth} depth={16} rotate={-5} order={0} className="left-[-2.5%] top-[7%] w-[20vw]">
          <Photo src="/images/courses/algorithms.jpg" ratio="4 / 3" />
        </Floating>
        <Floating {...depth} depth={28} rotate={4} order={1} className="right-[4.5%] top-[5%] w-[16.5vw]">
          <Photo src="/images/courses/python.jpg" ratio="4 / 3" />
        </Floating>
        <Floating {...depth} depth={44} rotate={3} order={2} className="bottom-[8%] left-[5%] w-[17.5vw]">
          <Photo src="/images/scenes/library.jpg" ratio="4 / 3" near />
        </Floating>
        <Floating {...depth} depth={62} rotate={-4} order={3} className="bottom-[11%] right-[-2%] w-[21vw]">
          <Photo src="/images/scenes/students.jpg" ratio="4 / 3" near />
        </Floating>
        <Floating {...depth} depth={38} rotate={-8} order={4} className="left-[11vw] top-[37%]">
          <Stamp />
        </Floating>
        <Floating {...depth} depth={74} rotate={-3} order={5} className="bottom-[31%] left-[13vw]">
          <CodeChip />
        </Floating>
        <Floating {...depth} depth={88} rotate={5} order={6} className="bottom-[3%] right-[8.5vw] hidden xl:block">
          <FeedbackNote />
        </Floating>
      </div>

      <div className="container relative flex min-h-[calc(100svh-5.5rem)] flex-col items-center justify-center pb-14 pt-10 text-center lg:min-h-[max(calc(100svh-5.5rem),40rem)] lg:pb-16">
        <motion.div
          className="flex flex-col items-center"
          style={still ? undefined : { x: titleX, y: titleY, opacity: titleOpacity }}
        >
          <motion.p
            className="eyebrow flex items-center gap-3"
            initial={still ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span aria-hidden className="h-px w-8 bg-foreground/40" />
            A course platform demo
            <span aria-hidden className="h-px w-8 bg-foreground/40" />
          </motion.p>

          <div className="mt-6">
            <Headline still={still} />
          </div>

          <motion.div
            className="flex flex-col items-center"
            initial={still ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          >
            <p className="mt-8 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground">
              Short lessons, real assignments and written feedback. Browse the catalogue, then step
              into the student or teacher portal to see how a term actually runs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="highlight" className="group">
                <Link href="/courses">
                  Browse courses
                  <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-foreground/25 bg-background/70 backdrop-blur">
                <Link href="/auth/signin">Try the portals</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Collage, phones and tablets: three photographs fanned under the pitch. */}
        <div className="relative mt-14 h-[52vw] w-full max-w-xl lg:hidden">
          <Floating {...depth} depth={10} rotate={-7} order={0} className="left-0 top-[10%] w-[46%]">
            <Photo src="/images/courses/algorithms.jpg" ratio="4 / 3" />
          </Floating>
          <Floating {...depth} depth={18} rotate={6} order={1} className="right-0 top-0 w-[44%]">
            <Photo src="/images/courses/python.jpg" ratio="4 / 3" />
          </Floating>
          <Floating {...depth} depth={30} rotate={-2} order={2} className="left-[24%] top-[30%] w-[52%]">
            <Photo src="/images/scenes/students.jpg" ratio="4 / 3" near />
          </Floating>
        </div>

        <motion.dl
          className="mt-12 grid w-full max-w-2xl grid-cols-4 gap-4 border-t border-foreground/15 pt-7 lg:mt-14 lg:max-w-lg xl:max-w-2xl"
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.8 }}
        >
          {facts.map((fact) => (
            <div key={fact.label}>
              <dd className="display text-4xl sm:text-5xl">
                <Counter value={fact.value} />
              </dd>
              <dt className="eyebrow mt-2 !text-[10px] sm:!text-xs">{fact.label}</dt>
            </div>
          ))}
        </motion.dl>
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">Counts from the sample catalogue.</p>
      </div>
    </section>
  );
}
