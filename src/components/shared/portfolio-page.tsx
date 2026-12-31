import { About } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/profile";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Articles } from "@/components/sections/articles";
import { Skills } from "@/components/sections/skills";

import { SceneLayout } from "@/components/shared/scene-layout";
import { isArticleProject } from "@/lib/project-groups";
import { aboutContent, aboutContentEn, certificationsData, educationData, experienceData, skillsData } from "@/data/portfolio-data";
import { getProjects } from "@/lib/project-catalog";

export function PortfolioPage() {
  const projects = getProjects();
  const articleData = projects.filter(isArticleProject);

  const sections = [
    <About key="about" content={aboutContent} contentEn={aboutContentEn} />,
    <Experience key="experience" items={experienceData} />,
    <Projects key="projects" items={projects} />,
    <Articles key="articles" items={articleData} />,
    <Skills key="skills" data={skillsData} />,
    <ContactSection key="contact" educationItems={educationData} certificationItems={certificationsData} />,
  ];

  return <SceneLayout sections={sections} />;
}
