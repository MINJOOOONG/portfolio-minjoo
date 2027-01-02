"use client";

import { type ReactNode } from "react";
import { Doodle } from "@/components/doodle";
import { Guestbook } from "@/components/shared/guestbook";
import { SiteNavbar } from "@/components/shared/site-navbar";
import { Viewers } from "@/components/shared/viewers";
import { useSlideNavigation } from "@/hooks/use-slide-navigation";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { SECTION_IDS, type SectionId } from "@/lib/sections";

const goToSection = (id: SectionId) => {
  window.dispatchEvent(new CustomEvent("slide-nav-goto", { detail: id }));
};

interface SceneLayoutProps {
  sections: ReactNode[];
}

export function SceneLayout({ sections }: SceneLayoutProps) {
  const { lang } = useLanguage();
  const { currentIndex, goNext, goPrev, isFirst, isLast } = useSlideNavigation({ sectionIds: SECTION_IDS });

  return (
    <>
      <SiteNavbar active={SECTION_IDS[currentIndex]} onSelect={goToSection} />
      <main>
        {sections.map((content, i) => (
          <section key={SECTION_IDS[i]} id={SECTION_IDS[i]} className="scene-section">
            {content}
          </section>
        ))}
      </main>
      <Guestbook />
      <Viewers />
      {!isFirst && (
        <button type="button" className="slide-arrow slide-arrow--prev" onClick={goPrev} aria-label={locale["nav.previous"][lang]}>
          <Doodle name="left" width={18} height={28} line={1.8} />
        </button>
      )}
      {!isLast && (
        <button type="button" className="slide-arrow slide-arrow--next" onClick={goNext} aria-label={locale["nav.next"][lang]}>
          <Doodle name="right" width={18} height={28} line={1.8} />
        </button>
      )}
    </>
  );
}
