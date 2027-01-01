"use client";

import { memo } from "react";
import { Doodle, NotebookPaper } from "@/components/doodle";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { SectionPage } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";

interface AboutProps {
  content: string;
  contentEn: string;
}

export const About = memo(function About({ content, contentEn }: AboutProps) {
  const { t } = useLanguage();

  return (
    <SectionPage title="About Me">
      <div className="about">
        <div className="about__page pen-host">
          <NotebookPaper lines={{ gap: 32, start: 55 }} />
          <MarkdownRenderer content={t(content, contentEn)} />
        </div>
        <Doodle name="walk" width={290} height={218} line={1.8} className="about__walk" />
      </div>
    </SectionPage>
  );
});
