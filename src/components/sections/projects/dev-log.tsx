"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FEATURED_LOGS, projectLogs, type ProjectLog } from "@/data/project-logs";
import { PenFrame } from "@/components/doodle";
import { CopyLinkButton } from "@/components/shared/copy-link-button";
import locale from "@/lib/i18n/locale";
import { useLanguage } from "@/lib/i18n/language-context";
import { projectSlug } from "@/lib/portfolio-project-content";
import { ProjectContent, ProjectFacts, ProjectMainMedia } from "./project-body";
import { SafeImage } from "./safe-image";
import type { ProjectItem } from "./types";

/** 세로로 긴 이미지에서 보여줄 자리. 적지 않으면 맨 위를 보여준다. */
const SHOT_POSITIONS: Record<string, string> = {
  "ISTQB CTFL Quick Study": "50% 28%",
};

/** 개발일지가 적힌 순서대로 둔 프로젝트. 일지가 없는 프로젝트는 맨 뒤에 온다. */
function withLogs(items: ProjectItem[]) {
  const order = (item: ProjectItem) => {
    const at = projectLogs.findIndex((log) => log.title === item.title);
    return at === -1 ? projectLogs.length : at;
  };
  return [...items]
    .sort((a, b) => order(a) - order(b))
    .map((item) => ({ item, log: projectLogs.find((log) => log.title === item.title) }));
}

