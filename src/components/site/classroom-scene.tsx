"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// The scene keeps its own palette in both themes: it is a lit room, not UI.
const INK = "#0a1411";
const WALL = "#12241d";
const PAPER = "#f1ecdf";
const LIME = "#d6f53d";
const MID = "#2b5645";
const NEAR = "#17332a";
const SKIN = "#e8c7a4";

const VIEW = "0 0 1600 900";

/**
 * One cut-out sheet of the diorama. `depth` is how far it slides with the
 * pointer, so nearer sheets move more than the wall behind them.
 */
function Sheet({
  pointerX,
  pointerY,
  progress,
  depth,
  order,
  still,
  children,
  className,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  progress: MotionValue<number>;
  depth: number;
  order: number;
  still: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const x = useTransform(pointerX, (v) => v * -depth);
  // Scrolling pulls the camera back: near sheets sink faster than far ones.
  const y = useTransform([pointerY, progress], ([py, p]: number[]) => py * -depth * 0.45 + p * depth * 2.4);

  return (
    <motion.div className="absolute -inset-[3%]" style={still ? undefined : { x, y }}>
      <motion.svg
        viewBox={VIEW}
        preserveAspectRatio="xMidYMax slice"
        className={cn("size-full", className)}
        initial={still ? false : { y: 90 + order * 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.1 + order * 0.12 }}
      >
        {children}
      </motion.svg>
    </motion.div>
  );
}

function Student({
  x,
  y,
  size,
  fill,
  hair,
  handUp,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
  hair?: "bun" | "tall" | "bob";
  handUp?: boolean;
}) {
  const head = size * 0.36;
  return (
    <g fill={fill} stroke={LIME} strokeOpacity={0.22} strokeWidth={2}>
      {handUp && (
        <>
          <path
            d={`M${x + size * 0.62},${y + head * 1.9} L${x + size * 0.92},${y - head * 1.5}`}
            stroke={fill}
            strokeOpacity={1}
            strokeWidth={size * 0.2}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={x + size * 0.93} cy={y - head * 1.75} r={size * 0.12} />
        </>
      )}
      <rect x={x - size} y={y + head * 0.9} width={size * 2} height={size * 3} rx={size * 0.7} />
      {hair === "bun" && <circle cx={x} cy={y - head * 1.15} r={head * 0.48} />}
      {hair === "tall" && (
        <rect x={x - head * 0.8} y={y - head * 1.45} width={head * 1.6} height={head} rx={head * 0.5} />
      )}
      {hair === "bob" && (
        <rect x={x - head * 1.15} y={y - head * 0.9} width={head * 2.3} height={head * 2.2} rx={head} />
      )}
      <circle cx={x} cy={y} r={head} />
    </g>
  );
}

const CODE: { text: string; lime?: string; dim?: boolean }[] = [
  { lime: "def", text: " binary_search(items, target):" },
  { text: "    lo, hi = 0, len(items) - 1", dim: true },
  { lime: "    while", text: " lo <= hi:" },
  { text: "        mid = (lo + hi) // 2", dim: true },
  { lime: "        if", text: " items[mid] == target:" },
  { lime: "            return", text: " mid" },
  { text: "        ...", dim: true },
];

/**
 * A lecture, built from flat cut-out layers: wall, projector screen, teacher,
 * then two rows of students with their backs to us. Purely decorative.
 */
export function ClassroomScene({
  pointerX,
  pointerY,
  progress,
  still,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  /** 0 at the top of the hero, 1 once it has scrolled through. */
  progress: MotionValue<number>;
  still: boolean;
}) {
  const shared = { pointerX, pointerY, progress, still };

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: INK }}>
      {/* Wall, lit by the projector. */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 95% 90% at 44% 34%, #2a5544 0%, ${WALL} 55%, ${INK} 100%)`,
        }}
      />

      {/* Wall furniture */}
      <Sheet {...shared} depth={6} order={0}>
        <g opacity={0.5} stroke={PAPER} strokeOpacity={0.12} strokeWidth={2}>
          <line x1="0" y1="610" x2="1600" y2="610" />
          <line x1="0" y1="96" x2="1600" y2="96" />
        </g>
        <g>
          <circle cx="1410" cy="190" r="46" fill={PAPER} />
          <circle cx="1410" cy="190" r="38" fill={WALL} />
          <path d="M1410,190 L1410,164 M1410,190 L1430,198" stroke={PAPER} strokeWidth={5} strokeLinecap="round" />
        </g>
        <g fill="#1d3a30">
          <rect x="80" y="170" width="150" height="200" rx="10" />
          <rect x="98" y="190" width="114" height="8" rx="4" fill={LIME} opacity={0.7} />
          <rect x="98" y="214" width="86" height="8" rx="4" fill={PAPER} opacity={0.35} />
          <rect x="98" y="238" width="100" height="8" rx="4" fill={PAPER} opacity={0.35} />
          <rect x="98" y="262" width="62" height="8" rx="4" fill={PAPER} opacity={0.35} />
        </g>
      </Sheet>

      {/* Projector screen */}
      <Sheet {...shared} depth={12} order={1} className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]">
        <rect x="318" y="112" width="792" height="468" rx="26" fill={PAPER} />
        <rect x="334" y="128" width="760" height="436" rx="14" fill={INK} />
        <g>
          <circle cx="366" cy="158" r="7" fill={PAPER} opacity={0.25} />
          <circle cx="390" cy="158" r="7" fill={PAPER} opacity={0.25} />
          <circle cx="414" cy="158" r="7" fill={LIME} />
          <text
            x="1066"
            y="165"
            textAnchor="end"
            fill={PAPER}
            opacity={0.45}
            fontFamily="var(--font-mono), monospace"
            fontSize="20"
          >
            lecture-07.py
          </text>
        </g>
        <rect x="334" y="386" width="760" height="50" fill={LIME} opacity={0.14} />
        <rect x="334" y="386" width="6" height="50" fill={LIME} />
        <g fontFamily="var(--font-mono), monospace" fontSize="29" style={{ whiteSpace: "pre" }}>
          {CODE.map((line, i) => (
            <motion.text
              key={i}
              x="372"
              y={228 + i * 48}
              fill={PAPER}
              opacity={line.dim ? 0.55 : 1}
              xmlSpace="preserve"
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: line.dim ? 0.55 : 1 }}
              transition={{ duration: 0.4, delay: 1.1 + i * 0.16 }}
            >
              {line.lime && <tspan fill={LIME}>{line.lime}</tspan>}
              {line.text}
            </motion.text>
          ))}
        </g>
        <rect x="940" y="396" width="15" height="30" fill={LIME} className="animate-blink" />
      </Sheet>

      {/* Teacher, pointing at the highlighted line */}
      <Sheet {...shared} depth={20} order={2} className="drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]">
        <rect x="1196" y="600" width="46" height="320" rx="20" fill={INK} />
        <rect x="1256" y="600" width="46" height="320" rx="20" fill={INK} />
        <path d="M1172,352 Q1250,318 1326,352 L1316,640 Q1250,662 1184,640 Z" fill={LIME} />
        <path d="M1228,338 L1250,392 L1272,338 Z" fill={PAPER} />
        <rect x="1232" y="296" width="36" height="52" rx="14" fill={SKIN} />
        <circle cx="1250" cy="262" r="54" fill={SKIN} />
        <path d="M1194,262 a56,56 0 0 1 112,0 q-6,-30 -56,-30 q-50,0 -56,30 Z" fill={INK} />
        <g fill="none" stroke={INK} strokeWidth={5}>
          <circle cx="1228" cy="270" r="15" />
          <line x1="1243" y1="270" x2="1250" y2="270" />
        </g>
        {/* far arm, holding notes */}
        <path d="M1316,372 L1338,470 L1296,520" fill="none" stroke={LIME} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
        <rect x="1250" y="492" width="76" height="98" rx="8" fill={PAPER} transform="rotate(-8 1288 541)" />
        <circle cx="1298" cy="522" r="17" fill={SKIN} />
        {/* pointing arm and pointer */}
        <line x1="1094" y1="418" x2="868" y2="412" stroke={PAPER} strokeWidth={7} strokeLinecap="round" />
        <path d="M1184,376 L1142,470 L1098,420" fill="none" stroke={LIME} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="1096" cy="418" r="18" fill={SKIN} />
      </Sheet>

      {/* Back row */}
      <Sheet {...shared} depth={34} order={3}>
        <rect x="-80" y="760" width="1760" height="40" rx="10" fill={MID} />
        <Student x={170} y={676} size={96} fill={MID} hair="bob" />
        <Student x={452} y={686} size={92} fill={MID} hair="tall" />
        <Student x={728} y={672} size={98} fill={MID} hair="bun" />
        <Student x={1010} y={690} size={92} fill={MID} />
        <Student x={1296} y={674} size={96} fill={MID} hair="bob" handUp />
        <Student x={1560} y={688} size={92} fill={MID} hair="tall" />
      </Sheet>

      {/* Front row */}
      <Sheet {...shared} depth={56} order={4} className="drop-shadow-[0_-10px_30px_rgba(0,0,0,0.35)]">
        <Student x={20} y={816} size={140} fill={NEAR} hair="tall" />
        <Student x={410} y={828} size={136} fill={NEAR} hair="bun" />
        <Student x={800} y={812} size={142} fill={NEAR} hair="bob" />
        <Student x={1190} y={830} size={136} fill={NEAR} />
        <Student x={1570} y={818} size={140} fill={NEAR} hair="bun" />
        <g>
          <rect x="556" y="850" width="130" height="80" rx="8" fill={INK} />
          <rect x="566" y="860" width="110" height="60" rx="4" fill={LIME} opacity={0.5} />
          <rect x="946" y="856" width="130" height="80" rx="8" fill={INK} />
          <rect x="956" y="866" width="110" height="60" rx="4" fill={PAPER} opacity={0.35} />
        </g>
      </Sheet>

      {/* Floor shadow so overlaid text stays readable */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/4"
        style={{ background: `linear-gradient(to top, ${INK}cc, transparent)` }}
      />
    </div>
  );
}
