import { notFound } from "next/navigation";
import { getProjects } from "@/lib/project-catalog";
import { projectSlug } from "@/lib/portfolio-project-content";
import { isArticleProject } from "@/lib/project-groups";
import { ProjectDetailPageContent } from "@/components/sections/projects";

export const dynamic = "force-dynamic";

async function getProjectBySlug(slug: string) {
  const projects = getProjects().filter((item) => !isArticleProject(item));
  // 한글 주소는 인코딩된 상태로 전달될 수 있어 두 형태를 모두 비교한다.
  const index = projects.findIndex((project) => {
    const encoded = projectSlug(project);
    return encoded === slug || decodeURIComponent(encoded) === slug;
  });

  if (index < 0) return null;

  return {
    project: projects[index],
    index,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);

  if (!result) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${result.project.titleEn ?? result.project.title} | Project`,
    description: result.project.summaryEn ?? result.project.summary,
  };
}

export default async function ProjectDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);

  if (!result) notFound();

  return (
    <ProjectDetailPageContent
      project={result.project}
      index={result.index}
    />
  );
}
