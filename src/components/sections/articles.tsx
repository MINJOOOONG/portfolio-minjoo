"use client";

import { memo, useState } from "react";
import dynamic from "next/dynamic";
import { PenFrame } from "@/components/doodle";
import { CopyLinkButton } from "@/components/shared/copy-link-button";
import { SectionPage, TagLine } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import type { ProjectItem } from "./projects";

const PdfViewer = dynamic(
  () => import("@/components/shared/pdf-viewer"),
  { ssr: false }
);

interface ArticlesProps {
  items: ProjectItem[];
}

const DEFAULT_PDF_RATIO = 595.2756 / 841.8898;

function ArticleItem({ item }: { item: ProjectItem }) {
  const [mediaRatio, setMediaRatio] = useState(DEFAULT_PDF_RATIO);
  const { t } = useLanguage();
  const summary = t(item.summary, item.summaryEn);

  return (
    <article className="paper">
      {item.media?.type === "pdf" && item.media.url && (
        <div className="paper__pdf pen-host" style={{ aspectRatio: mediaRatio }}>
          <PdfViewer url={item.media.url} onPageRatioChange={setMediaRatio} />
          <PenFrame front />
        </div>
      )}

      <div className="paper__text">
        <p className="byline">
          {t(item.teamSize, item.teamSizeEn) || "Article"}
          <span>{t(item.period, item.periodEn)}</span>
        </p>
        <h3>{t(item.title, item.titleEn)}</h3>
        {summary && <p>{summary}</p>}
        <ul className="dash-list">
          {t(item.description, item.descriptionEn).map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <TagLine items={item.techStack} />
        <p className="link-row">
          <CopyLinkButton path="/portfolio#articles" label="articles.copyPageLink" />
        </p>
      </div>
    </article>
  );
}

export const Articles = memo(function Articles({ items }: ArticlesProps) {
  const { lang } = useLanguage();

  if (items.length === 0) return null;

  return (
    <SectionPage title={locale["articles.heading"][lang]}>
      {items.map((item) => (
        <ArticleItem key={item.title} item={item} />
      ))}
    </SectionPage>
  );
});
