"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";
import { LANGUAGES, type Lang } from "@/lib/i18n/languages";
import locale from "@/lib/i18n/locale";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const current = LANGUAGES.find(({ code }) => code === lang);

  return (
    <div className="relative inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-within:ring-2 focus-within:ring-ring/45">
      <Globe className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
      <span aria-hidden="true">{current?.label}</span>
      <ChevronDown className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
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
