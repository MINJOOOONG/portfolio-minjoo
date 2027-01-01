"use client";

import { type ReactNode } from "react";
import { PenFrame } from "@/components/doodle";
import { TagLine } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";
import { ContentBlockRenderer } from "./content-block-renderer";
import { MediaPreview, ProjectAttachmentList, ProjectMediaGallery } from "./media-preview";
import type { ProjectItem } from "./types";
import {
  DEFAULT_MEDIA_RATIO,
  DEFAULT_PDF_RATIO,
  buildCaseStudy,
  filterRepeatedMediaBlocks,
  normalizeTechStack,
} from "./utils";

/** 프로젝트 상세 내용. 모달과 상세 페이지가 함께 쓴다. */
export function ProjectBody({
  project,
  titleTag: Title,
  children,
}: {
  project: ProjectItem;
  titleTag: "h1" | "h2";
  /** 링크 줄 앞에 더할 것 */
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const summary = t(project.summary, project.summaryEn);

  return (
    <article className="project-body">
      <Title className="project-body__title">{t(project.title, project.titleEn)}</Title>
      <ProjectFacts project={project}>{children}</ProjectFacts>
      <ProjectMainMedia project={project} />

      {summary && <p className="project-body__summary">{summary}</p>}
      <TagLine items={normalizeTechStack(project.techStack)} />

      <ProjectContent project={project} />
    </article>
  );
}

/** 기간, 인원, 링크 줄 */
export function ProjectFacts({ project, children }: { project: ProjectItem; children?: ReactNode }) {
  const { t } = useLanguage();
  const teamSize = t(project.teamSize, project.teamSizeEn);
  const links = [
    ["GitHub", project.githubUrl],
    ["Live", project.liveUrl],
    ["Blog", project.blogUrl],
  ] as const;

  return (
    <>
      <p className="byline">
        {t(project.period, project.periodEn)}
        {teamSize && <span>{teamSize}</span>}
      </p>

      <p className="link-row">
        {children}
        {links.map(
          ([label, url]) =>
            url && (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="pen-link">
                {label}
              </a>
            ),
        )}
      </p>
    </>
  );
}

/** 이미지가 아닌 대표 자료 (영상, PDF) */
export function ProjectMainMedia({ project }: { project: ProjectItem }) {
  const media = project.media;
  if (!media?.url || media.type === "image") return null;
  return (
    <div
      className="project-body__media pen-host"
      style={{ aspectRatio: media.type === "pdf" ? DEFAULT_PDF_RATIO : DEFAULT_MEDIA_RATIO }}
    >
      <MediaPreview media={media} title={project.title} techStack={project.techStack} />
      <PenFrame front />
    </div>
  );
}

/** 프로젝트 본문. 상세 화면과 개발일지 아래에서 함께 쓴다. */
export function ProjectContent({ project }: { project: ProjectItem }) {
  const { lang, t } = useLanguage();
  // 카드의 대표 이미지는 상세에서 되풀이하지 않는다.
  const cardImageUrl = project.media?.type === "image" ? project.media.url : undefined;
  const contentBlocks = filterRepeatedMediaBlocks(t(project.contentBlocks, project.contentBlocksEn) ?? [], cardImageUrl);

  return (
    <div className="project-body__content">
      {contentBlocks.length > 0 ? (
        <ContentBlockRenderer blocks={contentBlocks} />
      ) : (
        <>
          <ProjectMediaGallery items={project.gallery} mainUrl={project.media?.url} />
          <ProjectAttachmentList items={project.attachments} />
          <div className="space-y-8">
            {buildCaseStudy(project, lang, t).map((block) => (
              <section key={block.heading}>
                <h3 className="pj-content-heading">{block.heading}</h3>
                <ul className="dash-list">
                  {block.body.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
