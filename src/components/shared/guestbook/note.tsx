import type { HTMLAttributes, Ref } from "react";
import { smooth } from "@/components/doodle/pen";
import { CHALKS, SLATE, type ChalkStroke, type GuestbookNote } from "@/lib/guestbook-types";
import { cn } from "@/lib/utils";

/** 칠판의 가로 길이. CSS의 --u 한 칸이 칠판 가로의 1/1200이다 */
const BOARD_WIDTH = 1200;
/** 글씨판에 쓴 글씨를 칠판에 붙일 때 줄이는 비율 */
const DRAWN_SCALE = 0.55;

const pathOf = ({ points }: ChalkStroke) => {
  if (points.length === 2) return `M${points[0]} ${points[1]}v.1`;
  return smooth(Array.from({ length: points.length / 2 }, (_, i) => [points[i * 2], points[i * 2 + 1]]));
};

/** 분필 선. 위에 칠판 색 점을 얇게 뿌려 가루가 빠진 자국을 낸다 */
export function ChalkStrokes({ strokes }: { strokes: ChalkStroke[] }) {
  return strokes.map((stroke, i) => {
    const d = pathOf(stroke);
    return (
      <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={CHALKS[stroke.color]} strokeWidth="6.5" opacity=".93" />
        {stroke.points.length > 2 && (
          <g stroke="#3D7566" strokeLinecap="round">
            <path d={d} strokeWidth="1" strokeDasharray="2 7 .1 5 4 12 .1 9" opacity=".7" transform="translate(-1.3 -1)" />
            <path d={d} strokeWidth="1.2" strokeDasharray=".1 9 3 14 .1 6" opacity=".7" transform="translate(1.5 1.4)" />
          </g>
        )}
      </g>
    );
  });
}

/** 그린 부분만 잘라낸 크기 */
function boundsOf(strokes: ChalkStroke[]) {
  const xs = strokes.flatMap(({ points }) => points.filter((_, i) => i % 2 === 0));
  const ys = strokes.flatMap(({ points }) => points.filter((_, i) => i % 2));
  const x = Math.max(0, Math.min(...xs) - 6);
  const y = Math.max(0, Math.min(...ys) - 6);
  return { x, y, width: Math.min(SLATE.width, Math.max(...xs) + 6) - x, height: Math.min(SLATE.height, Math.max(...ys) + 6) - y };
}

/** 글마다 쓴 언어가 달라서 글꼴과 줄바꿈을 글에 맞춘다 */
const langOf = (text: string) =>
  /[가-힣]/.test(text) ? "ko" : /[ぁ-ヿ]/.test(text) ? "ja" : /[一-鿿]/.test(text) ? "zh" : "en";

interface NoteProps extends HTMLAttributes<HTMLDivElement> {
  note: GuestbookNote;
  at?: string;
  /** 분필로 쓴 글을 화면 낭독기에 알리는 말 */
  drawnLabel: string;
  ref?: Ref<HTMLDivElement>;
}

export function Note({ note, at, drawnLabel, className, ...props }: NoteProps) {
  const box = note.strokes.length > 0 ? boundsOf(note.strokes) : null;
  return (
    <div
      {...props}
      className={cn("chalk-note", className)}
      lang={langOf(note.message || note.name)}
      style={{ left: `${note.x / 10}%`, top: `${note.y / 10}%`, color: CHALKS[note.color] }}
    >
      {box ? (
        <svg
          role="img"
          aria-label={drawnLabel}
          viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
          style={{ width: `${((box.width * DRAWN_SCALE) / BOARD_WIDTH) * 100}cqw` }}
        >
          <ChalkStrokes strokes={note.strokes} />
        </svg>
      ) : (
        <p>{note.message}</p>
      )}
      <p className="chalk-note__from">
        {note.name}
        {at && <time dateTime={at}>{at.slice(5, 10).replace("-", ".")}</time>}
      </p>
    </div>
  );
}
