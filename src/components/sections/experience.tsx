"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { CatTrain, Loop, PenFrame, railGeometry, downRailGeometry, Railway, Smoke } from "@/components/doodle";
import { SectionPage, TagLine } from "@/components/shared/section-page";
import { SECTION_OPEN_EVENT } from "@/hooks/use-slide-navigation";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { tootHorn } from "@/lib/train-horn";
import { cn } from "@/lib/utils";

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

function Station({ item, hidden }: { item: ExperienceItem; hidden: boolean }) {
  const { t } = useLanguage();

  return (
    <article className="station" hidden={hidden}>
      <h3>
        <CompanyLogo item={item} />
        {item.company}
        {item.status && <Loop className="station__status">{t(item.status, item.statusEn)}</Loop>}
      </h3>
      <p className="byline">
        {t(item.role, item.role)}
        <span>{t(item.period, item.period)}</span>
      </p>
      <p className="station__summary">{t(item.summary, item.summaryEn)}</p>
      <ul className="station__details">
        {(t(item.achievements, item.achievementsEn) ?? []).map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <TagLine items={item.techStack ?? []} />
    </article>
  );
}

function SoundButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  const { lang } = useLanguage();
  const label = locale[on ? "experience.soundOff" : "experience.soundOn"][lang];
  return (
    <button type="button" className="sound-button" onClick={onToggle} aria-label={label} title={label}>
      <svg width="28" height="26" viewBox="0 0 28 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.6 9.4C4.4 9.1 6 9.3 7.5 9.2L14.2 3.6C14.6 9.8 14.4 16.2 14.1 22.3L7.4 16.9C5.8 17 4.2 16.8 2.7 16.9C2.4 14.4 2.5 11.9 2.6 9.4Z" />
        {on ? <path d="M18 9.2C19.9 11.4 19.8 14.7 17.9 16.9M21.6 5.8C25.4 9.9 25.3 16.3 21.4 20.3" /> : <path d="M18.4 9.6L25 16.6M25.1 9.4L18.3 16.8" />}
      </svg>
    </button>
  );
}

/** 글 길이에 맞춰 역에 머무는 시간(ms) */
function stayTime(station: Element | undefined) {
  const length = station?.textContent?.length ?? 0;
  return Math.min(7_500, Math.max(4_000, length * 12));
}

/** 첫 역에 들어오기 전 기차가 기다리는 자리 */
const ENTRANCE = -0.45;
/** 기차가 "칙" 하고 한 번 힘주는 시간(ms). sketch.css의 기차 들썩임과 박자가 같다 */
const PUFF_MS = 520;

/** 힘주어 밀고 숨 고르기를 되풀이하며 차근차근 나아간 거리(0~1) */
function chug(time: number, puffs: number) {
  const beat = time * time * (3 - 2 * time) * puffs;
  return (beat - (0.55 * Math.sin(beat * 2 * Math.PI)) / (2 * Math.PI)) / puffs;
}

