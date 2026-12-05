import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { personPhoto } from "@/data/media";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Instructors have a portrait; everyone else in the sample data gets initials. */
export function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  const photo = personPhoto(name);
  return (
    <Avatar className={cn("size-9 rounded-full", className)}>
      {photo ? (
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="64px"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      ) : (
        <AvatarFallback className="rounded-full bg-secondary font-mono text-xs font-medium">
          {initials(name)}
        </AvatarFallback>
      )}
    </Avatar>
  );
}
