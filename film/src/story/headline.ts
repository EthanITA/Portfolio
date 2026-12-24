import { circle, draw, Ease, type Ink, mix, type Point, share, spring, type Stage } from "@cela/design/film";

import { BEAT } from "./beat";
import { say } from "./say";

const SIZE = 276;
const TRACKING = -0.05;
const LINES = [
  { at: BEAT.headline, baseline: 378, text: "I build AI" },
  { at: BEAT.headline + 0.4, baseline: 643, text: "products" },
  { at: BEAT.headline + 0.8, baseline: 908, text: "end to end" },
];

export interface Headline {
  render: (now: number, inks: Ink[]) => void;
}

export const headline = (stage: Stage, rest: Point): Headline => {
  const words = draw(stage.front, "g");
  const thread = draw(stage.back, "path", { stroke: "var(--line-strong)", "stroke-width": 3 });
  const lines = LINES.map((line) => say(stage, { ...line, parent: words, size: SIZE, tracking: TRACKING, x: 118 }));
  const end = lines.at(-1)?.letters.at(-1);
  const radius = SIZE * 0.075;
  const stop: Point = [(end?.x ?? 0) + (end?.width ?? 0) + SIZE * 0.02 + radius, 908 - radius];

  const pan = (now: number): number => stage.height * Ease.inOut(share(now, BEAT.fall + 0.1, 0.95));
  const spot = (now: number): Point => {
    const fallen = Ease.inOut(share(now, BEAT.fall, 1));
    return [mix(stop[0], rest[0], fallen), mix(stop[1], rest[1] + stage.height, fallen)];
  };

  const render = (now: number, inks: Ink[]): void => {
    const lifted = pan(now);
    words.setAttribute("transform", `translate(0 ${-lifted})`);
    for (const { render: draws } of lines) draws(lifted < stage.height ? now : Infinity);

    const [x, y] = spot(now);
    const retreat = Ease.in(share(now, BEAT.climb - 0.1, 0.35));
    const [top, foot] = [Math.max(-20, stop[1] - lifted), mix(y - lifted, -20, retreat)];
    thread.setAttribute("d", now > BEAT.fall && foot > top ? `M${x} ${top}V${foot}` : "");

    if (now < BEAT.stop || now > BEAT.wake + 0.6) return;
    const speed = (spot(now + 0.01)[1] - spot(now - 0.01)[1]) / 0.02;
    const swell = spring(now - BEAT.stop, { damping: 0.5, hz: 2.2 });
    const crouch = Ease.inOut(share(now, BEAT.fall - 0.3, 0.26)) * (1 - share(now, BEAT.fall, 0.08));
    const tail = Math.min(460, speed * 0.17);
    inks.push({
      angle: Math.PI / 2,
      goo: 30,
      shape: circle(radius * swell * (1 + 0.5 * share(now, BEAT.fall, 0.5))),
      stretch: 1 + Math.min(0.35, speed / 6000) - 0.26 * crouch,
      x,
      y: y - lifted + crouch * 4,
    });
    if (tail > radius) inks.push({ from: [x, y - lifted - tail, 1.5], to: [x, y - lifted, radius * 0.9] });
  };
  return { render };
};
