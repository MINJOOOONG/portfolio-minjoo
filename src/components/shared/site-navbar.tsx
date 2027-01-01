"use client";

import { memo, useEffect, useRef } from "react";
import Link from "next/link";
import { Doodle, Loop } from "@/components/doodle";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { PortfolioAskBar } from "@/components/shared/portfolio-ask-bar";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { SECTIONS, type SectionId } from "@/lib/sections";

interface SiteNavbarProps {
  active?: SectionId;
  /** 포트폴리오 화면 안에서는 주소를 옮기지 않고 해당 화면으로 넘긴다 */
  onSelect?: (id: SectionId) => void;
}

export const SiteNavbar = memo(function SiteNavbar({ active, onSelect }: SiteNavbarProps) {
  const { lang } = useLanguage();
  const tabsRef = useRef<HTMLElement>(null);

  // 좁은 화면에서 지금 화면의 이름이 보이도록 메뉴를 옆으로 민다
  useEffect(() => {
    const tabs = tabsRef.current;
    const tab = tabs?.querySelector<HTMLElement>("[aria-current]");
    if (!tabs || !tab) return;
    tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <header className="site-nav">
      <div className="site-nav__ask">
        <div className="site-nav__ask-bar">
          <PortfolioAskBar />
        </div>
        <Link href="/assistant" className="site-nav__ask-link" aria-label={locale["ask.button"][lang]}>
          <Doodle name="whole" width={32} height={28} line={1.4} />
        </Link>
      </div>

      <nav ref={tabsRef} className="site-nav__tabs scrollbar-hide" data-no-section-nav aria-label="Sections">
        {SECTIONS.map(({ id, label }) => (
          <Link
            key={id}
            href={`/portfolio#${id}`}
            aria-current={active === id ? "true" : undefined}
            onClick={(event) => {
              if (!onSelect || event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              onSelect(id);
            }}
          >
            {active === id ? <Loop className="site-nav__tab">{label}</Loop> : <span className="site-nav__tab">{label}</span>}
          </Link>
        ))}
      </nav>

      <LanguageToggle />
    </header>
  );
});
