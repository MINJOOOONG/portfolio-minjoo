"use client";

import { Doodle } from "@/components/doodle";
import { useLanguage } from "@/lib/i18n/language-context";
import { LANGUAGES, type Lang } from "@/lib/i18n/languages";
import locale from "@/lib/i18n/locale";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const current = LANGUAGES.find(({ code }) => code === lang);

  return (
    <div className="language-toggle">
      <span aria-hidden="true">{current?.label}</span>
      <Doodle name="down" width={11} height={7} line={1.5} />
      {/* 모바일에서도 기본 선택 창이 열리도록 네이티브 select를 위에 겹친다. */}
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        aria-label={locale["language.select"][lang]}
        className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
      >
        {LANGUAGES.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
