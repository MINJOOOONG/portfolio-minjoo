"use client";

import { memo } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useLanguage } from "@/lib/i18n/language-context";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";

interface AboutProps {
  content: string;
  contentEn: string;
}

export const About = memo(function About({ content, contentEn }: AboutProps) {
  const { t } = useLanguage();
  const headingRef = useScrollReveal<HTMLDivElement>({ y: 30, duration: 0.8 });

  return (
    <div
      className="w-full max-w-[980px]"
      data-allow-scroll
      style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}
    >
      <div
        data-scroller
        style={{
          height: "100%",
          maxHeight: "100vh",
          overflowY: "scroll",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          overscrollBehavior: "contain",
          padding: "80px 24px 120px",
          boxSizing: "border-box",
        }}
      >
        {/* ── Heading ── */}
        <div ref={headingRef} className="mb-4 sm:mb-16">
          <SlideHeading label="About" title="About Me" />
        </div>

        {content.trim() ? <MarkdownRenderer content={t(content, contentEn)} className="mb-8" /> : null}
      </div>
    </div>
  );
});

export function SlideHeading({ label, title }: { label: string; title?: string }) {
  const displayText = title && /^[A-Za-z0-9 /&|+-]+$/.test(title) ? title : label;

  return (
    <div className="mb-2 sm:mb-4">
      <h2 className="font-display text-[clamp(1.4rem,4.5vw,3.2rem)] font-black tracking-[-0.04em] leading-[0.95] text-foreground">
        {displayText}
      </h2>
    </div>
  );
}
