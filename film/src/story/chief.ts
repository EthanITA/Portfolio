import {
  actor,
  blend,
  blink,
  CHIEF,
  circle,
  clamp,
  Ease,
  glance,
  type Ink,
  mix,
  type Point,
  scaled,
  share,
  spring,
  type Stage,
} from "@cela/design/film";

import { BEAT } from "./beat";
import { say } from "./say";

export const REST: Point = [1360, 540];
export const SEAT = { size: 190, x: 960, y: 172 };

const SIZE = 450;
const ROUND = (SIZE / 32) * 15;
const BEADS = [0, 0.14, 0.28];

export const chief = (stage: Stage): ((now: number, inks: Ink[]) => void) => {
  const face = actor(stage.cast, CHIEF);
  const out = BEAT.climb - 0.25;
  const lines = [
    say(stage, { at: BEAT.sidecar, baseline: 512, out, size: 200, text: "Sidecar", tracking: -0.045, x: 126 }),
    ...["Many Claude Code agents.", "One Mac app."].map((text, index) =>
      say(stage, {
        at: BEAT.sidecar + 0.5 * (index + 1),
        baseline: 626 + 74 * index,
        fill: "var(--ink-secondary)",
        out: out + 0.04,
        size: 56,
        text,
        tracking: -0.02,
        weight: 400,
        x: 130,
      }),
    ),
  ];

  const formed = (now: number): number => spring(now - BEAT.wake - 0.12, { damping: 0.5, hz: 2 });
  const sizeAt = (now: number): number => mix(66, SIZE, spring(now - BEAT.wake, { damping: 0.56, hz: 1.7 }));

  const feed = (now: number, inks: Ink[]): void => {
    const [x, y] = REST;
    for (const bead of BEADS) {
      const fallen = share(now, BEAT.wake - 0.42 + bead, 0.42);
      if (fallen <= 0 || fallen >= 1) continue;
      inks.push({
        angle: Math.PI / 2,
        goo: 44,
        shape: circle(30),
        stretch: 1.3,
        x,
        y: mix(-60, y - ROUND * 0.5, Ease.in(fallen)),
      });
    }
    if (now > BEAT.wake && now < BEAT.wake + 0.6)
      inks.push({ goo: 60, shape: scaled(blend(circle(15), face.silhouette, formed(now)), sizeAt(now) / 32), x, y });
  };

  return (now, inks) => {
    for (const line of lines) line.render(now);
    feed(now, inks);
    const flight = spring(now - BEAT.climb, { damping: 0.8, hz: 1.7 });
    const crouch = Ease.inOut(share(now, BEAT.climb - 0.24, 0.24)) * (1 - share(now, BEAT.climb, 0.1));
    const speed = clamp((now - BEAT.climb) * 5) * (1 - flight);
    const asleep = share(now, BEAT.gather, 0.16);
    const melted = Ease.inOut(share(now, BEAT.gather + 0.04, 0.2));
    face.act({
      form: formed(now) * (1 - melted),
      open: spring(now - BEAT.wake - 0.3, { damping: 0.55, hz: 2.8 }) * (1 - asleep),
      opacity: now > BEAT.wake + 0.12 && now < BEAT.gather + 0.26 ? 1 : 0,
      pose: {
        ...glance(
          [
            [0, 0, 0],
            [BEAT.wake + 0.4, 0, -6],
            [BEAT.sidecar + 0.1, -26, 0],
            [BEAT.sidecar + 0.6, -25, -13],
            [BEAT.sidecar + 1.5, 0, 2],
            [BEAT.climb - 0.2, 0, 24],
            [BEAT.split, -28, -20],
            [BEAT.split + 0.5, 28, -20],
            [BEAT.build, -24, -22],
            [BEAT.build + 0.6, 0, -22],
            [BEAT.ask + 0.15, 32, -16],
            [BEAT.ship + 0.2, 0, 0],
          ],
          now,
        ),
        lid: Math.min(...[1.75, 2.3, 4.1, 5.8].map((after) => blink(now, BEAT.wake + after))),
        squash: 0.2 * speed - 0.16 * crouch,
      },
      size: mix(sizeAt(now), SEAT.size, flight),
      x: mix(REST[0], SEAT.x, flight),
      y: mix(REST[1], SEAT.y, flight),
    });
  };
};
