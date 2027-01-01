"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Doodle, NotebookPaper } from "@/components/doodle";
import { CopyLinkButton } from "@/components/shared/copy-link-button";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { projectSlug } from "@/lib/portfolio-project-content";
import { ProjectBody } from "./project-body";
import type { ProjectItem } from "./types";

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  project: ProjectItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const projectPath = `/projects/${projectSlug(project)}`;

  useEffect(() => dialogRef.current?.focus({ preventScroll: true }), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <motion.div
      className="project-modal"
      data-modal-overlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="project-modal__page pen-host"
        role="dialog"
        aria-modal="true"
        aria-label={t(project.title, project.titleEn)}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <NotebookPaper />
        <div className="project-modal__bar">
          <button type="button" onClick={onPrev} disabled={!hasPrev} aria-label={locale["projects.prev"][lang]}>
            <Doodle name="left" width={13} height={20} line={1.8} />
          </button>
          <button type="button" onClick={onNext} disabled={!hasNext} aria-label={locale["projects.next"][lang]}>
            <Doodle name="right" width={13} height={20} line={1.8} />
          </button>
          <button type="button" onClick={onClose} aria-label={locale["projects.close"][lang]}>
            <Doodle name="cross" width={18} height={18} line={1.8} />
          </button>
        </div>
        <div className="project-modal__scroll">
          <ProjectBody project={project} titleTag="h2">
            <a href={projectPath} target="_blank" rel="noopener noreferrer" className="pen-link">
              {locale["projects.detail"][lang]}
            </a>
            <CopyLinkButton path={projectPath} />
          </ProjectBody>
        </div>
      </div>
    </motion.div>
  );
}
