import { DAY_MS } from "@/lib/data/helpers";

/**
 * Dates are formatted in UTC with a fixed locale so that server-rendered and
 * client-rendered output always match.
 */
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFmt.format(new Date(iso));
}

export function formatTime(iso: string): string {
  return `${timeFmt.format(new Date(iso))} UTC`;
}

export function formatDateTime(iso: string): string {
  return `${formatDate(iso)}, ${formatTime(iso)}`;
}

export function dayParts(iso: string): { day: string; month: string; weekday: string } {
  const d = new Date(iso);
  return {
    day: String(d.getUTCDate()).padStart(2, "0"),
    month: d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" }),
    weekday: d.toLocaleString("en-GB", { weekday: "short", timeZone: "UTC" }),
  };
}

/** "in 3 days", "tomorrow", "2 days ago". Only call from client-rendered UI. */
export function relativeDay(iso: string, now = Date.now()): string {
  const utcDay = (t: number) => Math.floor(t / DAY_MS);
  const diff = utcDay(new Date(iso).getTime()) - utcDay(now);
  if (diff === 0) return "today";
  if (diff === 1) return "tomorrow";
  if (diff === -1) return "yesterday";
  return diff > 0 ? `in ${diff} days` : `${-diff} days ago`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
