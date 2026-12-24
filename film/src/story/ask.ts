import {
  circle,
  clamp,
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

import { BEAT } from "./beat";
import { say } from "./say";

const BUTTON = { height: 92, radius: 22, width: 220, x: 1480, y: 758 };
const POINTER = "M0 0V17.4L4 13.7L6.8 20.2L9.6 19L6.9 12.7H12.4Z";

export const ASK: Point = [BUTTON.x, BUTTON.y];

export const ask = (stage: Stage): ((now: number, inks: Ink[]) => void) => {
  const center = { align: "center", tracking: -0.035 } as const;
  const out = BEAT.ask - 0.2;
  const lines = [
    say(stage, {
      at: BEAT.split + 0.5,
      baseline: 976,
      out,
      size: 88,
      text: "A lead splits the work.",
      tracking: -0.035,
      x: 230,
    }),
    say(stage, {
      at: BEAT.build,
      baseline: 976,
      out: out + 0.06,
      size: 88,
      text: "A team builds it.",
      tracking: -0.035,
      x: 1110,
    }),
    say(stage, {
      ...center,
      at: BEAT.ask + 0.25,
      baseline: 976,
      out: BEAT.gather - 0.1,
      size: 88,
      text: "You say when it ships.",
      x: 960,
    }),
    say(stage, {
      ...center,
      at: BEAT.ask + 0.3,
      baseline: 672,
      out: BEAT.ship + 0.12,
      size: 44,
      text: "Ship the new index?",
      tracking: -0.02,
      x: BUTTON.x,
    }),
  ];
  const button = draw(stage.front, "rect", { fill: "var(--invert)" });
  const label = say(stage, {
    align: "center",
    at: BEAT.ask + 0.6,
    baseline: BUTTON.y + 14,
    fill: "var(--on-invert)",
    out: BEAT.ship + 0.08,
    size: 42,
    text: "Ship it",
    tracking: -0.02,
    x: BUTTON.x,
  });
  const pointer = draw(stage.front, "path", {
    d: POINTER,
    fill: "var(--ink)",
    stroke: "var(--canvas)",
    "stroke-linejoin": "round",
    "stroke-width": 1.4,
  });

  return (now, inks) => {
    for (const { render } of [...lines, label]) render(now);
    const open = spring(now - BEAT.ask - 0.42, { damping: 0.62, hz: 2.4 });
    const pressed = 1 - 0.07 * Ease.out(share(now, BEAT.ship - 0.06, 0.08)) * (1 - share(now, BEAT.ship + 0.04, 0.1));
    const shut = Ease.inOut(share(now, BEAT.ship + 0.12, 0.34));
    const [width, height] = [
      mix(BUTTON.width, 64, shut) * open * pressed,
      mix(BUTTON.height, 64, shut) * open * pressed,
    ];
    show(button, open > 0.02 && shut < 1 ? 1 : 0);
    button.setAttribute("width", String(Math.max(0, width)));
    button.setAttribute("height", String(Math.max(0, height)));
    button.setAttribute("rx", String(mix(BUTTON.radius, 32, shut)));
    button.setAttribute("x", String(BUTTON.x - width / 2));
    button.setAttribute("y", String(BUTTON.y - height / 2));
    if (shut >= 1 && now < BEAT.gather + 0.12) inks.push({ goo: 24, shape: circle(32), x: BUTTON.x, y: BUTTON.y });

    const come = Ease.inOut(share(now, BEAT.ship - 1.2, 0.8));
    const go = Ease.in(share(now, BEAT.ship + 0.35, 0.4));
    show(pointer, now > BEAT.ship - 1.2 && go < 1 ? 1 : 0);
    const click = clamp(1 - Math.abs(now - BEAT.ship) / 0.09);
    place(pointer, {
      scale: 3.4 * (1 - 0.12 * click),
      x: mix(1840, BUTTON.x + 44, come) + 380 * go,
      y: mix(1130, BUTTON.y + 10, come) + 360 * go,
    });
  };
};
