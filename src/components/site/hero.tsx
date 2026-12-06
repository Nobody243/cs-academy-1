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
          initial={scene.still ? false : { opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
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

/**
 * One ridge of the landscape: a full-width silhouette in a single tone, with
 * whatever stands on it drawn into the same shape. On narrow screens the
 * middle of the drawing is kept and the sides are cropped, so nothing is
 * squashed.
 */
function Ridge({
  tone,
  haze = true,
  children,
}: {
  tone: string;
  /** Mist hanging over the crest, which pushes the ridges behind further back. */
  haze?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      {haze ? (
        <div
          className="absolute inset-x-0 top-[-18%] h-[80%]"
          style={{
            background:
              "linear-gradient(to top, hsl(var(--haze) / 0.6), hsl(var(--haze) / 0))",
          }}
        />
      ) : null}
      <svg
        viewBox="0 0 1600 420"
        preserveAspectRatio="xMidYMax slice"
        className="relative block aspect-[900/420] w-full md:aspect-[1200/420] lg:aspect-[1600/420]"
        fill={tone}
      >
        {children}
      </svg>
      <div className="relative -mt-px h-[160vh]" style={{ background: tone }} />
    </div>
  );
}

const SKYLINE =
  "M0 420V300h80v-70h70v70h40V180h70v70h40V140h30v-30h20v30h30v140h50v-80h90v60h40V120h80v160h50v-60h60v-90h24v-40h12v40h24v90h50v80h60V170h90v110h40v-60h70v-70h60v130h50V150h36v-36h28v36h36v150h50v-90h80v60h40v-110h70v140h54v-50h70v70h56V420z";

const PINE = (
  <>
    <path d="M-34 -30L0-104 34-30z" />
    <path d="M-26 -74L0-136 26-74z" />
    <path d="M-42 4L0-66 42 4z" />
    <rect x="-5" width="10" height="30" />
  </>
);

function Mountains() {
  return (
    <Ridge tone="hsl(var(--hill-far))" haze={false}>
      <path
        d="M0 420V280l210-130 150 100L560 90l190 150 190-130 250 160 170-110 240 130v160z"
        opacity="0.5"
      />
      <path d="M0 420V250l140-80 90 60L360 80l120 110 80-50 150 130 110-90L940 70l140 140 90-60 130 90 120-70 180 120v130z" />
      <g fill={INK} opacity="0.08">
        <path d="M140 170l90 60-30 60-40-60z" />
        <path d="M360 80l120 110-50 60-58-90z" />
        <path d="M940 70l140 140-70 50-60-110z" />
        <path d="M1420 170l180 120v40l-140-90z" />
      </g>
      <g fill={PAPER} opacity="0.55">
        <path d="M360 80l-46 53 30 14 22-18 30 20 12-23z" />
        <path d="M940 70l-52 52 34 12 24-20 28 22 16-18z" />
        <path d="M140 170l-28 16 20 10 14-10 16 12 8-10z" />
      </g>
      <g
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      >
        <path d="M610 56q7-8 14 0q7-8 14 0" />
        <path d="M660 76q6-7 12 0q6-7 12 0" />
        <path d="M1170 36q7-8 14 0q7-8 14 0" />
      </g>
    </Ridge>
  );
}

function Skyline() {
  return (
    <Ridge tone="hsl(var(--ridge-2))">
      <defs>
        <pattern
          id="hero-windows"
          width="20"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <rect x="7" y="8" width="6" height="9" fill={PAPER} />
        </pattern>
        <clipPath id="hero-skyline">
          <path d={SKYLINE} />
        </clipPath>
      </defs>
      {/* A further row of towers, fainter, behind the main one. */}
      <path
        d="M0 420V250h60v-60h60v90h100V150h50v130h160v-90h70v-50h40v140h200V130h60v150h180V180h80v100h120V140h56v140h160v-80h70v80h134v140z"
        opacity="0.5"
      />
      <path d={SKYLINE} />
      <rect
        width="1600"
        height="296"
        fill="url(#hero-windows)"
        opacity="0.3"
        clipPath="url(#hero-skyline)"
      />
      <path
        d={SKYLINE}
        fill="none"
        stroke="hsl(var(--ridge-2))"
        strokeWidth="13"
      />
      {/* Rooftops: a water tank, masts and a crane. */}
      <rect x="211" y="156" width="28" height="17" rx="3" />
      <rect x="215" y="172" width="3" height="9" />
      <rect x="232" y="172" width="3" height="9" />
      <rect x="598" y="82" width="3" height="40" />
      <rect x="590" y="96" width="19" height="3" />
      <rect x="963" y="136" width="3" height="36" />
      <rect x="1416" y="118" width="5" height="94" />
      <rect x="1372" y="118" width="88" height="4" />
      <rect x="1382" y="120" width="2" height="34" />
      <rect x="1376" y="152" width="14" height="10" />
      <g fill={SUN}>
        <rect x="307" y="176" width="6" height="9" />
        <rect x="587" y="152" width="6" height="9" />
        <rect x="607" y="200" width="6" height="9" />
        <rect x="947" y="200" width="6" height="9" />
        <rect x="1247" y="176" width="6" height="9" />
        <rect x="1267" y="224" width="6" height="9" />
        <circle cx="599.5" cy="82" r="3" />
      </g>
    </Ridge>
  );
}

/** A hill with the academy on it: columned hall, wings, clock tower, library. */
function Campus() {
  const trees: [number, number, number][] = [
    [120, 270, 30],
    [300, 252, 34],
    [352, 266, 24],
    [470, 262, 28],
    [524, 240, 38],
    [1066, 236, 40],
    [1124, 258, 30],
    [1330, 262, 36],
    [1384, 276, 24],
    [1500, 262, 30],
  ];
  return (
    <Ridge tone="hsl(var(--hill-mid))">
      <path d="M0 420V270c200-50 420 30 640-8h320c220-32 440 38 640-12v170z" />
      {trees.map(([cx, cy, r]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={r} />
          <circle cx={cx + r * 0.7} cy={cy + r * 0.45} r={r * 0.6} />
          <rect x={cx - 4} y={cy} width="8" height={r + 26} />
        </g>
      ))}
      {/* Main hall. */}
      <rect x="596" y="212" width="408" height="60" />
      <rect x="656" y="178" width="288" height="94" />
      <path d="M644 180L800 116l156 64z" />
      <rect x="778" y="58" width="44" height="80" />
      <path d="M770 60l30-34 30 34z" />
      <rect x="799" y="4" width="2.5" height="26" />
      {/* Library with a dome, and a small observatory. */}
      <rect x="1176" y="222" width="100" height="50" />
      <path d="M1192 224a34 34 0 0168 0z" />
      <rect x="1224.5" y="176" width="3" height="16" />
      <rect x="196" y="236" width="56" height="40" />
      <path d="M198 238a26 26 0 0152 0z" />
      {/* Lamps either side of the steps. */}
      <rect x="738" y="236" width="3" height="38" />
      <rect x="859" y="236" width="3" height="38" />
      <path d="M801 5l22 7-22 7z" fill={SUN} />
      <circle cx="800" cy="88" r="12" fill={SUN} />
      <circle cx="739.5" cy="234" r="4.5" fill={SUN} />
      <circle cx="860.5" cy="234" r="4.5" fill={SUN} />
      <path
        d="M800 80v8h6"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <g fill={PAPER} opacity="0.32">
        {[676, 714, 752, 834, 872, 910].map((x) => (
          <rect key={x} x={x} y="194" width="14" height="74" rx="3" />
        ))}
        <path d="M786 268v-44a14 14 0 0128 0v44z" />
        {[610, 632, 954, 976].map((x) => (
          <rect key={x} x={x} y="228" width="12" height="20" rx="2" />
        ))}
        <path d="M700 172L800 131l100 41z" />
        {[1190, 1212, 1234, 1256].map((x) => (
          <rect key={x} x={x} y="234" width="8" height="34" rx="2" />
        ))}
        <path d="M222 214l12 22h-24z" />
        <rect x="218" y="250" width="12" height="26" rx="2" />
      </g>
      {/* Steps and the path down the hill. */}
      <g fill={PAPER} opacity="0.16">
        <path d="M770 272h60l12 12h-84z" />
        <path d="M778 284h44c20 50 80 70 60 136H700c-30-60 70-80 78-136z" />
      </g>
    </Ridge>
  );
}

function Pines() {
  const back: [number, number, number][] = [
    [240, 268, 0.6],
    [290, 262, 0.48],
    [560, 246, 0.55],
    [620, 248, 0.7],
    [860, 258, 0.6],
    [920, 268, 0.5],
    [1180, 292, 0.6],
    [1440, 268, 0.66],
  ];
  const pines: [number, number, number][] = [
    [90, 290, 1],
    [152, 296, 0.7],
    [380, 284, 0.9],
    [442, 280, 1.15],
    [700, 268, 0.8],
    [1010, 300, 1],
    [1080, 304, 0.72],
    [1300, 292, 1.1],
    [1362, 286, 0.8],
    [1520, 262, 1],
  ];
  return (
    <Ridge tone="hsl(var(--ridge-4))">
      <g opacity="0.55">
        {back.map(([x, base, k]) => (
          <g key={x} transform={`translate(${x} ${base}) scale(${k})`}>
            {PINE}
          </g>
        ))}
      </g>
      <path d="M0 420V230c260 70 520-50 800 10s540 60 800-30v210z" />
      {pines.map(([x, base, k]) => (
        <g key={x} transform={`translate(${x} ${base}) scale(${k})`}>
          {PINE}
        </g>
      ))}
      {/* A cabin among the trees, with a lit window. */}
      <rect x="548" y="214" width="62" height="40" />
      <path d="M538 216l41-30 41 30z" />
      <rect x="592" y="184" width="8" height="20" />
      <rect x="572" y="226" width="14" height="14" fill={SUN} />
    </Ridge>
  );
}

/** A point on a cubic Bézier, used to stand things on the crest of a hill. */
function onCurve(p: [number, number][], t: number): [number, number] {
  const u = 1 - t;
  const at = (i: 0 | 1) =>
    u * u * u * p[0][i] +
    3 * u * u * t * p[1][i] +
    3 * u * t * t * p[2][i] +
    t * t * t * p[3][i];
  return [at(0), at(1)];
}

const NEAR_CREST: [number, number][][] = [
  [
    [0, 200],
    [240, 130],
    [460, 250],
    [760, 220],
  ],
  [
    [760, 220],
    [1060, 190],
    [1320, 110],
    [1600, 200],
  ],
];

const TUFTS = NEAR_CREST.flatMap((curve) =>
  Array.from({ length: 17 }, (_, i) => onCurve(curve, (i + 0.5) / 17)),
);

function NearRidge() {
  const bushes: [number, number, number][] = [
    [120, 206, 48],
    [198, 218, 34],
    [560, 232, 30],
    [1338, 200, 36],
    [1420, 186, 52],
  ];
  return (
    <Ridge tone="hsl(var(--ridge-5))">
      <path d="M0 420V200c240-70 460 50 760 20s560-110 840-20v220z" />
      {bushes.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} />
      ))}
      {TUFTS.map(([x, y], i) => (
        <g
          key={i}
          transform={`translate(${x.toFixed(1)} ${(y + 3).toFixed(1)})`}
        >
          <path d="M-9 4l3-15 3 11 3-18 4 18 3-12 3 16z" />
          {i % 4 === 1 ? (
            <circle cx="0" cy="-20" r="3.4" fill={i % 8 === 1 ? SUN : CORAL} />
          ) : null}
        </g>
      ))}
      {/* Signpost. */}
      <rect x="668" y="150" width="6" height="80" />
      <path d="M674 156h44l10 9-10 9h-44z" />
      <path d="M668 180h-40l-10 9 10 9h40z" />
      {/* Lamp and a bench under it. */}
      <rect x="1006" y="86" width="7" height="120" />
      <rect x="990" y="78" width="39" height="12" rx="6" />
      <rect x="1030" y="172" width="64" height="5" rx="2" />
      <rect x="1030" y="156" width="64" height="5" rx="2" />
      <rect x="1034" y="156" width="4" height="36" />
      <rect x="1086" y="156" width="4" height="36" />
      <circle cx="1009.5" cy="94" r="7" fill={SUN} />
      <circle cx="1009.5" cy="94" r="24" fill={SUN} opacity="0.18" />
    </Ridge>
  );
}

