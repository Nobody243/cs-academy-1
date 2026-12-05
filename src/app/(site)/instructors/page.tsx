import type { Metadata } from "next";
import { InstructorCard } from "@/components/site/instructor-card";
import { PageHeader } from "@/components/site/section-heading";
import { loadPublic } from "@/lib/data/server";

export const metadata: Metadata = {
  title: "Instructors",
  description: "The (fictional) instructors who teach the CS Academy sample courses.",
};

export const revalidate = 3600;

export default async function InstructorsPage() {
  const instructors = await loadPublic((d) => d.listInstructors(), []);

  return (
    <>
      <PageHeader
        label="People"
        title="The people who mark your work."
        mark="mark your work."
        description="Each course is led by one instructor who writes the material, runs the live sessions and marks the work. The profiles below are fictional sample data, and the portraits are stock photography."
      />
      <section className="container py-14 sm:py-20">
        {instructors.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {instructors.map((instructor) => (
              <li key={instructor.id}>
                <InstructorCard instructor={instructor} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed p-12 text-center text-sm text-muted-foreground">
            No instructor profiles have been published yet.
          </p>
        )}
      </section>
    </>
  );
}
