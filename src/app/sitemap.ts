import type { MetadataRoute } from "next";
import { loadPublic } from "@/lib/data/server";
import { siteUrl } from "@/lib/env";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await loadPublic((d) => d.listCourses(), []);
  const paths = [
    "",
    "/courses",
    "/instructors",
    "/about",
    "/contact",
    ...courses.map((c) => `/courses/${c.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
