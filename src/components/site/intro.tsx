"use client";

import { useEffect, useRef, useState } from "react";

type Point = [number, number];

const POINTS = 360;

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

const BIT_LEVELS = [0, 1, 1, 0, 1, 0, 0, 1];

const BITS: Point[] = (() => {
  const levels = BIT_LEVELS;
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
  [
    [60, 150],
    [540, 150],
  ] as Point[],
  BITS,
  GATE,
  TREE,
  NET,
  CODE,
  RING,
].map(resample);

const LAST = STAGES.length - 1;

const DRAW = 280;
const MORPH = 400;
const HOLD = 130;

const toPath = (points: number[]) => {
  let d = `M${points[0].toFixed(1)} ${points[1].toFixed(1)}`;
  for (let i = 2; i < points.length; i += 2) {
    d += `L${points[i].toFixed(1)} ${points[i + 1].toFixed(1)}`;
  }
  return d;
};

/** Sine ease: no sudden start or stop, so one shape flows into the next. */
const ease = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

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
  const glow = useRef<SVGPathElement>(null);
  const pulse = useRef<SVGPathElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const disc = useRef<SVGCircleElement>(null);
  const [detail, setDetail] = useState<number | null>(null);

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
      if (k === 0) return;
      at(time - 70, () => {
        setStage(k);
        setDetail(k);
      });
      // The extras of a shape leave as the line starts to move on.
      if (k < LAST) at(time + HOLD + 30, () => setDetail(null));
    });
    const end = formed[LAST];
    at(end + 680, () => {
      // Open the screen like an iris, starting from the logo.
      const box = disc.current?.getBoundingClientRect();
      if (box && shell.current) {
        shell.current.style.setProperty(
          "--hx",
          `${box.left + box.width / 2}px`,
        );
        shell.current.style.setProperty(
          "--hy",
          `${box.top + box.height / 2}px`,
        );
      }
      setLeaving(true);
    });
    at(end + 1620, finish);

    const start = performance.now();
    const current = new Array<number>(POINTS * 2);
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      let k = 0;
      while (k < LAST && elapsed >= formed[k + 1]) k += 1;
      const from = STAGES[k];
      let d: string;
      if (elapsed < DRAW) {
        // The line first draws itself from left to right.
        const reach = 60 + 480 * ease(elapsed / DRAW);
        d = `M60 150L${reach.toFixed(1)} 150`;
      } else if (k === LAST || elapsed < formed[k] + HOLD) {
        d = toPath(from);
      } else {
        const to = STAGES[k + 1];
        const t = ease((elapsed - formed[k] - HOLD) / MORPH);
        for (let i = 0; i < current.length; i += 1) {
          current[i] = from[i] + (to[i] - from[i]) * t;
        }
        d = toPath(current);
      }
      path.current?.setAttribute("d", d);
      glow.current?.setAttribute("d", d);
      pulse.current?.setAttribute("d", d);
      if (elapsed < end + 40) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (done) return null;

  const closed = stage === LAST;

  return (
    <div
      ref={shell}
      aria-hidden
      className="intro intro-thread"
      data-phase={leaving ? "out" : "play"}
    >
      <div className="intro-thread-stage">
        <svg viewBox="0 0 600 300" className="intro-thread-board">
          <defs>
            <linearGradient
              id="intro-thread-ink"
              gradientUnits="userSpaceOnUse"
              x1="60"
              y1="0"
              x2="540"
              y2="0"
            >
              <stop offset="0" stopColor="#FFC933" />
              <stop offset="0.55" stopColor="#FF7A59" />
              <stop offset="1" stopColor="#9D92F5" />
            </linearGradient>
          </defs>

          {/* Bits: the value each pulse carries. */}
          <g className="intro-thread-extra" data-on={detail === 1}>
            {BIT_LEVELS.map((bit, i) => (
              <text
                key={i}
                className="intro-thread-bit"
                data-high={bit === 1}
                x={90 + i * 60}
                y="262"
                textAnchor="middle"
              >
                {bit}
              </text>
            ))}
          </g>

          {/* Logic: the body of the gate, its two inputs and its output. */}
          <g className="intro-thread-extra" data-on={detail === 2}>
            <path
              className="intro-thread-fill"
              d="M220 80H300A70 70 0 0 1 300 220H220Z"
            />
          </g>

          <circle
            ref={disc}
            className="intro-thread-disc"
            data-on={closed}
            cx="300"
            cy="132"
            r="50"
          />
          <path ref={glow} className="intro-thread-glow" d="M60 150L60 150" />
          <path ref={path} className="intro-thread-line" d="M60 150L60 150" />
          {/* A point of light that keeps running along the line. */}
          <path
            ref={pulse}
            className="intro-thread-pulse"
            data-on={!closed}
            pathLength={1}
            d="M60 150L60 150"
          />

          <g className="intro-thread-extra" data-on={detail === 2}>
            <circle className="intro-thread-node" cx="60" cy="110" r="7" />
            <circle className="intro-thread-node" cx="60" cy="190" r="7" />
            <circle
              className="intro-thread-node"
              data-solid
              cx="540"
              cy="150"
              r="8"
            />
          </g>
          <g className="intro-thread-extra" data-on={detail === 3}>
            {TREE_NODES.map(([cx, cy], i) => (
              <circle
                key={`${cx}-${cy}`}
                className="intro-thread-node"
                data-solid={i === 0 ? true : undefined}
                cx={cx}
                cy={cy}
                r={i === 0 ? 10 : 8}
              />
            ))}
          </g>
          <g className="intro-thread-extra" data-on={detail === 4}>
            {NET_NODES.map(([cx, cy], i) => (
              <circle
                key={`${cx}-${cy}`}
                className="intro-thread-node"
                data-solid={i === NET_NODES.length - 1 ? true : undefined}
                cx={cx}
                cy={cy}
                r={i === NET_NODES.length - 1 ? 11 : 8}
              />
            ))}
          </g>
          <g className="intro-thread-extra" data-on={detail === 5}>
            <rect
              className="intro-thread-cursor"
              x="452"
              y="190"
              width="15"
              height="30"
              rx="2"
            />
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
            <p className="intro-thread-name display">CS Academy</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
