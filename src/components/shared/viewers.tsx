"use client";

import { useEffect, useState } from "react";
import { Doodle } from "@/components/doodle";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";

const BEAT_MS = 20_000;
/** 켜 두고 자리를 비운 화면은 세지 않는다 */
const AWAY_MS = 5 * 60_000;
const INPUTS = ["pointermove", "pointerdown", "keydown", "scroll"] as const;

const COATS = ["#ffffff", "#F6BFC4", "#F0A868", "#BFD0EE"];

/** 새로고침해도 같고 탭을 닫으면 사라지는 임의의 번호. 누구인지는 알 수 없다. */
function tabId() {
  const saved = sessionStorage.getItem("viewer-tab");
  if (saved) return saved;
  const id = crypto.randomUUID();
  sessionStorage.setItem("viewer-tab", id);
  return id;
}

function useViewerCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let lastInput = Date.now();
    let stopped = false;
    const beat = async () => {
      if (document.hidden || Date.now() - lastInput > AWAY_MS) return;
      try {
        const response = await fetch("/api/viewers", { method: "POST", body: tabId() });
        const next = response.ok ? ((await response.json()) as { count: number }).count : 0;
        if (!stopped) setCount(next);
      } catch {
        if (!stopped) setCount(0);
      }
    };
    const onInput = () => {
      const wasAway = Date.now() - lastInput > AWAY_MS;
      lastInput = Date.now();
      if (wasAway) void beat();
    };

    void beat();
    const timer = setInterval(beat, BEAT_MS);
    document.addEventListener("visibilitychange", beat);
    INPUTS.forEach((name) => window.addEventListener(name, onInput, { passive: true, capture: true }));
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", beat);
      INPUTS.forEach((name) => window.removeEventListener(name, onInput, { capture: true }));
    };
  }, []);

  return count;
}

/** 지금 사이트를 보고 있는 사람 수만큼 고양이가 모인다. 셀 수 없으면 보이지 않는다. */
export function Viewers() {
  const { lang } = useLanguage();
  const count = useViewerCount();
  if (count < 1) return null;

  return (
    <div className="viewers">
      <span className="viewers__cats">
        {COATS.slice(0, count).map((coat) => (
          <Doodle key={coat} name="catHead" width={36} height={31} line={1.5} tint={coat} />
        ))}
      </span>
      <span>{locale[count === 1 ? "viewers.one" : "viewers.many"][lang].replace("{n}", String(count))}</span>
    </div>
  );
}
