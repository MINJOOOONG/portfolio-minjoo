"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import drawings from "./drawings.json";
import { INK, outline, penBox, seededRandom, smooth, stretch } from "./pen";

interface Mark {
  d: string;
  fill?: string;
  width?: number;
  /** 잉크색이 아닌 선 */
  stroke?: string;
  line?: boolean;
}

export type DoodleName = keyof typeof drawings;
const DRAWINGS = drawings as unknown as Record<DoodleName, { size: [number, number]; marks: Mark[] }>;

const pen = { stroke: INK, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

function MarkPath({ mark, line, tint = "none" }: { mark: Mark; line: number; tint?: string }) {
  return (
    <path
      {...pen}
      d={mark.d}
      fill={mark.fill === "tint" ? tint : (mark.fill ?? "none")}
      stroke={mark.line === false ? "none" : (mark.stroke ?? INK)}
      strokeWidth={mark.width ?? line}
      vectorEffect="non-scaling-stroke"
    />
  );
}

/* ── 그림 하나 ── */
interface DoodleProps {
  name: DoodleName;
  /** 그림을 이 크기 안에 비율대로 맞춘다 */
  width: number;
  height?: number;
  line?: number;
  /** 그림에서 "tint"로 비워 둔 곳에 칠할 색 */
  tint?: string;
  x?: number;
  y?: number;
  className?: string;
}

export function Doodle({ name, width, height = width, line = 1.6, tint = "none", x, y, className }: DoodleProps) {
  const { size, marks } = DRAWINGS[name];
  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      className={cn("block shrink-0 overflow-visible", className)}
      overflow="visible"
      aria-hidden="true"
    >
      {marks.map((mark, i) => (
        <MarkPath key={i} mark={mark} line={line} tint={tint} />
      ))}
    </svg>
  );
}

/* ── 부모 요소 크기에 맞춰 그리는 층 ── */
export function PenLayer({
  draw,
  front = false,
}: {
  draw: (width: number, height: number) => ReactNode;
  front?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<[number, number] | null>(null);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(() => {
      const next: [number, number] = [parent.offsetWidth, parent.offsetHeight];
      setSize((old) => (old && old[0] === next[0] && old[1] === next[1] ? old : next));
    });
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      width={size?.[0] ?? 0}
      height={size?.[1] ?? 0}
      className={cn("pen-layer", front && "pen-layer--front")}
      aria-hidden="true"
    >
      {size && size[0] > 0 && size[1] > 0 ? draw(size[0], size[1]) : null}
    </svg>
  );
}

/** 펜으로 그은 네모 테두리 */
export function PenFrame({ seed = 50, fill, front }: { seed?: number; fill?: string; front?: boolean }) {
  return (
    <PenLayer
      front={front}
      draw={(w, h) => <path {...pen} d={penBox(0, 0, w, h, seed)} strokeWidth={1.7} fill={fill ?? "none"} />}
    />
  );
}

/** 고른 말을 감싸는 동그라미 */
export function Loop({ children, className }: { children: ReactNode; className?: string }) {
  const { size, marks } = DRAWINGS.loop;
  return (
    <span className={cn("pen-host", className)}>
      <PenLayer
        draw={(w, h) => (
          <path {...pen} className="pen-drawn" pathLength={1} d={stretch(marks[0].d, w / size[0], h / size[1])} strokeWidth={1.7} />
        )}
      />
      {children}
    </span>
  );
}

/** 제목 밑 물결 밑줄 */
export function Wave({ children }: { children: ReactNode }) {
  const { size, marks } = DRAWINGS.wave;
  return (
    <span className="wave">
      <PenLayer
        draw={(w, h) => (
          <path
            {...pen}
            className="pen-drawn"
            pathLength={1}
            d={stretch(marks[0].d, w / size[0], 8 / size[1])}
            strokeWidth={1.8}
            transform={`translate(0 ${h - 9})`}
          />
        )}
      />
      {children}
    </span>
  );
}

/* ── 손발 달린 맥북. 화면 자리의 여백은 sketch.css의 .macbook__screen과 맞춘다 ── */
export function MacBook({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("macbook pen-host", className)}>
      <div className="macbook__box">
        <div className="macbook__screen">{children}</div>
        {/* 테두리가 화면 가장자리를 덮도록 위에 그린다 */}
        <PenLayer front draw={drawMacBook} />
      </div>
    </div>
  );
}

