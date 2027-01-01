"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Doodle, Loop, PenFrame, railGeometry, downRailGeometry, Railway } from "@/components/doodle";
import { SectionPage, TagLine } from "@/components/shared/section-page";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { tootHorn } from "@/lib/train-horn";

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
  const achievements = t(item.achievements, item.achievementsEn) ?? [];
  // 토스는 업무 설명 전체를, 나머지는 주요 내용 세 가지를 보여준다.
  const details = item.company.includes("Toss") ? achievements : achievements.slice(0, 3);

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
        {details.map((text) => (
          <li key={text}>
            {sentences(text).map((sentence) => (
              <span key={sentence}>{sentence}</span>
            ))}
          </li>
        ))}
      </ul>
      <TagLine items={item.techStack ?? []} />
    </article>
  );
}

/** 긴 설명은 모바일에서 문장마다 줄을 바꿔 보여준다. */
function sentences(text: string) {
  return text.match(/.+?(?:[.!?]\s+|。|$)/g) ?? [text];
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
  return Math.min(14_000, Math.max(6_000, length * 16));
}

export const Experience = memo(function Experience({ items: latestFirst }: ExperienceProps) {
  const { lang, t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);
  const [sound, setSound] = useState(true);
  /** 방문자가 직접 누르기 전까지는 기차가 알아서 다음 역으로 간다 */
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
        train.dataset.side = "down";
        return;
      }
      const width = line.offsetWidth;
      const { scale, stop, at } = railGeometry(width, count);
      const x = stop(position);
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

  // 고른 역까지 기차가 달린다
  useEffect(() => {
    const from = positionRef.current;
    if (from === active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(active);
      return;
    }
    const duration = 900 + 250 * Math.abs(active - from);
    let started: number | null = null;
    let frame = requestAnimationFrame(function run(now) {
      if (started === null) {
        started = now;
        setMoving(true);
      }
      const time = Math.min(1, (now - started) / duration);
      place(from + (active - from) * time * time * (3 - 2 * time));
      if (time < 1) frame = requestAnimationFrame(run);
      else setMoving(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [active, place]);

  // 화면에 보이는 동안만 시간을 재고, 글을 읽느라 움직이면 조금 더 기다린다
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !auto || active >= count - 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stay = stayTime(root.querySelectorAll(".station")[active]);
    let waited = 0;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const wait = () => {
      waited = Math.min(waited, stay - 3_000);
    };
    const timer = setInterval(() => {
      if (!visible || document.hidden) return;
      waited += 250;
      if (waited >= stay) depart(active + 1);
    }, 250);
    observer.observe(root);
    root.addEventListener("pointermove", wait);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      root.removeEventListener("pointermove", wait);
    };
  }, [active, auto, count, depart]);

  if (count === 0) return null;

  return (
    <SectionPage title="Work Experience" aside={<SoundButton on={sound} onToggle={() => setSound(!sound)} />}>
      <div className="railway" ref={rootRef} onPointerDown={() => setAuto(false)} onKeyDown={() => setAuto(false)}>
        <div className="railway__map">
          <div className="railway__line pen-host" ref={lineRef}>
            <Railway count={count} active={active} />
            <div className="railway__train" ref={trainRef}>
              <div className="train">
                <Doodle name="catTrain" width={158} height={104} line={1.8} className="railway__train-body railway__train-body--side" />
                <Doodle name="catTrainDown" width={72} height={154} line={1.5} className="railway__train-body railway__train-body--down" />
              </div>
              {moving && (
                <span className="railway__toot pen-host" aria-hidden="true">
                  <PenFrame fill="#fff" />
                  {locale["experience.toot"][lang]}
                </span>
              )}
            </div>
          </div>
          <ol className="railway__stops">
            {items.map((item, i) => (
              <li key={`${item.company}-${item.period}`}>
                <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => visit(i)}>
                  <span className="railway__name">{item.company}</span>
                  <span className="railway__period">{t(item.period, item.period)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="railway__station">
          {items.map((item, i) => (
            <Station key={`${item.company}-${item.period}`} item={item} hidden={i !== active} />
          ))}
        </div>
      </div>
    </SectionPage>
  );
});
