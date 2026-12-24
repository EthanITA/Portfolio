export interface Spot {
  x: number;
  y: number;
}

export interface Picture {
  drops: Spot[];
  radius: number;
}

interface Arc {
  at: Spot;
  from?: number;
  radius: number;
  to?: number;
}

const STEP = 6;

const arc = ({ at, from = 0, radius, to = 360 }: Arc): Spot[] => {
  const steps = Math.ceil(Math.abs(to - from) / STEP);
  return Array.from({ length: steps + 1 }, (_, step) => {
    const angle = ((from + ((to - from) * step) / steps) * Math.PI) / 180;
    return { x: at.x + radius * Math.cos(angle), y: at.y + radius * Math.sin(angle) };
  });
};

type Point = [number, number];

const line = (...points: Point[]): Spot[] => points.map(([x, y]) => ({ x, y }));

const CURVE_STEPS = 16;

const curve = (from: Point, ...legs: [Point, Point, Point][]): Spot[] => {
  const starts = [from, ...legs.map(([, , to]) => to)];
  const bends = legs.flatMap(([one, two, to], leg) => {
    const start = starts[leg] ?? from;
    return Array.from({ length: CURVE_STEPS }, (_, step): Point => {
      const share = (step + 1) / CURVE_STEPS;
      const rest = 1 - share;
      const at = (axis: 0 | 1): number =>
        rest ** 3 * start[axis] +
        3 * rest ** 2 * share * one[axis] +
        3 * rest * share ** 2 * two[axis] +
        share ** 3 * to[axis];
      return [at(0), at(1)];
    });
  });
  return line(from, ...bends);
};

// Sets the drops down at even distances; a closed line leaves out its last one, which would land on the first.
const along = (path: Spot[], count: number, gaps = count - 1): Spot[] => {
  const legs = path.slice(1).map((to, index) => {
    const from = path[index] ?? to;
    return { from, length: Math.hypot(to.x - from.x, to.y - from.y), to };
  });
  const gap = legs.reduce((sum, { length }) => sum + length, 0) / gaps;
  const drops: Spot[] = [];
  let walked = 0;
  for (const { from, length, to } of legs) {
    while (drops.length < count && drops.length * gap <= walked + length + 0.001) {
      const share = length ? (drops.length * gap - walked) / length : 0;
      drops.push({ x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share });
    }
    walked += length;
  }
  return drops;
};

const ring = (at: Spot, radius: number, count: number): Spot[] => along(arc({ at, radius }), count, count);

const box = ([left, top]: Point, [right, bottom]: Point, count: number): Spot[] =>
  along(line([left, top], [right, top], [right, bottom], [left, bottom], [left, top]), count, count);

const people: Picture = {
  drops: Array.from({ length: 120 }, (_, index) => ({ x: 20 + (index % 12) * 14.5, y: 34 + Math.floor(index / 12) * 14.5 })),
  radius: 4.6,
};

const chart: Picture = {
  drops: [
    ...ring({ x: 100, y: 100 }, 72, 64),
    ...along(line([8, 170], [82, 84], [118, 112], [192, 34]), 40),
    ...ring({ x: 82, y: 84 }, 7, 8),
    ...ring({ x: 118, y: 112 }, 7, 8),
  ],
  radius: 3.5,
};

const percent: Picture = {
  drops: [
    ...ring({ x: 56, y: 58 }, 27, 36),
    ...ring({ x: 144, y: 142 }, 27, 36),
    ...along(line([150, 34], [50, 166]), 48),
  ],
  radius: 3.5,
};

const bubble: Picture = {
  drops: [
    ...along(
      [
        ...arc({ at: { x: 46, y: 54 }, from: 180, radius: 24, to: 270 }),
        ...arc({ at: { x: 154, y: 54 }, from: 270, radius: 24 }),
        ...arc({ at: { x: 154, y: 118 }, radius: 24, to: 90 }),
        ...line([92, 142], [58, 172], [58, 142]),
        ...arc({ at: { x: 46, y: 118 }, from: 90, radius: 24, to: 180 }),
        ...line([22, 54]),
      ],
      90,
      90,
    ),
    ...[62, 100, 138].flatMap((x) => ring({ x, y: 87 }, 7, 10)),
  ],
  radius: 3.4,
};

const voice: Picture = {
  drops: [4, 8, 13, 18, 10, 16, 20, 13, 9, 6, 3].flatMap((count, column) =>
    Array.from({ length: count }, (_, index) => ({ x: 20 + column * 16, y: 100 + (index - (count - 1) / 2) * 8.2 })),
  ),
  radius: 3.4,
};

const robot: Picture = {
  drops: [
    ...along(line([100, 6], [100, 18]), 3),
    ...box([64, 26], [136, 76], 36),
    ...[84, 116].flatMap((x) => ring({ x, y: 50 }, 5, 6)),
    ...box([70, 90], [130, 148], 34),
    ...line([100, 119]),
    ...along(line([56, 94], [38, 116], [46, 142]), 9),
    ...along(line([144, 94], [162, 116], [154, 142]), 9),
    ...along(line([84, 160], [84, 192], [70, 192]), 8),
    ...along(line([116, 160], [116, 192], [130, 192]), 8),
  ],
  radius: 3.4,
};

const kana: Picture = {
  drops: [
    ...along(curve([38, 54], [[66, 60], [110, 54], [146, 42]]), 20),
    ...along(curve([88, 18], [[78, 60], [74, 120], [92, 172]]), 27),
    ...along(
      curve(
        [126, 76],
        [[116, 112], [86, 158], [54, 164]],
        [[26, 166], [28, 128], [62, 106]],
        [[100, 82], [168, 86], [168, 130]],
        [[168, 164], [138, 180], [112, 184]],
      ),
      73,
    ),
  ],
  radius: 3.4,
};

export const Picture = { bubble, chart, kana, people, percent, robot, voice };