function drawMacBook(W: number, H: number) {
  const small = W < 500;
  const k = small ? 0.68 : 1;
  const arm = small ? 24 : 56;
  const lidW = W - 2 * arm;
  const lidH = H - 23 - (small ? 24 : 36);
  const hand = lidH * 0.56;
  const middle = W / 2;
  const floor = lidH - 1;
  const lid = penBox(arm, 0, lidW, lidH, 7, [20, 23, 8, 9], 2.4);
  const screen = penBox(arm + 13, 15, lidW - 26, lidH - 28, 8, [6, 7, 4, 5], 1.9);
  return (
    <>
      <Doodle name="hand-left" x={arm - 35 * k} y={hand} width={39 * k} height={57 * k} line={2} />
      <Doodle name="hand-right" x={arm + lidW - 4 * k} y={hand} width={39 * k} height={57 * k} line={2} />
      <Doodle name="foot-left" x={middle - 118 * k} y={lidH + 17} width={42 * k} height={37 * k} line={2} />
      <Doodle name="foot-right" x={middle + 76 * k} y={lidH + 17} width={42 * k} height={37 * k} line={2} />
      <path d={lid + screen} fill="#E4E4E4" fillRule="evenodd" />
      <path {...pen} d={lid} strokeWidth={2.2} />
      <path {...pen} d={screen} strokeWidth={1.7} />
      <circle cx={middle} cy={7.6} r={2.9} fill="#9CC46B" stroke={INK} strokeWidth={1.3} />
      <path
        {...pen}
        d={outline(
          [
            [arm - 20 * k, floor, 5],
            [arm + lidW + 20 * k, floor, 5],
            [arm + lidW + 12 * k, floor + 22, 9],
            [arm - 12 * k, floor + 22, 9],
          ],
          99,
          1.4,
        )}
        strokeWidth={2.2}
        fill="#E4E4E4"
      />
      <path
        {...pen}
        d={smooth([
          [middle - 50 * k, floor + 0.6],
          [middle - 46 * k, floor + 6.6],
          [middle - 20 * k, floor + 7.6],
          [middle + 18 * k, floor + 7.2],
          [middle + 45 * k, floor + 7.4],
          [middle + 50 * k, floor + 0.4],
        ])}
        strokeWidth={1.7}
      />
    </>
  );
}

/* ── 스프링 공책 ── */
export function NotebookPaper({ lines }: { /** 줄 간격과 첫 줄 위치 */ lines?: { gap: number; start: number } }) {
  return (
    <PenLayer
      draw={(W, H) => {
        let rules = "";
        if (lines) for (let y = lines.start; y < H - 20; y += lines.gap) rules += `M18 ${y}L${W - 12} ${y + 0.5}`;
        const coils: number[] = [];
        for (let y = 18; y < H - 28; y += 25) coils.push(y);
        return (
          <>
            {[2, 1, 0].map((page) => (
              <path
                key={page}
                {...pen}
                d={penBox(page * 4, page * 3.4, W - 8, H - 7, 31 + page, [6, 9, 8, 6], 2)}
                strokeWidth={page ? 1.3 : 2}
                fill="#fff"
              />
            ))}
            {rules && <path d={rules} stroke="#E4E4E4" strokeWidth={1} />}
            {coils.map((y) => (
              <Doodle key={y} name="coil" x={-15} y={y} width={32} height={13} line={1.7} />
            ))}
          </>
        );
      }}
    />
  );
}

/* ── 기찻길 ── */
/** 기찻길은 왼쪽에서 오른쪽으로 난 낮은 언덕이다. 기차와 역을 같은 식으로 놓는다. */
export function railGeometry(width: number, count: number) {
  const column = width / count;
  const scale = Math.min(1, Math.max(0.64, column / 230));
  const top = Math.round(100 * scale + 4);
  const swing = 5 * scale;
  return {
    scale,
    stop: (i: number) => column * (i + 0.5),
    /** 가로 위치 x에서 기찻길의 높이 */
    at: (x: number) => top + swing * (1 - Math.cos((x / width) * 6 * Math.PI)),
  };
}

/** 세로 기찻길에서 높이 y의 가로 위치 */
const downRailAt = (y: number) => 28 + 3 * Math.sin(y / 42);

/** 모바일의 세로 기찻길. 기차는 앞모습으로 위에서 아래로 내려온다. */
export function downRailGeometry(height: number, count: number) {
  const train = { width: 72 * 0.8, height: 154 * 0.8, center: 34 * 0.8 };
  const first = train.height + 4;
  return {
    train,
    /** 기차 앞바퀴가 서는 높이 */
    stop: (i: number) => first + ((height - 6 - first) * i) / Math.max(1, count - 1),
    at: downRailAt,
  };
}