export const Experience = memo(function Experience({ items: latestFirst }: ExperienceProps) {
  const { lang, t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(ENTRANCE);
  const hereRef = useRef(false);
  /** 기차가 향하는 역 */
  const [active, setActive] = useState(0);
  /** 마지막으로 도착한 역. 설명은 기차가 도착해야 바뀐다 */
  const [arrived, setArrived] = useState(0);
  const [moving, setMoving] = useState(false);
  const [sound, setSound] = useState(true);
  /** 경력 화면에 들어와 있는지 */
  const [here, setHere] = useState(false);
  /** 방문자가 직접 누르거나 글을 내려 읽기 전까지는 기차가 알아서 다음 역으로 간다 */
  const [auto, setAuto] = useState(true);
  // 기차가 앞으로 달리도록 예전 회사부터 놓는다
  const items = [...latestFirst].reverse();
  const count = items.length;

  const place = useCallback(
    (position: number) => {
      const line = lineRef.current;
      const train = trainRef.current;
      if (!line || !train || line.offsetWidth === 0) return;
      positionRef.current = position;
      if (line.offsetHeight > line.offsetWidth) {
        const { train: size, stop, at } = downRailGeometry(line.offsetHeight, count);
        const y = stop(position);
        train.style.width = `${size.width}px`;
        train.style.height = `${size.height}px`;
        train.style.transform = `translate(${at(y) - size.center}px, ${y - size.height}px)`;
        train.style.setProperty("--tilt", `${Math.atan((at(y - 1) - at(y + 1)) / 2)}rad`);
        // 말풍선은 글을 가리지 않게 기찻길 위에, 자리가 남는 쪽으로 띄운다
        train.dataset.side = y < line.offsetHeight / 2 ? "below" : "above";
        return;
      }
      const width = line.offsetWidth;
      const { scale, stop, at } = railGeometry(width, count);
      const x = stop(position);
      // 바퀴 반지름 7.5에 맞춰 달린 거리만큼 굴리고, 뒤의 풍경을 흘려보낸다
      train.style.setProperty("--roll", `${x / (7.5 * scale)}rad`);
      line.style.setProperty("--drift", `${-position * 42 * scale}px`);
      const [trainW, trainH] = [158 * scale, 104 * scale];
      train.style.width = `${trainW}px`;
      train.style.height = `${trainH}px`;
      train.style.transform = `translate(${x - trainW / 2}px, ${at(x) - trainH}px)`;
      train.style.setProperty("--tilt", `${Math.atan((at(x + 1) - at(x - 1)) / 2)}rad`);
      // 말풍선이 화면 밖으로 나가지 않게 넓은 쪽에 띄운다
      train.dataset.side = x < width / 2 ? "right" : "left";
    },
    [count],
  );

  const depart = useCallback(
    (next: number) => {
      setActive(next);
      if (sound) void tootHorn();
    },
    [sound],
  );

  /** 직접 고른 역은 경력을 처음부터 읽을 수 있게 위로 올려 보여준다 */
  const visit = (next: number) => {
    rootRef.current?.closest(".section-page")?.scrollTo({ top: 0 });
    depart(next);
  };

  // 기찻길 크기가 바뀌면 기차를 다시 올려놓는다
  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const observer = new ResizeObserver(() => place(positionRef.current));
    observer.observe(line);
    return () => observer.disconnect();
  }, [place]);

  // 화면에 들어올 때마다, 메뉴를 누른 순간 바로 기차가 첫 역으로 출발한다
  const enterRef = useRef(() => {});
  useEffect(() => {
    enterRef.current = () => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        place(ENTRANCE);
        setMoving(true);
      }
      hereRef.current = true;
      setAuto(true);
      setArrived(0);
      setHere(true);
      depart(0);
    };
  }, [depart, place]);

  useEffect(() => {
    const page = rootRef.current?.closest(".section-page");
    if (!page) return;
    let arriving: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(arriving);
        // 다른 화면으로 가는 길에 지나치기만 할 때는 출발하지 않는다
        if (entry.intersectionRatio >= 0.5) {
          if (!hereRef.current) arriving = setTimeout(() => enterRef.current(), 250);
        } else if (!entry.isIntersecting && hereRef.current) {
          hereRef.current = false;
          setHere(false);
          page.scrollTo({ top: 0 });
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(page);
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (page.closest("section[id]")?.id !== id || hereRef.current) return;
      clearTimeout(arriving);
      enterRef.current();
    };
    window.addEventListener(SECTION_OPEN_EVENT, open);
    return () => {
      window.removeEventListener(SECTION_OPEN_EVENT, open);
      clearTimeout(arriving);
      observer.disconnect();
    };
  }, []);

  // 고른 역까지 기차가 달린다
  useEffect(() => {
    const from = positionRef.current;
    if (!here || from === active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(active);
      setArrived(active);
      return;
    }
    // 천천히 달리되, 먼 역을 골라도 너무 오래 기다리지 않게 한다
    const duration = 1_000 + 3_200 * Math.sqrt(Math.abs(active - from));
    const puffs = Math.round(duration / PUFF_MS);
    let started: number | null = null;
    let frame = requestAnimationFrame(function run(now) {
      if (started === null) {
        started = now;
        setMoving(true);
      }
      const time = Math.min(1, (now - started) / duration);
      place(from + (active - from) * chug(time, puffs));
      if (time < 1) frame = requestAnimationFrame(run);
      else {
        setMoving(false);
        setArrived(active);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [active, here, place]);

  // 역마다 잠시 머물다가 다음 역으로 떠난다
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !here || !auto || active >= count - 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stay = stayTime(root.querySelectorAll(".station")[arrived]);
    let waited = 0;
    const timer = setInterval(() => {
      if (document.hidden || arrived !== active) return;
      waited += 250;
      if (waited >= stay) depart(active + 1);
    }, 250);
    // 글을 읽으려고 화면을 내리면 그 역에 머문다
    const scroller = root.closest(".section-page");
    const stayHere = () => setAuto(false);
    scroller?.addEventListener("scroll", stayHere);
    return () => {
      clearInterval(timer);
      scroller?.removeEventListener("scroll", stayHere);
    };
  }, [active, arrived, auto, count, depart, here]);

  if (count === 0) return null;

  return (
    <SectionPage title="Work Experience" aside={<SoundButton on={sound} onToggle={() => setSound(!sound)} />}>
      <div className="railway" ref={rootRef} onPointerDown={() => setAuto(false)} onKeyDown={() => setAuto(false)}>
        <div className="railway__map">
          <div className="railway__line pen-host" ref={lineRef}>
            <Railway count={count} active={arrived} />
            <div className="railway__train" data-moving={moving || undefined} ref={trainRef}>
              {moving && [0, 1, 2].map((i) => <Smoke key={i} className="railway__smoke" />)}
              <div className="train">
                <CatTrain name="catTrain" line={1.8} className="railway__train-body railway__train-body--side" />
                <CatTrain name="catTrainDown" line={1.5} className="railway__train-body railway__train-body--down" />
              </div>
              {here && (
                <span key={moving ? "toot" : "say"} className={cn("railway__bubble pen-host", moving && "railway__bubble--toot")} aria-hidden="true">
                  <PenFrame fill="#fff" />
                  {locale[moving ? "experience.toot" : "experience.say"][lang]}
                </span>
              )}
            </div>
          </div>
          <ol className="railway__stops">
            {items.map((item, i) => (
              <li key={`${item.company}-${item.period}`}>
                <button type="button" aria-current={i === arrived ? "step" : undefined} onClick={() => visit(i)}>
                  <span className="railway__name">{item.company}</span>
                  <span className="railway__period">{t(item.period, item.period)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="railway__station">
          {items.map((item, i) => (
            <Station key={`${item.company}-${item.period}`} item={item} hidden={i !== arrived} />
          ))}
        </div>
      </div>
    </SectionPage>
  );
});
