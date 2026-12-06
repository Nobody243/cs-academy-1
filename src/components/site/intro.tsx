"use client";

import { useEffect, useRef, useState } from "react";

type Point = [number, number];

const POINTS = 220;

function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const points: Point[] = [];
  for (let i = 0; i <= 28; i += 1) {
    const angle = ((from + ((to - from) * i) / 28) * Math.PI) / 180;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return points;
}

/** Spread a fixed number of points evenly along a polyline. */
function resample(line: Point[]) {
  const lengths = [0];
  for (let i = 1; i < line.length; i += 1) {
    lengths.push(
      lengths[i - 1] +
        Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]),
    );
  }
  const total = lengths[lengths.length - 1];
  const out: number[] = [];
  let segment = 1;
  for (let i = 0; i < POINTS; i += 1) {
    const target = (total * i) / (POINTS - 1);
    while (segment < line.length - 1 && lengths[segment] < target) segment += 1;
    const span = lengths[segment] - lengths[segment - 1] || 1;
    const t = (target - lengths[segment - 1]) / span;
    out.push(
      line[segment - 1][0] + (line[segment][0] - line[segment - 1][0]) * t,
      line[segment - 1][1] + (line[segment][1] - line[segment - 1][1]) * t,
    );
  }
  return out;
}

// Each drawing is one unbroken stroke on a 600 x 300 board.

const BITS: Point[] = (() => {
  const levels = [0, 1, 1, 0, 1, 0, 0, 1];
  const y = (level: number) => (level ? 105 : 195);
  const points: Point[] = [[60, y(levels[0])]];
  levels.forEach((level, i) => {
    const x = 60 + i * 60;
    if (i > 0 && level !== levels[i - 1]) points.push([x, y(level)]);
    points.push([x + 60, y(level)]);
  });
  return points;
})();

const GATE: Point[] = [
  [60, 110],
  [220, 110],
  [220, 80],
  [300, 80],
  ...arc(300, 150, 70, -90, 0),
  [540, 150],
  [370, 150],
  ...arc(300, 150, 70, 0, 90),
  [220, 220],
  [220, 190],
  [60, 190],
];

const TREE_NODES: Point[] = [
  [300, 55],
  [190, 135],
  [410, 135],
  [135, 225],
  [245, 225],
  [355, 225],
  [465, 225],
];
const TREE: Point[] = [3, 1, 4, 1, 0, 2, 5, 2, 6].map((i) => TREE_NODES[i]);

const NET_NODES: Point[] = [
  ...[0, 60, 120, 180, 240, 300].map((angle): Point => [
    // Rounded so the server and the browser print the same numbers.
    Math.round(300 + 165 * Math.cos((angle * Math.PI) / 180)),
    Math.round(150 + 100 * Math.sin((angle * Math.PI) / 180)),
  ]),
  [300, 150],
];
const NET: Point[] = [3, 4, 5, 0, 1, 2, 3, 6, 5, 6, 1].map((i) => NET_NODES[i]);

const CODE: Point[] = [
  [245, 82],
  [165, 150],
  [245, 218],
  [270, 228],
  [330, 72],
  [355, 82],
  [435, 150],
  [355, 218],
];

const RING: Point[] = arc(300, 132, 62, 90, 450);

const STAGES = [
  {
    label: "",
    line: [
      [60, 150],
      [540, 150],
    ] as Point[],
  },
  { label: "bits", line: BITS },
  { label: "logic", line: GATE },
  { label: "structures", line: TREE },
  { label: "networks", line: NET },
  { label: "code", line: CODE },
  { label: "", line: RING },
].map((stage) => ({ label: stage.label, points: resample(stage.line) }));

const TOPICS = STAGES.filter((stage) => stage.label).length;
const LAST = STAGES.length - 1;

const DRAW = 420;
const MORPH = 360;
const HOLD = 230;

const toPath = (points: number[]) => {
  let d = `M${points[0].toFixed(1)} ${points[1].toFixed(1)}`;
  for (let i = 2; i < points.length; i += 2) {
    d += `L${points[i].toFixed(1)} ${points[i + 1].toFixed(1)}`;
  }
  return d;
};

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * The opening of the home page: one line that never lifts off the board and
 * turns, in order, into a stream of bits, a logic gate, a tree, a network and
 * a pair of code brackets, then closes into the ring of the logo. It plays on
 * each load of the page. The sorting intro in intro-sort.tsx is the backup.
 */
export function Intro() {
  const [done, setDone] = useState(false);
  const [stage, setStage] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const path = useRef<SVGPathElement>(null);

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

    // Stage k is fully formed at formed[k] and starts to change HOLD later.
    const formed = STAGES.map((_, k) => DRAW + k * (MORPH + HOLD));
    formed.forEach((time, k) => {
      if (k > 0) at(time - MORPH * 0.45, () => setStage(k));
    });
    const end = formed[LAST];
    at(end + 780, () => setLeaving(true));
    at(end + 1480, finish);

    const start = performance.now();
    const current = new Array<number>(POINTS * 2);
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      let k = 0;
      while (k < LAST && elapsed >= formed[k + 1]) k += 1;
      const from = STAGES[k].points;
      if (k === LAST || elapsed < formed[k] + HOLD) {
        path.current?.setAttribute("d", toPath(from));
      } else {
        const to = STAGES[k + 1].points;
        const t = ease((elapsed - formed[k] - HOLD) / MORPH);
        for (let i = 0; i < current.length; i += 1) {
          current[i] = from[i] + (to[i] - from[i]) * t;
        }
        path.current?.setAttribute("d", toPath(current));
      }
      if (elapsed < end + 40) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (done) return null;

  const label = STAGES[stage].label;
  const closed = stage === LAST;

  return (
    <div
      aria-hidden
      className="intro intro-thread"
      data-phase={leaving ? "out" : "play"}
    >
      <div className="intro-thread-stage">
        <svg viewBox="0 0 600 300" className="intro-thread-board">
          <circle
            className="intro-thread-disc"
            data-on={closed}
            cx="300"
            cy="132"
            r="50"
          />
          <path
            ref={path}
            className="intro-thread-line"
            pathLength={1}
            d={toPath(STAGES[0].points)}
          />
          <g className="intro-thread-dots" data-on={stage === 3}>
            {TREE_NODES.map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" />
            ))}
          </g>
          <g className="intro-thread-dots" data-on={stage === 4}>
            {NET_NODES.map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" />
            ))}
          </g>
          <text
            className="intro-thread-cs display"
            data-on={closed}
            x="300"
            y="147"
            textAnchor="middle"
          >
            cs
          </text>
        </svg>
        <div className="intro-thread-caption">
          {closed ? (
            <p key="name" className="intro-thread-name display">
              CS Academy
            </p>
          ) : label ? (
            <p key={label} className="intro-thread-label">
              <span>
                {String(stage).padStart(2, "0")} /{" "}
                {String(TOPICS).padStart(2, "0")}
              </span>
              <span>{label}</span>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
