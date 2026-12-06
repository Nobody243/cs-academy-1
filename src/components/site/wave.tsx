import { cn } from "@/lib/utils";

const SHAPES = [
  "M0 62C220 118 420 6 700 44c280 38 480 86 740 20v56H0z",
  "M0 40c200-44 420 70 700 46 280-24 500-80 740-24v58H0z",
  "M0 78C260 20 400 110 720 70c320-40 520 30 720-30v80H0z",
];

/**
 * A wavy edge that joins two sections. Put it at the bottom of one section
 * and fill it with the background of the next, so the colour change follows
 * a curve instead of a straight line.
 */
export function Wave({
  className,
  shape = 0,
  flip = false,
}: {
  /** Sets the fill, for example `fill-background`. */
  className?: string;
  shape?: 0 | 1 | 2;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn(
        "-mb-px block h-12 w-full sm:h-20 lg:h-28",
        flip && "-scale-x-100",
        className,
      )}
    >
      <path d={SHAPES[shape]} />
    </svg>
  );
}
