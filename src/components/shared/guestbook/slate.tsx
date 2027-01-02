"use client";

import { useRef, useState, type PointerEvent } from "react";
import { CHALK_POINTS_MAX, CHALKS, GUESTBOOK_MESSAGE_MAX, GUESTBOOK_NAME_MAX, SLATE, type ChalkStroke } from "@/lib/guestbook-types";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { ChalkStrokes } from "./note";

export interface Draft {
  name: string;
  message: string;
  strokes: ChalkStroke[];
  color: number;
  typing: boolean;
}

export const emptyDraft: Draft = { name: "", message: "", strokes: [], color: 0, typing: false };

/** 이만큼 움직여야 점을 하나 더 찍는다 */
const STEP = 5;

/** 분필로 쓰거나 글자를 치는 글씨판 */
export function Slate({ draft, onChange, onDone, onCancel }: {
  draft: Draft;
  onChange: (draft: Draft) => void;
  onDone: () => void;
  onCancel: () => void;
}) {
  const { lang } = useLanguage();
  const [line, setLine] = useState<number[] | null>(null);
  const lineRef = useRef<number[] | null>(null);
  const left = CHALK_POINTS_MAX - draft.strokes.reduce((sum, { points }) => sum + points.length / 2, 0);

  const pointOf = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = (value: number, max: number) => Math.round(Math.min(1, Math.max(0, value)) * max);
    return [
      scale((event.clientX - box.left) / box.width, SLATE.width),
      scale((event.clientY - box.top) / box.height, SLATE.height),
    ];
  };

  const start = (event: PointerEvent<SVGSVGElement>) => {
    if (!event.isPrimary || event.button !== 0 || left < 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    lineRef.current = pointOf(event);
    setLine(lineRef.current);
  };

  const move = (event: PointerEvent<SVGSVGElement>) => {
    const points = lineRef.current;
    if (!points || !event.isPrimary || points.length / 2 >= left) return;
    const [x, y] = pointOf(event);
    if (Math.hypot(x - points[points.length - 2], y - points[points.length - 1]) < STEP) return;
    lineRef.current = [...points, x, y];
    setLine(lineRef.current);
  };

  const end = () => {
    if (!lineRef.current) return;
    onChange({ ...draft, strokes: [...draft.strokes, { color: draft.color, points: lineRef.current }] });
    lineRef.current = null;
    setLine(null);
  };

  const ready = draft.name.trim() && (draft.typing ? draft.message.trim() : draft.strokes.length > 0);

  return (
    <form
      className="slate"
      onSubmit={(event) => {
        event.preventDefault();
        if (ready) onDone();
      }}
    >
      <div className="slate__tools">
        <div className="slate__modes">
          {[false, true].map((typing) => (
            <button key={String(typing)} type="button" aria-pressed={draft.typing === typing} onClick={() => onChange({ ...draft, typing })}>
              {locale[typing ? "guestbook.type" : "guestbook.draw"][lang]}
            </button>
          ))}
        </div>
        <div className="slate__chalks" role="group" aria-label={locale["guestbook.chalk"][lang]}>
          {CHALKS.map((chalk, color) => (
            <button
              key={chalk}
              type="button"
              aria-pressed={draft.color === color}
              aria-label={`${locale["guestbook.chalk"][lang]} ${color + 1}`}
              onClick={() => onChange({ ...draft, color })}
            >
              <span style={{ background: chalk }} />
            </button>
          ))}
        </div>
        {!draft.typing && (
          <button type="button" disabled={draft.strokes.length === 0} onClick={() => onChange({ ...draft, strokes: draft.strokes.slice(0, -1) })}>
            {locale["guestbook.undo"][lang]}
          </button>
        )}
      </div>

      <div className="slate__area">
        {draft.typing ? (
          <textarea
            value={draft.message}
            maxLength={GUESTBOOK_MESSAGE_MAX}
            placeholder={locale["guestbook.message"][lang]}
            aria-label={locale["guestbook.message"][lang]}
            style={{ color: CHALKS[draft.color] }}
            onChange={(event) => onChange({ ...draft, message: event.target.value })}
          />
        ) : (
          <>
            {draft.strokes.length === 0 && !line && <p>{locale["guestbook.drawHere"][lang]}</p>}
            <svg
              viewBox={`0 0 ${SLATE.width} ${SLATE.height}`}
              role="img"
              aria-label={locale["guestbook.drawHere"][lang]}
              onPointerDown={start}
              onPointerMove={move}
              onPointerUp={end}
              onPointerCancel={end}
            >
              <ChalkStrokes strokes={line ? [...draft.strokes, { color: draft.color, points: line }] : draft.strokes} />
            </svg>
          </>
        )}
      </div>

      <div className="chalkboard__bar">
        <input
          value={draft.name}
          maxLength={GUESTBOOK_NAME_MAX}
          autoComplete="nickname"
          placeholder={locale["guestbook.name"][lang]}
          aria-label={locale["guestbook.name"][lang]}
          onChange={(event) => onChange({ ...draft, name: event.target.value })}
        />
        <p role="status">{!draft.typing && left < 1 ? locale["guestbook.chalkOut"][lang] : locale["guestbook.rule"][lang]}</p>
        <button type="button" onClick={onCancel}>{locale["guestbook.back"][lang]}</button>
        <button type="submit" className="chalkboard__main" disabled={!ready}>{locale["guestbook.toPlace"][lang]}</button>
      </div>
    </form>
  );
}
