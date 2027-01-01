"use client";

import { memo, useState } from "react";
import { Loop, Railway } from "@/components/doodle";
import { SectionPage, TagLine } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  summaryEn?: string;
  achievements: string[];
  achievementsEn?: string[];
  status?: string;
  statusEn?: string;
  roleEn?: string;
  techStack?: string[];
  companyIconUrl?: string;
  companyIconFallback?: string;
}

interface ExperienceProps {
  items: ExperienceItem[];
}

function CompanyLogo({ item }: { item: ExperienceItem }) {
  const [failed, setFailed] = useState(false);
  if (!item.companyIconUrl || failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.companyIconUrl} alt="" className="station__logo" onError={() => setFailed(true)} />
  );
}

function Station({ item }: { item: ExperienceItem }) {
  const { t } = useLanguage();
  const achievements = t(item.achievements, item.achievementsEn) ?? [];
  // 토스는 업무 설명 전체를, 나머지는 주요 내용 세 가지를 보여준다.
  const details = item.company.includes("Toss") ? achievements : achievements.slice(0, 3);

  return (
    <article className="station">
      <h3>
        <CompanyLogo item={item} />
        {item.company}
        {item.status && <Loop className="station__status">{t(item.status, item.statusEn)}</Loop>}
      </h3>
      <p className="byline">
        {t(item.role, item.role)}
        <span>{t(item.period, item.period)}</span>
      </p>
      <p>{t(item.summary, item.summaryEn)}</p>
      <ul className="dash-list">
        {details.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <TagLine items={item.techStack ?? []} />
    </article>
  );
}

export const Experience = memo(function Experience({ items }: ExperienceProps) {
  if (items.length === 0) return null;

  return (
    <SectionPage title="Work Experience">
      <div className="railway pen-host">
        <Railway />
        <div className="railway__stations">
          {items.map((item) => (
            <Station key={`${item.company}-${item.period}`} item={item} />
          ))}
        </div>
      </div>
    </SectionPage>
  );
});
