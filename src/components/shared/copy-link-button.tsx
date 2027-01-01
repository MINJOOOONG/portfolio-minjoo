"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import locale, { type LocaleKey } from "@/lib/i18n/locale";

/** 사이트 안의 주소를 복사하는 버튼 */
export function CopyLinkButton({ path, label = "projects.copyLink" }: { path: string; label?: LocaleKey }) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}${path}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button type="button" className="pen-link" onClick={copy}>
      {locale[copied ? "projects.copied" : label][lang]}
    </button>
  );
}
