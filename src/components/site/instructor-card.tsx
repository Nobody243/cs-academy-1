import Image from "next/image";
import { personPhoto } from "@/data/media";
import type { Instructor } from "@/lib/data/types";
import { initials } from "@/lib/format";

export function InstructorCard({
  instructor,
  compact = false,
}: {
  instructor: Instructor;
  compact?: boolean;
}) {
  const photo = personPhoto(instructor.name);

  return (
    <article className="group flex h-full flex-col">
      {/* Duotone at rest (grey photo under a lime wash); true colour on hover. */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
        {photo ? (
          <>
            <Image
              src={photo.src}
              alt={`Portrait of ${instructor.name}`}
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
              style={{ objectPosition: photo.position }}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-highlight mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
            />
          </>
        ) : (
          <span className="display absolute inset-0 grid place-items-center text-7xl text-muted-foreground">
            {initials(instructor.name)}
          </span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider backdrop-blur">
          {instructor.courseCount} {instructor.courseCount === 1 ? "course" : "courses"}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-3xl leading-none">{instructor.name}</h3>
        <p className="eyebrow mt-2">{instructor.headline}</p>
        {!compact && (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{instructor.bio}</p>
        )}
        {!compact && instructor.expertise.length > 0 && (
          <p className="mt-auto border-t pt-4 text-sm">
            <span className="sr-only">Areas of expertise: </span>
            {instructor.expertise.join("  ·  ")}
          </p>
        )}
      </div>
    </article>
  );
}