const SIGN_TINTS = ["#E8776B", "#6BA4C9", "#67B69B", "#9B8AC9"];
const ROOF_TINTS = ["#6BA4C9", "#E8776B", "#9B8AC9"];

/** 따로 들썩이고 구르도록 나눈 기차의 칸. marks는 그림에서 [처음, 끝 다음] 선의 번호 */
const TRAIN_PARTS = {
  catTrain: [
    { part: "link", marks: [0, 1], wheels: [] },
    { part: "cart", marks: [2, 23], wheels: [[18, 95.5], [44, 95.5]] },
    { part: "tail", marks: [1, 2], wheels: [] },
    { part: "cat", marks: [23, undefined], wheels: [[87, 95], [113, 95], [137, 95]] },
  ],
  catTrainDown: [
    { part: "link", marks: [0, 3], wheels: [] },
    { part: "cart", marks: [3, 20], wheels: [] },
    { part: "tail", marks: [20, 21], wheels: [] },
    { part: "cat", marks: [21, undefined], wheels: [] },
  ],
} as const;

/** 생선 칸을 끄는 고양이 기차. 바퀴는 기차가 달린 만큼(--roll) 구른다. */
export function CatTrain({ name, line, className }: { name: keyof typeof TRAIN_PARTS; line: number; className?: string }) {
  const { size, marks } = DRAWINGS[name];
  return (
    <svg
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      className={cn("block overflow-visible", className)}
      overflow="visible"
      aria-hidden="true"
    >
      {TRAIN_PARTS[name].map(({ part, marks: [from, to], wheels }) => (
        <g key={part} className={`train__${part}`}>
          {marks.slice(from, to).map((mark, i) => (
            <MarkPath key={i} mark={mark} line={line} />
          ))}
          {wheels.map(([x, y]) => (
            <path
              key={x}
              {...pen}
              className="train__spokes"
              d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`}
              strokeWidth={1.3}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

const CLOUD = "M-9 5C-15 4 -14 -4 -8 -4C-7 -11 3 -12 5 -6C12 -8 15 3 9 5C4 8 -4 8 -9 5Z";

/** 기차가 달릴 때 뒤로 퐁퐁 나오는 연기 */
export function Smoke({ className }: { className?: string }) {
  return (
    <svg width="30" height="22" viewBox="-15 -12 30 21" className={cn("overflow-visible", className)} aria-hidden="true">
      <path {...pen} d={CLOUD} fill="#fff" strokeWidth={1.7} />
    </svg>
  );
}

/** 기찻길 뒤의 언덕과 구름. 기차가 나아간 만큼(--drift) 천천히 뒤로 흐르고, 기찻길 아래와 양 끝은 가린다. */
function Scenery({ W, scale, at }: { W: number; scale: number; at: (x: number) => number }) {
  const hill = (base: number, rise: number, wave: number) => {
    const points: [number, number][] = [];
    for (let x = -40; x <= W + 240; x += 20) {
      points.push([x, (base - rise * Math.sin(x / wave) - rise * 0.4 * Math.sin(x / (wave * 0.43))) * scale]);
    }
    return `${smooth(points)}L${W + 240} 200L-40 200Z`;
  };
  const clouds: number[] = [];
  for (let x = 90 * scale; x < W + 160; x += 215 * scale) clouds.push(x);
  let ground = "M0 0";
  for (let x = 0; x <= W; x += 20) ground += `L${x} ${at(x).toFixed(1)}`;

  return (
    <>
      <defs>
        <linearGradient id="scenery-fade">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.07" stopColor="#fff" />
          <stop offset="0.93" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="scenery-mask" maskUnits="userSpaceOnUse" x={0} y={-20} width={W} height={220}>
          <path d={`${ground}L${W} ${at(W).toFixed(1)}V-20H0Z`} fill="url(#scenery-fade)" />
        </mask>
      </defs>
      <g mask="url(#scenery-mask)">
        <g className="scenery__clouds">
          {clouds.map((x, i) => (
            <path
              key={x}
              {...pen}
              d={CLOUD}
              stroke="#BDBDBD"
              fill="#fff"
              strokeWidth={1.3}
              transform={`translate(${x} ${(i % 2 ? 34 : 18) * scale}) scale(${(i % 2 ? 1.1 : 1.5) * scale})`}
            />
          ))}
        </g>
        <g className="scenery__far">
          <path {...pen} d={hill(72, 13, 88)} fill="#F2F7EE" stroke="#D5E2CB" strokeWidth={1.4} />
        </g>
        <g className="scenery__near">
          <path {...pen} d={hill(88, 10, 61)} fill="#E4F0DB" stroke="#BED2B1" strokeWidth={1.5} />
        </g>
      </g>
    </>
  );
}

/** 역이 count개 있는 기찻길. 자리가 세로로 길면 세로로 그린다. */
export function Railway({ count, active }: { count: number; active: number }) {
  return <PenLayer draw={(w, h) => (h > w ? drawDownRailway(h) : drawRailway(w, count, active))} />;
}

function drawDownRailway(H: number) {
  const random = seededRandom(5);
  const rail = (side: number) => {
    const n = Math.round(H / 14);
    return smooth(
      Array.from({ length: n + 1 }, (_, i) => {
        const y = (i * H) / n;
        return [downRailAt(y) + side + (random() - 0.5) * 0.8, y];
      }),
    );
  };
  let sleepers = "";
  for (let y = 4; y < H - 8; y += 15) {
    const tilt = (random() - 0.5) * 1.6;
    sleepers += `M${(downRailAt(y) - 12).toFixed(1)} ${y}l24 ${tilt.toFixed(1)}q2.5 0 2.5 3t-2.5 3l-24 ${(-tilt).toFixed(1)}q-2.5 0 -2.5 -3t2.5 -3Z`;
  }

  return (
    <>
      <path {...pen} d={sleepers} fill="#C99A6B" strokeWidth={1.4} />
      <path {...pen} d={rail(-8)} strokeWidth={1.7} />
      <path {...pen} d={rail(8)} strokeWidth={1.7} />
    </>
  );
}

/** 기차가 선 역 둘레의 팻말과 집은 기차에 가리므로 감춘다. */
function drawRailway(W: number, count: number, active: number) {
  const { scale, stop, at } = railGeometry(W, count);
  const small = scale < 0.8;
  const random = seededRandom(5);
  const gap = 5 * scale;

  const rail = (drop: number) => {
    const n = Math.round(W / 14);
    return smooth(
      Array.from({ length: n + 1 }, (_, i) => {
        const x = (i * W) / n;
        return [x, at(x) + drop + (random() - 0.5) * 0.8];
      }),
    );
  };
  let sleepers = "";
  for (let x = 2; x < W - 13; x += small ? 17 : 24) {
    sleepers += penBox(x, at(x) + gap, small ? 9 : 13, small ? 5 : 6, x, [2, 2, 2, 2], 0.5);
  }

  const props: { name: "house" | "tree" | "pawSign"; x: number; size: number; tint?: string }[] = [];
  for (let i = 0; i < count; i++) {
    props.push({ name: "pawSign", x: stop(i), size: 1, tint: SIGN_TINTS[i % SIGN_TINTS.length] });
  }
  // 역과 역 사이에 마을을 둔다
  for (let i = 0; i <= count; i++) {
    const middle = (W / count) * i;
    const tint = ROOF_TINTS[i % ROOF_TINTS.length];
    if (i === 0) props.push({ name: "tree", x: 16 * scale, size: 1 });
    else if (i === count) props.push({ name: "tree", x: W - 16 * scale, size: 1 });
    else if (small) props.push({ name: "house", x: middle, size: 0.9, tint });
    else {
      props.push({ name: "house", x: middle - 18, size: 1, tint });
      props.push({ name: "tree", x: middle + 16, size: i % 2 ? 1 : 1.15 });
    }
  }

  return (
    <>
      <Scenery W={W} scale={scale} at={at} />
      {props.map(({ name, x, size, tint }) => {
        const [w, h] = DRAWINGS[name].size.map((n) => n * scale * size);
        const hidden = Math.abs(x - stop(active)) < 80 * scale + w / 2;
        return (
          <g key={`${name}-${x}`} className="railway__prop" opacity={hidden ? 0 : 1}>
            <Doodle name={name} x={x - w / 2} y={at(x) - h + 1} width={w} height={h} tint={tint} line={small ? 1.4 : 1.8} />
          </g>
        );
      })}
      <path {...pen} d={sleepers} fill="#C99A6B" strokeWidth={small ? 1.4 : 1.7} />
      <path {...pen} d={rail(0)} strokeWidth={small ? 1.7 : 2.1} />
      <path {...pen} d={rail(gap)} strokeWidth={small ? 1.3 : 1.6} />
    </>
  );
}
