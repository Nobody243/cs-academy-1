import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

/** People in the sample data have no photographs; they get their initials. */
export function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <Avatar className={cn("size-9 rounded-md", className)}>
      <AvatarFallback className="rounded-md bg-secondary font-mono text-xs font-medium">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
