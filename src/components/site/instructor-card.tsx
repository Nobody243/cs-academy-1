import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Instructor } from "@/lib/data/types";
import { InitialsAvatar } from "./initials-avatar";

export function InstructorCard({
  instructor,
  compact = false,
}: {
  instructor: Instructor;
  compact?: boolean;
}) {
  return (
    <Card className="h-full shadow-none">
      <CardContent className="flex h-full flex-col gap-4 p-6">
        <div className="flex items-center gap-4">
          <InitialsAvatar name={instructor.name} className="size-12 text-sm" />
          <div className="min-w-0">
            <h3 className="font-serif text-2xl leading-tight">{instructor.name}</h3>
            <p className="truncate font-mono text-xs text-muted-foreground">
              {instructor.headline}
            </p>
          </div>
        </div>
        {!compact && <p className="text-sm leading-relaxed text-muted-foreground">{instructor.bio}</p>}
        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Areas of expertise">
          {instructor.expertise.map((item) => (
            <li key={item}>
              <Badge variant="outline" className="rounded-sm font-mono font-normal">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
        {!compact && (
          <p className="border-t pt-3 font-mono text-xs text-muted-foreground">
            {instructor.courseCount} {instructor.courseCount === 1 ? "course" : "courses"} in the
            catalogue
          </p>
        )}
      </CardContent>
    </Card>
  );
}
