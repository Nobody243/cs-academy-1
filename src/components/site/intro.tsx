"use client";

import { useEffect, useState } from "react";

const KEY = "csa-intro";

/** Runs before first paint, so a visitor who has seen the intro never sees it flash. */
const SKIP = `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.dataset.intro="seen"}catch(e){}`;

/**
 * A short opening scene for the first page load of a visit: the sun comes up
 * behind three ridges, then the whole scene lifts away. The animation is pure
 * CSS, so it still finishes if scripts are slow; the script only remembers
 * that it has been shown.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let seen = root.dataset.intro === "seen";
    try {
      seen = seen || sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Storage can be blocked; the intro then simply plays once per load.
    }
    const finish = () => {
      root.dataset.intro = "seen";
      setDone(true);
    };
    const timer = window.setTimeout(finish, seen ? 0 : 2700);
    return () => {
      window.clearTimeout(timer);
      root.dataset.intro = "seen";
    };
  }, []);

  if (done) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div aria-hidden className="intro">
        <p className="intro-word display">CS Academy</p>
        <div className="intro-sun" />
        <svg
          className="intro-ridge"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          style={{ height: "52%", fill: "hsl(var(--hill-far))" }}
        >
          <path d="M0 150C170 60 340 30 540 96c200 66 330 6 520-22 170-25 300 30 380 70v256H0z" />
        </svg>
        <svg
          className="intro-ridge"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          style={{
            height: "38%",
            fill: "hsl(var(--hill-mid))",
            animationDelay: "0.12s",
          }}
        >
          <path d="M0 110c190 86 380-60 620-36 240 24 350 130 560 76 120-31 200-66 260-52v302H0z" />
        </svg>
        <svg
          className="intro-ridge"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          style={{
            height: "24%",
            fill: "hsl(var(--ridge-5))",
            animationDelay: "0.24s",
          }}
        >
          <path d="M0 120C240 30 460 190 760 150s560-150 680-60v310H0z" />
        </svg>
        <svg
          className="intro-edge"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0 0h1440v40c-260 66-460 18-740-20S220 96 0 40z" />
        </svg>
      </div>
    </>
  );
}
