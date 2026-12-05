"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Headline that rises word by word from behind a mask. `mark` is the phrase to
 * run a highlighter through. Screen readers get the plain sentence.
 */
export function RevealText({
  text,
  mark,
  className,
  delay = 0,
  onMount = false,
}: {
  text: string;
  mark?: string;
  className?: string;
  delay?: number;
  /** Animate on first paint rather than waiting for the element to be in view. */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const start = mark ? text.indexOf(mark) : -1;
  const parts =
    start >= 0 && mark
      ? [
          { text: text.slice(0, start), marked: false },
          { text: mark, marked: true },
          { text: text.slice(start + mark.length), marked: false },
        ]
      : [{ text, marked: false }];

  let index = 0;
  const view = onMount
    ? { animate: "shown" as const }
    : { whileInView: "shown" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.span
      className={cn("block", className)}
      initial={reduce ? "shown" : "hidden"}
      {...view}
      transition={{ staggerChildren: 0.055, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {parts.map((part) => {
          const tokens = part.text.split(/(\s+)/).filter(Boolean);
          return tokens.map((word, t) => {
            const space = /^\s+$/.test(word);
            // Inside a highlighted phrase the gap between words is padding, so
            // the highlighter runs through it unbroken.
            if (space) return part.marked && t > 0 && t < tokens.length - 1 ? null : " ";
            const key = index++;
            const joined = part.marked && t < tokens.length - 1;
            return (
              <span
                key={key}
                className="inline-block overflow-hidden px-[0.07em] pb-[0.2em] align-bottom [margin:0_-0.07em_-0.2em]"
              >
                <motion.span
                  className={cn("inline-block", part.marked && "mark", joined && "!mr-0 !pr-[0.1em]")}
                  variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                  transition={{ duration: 0.95, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            );
          });
        })}
      </span>
    </motion.span>
  );
}