/** 코드 편집기에서 프로젝트마다 파일을 여는 화면. 화면과 설명을 먼저 보여주고 개발일지로 끝난다. */
export function DevLog({ items }: { items: ProjectItem[] }) {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLElement>(null);

  const files = withLogs(items);
  const current = files[selected] ?? files[0];
  if (!current) return null;
  const { item, log } = current;
  const fileName = (index: number) => files[index].log?.file ?? `${files[index].item.titleEn ?? files[index].item.title}.md`;
  const summary = t(item.summary, item.summaryEn);
  const image = item.media?.type === "image" ? item.media.url : undefined;
  const hidden = files.length - FEATURED_LOGS;

  /** 위쪽 메뉴 바로 아래로 데려간다. scrollIntoView는 섹션을 넘기는 바깥 화면까지 움직인다. */
  const scrollToTop = (target: HTMLElement | null, onlyIfAbove = false) => {
    const scroller = target?.closest<HTMLElement>("[data-scroller]");
    if (!target || !scroller) return;
    const head = parseFloat(getComputedStyle(scroller).getPropertyValue("--nav-height")) || 0;
    const distance = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - head - 8;
    if (!onlyIfAbove || distance < 0) scroller.scrollTop += distance;
  };

  /** 위쪽 이미지가 늦게 뜨면 길이가 바뀌므로, 직접 움직이기 전까지 일지 제목에 맞춰 둔다. */
  const jumpToLog = (detail: HTMLElement | null) => {
    scrollToTop(logRef.current);
    if (!detail) return;
    const observer = new ResizeObserver(() => scrollToTop(logRef.current));
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop, true));
    };
    const timer = window.setTimeout(stop, 3000);
    events.forEach((name) => window.addEventListener(name, stop, { capture: true, passive: true }));
    observer.observe(detail);
  };

  const select = (index: number) => {
    setSelected(index);
    // 휴대폰에서 펼친 목록은 길어서, 고른 프로젝트가 화면 밖에 있다
    if (window.matchMedia("(max-width: 700px)").matches) {
      if (expanded) scrollToTop(pageRef.current);
    } else {
      // 넓은 화면에서는 읽던 중에도 목록이 따라오므로, 새 프로젝트의 처음으로 올린다
      scrollToTop(rootRef.current, true);
    }
  };

  return (
    <div ref={rootRef} className="devlog pen-host" style={{ "--tint": log?.color ?? "#F6D98B" } as CSSProperties}>
      <PenFrame seed={41} fill="#fff" />
      <div className="devlog__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>minjoo / projects / {fileName(files[selected] ? selected : 0)}</span>
      </div>

      <div className="devlog__body">
        <nav className="devlog__files" data-expanded={expanded || undefined} aria-label={locale["projects.logFiles"][lang]}>
          {(expanded ? files : files.slice(0, FEATURED_LOGS)).map((file, index) => (
            <button
              key={file.item.title}
              type="button"
              aria-current={file === current ? "true" : undefined}
              aria-label={t(file.item.title, file.item.titleEn)}
              onClick={() => select(index)}
            >
              <span>{fileName(index)}</span>
            </button>
          ))}
          {hidden > 0 && (
            <button
              type="button"
              className="devlog__more"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded && selected >= FEATURED_LOGS) setSelected(0);
                setExpanded(!expanded);
              }}
            >
              {expanded ? `− ${locale["projects.logLess"][lang]}` : `+ ${locale["projects.logMore"][lang].replace("{n}", String(hidden))}`}
            </button>
          )}
        </nav>

        <article className="devlog__page" ref={pageRef}>
          <h3>
            <span aria-hidden="true"># </span>
            {t(item.title, item.titleEn)}
          </h3>
          {summary && <p className="devlog__summary">{summary}</p>}

          <p className="devlog__stack">{(item.techStack ?? []).slice(0, 6).join(" / ")}</p>

          {/* data-tap: 휴대폰에서 읽다가 눌러도 다음 섹션으로 넘어가지 않게 한다 */}
          <div key={item.title} className="devlog__detail" data-tap>
            <ProjectFacts project={item}>
              {log && (
                <button type="button" className="pen-link" onClick={(event) => jumpToLog(event.currentTarget.closest<HTMLElement>(".devlog__detail"))}>
                  {locale["projects.log"][lang]} ↓
                </button>
              )}
              <CopyLinkButton path={`/projects/${projectSlug(item)}`} />
            </ProjectFacts>
            {!log?.flow && image && (
              <div className="devlog__shot pen-host">
                <SafeImage src={image} alt="" fill sizes="(max-width: 700px) 100vw, 760px" style={{ objectPosition: SHOT_POSITIONS[item.title] }} />
                <PenFrame seed={42} front />
              </div>
            )}
            <ProjectMainMedia project={item} />
            <ProjectContent project={item} />
          </div>

          {log && (
            <section ref={logRef} className="devlog__log">
              <h4>
                <span className="pj-section-heading__title">{locale["projects.log"][lang]}</span>
              </h4>
              {log.flow && <Flow key={`${log.file}-${lang}`} flow={log.flow} color={log.color} />}
              <ol className="devlog__entries">
                {log.entries.map((entry) => (
                  <li key={entry.title.en}>
                    <h5>
                      <span aria-hidden="true">## </span>
                      {entry.date && <time>{t(entry.date.ko, entry.date.en)}</time>}
                      {t(entry.title.ko, entry.title.en)}
                    </h5>
                    <ul>
                      {entry.notes.map((note) => (
                        <li key={note.en}>{t(note.ko, note.en)}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <button type="button" className="devlog__top" onClick={() => scrollToTop(rootRef.current)}>
            {locale["projects.logTop"][lang]}
          </button>
        </article>
      </div>
    </div>
  );
}

/** 만든 구조를 상자와 화살표로 보여주는 그림. 휴대폰에서는 위에서 아래로 흐른다. */
function Flow({ flow, color }: { flow: NonNullable<ProjectLog["flow"]>; color: string }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<string[]>([]);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const observer = new ResizeObserver(() => {
      const down = window.matchMedia("(max-width: 700px)").matches;
      const steps = [...box.querySelectorAll<HTMLElement>("[data-step]")];
      setArrows(flow.links.map(([from, to]) => arrowPath(steps[from], steps[to], down)));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [flow]);

  return (
    <div className="devlog__flow">
      <div ref={ref} className="devlog__steps">
        <svg aria-hidden="true">
          {arrows.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
        {flow.steps.map((step, i) => (
          <span
            key={i}
            data-step
            className="pen-host"
            style={{ "--step": step.step + 1, "--lane": step.lane + 1 } as CSSProperties}
          >
            <PenFrame seed={44 + i} fill={step.key ? color : "#fff"} />
            {t(step.label.ko, step.label.en)}
          </span>
        ))}
      </div>
    </div>
  );
}

const ARROW = 6;

/** 두 상자를 잇는 선과 화살촉. 흐르는 방향의 칸이 같으면 옆으로 곧게 잇는다. */
function arrowPath(from: HTMLElement, to: HTMLElement, down: boolean) {
  const box = (el: HTMLElement) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  const a = box(from);
  const b = box(to);
  const middle = (r: typeof a) => [r.x + r.w / 2, r.y + r.h / 2];
  const [ax, ay] = middle(a);
  const [bx, by] = middle(b);
  const sameStep = from.style.getPropertyValue("--step") === to.style.getPropertyValue("--step");
  const vertical = down !== sameStep;

  if (vertical) {
    const way = by > ay ? 1 : -1;
    const y1 = ay + (way * a.h) / 2;
    const y2 = by - way * (b.h / 2 + 3);
    const turn = (y1 + y2) / 2;
    return `M${ax} ${y1}C${ax} ${turn} ${bx} ${turn} ${bx} ${y2}M${bx - ARROW} ${y2 - way * ARROW}L${bx} ${y2}L${bx + ARROW} ${y2 - way * ARROW}`;
  }
  const way = bx > ax ? 1 : -1;
  const x1 = ax + (way * a.w) / 2;
  const x2 = bx - way * (b.w / 2 + 3);
  const turn = (x1 + x2) / 2;
  return `M${x1} ${ay}C${turn} ${ay} ${turn} ${by} ${x2} ${by}M${x2 - way * ARROW} ${by - ARROW}L${x2} ${by}L${x2 - way * ARROW} ${by + ARROW}`;
}
