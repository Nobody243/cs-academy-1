import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ScheduleEvent, ScheduleKind } from "@/lib/data/types";
import { dayParts, formatDuration, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EmptyState } from "./states";

const kindLabel: Record<ScheduleKind, string> = {
  session: "Live session",
  webinar: "Webinar",
  deadline: "Deadline",
};

/** Agenda view: events grouped under the day they fall on. */
export function ScheduleList({
  events,
  limit,
  emptyText = "Nothing is scheduled.",
}: {
  events: ScheduleEvent[];
  limit?: number;
  emptyText?: string;
}) {
  const shown = limit ? events.slice(0, limit) : events;
  if (shown.length === 0) {
    return <EmptyState icon={CalendarDays} title="All clear" description={emptyText} />;
  }

  const days = new Map<string, ScheduleEvent[]>();
  for (const event of shown) {
    const key = event.startsAt.slice(0, 10);
    days.set(key, [...(days.get(key) ?? []), event]);
  }

  return (
    <ol className="divide-y border-y">
      {[...days.entries()].map(([day, items]) => {
        const date = dayParts(items[0].startsAt);
        return (
          <li key={day} className="grid grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-3 py-5 sm:grid-cols-[4rem_minmax(0,1fr)]">
            <time dateTime={day} className="flex items-baseline gap-2 font-mono sm:block">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {date.weekday}
              </span>
              <span className="font-display text-3xl leading-none sm:block sm:text-4xl">
                {date.day}
              </span>
              <span className="text-xs uppercase tracking-wider text-primary">{date.month}</span>
            </time>
            <ul className="min-w-0 space-y-2">
              {items.map((event) => (
                <li
                  key={`${event.kind}-${event.id}`}
                  className={cn(
                    "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border bg-card px-4 py-3.5",
                    event.kind === "deadline" && "border-l-2 border-l-primary",
                  )}
                >
                  <div className="min-w-[min(100%,13rem)] flex-1">
                    <p className="text-sm font-medium leading-snug">{event.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {[event.courseTitle, event.detail].filter(Boolean).join(" · ") ||
                        "Open to everyone"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                      {event.kind === "deadline" ? "due " : ""}
                      {formatTime(event.startsAt)}
                      {event.minutes ? ` · ${formatDuration(event.minutes)}` : ""}
                    </span>
                    <Badge variant="secondary" className="whitespace-nowrap rounded-sm font-mono font-normal">
                      {kindLabel[event.kind]}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
