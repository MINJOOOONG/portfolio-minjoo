"use client";

import { Doodle, PenFrame, type DoodleName } from "@/components/doodle";
import { CopyLinkButton } from "@/components/shared/copy-link-button";
import { useLanguage } from "@/lib/i18n/language-context";
import { projectSlug } from "@/lib/portfolio-project-content";
import { SafeImage } from "./safe-image";
import type { ProjectItem } from "./types";

/** 대표 이미지가 없는 프로젝트에 대신 그려 넣는 그림 */
const POSTER_DOODLES: Record<string, DoodleName> = {
  "E-commerce Backend Engineering": "db",
  "QA Minjoo Helper": "caption",
  "AWS DeepRacer Competition — 1st Place": "medal",
};

/** 세로로 긴 이미지에서 보여줄 자리. 적지 않으면 맨 위를 보여준다. */
const POSTER_POSITIONS: Record<string, string> = {
  "ISTQB CTFL Quick Study": "50% 28%",
};

export function ProjectCard({ item, onSelect }: { item: ProjectItem; onSelect: () => void }) {
  const { t } = useLanguage();
  const image = item.media?.type === "image" ? item.media.url : undefined;
  const summary = t(item.summary, item.summaryEn);
  const achievement = t(item.achievement, item.achievementEn);
  const teamSize = t(item.teamSize, item.teamSizeEn);
  const links = [
    ["Live", item.liveUrl],
    ["GitHub", item.githubUrl],
    ["Blog", item.blogUrl],
  ] as const;

  return (
    <article className="project-card">
      <div className="project-card__poster pen-host">
        {image ? (
          <SafeImage
            src={image}
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, 330px"
            style={{ objectPosition: POSTER_POSITIONS[item.titleEn ?? item.title] }}
          />
        ) : (
          <Doodle name={POSTER_DOODLES[item.titleEn ?? item.title] ?? "save"} width={104} height={92} line={1.8} />
        )}
        <PenFrame front />
      </div>
      <h3>
        {/* 버튼의 누르는 자리가 카드 전체를 덮는다 */}
        <button type="button" onClick={onSelect}>
          <span>{t(item.title, item.titleEn)}</span>
        </button>
      </h3>
      {summary && <p>{summary}</p>}
      {achievement && <p className="project-card__achievement">{achievement}</p>}
      <p className="byline">
        {t(item.period, item.periodEn)}
        {teamSize && <span>{teamSize}</span>}
      </p>
      <p className="link-row">
        {links.map(
          ([label, url]) =>
            url && (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="pen-link">
                {label}
              </a>
            ),
        )}
        <CopyLinkButton path={`/projects/${projectSlug(item)}`} />
      </p>
    </article>
  );
}
