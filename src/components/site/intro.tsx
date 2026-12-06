"use client";

import { useEffect, useState } from "react";

/**
 * A short opening that plays each time the home page is loaded. The logo
 * badge lands on a dark screen with a ring drawing round it, then the badge
 * swells until it fills the screen and fades into the hero, where the same
 * yellow becomes the sun. The animation is pure CSS; the script only removes
 * it once it has finished.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Already played since this page was loaded: coming back to the home page
    // from another page should not replay it. A refresh does.
    const seen = root.dataset.intro === "seen";
    const timer = window.setTimeout(
      () => {
        root.dataset.intro = "seen";
        setDone(true);
      },
      seen ? 0 : 2900,
    );
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div aria-hidden className="intro">
      <div className="intro-stage">
        <div className="intro-mark">
          <svg className="intro-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="56" pathLength="1" />
          </svg>
          <div className="intro-disc" />
          <span className="intro-cs display">cs</span>
        </div>
        <p className="intro-word display">
          <span>CS Academy</span>
        </p>
        <p className="intro-line">Computer science, taught properly</p>
      </div>
    </div>
  );
}
