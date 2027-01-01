"use client";

import { useState, useEffect, memo, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Loop, Wave } from "@/components/doodle";
import { SectionPage } from "@/components/shared/section-page";
import { isArticleProject } from "@/lib/project-groups";
import { projectSlug } from "@/lib/portfolio-project-content";
import { Clothesline } from "./clothesline";
import { DevLog } from "./dev-log";
import { ProjectModal } from "./project-modal";
import type { ProjectsProps } from "./types";

type Source = "project" | "activity";

const TABS: { source: Source; label: string }[] = [
  { source: "project", label: "Projects" },
  { source: "activity", label: "Activities" },
];

export type { ProjectItem, ContentBlock, ProjectMedia, ProjectAttachment, CaseStudyBlock, ProjectsProps } from "./types";
export { ProjectDetailPageContent } from "./project-detail-page";

export const Projects = memo(function Projects({ items }: ProjectsProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Source>("project");
  const [selectedModal, setSelectedModal] = useState<{
    source: Source;
    index: number;
  } | null>(null);
  const displayItems = items;
  const viewItems = useMemo(
    () => displayItems.filter((item) => !isArticleProject(item)),
    [displayItems]
  );

  const projectItems = useMemo(
    () => viewItems.filter((item) => item.category !== "activity"),
    [viewItems]
  );
  const activityItems = useMemo(
    () => viewItems.filter((item) => item.category === "activity"),
    [viewItems]
  );

  /* ── URL 해시로 프로젝트 모달 자동 오픈 ── */
  useEffect(() => {
    function openFromHash() {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!hash) return;
      const pi = projectItems.findIndex((item) => decodeURIComponent(projectSlug(item)) === hash);
      if (pi !== -1) { setSelectedModal({ source: "project", index: pi }); return; }
      const ai = activityItems.findIndex((item) => decodeURIComponent(projectSlug(item)) === hash);
      if (ai !== -1) { setSelectedModal({ source: "activity", index: ai }); return; }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [projectItems, activityItems]);

  /* ── 모달 열릴 때 해시 업데이트, 닫힐 때 해시 제거 ── */
  useEffect(() => {
    if (selectedModal) {
      const list = selectedModal.source === "activity" ? activityItems : projectItems;
      const item = list[selectedModal.index];
      if (item) window.history.replaceState(null, "", `#${projectSlug(item)}`);
    } else if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [selectedModal, projectItems, activityItems]);

  const currentList = selectedModal?.source === "activity" ? activityItems : projectItems;
  const selectedProject = selectedModal ? currentList[selectedModal.index] : null;

  const handleSelect = useCallback(
    (source: Source, index: number) => {
      const list = source === "activity" ? activityItems : projectItems;
      const item = list[index];
      if (!item) return;

      if (window.matchMedia("(max-width: 767px)").matches) {
        router.push(`/projects/${projectSlug(item)}`);
        return;
      }

      setSelectedModal({ source, index });
    },
    [activityItems, projectItems, router]
  );

  const handleCloseModal = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    setSelectedModal(null);
  }, []);

  if (viewItems.length === 0) return null;

  const tabs = (
    <div className="tabs">
      {TABS.map(({ source, label }) => (
        <button key={source} type="button" aria-pressed={tab === source} onClick={(event) => {
          setTab(source);
          const scroller = event.currentTarget.closest("[data-scroller]");
          if (scroller) scroller.scrollTop = 0;
        }}>
          {tab === source ? (
            <Loop>
              <Wave>{label}</Wave>
            </Loop>
          ) : (
            <span>{label}</span>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <SectionPage title="Projects" aside={tabs}>
        {tab === "activity" ? (
          <Clothesline items={activityItems} onOpen={(item) => handleSelect("activity", activityItems.indexOf(item))} />
        ) : (
          <DevLog items={projectItems} onOpen={(item) => handleSelect("project", projectItems.indexOf(item))} />
        )}
      </SectionPage>

      <AnimatePresence>
        {selectedProject && selectedModal !== null && (
          <ProjectModal
            key={selectedProject.title}
            project={selectedProject}
            onClose={handleCloseModal}
            onPrev={() => setSelectedModal({ ...selectedModal, index: selectedModal.index - 1 })}
            onNext={() => setSelectedModal({ ...selectedModal, index: selectedModal.index + 1 })}
            hasPrev={selectedModal.index > 0}
            hasNext={selectedModal.index < currentList.length - 1}
          />
        )}
      </AnimatePresence>
    </>
  );
});
