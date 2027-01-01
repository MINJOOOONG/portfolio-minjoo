"use client";

import { memo } from "react";
import { Doodle, type DoodleName } from "@/components/doodle";
import { SectionPage } from "@/components/shared/section-page";
import { skillNamesEn } from "@/data/portfolio-data";
import { useLanguage } from "@/lib/i18n/language-context";

const CATEGORY_DOODLES: Record<string, DoodleName> = {
  Frontend: "whole",
  "State / Styling": "sticker-flower",
  Backend: "db",
  "AI / Data": "effect-glitter",
  "Build & CI/CD": "train",
  QA: "lens",
  Collaboration: "caption",
};

interface SkillsProps {
  data: Record<string, string[]>;
}

export const Skills = memo(function Skills({ data }: SkillsProps) {
  const { t } = useLanguage();

  return (
    <SectionPage title="Skills">
      <div className="skills">
        {Object.entries(data).map(([category, names]) => (
          <section key={category} className="with-doodle">
            <Doodle name={CATEGORY_DOODLES[category] ?? "save"} width={62} height={58} line={1.7} />
            <div>
              <h3>{category}</h3>
              <p>{names.map((name) => t(name, skillNamesEn[name] ?? name)).join(", ")}</p>
            </div>
          </section>
        ))}
      </div>
    </SectionPage>
  );
});
