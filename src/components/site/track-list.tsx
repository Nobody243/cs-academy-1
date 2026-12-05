"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackImages } from "@/data/media";
import type { Track } from "@/lib/data/types";

interface TrackRow {
  name: Track;
  blurb: string;
  path: string;
}

/** Track index. With a mouse, a photo for the hovered track trails the pointer. */
export function TrackList({ tracks }: { tracks: TrackRow[] }) {
  const [active, setActive] = useState<Track | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.5 });

  return (
    <div
      className="relative"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        rawX.set(event.clientX - box.left);
        rawY.set(event.clientY - box.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="border-t border-current/20">
        {tracks.map((track, i) => (
          <li key={track.name}>
            <Link
              href={`/courses?track=${encodeURIComponent(track.name)}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(track.name)}
              onFocus={() => setActive(null)}
              className="group grid items-center gap-x-8 gap-y-2 border-b border-current/20 py-6 outline-none transition-[padding,opacity] duration-500 focus-visible:bg-white/5 sm:grid-cols-[3rem_1fr_auto] sm:py-8 lg:grid-cols-[3rem_1.1fr_1fr_auto] lg:hover:pl-4"
              style={{ opacity: active && active !== track.name ? 0.4 : 1 }}
            >
              <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-5xl sm:text-6xl lg:text-7xl">{track.name}</span>
              <span className="max-w-sm text-sm leading-relaxed opacity-70 sm:col-start-2 lg:col-auto">
                {track.blurb}
              </span>
              <span className="flex items-center gap-4 font-mono text-xs sm:col-start-3 sm:row-start-1 lg:col-auto lg:row-auto">
                <span className="opacity-70">{track.path}</span>
                <span className="grid size-10 place-items-center rounded-full border border-current/30 transition-colors duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
        style={{ x, y }}
      >
        <AnimatePresence>
          {active && (
            <motion.div
              key={active}
              className="absolute -left-36 -top-48 h-56 w-72 overflow-hidden rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={trackImages[active]} alt="" fill sizes="288px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
