import type { Metadata } from "next";
import { Suspense } from "react";
import { CourseCatalogue } from "@/components/site/course-catalogue";
import { PageHeader } from "@/components/site/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { scenes } from "@/data/media";
import { loadPublic } from "@/lib/data/server";

export const metadata: Metadata = {
  title: "Courses",
  description: "Browse the CS Academy course catalogue by track, level and duration.",
};

export const revalidate = 3600;

function CatalogueSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading courses">
      <Skeleton className="h-24 w-full rounded-3xl" />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-[31rem] w-full rounded-3xl" />
        ))}
      </div>
    </div>
  );
}

export default async function CoursesPage() {
  const courses = await loadPublic((d) => d.listCourses(), []);

  return (
    <>
      <PageHeader
        label="Catalogue"
        title="Every course, on one page."
        mark="on one page."
        image={scenes.hall}
        description="Every course lists its level, length and weekly workload up front. Filter by track or search for a topic."
      />
      <section className="container py-10 sm:py-14">
        <Suspense fallback={<CatalogueSkeleton />}>
          <CourseCatalogue courses={courses} />
        </Suspense>
      </section>
    </>
  );
}
