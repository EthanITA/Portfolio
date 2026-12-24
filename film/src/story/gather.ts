import { circle, Ease, type Ink, mix, type Point, share } from "@cela/design/film";

export interface Gather {
  from: { at: Point; size: number }[];
  bend?: number;
  goo?: number;
  start: number;
  stagger: number;
  time: number;
  to: Point;
}

export const gather = ({ bend = 0.16, from, goo = 40, start, stagger, time, to }: Gather) => {
  const farthest = Math.max(...from.map(({ at: [x, y] }) => Math.hypot(x - to[0], y - to[1])));
  const drops = from.map(({ at, size }) => {
    const far = Math.hypot(at[0] - to[0], at[1] - to[1]);
    const leave = start + stagger * (far / farthest);
    return { at, land: leave + time, leave, radius: size * 0.44 };
  });
  const radius = (now: number): number =>
    Math.sqrt(drops.reduce((mass, { land, radius: r }) => mass + r * r * Ease.out(share(now, land - 0.06, 0.2)), 0));

  const run = (now: number, inks: Ink[]): void => {
    for (const { at, land, leave, radius: size } of drops) {
      if (now < start || now >= land) continue;
      const flown = Ease.in(share(now, leave, land - leave));
      const [dx, dy] = [to[0] - at[0], to[1] - at[1]];
      const side = bend * Math.sin(flown * Math.PI);
      inks.push({
        angle: Math.atan2(dy, dx),
        goo,
        shape: circle(size * mix(1, 0.8, flown)),
        stretch: 1 + 0.4 * Math.sin(flown * Math.PI),
        x: mix(at[0], to[0], flown) - dy * side,
        y: mix(at[1], to[1], flown) + dx * side,
      });
    }
  };
  return { land: Math.max(...drops.map(({ land }) => land)), radius, run };
};
