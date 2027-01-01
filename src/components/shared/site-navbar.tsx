"use client";

import { memo, type ReactNode } from "react";
import Link from "next/link";
import { Doodle, Loop } from "@/components/doodle";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { PortfolioAskBar } from "@/components/shared/portfolio-ask-bar";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";
import { SECTIONS, type SectionId } from "@/lib/sections";

interface SiteNavbarProps {
  active?: SectionId;
  /** 포트폴리오 화면 안에서는 주소를 옮기지 않고 해당 화면으로 넘긴다 */
  onSelect?: (id: SectionId) => void;
}

/** 지금 화면이면 동그라미를 두른다 */
function Mark({ current, className, children }: { current: boolean; className: string; children: ReactNode }) {
  return current ? <Loop className={className}>{children}</Loop> : <span className={className}>{children}</span>;
}

/** 넓은 화면에서는 위쪽 메뉴, 휴대폰에서는 아래쪽 그림 메뉴가 되고, 동그라미는 글자 대신 그림에 두른다. */
export const SiteNavbar = memo(function SiteNavbar({ active, onSelect }: SiteNavbarProps) {
  const { lang } = useLanguage();

  return (
    <header className={cn("site-nav", active && "site-nav--sections")}>
      <div className="site-nav__ask">
        <div className="site-nav__ask-bar">
          <PortfolioAskBar />
        </div>
        <Link href="/assistant" className="site-nav__ask-link" aria-label={locale["ask.button"][lang]}>
          <Doodle name="whole" width={32} height={28} line={1.4} />
        </Link>
      </div>

      <nav className="site-nav__tabs" data-no-section-nav aria-label="Sections">
        {SECTIONS.map(({ id, label, doodle }) => (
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
            <Mark current={active === id} className="site-nav__tab-icon">
              <Doodle name={doodle} width={30} height={28} line={1.5} />
            </Mark>
            <Mark current={active === id} className="site-nav__tab">
              {label}
            </Mark>
          </Link>
        ))}
      </nav>

      <LanguageToggle />
    </header>
  );
});
