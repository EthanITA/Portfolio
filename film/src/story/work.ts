import {
  circle,
  draw,
  Ease,
  type Ink,
  mix,
  place,
  type Point,
  share,
  show,
  spring,
  type Stage,
} from "@cela/design/film";
import { staticFile } from "remotion";

import { BEAT } from "./beat";
import { gather } from "./gather";
import { type Job, jobs } from "./jobs";
import { say } from "./say";
import { LAST } from "./shell";

const SCALE = 4.2;
const ORIGIN: Point = [1010, 120];
const STAGGER = 0.0018;
const TRAVEL = 0.68;

export const POOL: Point = [960, 500];

const spotIn = ({ picture }: Job, index: number): Point => {
  const { x = 0, y = 0 } = picture.drops[index] ?? {};
  return [ORIGIN[0] + x * SCALE, ORIGIN[1] + y * SCALE];
};

const caption = (stage: Stage, { at, logo, name, says, under }: Job, out: number): ((now: number) => void) => {
  const mark = draw(stage.front, "image", { height: 124, href: staticFile(logo), width: 124, x: -62, y: -62 });
  const last = 536 + 118 * (says.length - 1);
  const lines = [
    say(stage, { at: at + 0.06, baseline: 318, out, size: 56, text: name, tracking: -0.025, x: 284 }),
    ...says.map((text, index) =>
      say(stage, {
        at: at + 0.1 + 0.08 * index,
        baseline: 536 + 118 * index,
        out: out + 0.02,
        size: 108,
        text,
        tracking: -0.045,
        x: 123,
      }),
    ),
    say(stage, {
      at: at + 0.3,
      baseline: last + 92,
      fill: "var(--ink-secondary)",
      out: out + 0.04,
      size: 52,
      text: under,
      tracking: -0.02,
      weight: 400,
      x: 128,
    }),
  ];
  return (now) => {
    for (const { render } of lines) render(now);
    const grown = spring(now - at, { damping: 0.6, hz: 2.4 }) * (1 - Ease.in(share(now, out, 0.22)));
    place(mark, { scale: Math.max(0.001, grown), x: 188, y: 300 });
  };
};

export const work = (stage: Stage): { pool: ReturnType<typeof gather>; render: (now: number, inks: Ink[]) => void } => {
  const captions = jobs.map((job, index) => caption(stage, job, (jobs[index + 1]?.at ?? BEAT.pool) - 0.24));
  const sheet = draw(stage.front, "g", { fill: "var(--ink)" });
  const drops = Array.from({ length: 120 }, () => draw(sheet, "circle", { r: 1 }));
  const starts = jobs.map(({ at }, index) => (index ? at - 0.1 : BEAT.burst));

  const last = jobs.at(-1);
  const pool = gather({
    bend: 0.3,
    from: drops.map((_, index) => ({
      at: last ? spotIn(last, index) : POOL,
      size: ((last?.picture.radius ?? 0) * SCALE) / 0.44,
    })),
    goo: 30,
    start: BEAT.pool,
    stagger: 0.18,
    time: 0.3,
    to: POOL,
  });

  const put = (index: number, now: number): { at: Point; radius: number } => {
    const step = starts.findLastIndex((start) => now >= start);
    const [job, before] = [jobs[step], jobs[step - 1]];
    if (!job) return { at: LAST, radius: 0 };
    const gone = Ease.out(share(now, (starts[step] ?? 0) + STAGGER * index, TRAVEL));
    const [from, to] = [before ? spotIn(before, index) : LAST, spotIn(job, index)];
    const swirl = (before ? 0.14 : 0.1 * ((index % 7) - 3)) * Math.sin(gone * Math.PI);
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    return {
      at: [mix(from[0], to[0], gone) - dy * swirl, mix(from[1], to[1], gone) + dx * swirl],
      radius: mix(before?.picture.radius ?? 2.4, job.picture.radius, gone) * SCALE,
    };
  };

  const render = (now: number, inks: Ink[]): void => {
    for (const draws of captions) draws(now);
    const isOut = now >= BEAT.burst && now < BEAT.pool;
    show(sheet, isOut ? 1 : 0);
    if (isOut) {
      const burst = share(now, BEAT.burst, 0.34);
      for (const [index, drop] of drops.entries()) {
        const { at, radius } = put(index, now);
        place(drop, { scale: radius, x: at[0], y: at[1] });
        if (burst < 1) inks.push({ goo: 34 * (1 - burst) + 1, shape: circle(radius), x: at[0], y: at[1] });
      }
      if (burst < 1) inks.push({ goo: 34, shape: circle(58 * (1 - Ease.in(burst)) + 1), x: LAST[0], y: LAST[1] });
    }
    pool.run(now, inks);
  };
  return { pool, render };
};
