/** 손으로 그은 듯한 펜 선을 만드는 함수들. 모두 SVG path 문자열을 돌려준다. */

export const INK = "#171717";

type Point = [x: number, y: number];
/** 세 번째 값은 모서리를 둥글리는 길이 */
type Corner = [x: number, y: number, radius: number];

const mix = (a: readonly number[], b: readonly number[], t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

/** 같은 seed면 항상 같은 떨림이 나온다. 다시 그릴 때 선이 흔들리지 않는다. */
export function seededRandom(seed: number) {
  let s = (seed * 7919) | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function smooth(points: Point[]) {
  const p = [points[0], ...points, points[points.length - 1]];
  let d = `M${points[0].map((n) => n.toFixed(1))}`;
  for (let i = 1; i < p.length - 2; i++) {
    d += `C${[
      p[i][0] + (p[i + 1][0] - p[i - 1][0]) / 6,
      p[i][1] + (p[i + 1][1] - p[i - 1][1]) / 6,
      p[i + 1][0] - (p[i + 2][0] - p[i][0]) / 6,
      p[i + 1][1] - (p[i + 2][1] - p[i][1]) / 6,
      ...p[i + 1],
    ].map((n) => n.toFixed(1))}`;
  }
  return d;
}

export function outline(corners: Corner[], seed: number, wobble: number) {
  const points: Point[] = [];
  const edge = (a: Corner, b: Corner) =>
    mix(a, b, Math.min(a[2] / Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.01), 0.5));
  const add = (a: Point, b: Point, via?: Corner) => {
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12));
    for (let i = 0; i < n; i++) {
      const t = i / n;
      points.push(via ? mix(mix(a, via, t), mix(via, b, t), t) : mix(a, b, t));
    }
  };
  corners.forEach((here, i) => {
    const next = corners[(i + 1) % corners.length];
    const after = corners[(i + 2) % corners.length];
    add(edge(here, next), edge(next, here));
    add(edge(next, here), edge(next, after), next);
  });

  const n = points.length;
  const random = seededRandom(seed);
  let bumps = points.map(() => (random() * 2 - 1) * wobble);
  for (let k = 0; k < 2; k++) {
    bumps = bumps.map((_, i) => (bumps[(i + n - 1) % n] + 2 * bumps[i] + bumps[(i + 1) % n]) / 4);
  }
  const line = points.map((p, i): Point => {
    const a = points[(i + n - 1) % n];
    const c = points[(i + 1) % n];
    const u = bumps[i] / Math.max(Math.hypot(c[0] - a[0], c[1] - a[1]), 0.01);
    return [p[0] - (c[1] - a[1]) * u, p[1] + (c[0] - a[0]) * u];
  });
  // 펜을 떼는 자리가 처음 자리를 살짝 지나친다
  const tail = mix(line[0], line[1], 0.9);
  return smooth([...line, line[0], [tail[0], tail[1] - 1.6]]);
}

export function penBox(
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
  radii: [number, number, number, number] = [6, 7, 6, 8],
  wobble = 1.7,
) {
  return outline(
    [
      [x, y, radii[0]],
      [x + w, y, radii[1]],
      [x + w, y + h, radii[2]],
      [x, y + h, radii[3]],
    ],
    seed,
    wobble,
  );
}

/** path의 좌표를 원하는 크기로 늘린다. 선 굵기는 그대로 둔다. */
export function stretch(d: string, sx: number, sy: number) {
  let i = 0;
  return d.replace(/-?\d+(?:\.\d+)?/g, (n) => (Number(n) * (i++ % 2 ? sy : sx)).toFixed(1));
}
