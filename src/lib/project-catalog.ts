import type { ProjectItem } from "@/components/sections/projects/types";
import { projectData } from "@/data/portfolio-data";
import { projectTranslations } from "@/data/project-translations";

export function getProjects(): ProjectItem[] {
  return projectData.map((project) => ({ ...projectTranslations[project.title], ...project }));
}
