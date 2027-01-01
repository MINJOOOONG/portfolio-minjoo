import { notFound } from "next/navigation";
import { getProjects } from "@/lib/project-catalog";
import { projectSlug } from "@/lib/portfolio-project-content";
import { isArticleProject } from "@/lib/project-groups";
import { ProjectDetailPageContent } from "@/components/sections/projects";

export const dynamic = "force-dynamic";

async function getProjectBySlug(slug: string) {
  const projects = getProjects().filter((item) => !isArticleProject(item));
  // 한글 주소는 인코딩된 상태로 전달될 수 있어 두 형태를 모두 비교한다.
  return projects.find((project) => {
    const encoded = projectSlug(project);
    return encoded === slug || decodeURIComponent(encoded) === slug;
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.titleEn ?? project.title} | Project`,
    description: project.summaryEn ?? project.summary,
  };
}

export default async function ProjectDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetailPageContent project={project} />;
}
