"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import drawings from "./drawings.json";
import { INK, outline, penBox, seededRandom, smooth, stretch } from "./pen";

interface Mark {
  d: string;
  fill?: string;
  width?: number;
  line?: boolean;
}

export type DoodleName = keyof typeof drawings;
const DRAWINGS = drawings as unknown as Record<DoodleName, { size: [number, number]; marks: Mark[] }>;

const pen = { stroke: INK, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

/* ── 그림 하나 ── */
interface DoodleProps {
  name: DoodleName;
  /** 그림을 이 크기 안에 비율대로 맞춘다 */
  width: number;
  height?: number;
  line?: number;
  x?: number;
  y?: number;
  className?: string;
}

export function Doodle({ name, width, height = width, line = 1.6, x, y, className }: DoodleProps) {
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
        <path
          key={i}
          {...pen}
          d={mark.d}
          fill={mark.fill ?? "none"}
          stroke={mark.line === false ? "none" : INK}
          strokeWidth={mark.width ?? line}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/* ── 부모 요소 크기에 맞춰 그리는 층 ── */
function PenLayer({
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

/* ── 경력 옆으로 지나가는 기찻길 ── */
/** 기찻길의 치수. 기차를 움직이는 쪽과 그리는 쪽이 같이 쓴다. */
export function railGeometry(width: number, height: number, count: number) {
  const small = width < 90;
  const row = height / count;
  const scale = small ? 0.66 : 0.95;
  const swing = small ? 6 : 13;
  return {
    small,
    gauge: small ? 7 : 10,
    trainW: 64 * scale,
    trainH: 74 * scale,
    /** 역이 있는 높이 */
    stops: Array.from({ length: count }, (_, i) => row * (i + 0.5)),
    /** 높이 y에서 기찻길 한가운데의 x */
    at: (y: number) => width / 2 + swing * Math.sin((y / (row * 2.3)) * 2 * Math.PI),
  };
}

/** 역이 count개 있는 기찻길. 첫 역에서 마지막 역까지 잇는다. */
export function Railway({ count }: { count: number }) {
  return <PenLayer draw={(w, h) => drawRailway(w, h, count)} />;
}

function drawRailway(W: number, H: number, count: number) {
  const { small, gauge, at, stops } = railGeometry(W, H, count);
  const { loop } = DRAWINGS;
  const dot = 2 * gauge + 8;
  const start = stops[0];
  const end = stops[count - 1];
  const random = seededRandom(5);
  const jitter = (a: number) => (random() - 0.5) * 2 * a;
  const normal = (y: number) => {
    const slope = (at(y + 1) - at(y - 1)) / 2;
    const length = Math.hypot(1, slope);
    return [1 / length, -slope / length];
  };

  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (let y = start; y <= end; y += 9) {
    const [a, b] = normal(y);
    left.push([at(y) - a * gauge + jitter(0.45), y - b * gauge]);
    right.push([at(y) + a * gauge + jitter(0.45), y + b * gauge]);
  }
  if (left.length < 2) return null;

  let ties = "";
  const reach = gauge + (small ? 4 : 6);
  for (let y = start + 9; y < end - 3; y += small ? 11 : 14) {
    const [a, b] = normal(y);
    const tilt = jitter(1.2);
    ties += `M${(at(y) - a * reach).toFixed(1)} ${(y - b * reach + tilt).toFixed(1)}L${(at(y) + a * reach).toFixed(1)} ${(y + b * reach - tilt).toFixed(1)}`;
  }
  return (
    <>
      <path {...pen} d={ties} strokeWidth={small ? 1.4 : 1.7} />
      {[smooth(left), smooth(right)].map((d, i) => (
        <g key={i}>
          <path {...pen} d={d} stroke="#fff" strokeWidth={small ? 4.4 : 5.6} />
          <path {...pen} d={d} strokeWidth={small ? 1.5 : 1.8} />
        </g>
      ))}
      {stops.map((y) => (
        <path
          key={y}
          {...pen}
          d={stretch(loop.marks[0].d, dot / loop.size[0], dot / loop.size[1])}
          transform={`translate(${at(y) - dot / 2} ${y - dot / 2})`}
          fill="#fff"
          strokeWidth={small ? 1.5 : 1.8}
        />
      ))}
    </>
  );
}
