"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { DEFAULT_LANG, LANGUAGES, isLang, type Lang } from "./languages";
import { localize, type Messages } from "./localize";

export type { Lang } from "./languages";

const STORAGE_KEY = "portfolio-lang";

/** 중국어·일본어 사전과 손글씨 글꼴은 선택했을 때만 내려받는다. */
const messageLoaders: Partial<Record<Lang, () => Promise<{ default: Messages }>>> = {
  zh: async () => {
    const [messages] = await Promise.all([import("./messages/zh.json"), import("lxgw-wenkai-webfont/lxgwwenkai-regular.css"), import("@/styles/fonts/lxgw-wenkai-title.css")]);
    return messages;
  },
  ja: async () => {
    const [messages] = await Promise.all([import("./messages/ja.json"), import("@fontsource/zen-kurenaido/index.css"), import("@/styles/fonts/zen-kurenaido-title.css")]);
    return messages;
  },
};

/** 한국어면 ko, 그 외에는 en(없으면 ko)을 현재 언어로 번역해 돌려준다. */
type Translate = <T>(ko: T, en: T | undefined) => T;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translate;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (ko, en) => en ?? ko,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ lang: Lang; messages?: Messages }>({ lang: DEFAULT_LANG });
  const latestRequest = useRef(0);

  const setLang = useCallback(async (lang: Lang) => {
    const request = ++latestRequest.current;
    try {
      const messages = (await messageLoaders[lang]?.())?.default;
      // 사전을 받는 동안 다른 언어를 고르면 마지막 선택만 적용한다.
      if (request !== latestRequest.current) return;
      setState({ lang, messages });
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      console.error("[i18n] Failed to switch language", error);
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 저장된 언어는 브라우저에서만 읽을 수 있어 마운트 후 적용한다
    if (isLang(stored) && stored !== DEFAULT_LANG) void setLang(stored);
  }, [setLang]);

  useEffect(() => {
    document.documentElement.lang =
      LANGUAGES.find(({ code }) => code === state.lang)?.htmlLang ?? state.lang;
  }, [state.lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const { lang, messages } = state;
    return {
      lang,
      setLang,
      t: (ko, en) => {
        if (lang === "ko") return ko;
        const source = en ?? ko;
        return messages ? localize(source, messages) : source;
      },
    };
  }, [state, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
