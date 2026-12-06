"use client";

import { useEffect, useState, type CSSProperties } from "react";

const NAME = "CS ACADEMY";
const LETTERS = Array.from(NAME);
const GLYPHS = "01<>{}[]()/\#$%&*+=;:?!ABCDEFXYZ";
const COLUMNS = 12;

/** When the cell at each position settles, in milliseconds. */
const START = 420;
const STEP = 135;
const LOCK_AT = (() => {
  let turn = 0;
  return LETTERS.map((letter) => {
    if (letter === " ") return 0;
    turn += 1;
    return START + turn * STEP;
  });
})();
const DECODED = Math.max(...LOCK_AT);

/** What an unsettled cell shows before any script has run. */
const FIRST = LETTERS.map((_, i) => GLYPHS[(i * 7 + 3) % GLYPHS.length]);

type Phase = "decode" | "decoded" | "cover" | "reveal";

/**
 * The opening of the home page: the name of the school arrives as a row of
 * scrambled characters and is decoded one cell at a time, left to right. Once
 * it reads clean, columns sweep over the screen and away to show the page. It
 * plays on each load of the page.
 */
export function Intro() {
  const [done, setDone] = useState(false);
  const [noise, setNoise] = useState(FIRST);
  const [locked, setLocked] = useState(0);
  const [phase, setPhase] = useState<Phase>("decode");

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

    const shuffle = window.setInterval(() => {
      setNoise(
        LETTERS.map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
      );
    }, 48);

    LOCK_AT.forEach((time, i) => {
      if (time > 0) at(time, () => setLocked(i + 1));
    });
    at(DECODED + 40, () => {
      window.clearInterval(shuffle);
      setPhase("decoded");
    });
    at(DECODED + 620, () => setPhase("cover"));
    at(DECODED + 1370, () => setPhase("reveal"));
    at(DECODED + 2240, finish);

    return () => {
      window.clearInterval(shuffle);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (done) return null;

  return (
    <div aria-hidden className="intro" data-phase={phase}>
      <div className="intro-stage intro-code">
        <p className="intro-code-row">
          {LETTERS.map((letter, i) => {
            if (letter === " ") return <span key={i} data-state="gap" />;
            const set = i < locked;
            return (
              <span
                key={i}
                data-state={set ? "set" : "noise"}
                data-lead={i < 2}
              >
                <span key={set ? "set" : "noise"}>
                  {set ? letter : noise[i]}
                </span>
              </span>
            );
          })}
        </p>
        <p className="intro-code-line">Computer science, taught properly.</p>
      </div>
      <div className="intro-cols">
        {Array.from({ length: COLUMNS }, (_, index) => (
          <span key={index} style={{ "--i": index } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
