"use client";

import Link from "next/link";
import { Doodle } from "@/components/doodle";
import { CopyLinkButton } from "@/components/shared/copy-link-button";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { projectSlug } from "@/lib/portfolio-project-content";
import { ProjectBody } from "./project-body";
import type { ProjectItem } from "./types";

export function ProjectDetailPageContent({ project }: { project: ProjectItem }) {
  const { lang } = useLanguage();

  return (
    <>
      <header className="page-bar">
        <Link href="/portfolio#projects" className="page-bar__back" aria-label={locale["projects.backToList"][lang]}>
          <Doodle name="left" width={14} height={22} line={1.8} />
          Projects
        </Link>
        <LanguageToggle />
      </header>
      <main className="page-main">
        <ProjectBody project={project} titleTag="h1">
          <CopyLinkButton path={`/projects/${projectSlug(project)}`} />
        </ProjectBody>
      </main>
    </>
  );
}
