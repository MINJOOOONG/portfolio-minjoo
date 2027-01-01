"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Doodle, Loop, railGeometry, Railway } from "@/components/doodle";
import { SectionPage, TagLine } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  summaryEn?: string;
  achievements: string[];
  achievementsEn?: string[];
  status?: string;
  statusEn?: string;
  roleEn?: string;
  techStack?: string[];
  companyIconUrl?: string;
  companyIconFallback?: string;
}

interface ExperienceProps {
  items: ExperienceItem[];
}

function CompanyLogo({ item }: { item: ExperienceItem }) {
  const [failed, setFailed] = useState(false);
  if (!item.companyIconUrl || failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.companyIconUrl} alt="" className="station__logo" onError={() => setFailed(true)} />
  );
}

type StationState = "passed" | "here" | "ahead";

function Station({ item, state }: { item: ExperienceItem; state: StationState }) {
  const { t } = useLanguage();
  const achievements = t(item.achievements, item.achievementsEn) ?? [];
  // 토스는 업무 설명 전체를, 나머지는 주요 내용 세 가지를 보여준다.
  const details = item.company.includes("Toss") ? achievements : achievements.slice(0, 3);

  return (
    <article className="station" data-state={state} aria-hidden={state !== "here"}>
      <div className="station__sheet">
        <h3>
          <CompanyLogo item={item} />
          {item.company}
          {item.status && <Loop className="station__status">{t(item.status, item.statusEn)}</Loop>}
        </h3>
        <p className="byline">
          {t(item.role, item.role)}
          <span>{t(item.period, item.period)}</span>
        </p>
        <p>{t(item.summary, item.summaryEn)}</p>
        <ul className="dash-list">
          {details.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <TagLine items={item.techStack ?? []} />
      </div>
    </article>
  );
}

interface Layout {
  width: number;
  /** 역이 있는 높이 */
  stops: number[];
  /** 역마다 [도착하는 스크롤 위치, 떠나는 스크롤 위치]. 글이 화면보다 길면 그만큼 머문다. */
  stays: [number, number][];
}

function measure(stage: HTMLElement): Layout {
  const width = stage.offsetWidth;
  const height = stage.offsetHeight;
  const { small, trainH } = railGeometry(width);
  const step = small ? 280 : 400;
  const sheets = [...stage.querySelectorAll<HTMLElement>(".station__sheet")];
  const first = trainH / 2;
  const last = Math.max(first, height - trainH / 2 - (small ? 24 : 40));

  let top = 0;
  const stays = sheets.map((sheet): [number, number] => {
    const arrive = top;
    const leave = arrive + Math.max(0, sheet.offsetHeight - height);
    top = leave + step;
    return [arrive, leave];
  });
  const stops = sheets.map((_, i) => first + ((last - first) * i) / Math.max(1, sheets.length - 1));
  return { width, stops, stays };
}

/** 스크롤 위치를 역 번호로 바꾼다. 1.5면 둘째 역과 셋째 역의 가운데다. */
function progressAt(scroll: number, stays: Layout["stays"]) {
  for (let i = 0; i < stays.length - 1; i++) {
    const leave = stays[i][1];
    const arrive = stays[i + 1][0];
    if (scroll <= leave) return i;
    if (scroll < arrive) {
      const t = (scroll - leave) / (arrive - leave);
      return i + t * t * (3 - 2 * t);
    }
  }
  return stays.length - 1;
}

export const Experience = memo(function Experience({ items }: ExperienceProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      const next = measure(stage);
      setLayout((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
    });
    observer.observe(stage);
    for (const sheet of stage.querySelectorAll(".station__sheet")) observer.observe(sheet);
    return () => observer.disconnect();
  }, [items]);

  // 스크롤한 만큼 기차가 내려가고, 역에 가까워지면 그 회사로 바뀐다
  useEffect(() => {
    const stage = stageRef.current;
    const train = trainRef.current;
    const scroller = stage?.closest<HTMLElement>("[data-scroller]");
    if (!stage || !train || !scroller || !layout) return;

    const { stops, stays, width } = layout;
    const { at, trainW, trainH } = railGeometry(width);
    const sheets = [...stage.querySelectorAll<HTMLElement>(".station__sheet")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = 0;
    let shown: number | null = null;
    let frame = 0;
    let before = 0;

    const place = (y: number) => {
      const tilt = -Math.atan((at(y + 1) - at(y - 1)) / 2) * 0.5;
      train.style.transform = `translate(${at(y) - trainW / 2}px, ${y - trainH / 2}px) rotate(${tilt}rad)`;
      shown = y;
    };
    const run = (now: number) => {
      const gap = target - (shown ?? target);
      if (Math.abs(gap) < 0.3) {
        place(target);
        frame = 0;
        return;
      }
      place(target - gap * Math.exp(-Math.min(50, now - before) / 110));
      before = now;
      frame = requestAnimationFrame(run);
    };
    const sync = () => {
      const scroll = scroller.scrollTop;
      const progress = progressAt(scroll, stays);
      const i = Math.min(stops.length - 1, Math.floor(progress));
      target = stops[i] + ((stops[i + 1] ?? stops[i]) - stops[i]) * (progress - i);
      setActive(Math.round(progress));
      sheets.forEach((sheet, n) => {
        const [arrive, leave] = stays[n];
        sheet.style.transform = `translateY(${-Math.min(leave - arrive, Math.max(0, scroll - arrive))}px)`;
      });
      if (shown === null || calm.matches) place(target);
      else if (!frame) {
        before = performance.now();
        frame = requestAnimationFrame(run);
      }
    };

    sync();
    scroller.addEventListener("scroll", sync, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", sync);
      cancelAnimationFrame(frame);
    };
  }, [layout]);

  if (items.length === 0) return null;

  const rail = layout && railGeometry(layout.width);
  const goTo = (i: number) => {
    stageRef.current?.closest("[data-scroller]")?.scrollTo({ top: layout?.stays[i][0] ?? 0 });
  };

  return (
    <SectionPage title="Work Experience" pinned={layout?.stays.at(-1)?.[1] ?? 0}>
      <div className="railway">
        <div className="railway__stage pen-host" ref={stageRef}>
          <Railway stops={layout?.stops ?? []} />
          {layout &&
            rail &&
            items.map((item, i) => (
              <button
                key={`${item.company}-${item.period}`}
                type="button"
                className="railway__stop"
                style={{ left: rail.at(layout.stops[i]), top: layout.stops[i] }}
                aria-label={item.company}
                aria-current={i === active ? "step" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          <div className="railway__train" ref={trainRef} hidden={!layout}>
            <div className="train">
              <Doodle name="train" width={rail?.trainW ?? 0} height={rail?.trainH ?? 0} line={1.7} />
            </div>
          </div>
          <div className="railway__stations">
            {items.map((item, i) => (
              <Station
                key={`${item.company}-${item.period}`}
                item={item}
                state={i === active ? "here" : i < active ? "passed" : "ahead"}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionPage>
  );
});
