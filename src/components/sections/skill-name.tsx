"use client";

import { useState, type PointerEvent } from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import { GiBearFace } from "react-icons/gi";
import {
  PiArrowsClockwise,
  PiCpu,
  PiFileMagnifyingGlass,
  PiKanban,
  PiListChecks,
  PiMicrophoneStage,
  PiMicrosoftExcelLogoFill,
  PiSealCheck,
} from "react-icons/pi";
import {
  SiApachekafka,
  SiBabel,
  SiFastapi,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiHuggingface,
  SiJira,
  SiLangchain,
  SiMeta,
  SiNextdotjs,
  SiNotion,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedmine,
  SiSlack,
  SiSpringboot,
  SiSubversion,
  SiSupabase,
  SiTailwindcss,
  SiTestrail,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiWebpack,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { PenFrame } from "@/components/doodle";
import { skillNamesEn } from "@/data/portfolio-data";
import { useLanguage } from "@/lib/i18n/language-context";

const INK = "#171717";

/** 기술 이름 → 아이콘과 색. 로고가 없는 항목은 뜻이 통하는 그림을 쓴다. */
const SKILL_ICONS: Record<string, [IconType, string]> = {
  React: [SiReact, "#149ECA"],
  "Next.js App Router": [SiNextdotjs, INK],
  TypeScript: [SiTypescript, "#3178C6"],
  "Three.js": [SiThreedotjs, INK],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  "React Query": [SiReactquery, "#FF4154"],
  Zustand: [GiBearFace, "#8A5A35"],
  Emotion: [PiMicrophoneStage, "#C865B9"],
  "Framer Motion": [SiFramer, "#0055FF"],
  "Spring Boot": [SiSpringboot, "#6DB33F"],
  Java: [FaJava, "#E76F00"],
  Python: [SiPython, "#3776AB"],
  FastAPI: [SiFastapi, "#009688"],
  "REST API": [TbApi, INK],
  Prisma: [SiPrisma, "#2D3748"],
  PostgreSQL: [SiPostgresql, "#4169E1"],
  Supabase: [SiSupabase, "#3FCF8E"],
  Redis: [SiRedis, "#DC382D"],
  Kafka: [SiApachekafka, INK],
  LangChain: [SiLangchain, "#1C3C3C"],
  FAISS: [SiMeta, "#0467DF"],
  "Groq API": [PiCpu, "#F55036"],
  "sentence-transformers": [SiHuggingface, "#E8A600"],
  "RAG Pipeline": [PiFileMagnifyingGlass, INK],
  Webpack: [SiWebpack, "#5299C8"],
  Babel: [SiBabel, "#D9B600"],
  Vercel: [SiVercel, INK],
  "GitHub Actions": [SiGithubactions, "#2088FF"],
  SVN: [SiSubversion, "#809CC9"],
  TestRail: [SiTestrail, "#4FA263"],
  Jira: [SiJira, "#0052CC"],
  Redmine: [SiRedmine, "#B32024"],
  "Regression Test": [PiArrowsClockwise, INK],
  "TC 설계 및 관리": [PiListChecks, INK],
  "AI Data QA": [PiSealCheck, INK],
  Slack: [SiSlack, "#4A154B"],
  Notion: [SiNotion, INK],
  Excel: [PiMicrosoftExcelLogoFill, "#217346"],
  Git: [SiGit, "#F05032"],
  "Agile / Scrum": [PiKanban, INK],
};

/** 마우스를 올리거나 손가락으로 누르면 아이콘이 나오는 기술 이름 */
export function SkillName({ name }: { name: string }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const label = t(name, skillNamesEn[name] ?? name);
  const entry = SKILL_ICONS[name];
  if (!entry) return label;

  const [Icon, color] = entry;
  const onMouse = (next: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setOpen(next);
  };

  return (
    <span
      className="skill-name"
      tabIndex={-1}
      data-tap
      onPointerEnter={onMouse(true)}
      onPointerLeave={onMouse(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {label}
      {open && (
        <span className="skill-name__icon pen-host" aria-hidden="true">
          <PenFrame />
          <Icon size={34} color={color} />
        </span>
      )}
    </span>
  );
}
