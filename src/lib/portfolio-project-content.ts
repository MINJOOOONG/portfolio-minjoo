import type { ProjectItem } from "@/components/sections/projects/types";

export function projectSlug(project: string | Pick<ProjectItem, "title" | "slug">) {
  const value = typeof project === "string" ? project : project.slug || project.title;
  return encodeURIComponent(value.trim().replace(/\s+/g, "-").toLowerCase());
}
