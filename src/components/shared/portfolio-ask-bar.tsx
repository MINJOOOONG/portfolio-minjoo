"use client";

import { useState, useRef, useEffect, useCallback, memo } from "react";
import { Loader2 } from "lucide-react";
import { Doodle, PenFrame } from "@/components/doodle";
import { useLanguage } from "@/lib/i18n/language-context";
import locale, { assistantError } from "@/lib/i18n/locale";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";

interface AskResponse {
  answer: string;
  sources: string[];
  tools_used?: { name: string; input: Record<string, unknown> }[];
  verification?: { is_accurate: boolean; confidence: number } | null;
  error?: string;
}

export const PortfolioAskBar = memo(function PortfolioAskBar() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResponse | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* 바깥 클릭 시 닫기 */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  /* 열릴 때 input focus */
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleSubmit = useCallback(async () => {
    const q = query.trim();
    if (!q || loading) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/portfolio-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data: AskResponse = await res.json();

      if (!res.ok) {
        setResult({ answer: assistantError(res.status, lang), sources: [] });
      } else {
        setResult(data);
      }
    } catch {
      setResult({
        answer: locale["ask.connectionError"][lang],
        sources: [],
      });
    } finally {
      setLoading(false);
    }
  }, [query, loading, lang]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <div ref={containerRef} className="ask">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="ask__open"
          aria-label={locale["ask.openSearch"][lang]}
        >
          <Doodle name="whole" width={34} height={29} line={1.4} />
          {locale["ask.button"][lang]}
        </button>
      ) : (
        <div className="ask__field pen-host">
          <PenFrame fill="#fff" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={locale["ask.placeholder"][lang]}
            aria-label={locale["ask.placeholder"][lang]}
          />
          {loading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          ) : (
            <button
              type="button"
              onClick={() => { setOpen(false); setResult(null); setQuery(""); }}
              aria-label={locale["projects.close"][lang]}
            >
              <Doodle name="cross" width={13} height={13} />
            </button>
          )}
        </div>
      )}

      {open && result && (
        <div className="ask__answer pen-host" data-modal-overlay>
          <PenFrame seed={12} fill="#fff" />
          <div className="ask__answer-scroll">
            <MarkdownRenderer content={result.answer} className="rag-answer" />
            {result.sources.length > 0 && (
              <p className="ask__sources">Sources: {result.sources.join(", ")}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
});
