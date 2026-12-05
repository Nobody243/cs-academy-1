import { Badge } from "@/components/ui/badge";
import type { Webinar } from "@/lib/data/types";
import { dayParts, formatDuration, formatTime } from "@/lib/format";

export function WebinarList({ webinars }: { webinars: Webinar[] }) {
  if (webinars.length === 0) {
    return (
      <p className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">
        No webinars are scheduled right now.
      </p>
    );
  }

  return (
    <ol className="divide-y border-y">
      {webinars.map((webinar) => {
        const date = dayParts(webinar.startsAt);
        return (
          <li key={webinar.id} className="grid gap-4 py-6 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-8">
            <time dateTime={webinar.startsAt} className="font-mono">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                {date.weekday}
              </span>
              <span className="display block text-6xl">{date.day}</span>
              <span className="mt-1 block text-xs uppercase tracking-wider text-muted-foreground">
                {date.month}
              </span>
            </time>
            <div>
              <h3 className="font-display text-3xl leading-none">{webinar.title}</h3>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{webinar.description}</p>
              <p className="mt-3 text-sm">with {webinar.hostName}</p>
            </div>
            <div className="flex flex-row items-start gap-2 font-mono text-xs sm:flex-col sm:items-end">
              <Badge variant="outline" className="rounded-full font-normal">
                {webinar.track}
              </Badge>
              <span className="text-muted-foreground">
                {formatTime(webinar.startsAt)} · {formatDuration(webinar.minutes)}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