/** Dark trees at the edge of the frame, the closest thing to the reader. */
function Frame({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 440"
      className={cn("block w-full", flip && "-scale-x-100")}
      fill="hsl(var(--board))"
    >
      <g transform="translate(96 400) scale(2.7)">{PINE}</g>
      <g transform="translate(214 414) scale(1.55)">{PINE}</g>
      <circle cx="30" cy="408" r="58" />
      <circle cx="270" cy="430" r="40" />
      <path d="M0 440v-40c90-24 200-10 300 22v18z" />
    </svg>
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
      className="relative overflow-hidden pb-[128vw] md:pb-[92vw] lg:h-[172svh] lg:min-h-[70rem] lg:pb-0"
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
      {/* Sky: sun and clouds. */}
      <div className="absolute inset-x-0 bottom-0 h-[150vw] md:h-[112vw] lg:h-[74%]">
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

        {/* The landscape. Every object is drawn into its ridge, so the only
            movement is one ridge sliding against the next. */}
        <Layer
          scene={scene}
          speed={24}
          depth={6}
          order={1}
          className="inset-x-[-4%] top-[12%]"
        >
          <Mountains />
        </Layer>
        <Layer
          scene={scene}
          speed={17}
          depth={10}
          order={2}
          className="inset-x-[-4%] top-[23%]"
        >
          <Skyline />
        </Layer>
        <Layer
          scene={scene}
          speed={10}
          depth={16}
          order={3}
          className="inset-x-[-4%] top-[34%]"
        >
          <Campus />
        </Layer>
        <Layer
          scene={scene}
          speed={3}
          depth={24}
          order={4}
          className="inset-x-[-4%] top-[50%]"
        >
          <Pines />
        </Layer>
        <Layer
          scene={scene}
          speed={-4}
          depth={34}
          order={5}
          className="inset-x-[-4%] top-[63%]"
        >
          <NearRidge />
        </Layer>

        {/* Ground: the colour of the next section, so the two join up. */}
        <div className="absolute inset-x-0 bottom-[-1px] h-[15%]">
          <Hill
            viewBox="0 0 1440 200"
            fill="hsl(var(--board))"
            className="h-full"
            d="M0 86C220 16 420 146 700 96c280-50 480 40 740-40v144H0z"
          />
        </div>

        {/* Frame: trees in the colour of the ground, right at the reader. */}
        <Layer
          scene={scene}
          speed={0}
          depth={40}
          order={7}
          className="bottom-[3%] left-[-4%] w-[30vw] md:w-[22vw] lg:w-[17vw]"
        >
          <Frame />
        </Layer>
        <Layer
          scene={scene}
          speed={0}
          depth={40}
          order={7}
          className="bottom-[5%] right-[-4%] w-[24vw] md:w-[18vw] lg:w-[14vw]"
        >
          <Frame flip />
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
