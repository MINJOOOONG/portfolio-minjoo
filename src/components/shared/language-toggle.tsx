"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Doodle, Loop, PenFrame } from "@/components/doodle";
import { useLanguage } from "@/lib/i18n/language-context";
import { LANGUAGES, type Lang } from "@/lib/i18n/languages";
import locale from "@/lib/i18n/locale";

const FLAGS = { en: "flagEn", ko: "flagKo", zh: "flagZh", ja: "flagJa" } as const;

/** 중국어·일본어 글꼴은 고른 뒤에 내려받으므로, 메뉴 속 이름은 손글씨 윤곽선으로 그린다. */
function LanguageName({ code, name }: { code: Lang; name: string }) {
  if (code === "zh") return <Doodle name="nameZh" width={76} height={21} />;
  if (code === "ja") return <Doodle name="nameJa" width={57} height={21} />;
  return name;
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const current = LANGUAGES.find(({ code }) => code === lang);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    // 메뉴가 열린 동안에는 방향키로 화면이 넘어가지 않게 한다
    event.stopPropagation();
    if (event.key === "Escape") close();
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const choices = [...(rootRef.current?.querySelectorAll<HTMLElement>(".language-menu button") ?? [])];
    const from = choices.indexOf(document.activeElement as HTMLElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = from < 0 ? (step > 0 ? 0 : choices.length - 1) : (from + step + choices.length) % choices.length;
    choices[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="language-toggle"
      data-no-section-nav
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {/* 바깥을 누르면 메뉴만 닫히고 화면은 넘어가지 않는다 */}
      {open && <div className="language-toggle__backdrop" onClick={close} />}
      <button
        ref={buttonRef}
        type="button"
        className="language-toggle__button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${locale["language.select"][lang]}: ${current?.name}`}
        onClick={() => setOpen(!open)}
      >
        <Doodle name={FLAGS[lang]} width={31} height={22} line={1.4} />
        <span className="language-toggle__label">{current?.label}</span>
        <Doodle name="down" width={11} height={7} line={1.5} />
      </button>
      <ul id={menuId} className="language-menu pen-host" hidden={!open}>
        <PenFrame seed={23} fill="#fff" />
        {LANGUAGES.map(({ code, name, htmlLang }) => (
          <li key={code}>
            <button
              type="button"
              lang={htmlLang}
              aria-label={name}
              aria-current={code === lang ? "true" : undefined}
              onClick={() => {
                setLang(code);
                close();
              }}
            >
              <Doodle name={FLAGS[code]} width={43} height={30} line={1.6} className="language-menu__flag" />
              {code === lang ? (
                <Loop className="language-menu__name">
                  <LanguageName code={code} name={name} />
                </Loop>
              ) : (
                <span className="language-menu__name">
                  <LanguageName code={code} name={name} />
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
