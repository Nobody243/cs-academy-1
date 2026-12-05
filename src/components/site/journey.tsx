"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { scenes } from "@/data/media";
import { cn } from "@/lib/utils";

interface Step {
  title: string;
  body: string;
}

const looks = [
  { image: scenes.hall, tone: "bg-card border", note: "Prerequisites, workload and outcomes, stated up front." },
  { image: scenes.desk, tone: "bg-highlight text-highlight-foreground", note: "Twenty to thirty minutes, then a lab." },
  { image: scenes.notes, tone: "board", note: "Programs, reports and problem sets. One clear due date." },
  { image: scenes.seminar, tone: "bg-secondary border", note: "A mark, and comments you can act on." },
];

function StepCard({
  step,
  index,
  total,
  progress,
  still,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const look = looks[index % looks.length];
  // Each card settles back a little as the ones after it slide over the top.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);

  return (
    <li className="sticky" style={{ top: `calc(5.5rem + ${index * 1.4}rem)` }}>
      <motion.article
        style={still ? undefined : { scale }}
        className={cn(
          "grid origin-top overflow-hidden rounded-[2rem] shadow-[0_-12px_40px_-24px_rgb(0_0_0/0.35)] lg:min-h-[27rem] lg:grid-cols-[1.15fr_1fr]",
          look.tone,
        )}
      >
        <div className="flex flex-col p-7 sm:p-10">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] opacity-70">
            <span>Step {String(index + 1).padStart(2, "0")}</span>
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <h3 className="display mt-8 text-5xl sm:text-7xl lg:mt-auto">{step.title}</h3>
          <p className="mt-5 max-w-md text-base leading-relaxed opacity-80 sm:text-lg">{step.body}</p>
          <p className="mt-6 border-t border-current/20 pt-4 font-mono text-xs opacity-70">
            {look.note}
          </p>
        </div>
        <div className="relative min-h-52 lg:min-h-0">
          <Image
            src={look.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </motion.article>
    </li>
  );
}

/** Four steps as a stack of cards: each one pins, then the next slides over it. */
export function Journey({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <ol ref={ref} className="space-y-6 pb-4">
      {steps.map((step, index) => (
        <StepCard
          key={step.title}
          step={step}
          index={index}
          total={steps.length}
          progress={scrollYProgress}
          still={still}
        />
      ))}
    </ol>
  );
}
