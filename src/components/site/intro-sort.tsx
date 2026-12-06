"use client";

import { useEffect, useState, type CSSProperties } from "react";

const START = [7, 3, 10, 1, 12, 5, 9, 2, 11, 4, 8, 6];
const COUNT = START.length;

/** Every swap a selection sort makes on START, worked out once. */
const SWAPS = (() => {
  const list = [...START];
  const swaps: [number, number][] = [];
  for (let i = 0; i < list.length - 1; i += 1) {
    let min = i;
    for (let j = i + 1; j < list.length; j += 1) {
      if (list[j] < list[min]) min = j;
    }
    if (min !== i) {
      [list[i], list[min]] = [list[min], list[i]];
      swaps.push([i, min]);
    }
  }
  return swaps;
})();

type Phase = "sort" | "sorted" | "cover" | "reveal";

/**
 * Backup intro, not mounted at the moment. To use it, render <SortIntro />
 * in place of <Intro /> on the home page.
 *
 * The opening of the home page: a row of bars is put in order by a selection
 * sort, one swap at a time, the way it is drawn on the board in a first
 * algorithms class. Once sorted, the bars turn into columns that sweep over
 * the screen and away to show the page. It plays on each load of the page.
 */
export function SortIntro() {
  const [done, setDone] = useState(false);
  const [order, setOrder] = useState(START);
  const [step, setStep] = useState(0);
  const [active, setActive] = useState<[number, number] | null>(null);
  const [phase, setPhase] = useState<Phase>("sort");

  useEffect(() => {
    const root = document.documentElement;
    const finish = () => {
      root.dataset.intro = "seen";
      setDone(true);
    };
    // Already played since this page was loaded: coming back to the home page
    // from another page should not replay it. A refresh does.
    if (root.dataset.intro === "seen") {
      const skip = window.setTimeout(finish, 0);
      return () => window.clearTimeout(skip);
    }

    const timers: number[] = [];
    const at = (ms: number, run: () => void) =>
      timers.push(window.setTimeout(run, ms));

    let clock = 320;
    SWAPS.forEach(([a, b], index) => {
      at(clock, () => {
        setActive([a, b]);
        setStep(index + 1);
        setOrder((current) => {
          const next = [...current];
          [next[a], next[b]] = [next[b], next[a]];
          return next;
        });
      });
      clock += 115;
    });
    at(clock + 60, () => {
      setActive(null);
      setPhase("sorted");
    });
    at(clock + 480, () => setPhase("cover"));
    at(clock + 1230, () => setPhase("reveal"));
    at(clock + 2100, finish);

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  if (done) return null;

  const sorted = phase !== "sort";

  return (
    <div aria-hidden className="intro" data-phase={phase}>
      <div className="intro-stage">
        <p className="intro-meta">
          <span>selection sort · n = {COUNT}</span>
          <span>
            {sorted
              ? "sorted"
              : `swap ${String(step).padStart(2, "0")} / ${SWAPS.length}`}
          </span>
        </p>
        <div className="intro-bars">
          {START.map((value) => {
            const position = order.indexOf(value);
            const state = sorted
              ? "sorted"
              : active?.includes(position)
                ? "active"
                : "idle";
            return (
              <span
                key={value}
                className="intro-bar"
                data-state={state}
                style={{ "--v": value, "--x": position } as CSSProperties}
              >
                <span />
              </span>
            );
          })}
        </div>
        <p className="intro-word display">CS Academy</p>
      </div>
      <div className="intro-cols">
        {START.map((value, index) => (
          <span key={value} style={{ "--i": index } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
