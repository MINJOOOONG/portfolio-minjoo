"use client";

import { FormEvent, memo, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Doodle, PenFrame, Wave } from "@/components/doodle";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { useLanguage, type Lang } from "@/lib/i18n/language-context";
import locale, { assistantError, isLocaleKey } from "@/lib/i18n/locale";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";

interface ToolUsed {
  name: string;
  input: Record<string, unknown>;
}

interface Verification {
  status?: "verified" | "unverified" | "unavailable";
  is_accurate: boolean | null;
  confidence: number;
  issues: string[];
  summary: string;
}

interface AgentResponse {
  answer: string;
  sources: string[];
  tools_used?: ToolUsed[];
  verification?: Verification | null;
  error?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  tools_used?: ToolUsed[];
  verification?: Verification | null;
}

const DATE_LOCALES: Record<Lang, string> = { en: "en-US", ko: "ko-KR", zh: "zh-CN", ja: "ja-JP" };

function toolLabel(name: string, lang: Lang): string {
  const key = `assistant.tool.${name}`;
  return isLocaleKey(key) ? locale[key][lang] : name;
}

function verificationLabel({ status, is_accurate, confidence }: Verification, lang: Lang): string {
  if (!status || status === "unavailable") return locale["assistant.unavailable"][lang];
  if (status === "verified" && is_accurate === true) {
    return `${locale["assistant.verified"][lang]} ${Math.round(confidence * 100)}%`;
  }
  return locale["assistant.unverified"][lang];
}

export const PortfolioAssistantPage = memo(function PortfolioAssistantPage() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [today, setToday] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat(DATE_LOCALES[lang], {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
        .format(new Date())
        .replaceAll(". ", ".")
        .replace(/\.$/, "")
    );
  }, [lang]);

  // 새 메시지 추가 시 자동 스크롤
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const submitQuestion = useCallback(
    async (question: string) => {
      const trimmed = question.trim();
      if (!trimmed || loading) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
      };

      setMessages((current) => [...current, userMessage]);
      setQuery("");
      setLoading(true);

      try {
        // 대화 히스토리 구성
        const history = messages.slice(-12).map((m) => ({
          role: m.role,
          content: m.content.slice(0, 4000),
        }));

        const res = await fetch("/api/portfolio-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: trimmed, history }),
        });
        const data: AgentResponse = await res.json();

        setMessages((current) => [
          ...current,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: res.ok ? data.answer : assistantError(res.status, lang),
            sources: res.ok ? data.sources : [],
            tools_used: res.ok ? data.tools_used : [],
            verification: res.ok ? data.verification : null,
          },
        ]);
      } catch {
        setMessages((current) => [
          ...current,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: locale["ask.connectionError"][lang],
            sources: [],
          },
        ]);
      } finally {
        setLoading(false);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    },
    [loading, lang, messages]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitQuestion(query);
  };

  return (
    <>
      <header className="page-bar">
        <Link href="/portfolio#about" className="page-bar__back" aria-label={locale["assistant.back"][lang]}>
          <Doodle name="left" width={14} height={22} line={1.8} />
          <h1>{locale["assistant.title"][lang]}</h1>
        </Link>
        <LanguageToggle />
      </header>

      <main className="chat">
        <p className="chat__date">
          {today}
          <span>{locale["assistant.connected"][lang]}</span>
        </p>

        <div className="chat__greeting">
          <Doodle name="whole" width={110} height={96} line={1.9} />
          <div>
            <p className="chat__hello">
              <Wave>{locale["assistant.greeting"][lang]}</Wave>
            </p>
            <p>{locale["assistant.description"][lang]}</p>
          </div>
        </div>

        {messages.map((message) =>
          message.role === "user" ? (
            <p key={message.id} className="chat__question pen-host">
              <PenFrame seed={21} />
              {message.content}
            </p>
          ) : (
            <article key={message.id} className="chat__answer">
              <MarkdownRenderer content={message.content} className="rag-answer" />
              <div className="chat__notes">
                {message.tools_used && message.tools_used.length > 0 && (
                  <p>
                    {locale["assistant.toolsUsed"][lang]}:{" "}
                    {message.tools_used.map((tool) => toolLabel(tool.name, lang)).join(", ")}
                  </p>
                )}
                {message.verification && <p>{verificationLabel(message.verification, lang)}</p>}
                {message.sources && message.sources.length > 0 && <p>{message.sources.join(", ")}</p>}
              </div>
            </article>
          )
        )}

        {loading && (
          <p className="chat__loading" role="status">
            <Loader2 className="h-4 w-4 animate-spin" />
            {locale["assistant.analyzing"][lang]}
          </p>
        )}
        <div ref={scrollRef} className="chat__end" />
      </main>

      <div className="chat__composer">
        <div>
          <p>{locale["assistant.privacyWarning"][lang]}</p>
          <form onSubmit={handleSubmit} className="pen-host">
            <PenFrame seed={33} fill="#fff" />
            <input
              maxLength={2000}
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale["assistant.placeholder"][lang]}
              aria-label={locale["assistant.placeholder"][lang]}
            />
            <button type="submit" disabled={!query.trim() || loading} aria-label={locale["assistant.send"][lang]}>
              <Doodle name="right" width={14} height={22} line={2} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
});
