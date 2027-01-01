"use client";

import { Fragment, memo } from "react";
import { Doodle, type DoodleName } from "@/components/doodle";
import { SectionPage } from "@/components/shared/section-page";
import { SkillName } from "./skill-name";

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
  return (
    <SectionPage title="Skills">
      <div className="skills">
        {Object.entries(data).map(([category, names]) => (
          <section key={category} className="with-doodle">
            <Doodle name={CATEGORY_DOODLES[category] ?? "save"} width={62} height={58} line={1.7} />
            <div>
              <h3>{category}</h3>
              <p>
                {names.map((name, i) => (
                  <Fragment key={name}>
                    {i > 0 && ", "}
                    <SkillName name={name} />
                  </Fragment>
                ))}
              </p>
            </div>
          </section>
        ))}
      </div>
    </SectionPage>
  );
});
