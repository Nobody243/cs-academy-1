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
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Fixed illustration colours. The sky, hills and clouds follow the theme
// through CSS variables; the objects keep these in both themes.
const INK = "#161336";
const VIOLET = "#6C5CE7";
const VIOLET_DEEP = "#4B3FC4";
const LILAC = "#E4DFFF";
const SUN = "#FFC933";
const CORAL = "#FF7A59";
const PAPER = "#FFFDF8";

type Scene = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  progress: MotionValue<number>;
  still: boolean;
};

/**
 * One layer of the scene. `speed` is how far it drifts, in viewport heights,
 * while the hero scrolls past: positive layers lag behind the page (far away),
 * negative ones overtake it (close to the reader). `depth` is how far it
 * slides against the pointer.
 */
function Layer({
  scene,
  speed = 0,
  depth = 0,
  order = 0,
  className,
  children,
}: {
  scene: Scene;
  speed?: number;
  depth?: number;
  order?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const scrollY = useTransform(scene.progress, (v) => `${v * speed}vh`);
  const x = useTransform(scene.pointerX, (v) => v * -depth);
  const y = useTransform(scene.pointerY, (v) => v * -depth * 0.6);

  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={scene.still ? undefined : { y: scrollY }}
    >
      <motion.div style={scene.still ? undefined : { x, y }}>
        <motion.div
          initial={scene.still ? false : { opacity: 0, y: 70, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 + order * 0.07 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Hill({
  d,
  viewBox,
  fill,
  className,
  deep = false,
}: {
  d: string;
  viewBox: string;
  fill: string;
  className?: string;
  /** Carry the colour on below the crest, for layers that drift downwards. */
  deep?: boolean;
}) {
  return (
    <>
      <svg
        viewBox={viewBox}
        preserveAspectRatio="none"
        className={cn("block w-full", className)}
      >
        <path d={d} fill={fill} />
      </svg>
      {deep ? (
        <div className="-mt-px h-[160vh]" style={{ background: fill }} />
      ) : null}
    </>
  );
}

function Cloud({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 110"
      className={cn("block w-full", className)}
      fill="hsl(var(--cloud))"
    >
      <circle cx="60" cy="70" r="40" />
      <circle cx="112" cy="52" r="50" />
      <circle cx="168" cy="66" r="38" />
      <circle cx="204" cy="82" r="26" />
      <rect x="40" y="72" width="184" height="38" rx="19" />
    </svg>
  );
}

function CodeWindow() {
  const lines: [number, number, number, string][] = [
    [24, 64, 92, VIOLET],
    [126, 64, 58, CORAL],
    [46, 88, 118, LILAC],
    [174, 88, 72, SUN],
    [46, 112, 78, CORAL],
    [134, 112, 112, LILAC],
    [24, 136, 58, VIOLET],
    [24, 172, 142, LILAC],
    [176, 172, 52, SUN],
    [46, 196, 104, VIOLET],
  ];
  return (
    <svg viewBox="0 0 340 250" className="block w-full">
      <rect
        x="14"
        y="16"
        width="320"
        height="230"
        rx="20"
        fill={INK}
        opacity="0.22"
      />
      <rect width="320" height="230" rx="20" fill={PAPER} />
      <path
        d="M0 20a20 20 0 0 1 20-20h280a20 20 0 0 1 20 20v22H0z"
        fill={LILAC}
      />
      <circle cx="24" cy="21" r="6.5" fill={CORAL} />
      <circle cx="45" cy="21" r="6.5" fill={SUN} />
      <circle cx="66" cy="21" r="6.5" fill={VIOLET} />
      {lines.map(([x, y, w, fill]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height="11"
          rx="5.5"
          fill={fill}
        />
      ))}
    </svg>
  );
}

function Terminal() {
  return (
    <svg viewBox="0 0 300 200" className="block w-full">
      <rect
        x="12"
        y="14"
        width="280"
        height="180"
        rx="18"
        fill={INK}
        opacity="0.3"
      />
      <rect width="280" height="180" rx="18" fill={INK} />
      <circle cx="22" cy="20" r="5.5" fill={CORAL} />
      <circle cx="40" cy="20" r="5.5" fill={SUN} />
      <circle cx="58" cy="20" r="5.5" fill={VIOLET} />
      <g
        fontFamily="ui-monospace, Menlo, Consolas, monospace"
        fontSize="19"
        fontWeight="600"
      >
        <text x="22" y="72" fill={PAPER}>
          $ run tests
        </text>
        <text x="22" y="106" fill={SUN}>
          ✓ 12 passed
        </text>
        <text x="22" y="140" fill="#A79FF5">
          $
        </text>
      </g>
      <rect x="42" y="124" width="12" height="20" fill={SUN} />
    </svg>
  );
}

function Robot() {
  return (
    <svg viewBox="0 0 220 300" className="block w-full">
      <path
        d="M58 190Q20 172 22 122"
        stroke={VIOLET}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="22" cy="112" r="15" fill={SUN} />
      <path
        d="M162 192Q198 212 190 248"
        stroke={VIOLET}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="190" cy="252" r="14" fill={SUN} />
      <rect x="76" y="262" width="24" height="34" rx="9" fill={VIOLET_DEEP} />
      <rect x="120" y="262" width="24" height="34" rx="9" fill={VIOLET_DEEP} />
      <rect x="52" y="160" width="116" height="112" rx="30" fill={PAPER} />
      <rect x="78" y="188" width="64" height="42" rx="12" fill={LILAC} />
      <circle cx="110" cy="209" r="10" fill={CORAL} />
      <rect x="96" y="146" width="28" height="18" fill={VIOLET_DEEP} />
      <path d="M110 44V18" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="110" cy="14" r="11" fill={CORAL} />
      <rect x="24" y="80" width="18" height="34" rx="9" fill={VIOLET_DEEP} />
      <rect x="178" y="80" width="18" height="34" rx="9" fill={VIOLET_DEEP} />
      <rect x="38" y="44" width="144" height="106" rx="32" fill={VIOLET} />
      <rect x="55" y="62" width="110" height="70" rx="22" fill={INK} />
      <circle cx="88" cy="92" r="9" fill={SUN} />
      <circle cx="132" cy="92" r="9" fill={SUN} />
      <path
        d="M93 111Q110 125 127 111"
        stroke={SUN}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function Tree() {
  const edges: [number, number, number, number][] = [
    [130, 34, 70, 104],
    [130, 34, 190, 104],
    [70, 104, 36, 178],
    [70, 104, 104, 178],
    [190, 104, 224, 178],
  ];
  const nodes: [number, number, number, string, string][] = [
    [130, 34, 26, SUN, "8"],
    [70, 104, 24, CORAL, "3"],
    [190, 104, 24, VIOLET, "10"],
    [36, 178, 21, PAPER, "1"],
    [104, 178, 21, PAPER, "6"],
    [224, 178, 21, PAPER, "14"],
  ];
  return (
    <svg viewBox="0 0 260 210" className="block w-full">
      {edges.map(([x1, y1, x2, y2]) => (
        <path
          key={`${x1}-${x2}-${y2}`}
          d={`M${x1} ${y1}L${x2} ${y2}`}
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      {nodes.map(([cx, cy, r, fill, label]) => (
        <g key={label}>
          <circle cx={cx} cy={cy} r={r} fill={fill} />
          <text
            x={cx}
            y={cy + 7}
            textAnchor="middle"
            fontFamily="ui-monospace, Menlo, Consolas, monospace"
            fontSize="19"
            fontWeight="700"
            fill={fill === VIOLET ? PAPER : INK}
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Cap() {
  return (
    <svg viewBox="0 0 210 150" className="block w-full">
      <path d="M52 76v38q50 30 100 0V76z" fill="#2A2466" />
      <path d="M102 8l92 46-92 46L10 54z" fill={INK} />
      <path d="M194 54v50" stroke={SUN} strokeWidth="5" strokeLinecap="round" />
      <circle cx="194" cy="112" r="10" fill={SUN} />
    </svg>
  );
}

function Books() {
  return (
    <svg viewBox="0 0 220 150" className="block w-full">
      <rect x="10" y="104" width="200" height="40" rx="9" fill={CORAL} />
      <rect
        x="30"
        y="121"
        width="64"
        height="7"
        rx="3.5"
        fill={PAPER}
        opacity="0.85"
      />
      <rect x="26" y="60" width="182" height="40" rx="9" fill={VIOLET} />
      <rect x="126" y="77" width="60" height="7" rx="3.5" fill={SUN} />
      <rect x="4" y="16" width="172" height="40" rx="9" fill={PAPER} />
      <rect x="24" y="33" width="74" height="7" rx="3.5" fill={VIOLET} />
    </svg>
  );
}

function Chip() {
  const pins = [44, 72, 100];
  return (
    <svg viewBox="0 0 160 160" className="block w-full">
      {pins.map((p) => (
        <g key={p} fill={SUN}>
          <rect x={p} y="6" width="14" height="26" rx="5" />
          <rect x={p} y="128" width="14" height="26" rx="5" />
          <rect x="6" y={p} width="26" height="14" rx="5" />
          <rect x="128" y={p} width="26" height="14" rx="5" />
        </g>
      ))}
      <rect x="26" y="26" width="108" height="108" rx="20" fill={INK} />
      <rect x="52" y="52" width="56" height="56" rx="12" fill={VIOLET} />
      <circle cx="80" cy="80" r="9" fill={SUN} />
    </svg>
  );
}

function Coil() {
  return (
    <svg
      viewBox="0 0 240 360"
      className="block w-full"
      fill="none"
      stroke={CORAL}
      strokeWidth="24"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx="120" cy={52 + i * 50} rx="96" ry="36" />
      ))}
    </svg>
  );
}

function Pointer() {
  return (
    <svg viewBox="0 0 120 152" className="block w-full">
      <path
        d="M12 10v108l30-28 22 50 22-10-22-48h42z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Plane() {
  return (
    <svg viewBox="0 0 260 140" className="block w-full">
      <path
        d="M6 126C40 96 60 132 96 104"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 12"
        fill="none"
        opacity="0.55"
      />
      <path d="M104 62l150-56-58 112-22-44z" fill={PAPER} />
      <path d="M174 74l80-68-72 96z" fill={LILAC} />
      <path d="M104 62l70 12 8 28z" fill="#CFC8FA" />
    </svg>
  );
}

function Token({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid aspect-square w-full place-items-center rounded-[28%] font-mono text-[2.6vw] font-bold leading-none shadow-[0_0.6vw_0_0_rgb(22_19_54/0.18)] lg:text-[1.35vw]",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Headline({ still }: { still: boolean }) {
  return (
    <h1 className="display text-[clamp(3.1rem,8.6vw,9.25rem)]">
      <span className="sr-only">Computer science, taught properly.</span>
      <span aria-hidden>
        {["Computer science,", "taught properly."].map((line, i) => (
          <span
            key={line}
            className="block overflow-hidden pb-[0.26em] [margin-bottom:-0.26em]"
          >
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
 * Opening section: the pitch at the top of a tall illustrated scene. Sky,
 * clouds, two ranges of hills and a cast of computer-science objects each sit
 * on their own layer and move at their own speed with the scroll and the
 * pointer. The ground at the bottom is the colour of the section that follows,
 * so the hero runs straight into the page without a dividing line.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 46, damping: 15 });
  const pointerY = useSpring(rawY, { stiffness: 46, damping: 15 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.35,
  });
  const scene: Scene = { pointerX, pointerY, progress, still };

  const titleY = useTransform(progress, (v) => `${v * 34}vh`);
  const titleOpacity = useTransform(progress, [0, 0.45], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pb-[128vw] lg:h-[172svh] lg:min-h-[70rem] lg:pb-0"
      style={{
        background:
          "linear-gradient(to bottom, hsl(var(--sky-1)) 0%, hsl(var(--sky-2)) 34%, hsl(var(--sky-3)) 62%, hsl(var(--hill-far)) 100%)",
      }}
      onPointerMove={(event) => {
        if (still || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        rawX.set((event.clientX - box.left) / box.width - 0.5);
        rawY.set(
          (event.clientY - box.top) / Math.min(box.height, window.innerHeight) -
            0.5,
        );
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
    >
      {/* Sky: sun, clouds and the furthest floating pieces. */}
      <div className="absolute inset-x-0 bottom-0 h-[150vw] lg:h-[74%]">
        <Layer
          scene={scene}
          speed={46}
          depth={8}
          order={0}
          className="right-[14%] top-[2%] w-[34vw] lg:w-[19vw]"
        >
          <div className="aspect-square rounded-full bg-highlight shadow-[0_0_0_3vw_hsl(var(--highlight)/0.2),0_0_0_7.5vw_hsl(var(--highlight)/0.09)]" />
        </Layer>
        <Layer
          scene={scene}
          speed={40}
          depth={14}
          order={1}
          className="left-[-4%] top-[9%] w-[38vw] lg:w-[21vw]"
        >
          <Cloud />
        </Layer>
        <Layer
          scene={scene}
          speed={36}
          depth={18}
          order={2}
          className="right-[-5%] top-[17%] w-[44vw] lg:w-[25vw]"
        >
          <Cloud />
        </Layer>
        <Layer
          scene={scene}
          speed={30}
          depth={22}
          order={2}
          className="left-[30%] top-[21%] hidden w-[13vw] lg:block"
        >
          <Cloud />
        </Layer>
        <Layer
          scene={scene}
          speed={26}
          depth={30}
          order={3}
          className="left-[16%] top-[3%] w-[30vw] lg:w-[15vw]"
        >
          <Plane />
        </Layer>

        {/* Far hills and what stands behind the nearer ridge. */}
        <Layer
          scene={scene}
          speed={24}
          depth={10}
          order={1}
          className="inset-x-[-4%] bottom-0 h-[84%]"
        >
          <Hill
            viewBox="0 0 1440 400"
            fill="hsl(var(--hill-far))"
            deep
            className="h-full"
            d="M0 150C170 60 340 30 540 96c200 66 330 6 520-22 170-25 300 30 380 70v256H0z"
          />
        </Layer>
        <Layer
          scene={scene}
          speed={17}
          depth={26}
          order={4}
          className="left-[6%] bottom-[60%] w-[34vw] lg:w-[17vw]"
        >
          <Tree />
        </Layer>
        <Layer
          scene={scene}
          speed={18}
          depth={24}
          order={5}
          className="right-[7%] bottom-[63%] w-[26vw] lg:w-[12.5vw]"
        >
          <div className="rotate-[8deg]">
            <Cap />
          </div>
        </Layer>

        {/* Nearer ridge and the main cast. */}
        <Layer
          scene={scene}
          speed={11}
          depth={16}
          order={2}
          className="inset-x-[-4%] bottom-0 h-[68%]"
        >
          <Hill
            viewBox="0 0 1440 400"
            fill="hsl(var(--hill-mid))"
            deep
            className="h-full"
            d="M0 110c190 86 380-60 620-36 240 24 350 130 560 76 120-31 200-66 260-52v302H0z"
          />
        </Layer>
        <Layer
          scene={scene}
          speed={4}
          depth={40}
          order={6}
          className="left-[27%] bottom-[55%] w-[40vw] lg:w-[22vw]"
        >
          <div className="-rotate-[5deg]">
            <CodeWindow />
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={1}
          depth={48}
          order={7}
          className="right-[21%] bottom-[53%] w-[30vw] lg:w-[15.5vw]"
        >
          <Robot />
        </Layer>
        <Layer
          scene={scene}
          speed={-4}
          depth={54}
          order={8}
          className="left-[8%] bottom-[30%] text-[30vw] lg:left-[12%] lg:text-[15vw]"
        >
          <span className="display block whitespace-nowrap leading-none text-highlight [text-shadow:0.035em_0.035em_0_hsl(var(--coral)),0.07em_0.07em_0_#161336]">
            {"{ }"}
          </span>
        </Layer>
        <Layer
          scene={scene}
          speed={-7}
          depth={60}
          order={9}
          className="right-[6%] bottom-[27%] w-[42vw] lg:right-[12%] lg:w-[21vw]"
        >
          <div className="rotate-[4deg]">
            <Terminal />
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={-5}
          depth={50}
          order={9}
          className="left-[42%] bottom-[23%] hidden w-[14vw] lg:block"
        >
          <Books />
        </Layer>
        <Layer
          scene={scene}
          speed={-9}
          depth={58}
          order={10}
          className="left-[37%] bottom-[40%] hidden w-[7vw] lg:block"
        >
          <div className="rotate-[14deg]">
            <Chip />
          </div>
        </Layer>

        {/* Loose pieces drifting through the air. */}
        <Layer
          scene={scene}
          speed={-12}
          depth={70}
          order={8}
          className="left-[9%] top-[30%] w-[11vw] lg:top-[24%] lg:w-[5vw]"
        >
          <div className="-rotate-12">
            <Token className="bg-[#6C5CE7] text-[#FFFDF8]">{"</>"}</Token>
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={-18}
          depth={84}
          order={9}
          className="right-[9%] top-[33%] w-[9vw] lg:right-[38%] lg:top-[15%] lg:w-[4vw]"
        >
          <div className="rotate-12">
            <Token className="bg-[#FF7A59] text-[#161336]">;</Token>
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={-24}
          depth={96}
          order={10}
          className="left-[52%] top-[30%] hidden w-[4.4vw] lg:block"
        >
          <div className="rotate-6">
            <Token className="bg-[#FFFDF8] text-[#161336]">01</Token>
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={-15}
          depth={76}
          order={10}
          className="right-[4%] top-[40%] hidden w-[4.6vw] lg:block"
        >
          <div className="-rotate-6">
            <Token className="bg-[#161336] text-[#FFC933]">#</Token>
          </div>
        </Layer>

        {/* Ground: the colour of the next section, so the two join up. */}
        <div className="absolute inset-x-0 bottom-[-1px] h-[17%]">
          <Hill
            viewBox="0 0 1440 200"
            fill="hsl(var(--board))"
            className="h-full"
            d="M0 86C220 16 420 146 700 96c280-50 480 40 740-40v144H0z"
          />
        </div>

        {/* Foreground: closest to the reader, so it moves the most. */}
        <Layer
          scene={scene}
          speed={-30}
          depth={120}
          order={11}
          className="left-[-7%] bottom-[-6%] w-[30vw] lg:left-[-3%] lg:w-[14vw]"
        >
          <div className="rotate-[14deg]">
            <Coil />
          </div>
        </Layer>
        <Layer
          scene={scene}
          speed={-36}
          depth={130}
          order={12}
          className="right-[5%] bottom-[5%] w-[15vw] lg:right-[7%] lg:w-[6.5vw]"
        >
          <Pointer />
        </Layer>
      </div>

      <div className="container relative flex flex-col items-center pt-12 text-center sm:pt-16 lg:pt-[9svh]">
        <motion.div
          className="flex flex-col items-center"
          style={still ? undefined : { y: titleY, opacity: titleOpacity }}
        >
          <motion.p
            className="eyebrow flex items-center gap-3 !text-foreground/70"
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
            <p className="mt-7 max-w-xl text-balance text-lg leading-relaxed text-foreground/75">
              Short lessons, real assignments and written feedback. Browse the
              catalogue, then step into the student or teacher portal to see how
              a term actually runs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                size="lg"
                variant="highlight"
                className="group shadow-lg shadow-black/10"
              >
                <Link href="/courses">
                  Browse courses
                  <ArrowRight
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-foreground/25 bg-background/60 backdrop-blur"
              >
                <Link href="/auth/signin">Try the portals</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
