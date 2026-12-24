import {
  circle,
  draw,
  Ease,
  type Ink,
  mix,
  openStage,
  place,
  ring,
  share,
  show,
  spring,
  type Stage,
} from "@cela/design/film";

import { BEAT } from "./beat";
import { say } from "./say";
import { POOL } from "./work";

const SIZE = 300;
const BASELINE = 604;

export const finale = (stage: Stage, paper: HTMLElement, radius: (now: number) => number) => {
  const flood = draw(stage.front, "circle", { cx: POOL[0], fill: "var(--ink)" });
  const page = openStage(paper);
  const address = say(page, {
    align: "center",
    at: BEAT.flood + 0.3,
    baseline: BASELINE,
    size: SIZE,
    text: "madong.me",
    tracking: -0.05,
    x: 960,
  });
  const name = say(page, {
    align: "center",
    at: BEAT.name,
    baseline: 800,
    size: 58,
    text: "Marco Dong",
    tracking: -0.02,
    weight: 400,
    x: 960,
  });
  const dot = address.letters.find(({ glyph }) => glyph === ".");
  const size = SIZE * 0.078;
  const [x, y] = [dot?.cx ?? 0, BASELINE - size];
  const far = Math.hypot(POOL[0], stage.height - POOL[1]) + 40;

  return (now: number, inks: Ink[]): void => {
    const full = radius(now);
    const crouch = Ease.inOut(share(now, BEAT.flood - 0.1, 0.12));
    const open = Ease.in(share(now, BEAT.flood + 0.02, 0.4));
    if (now > BEAT.pool && now < BEAT.flood && full > 1)
      inks.push({ goo: 40, shape: circle(full), stretch: 1 - 0.1 * crouch, x: POOL[0], y: POOL[1] });
    show(flood, now >= BEAT.flood ? 1 : 0);
    flood.setAttribute("r", String(mix(full * (1 - 0.08 * crouch), far, open)));
    flood.setAttribute("cy", String(POOL[1]));

    address.render(now);
    name.render(now);
    const hit = now - BEAT.land;
    for (const letter of address.letters) {
      if (letter === dot) show(letter.node, 0);
      else if (hit > 0) {
        const away = Math.abs(letter.cx - x);
        const push = 26 * Math.exp(-away / 420) * ring(hit - away / 5200, { decay: 6, hz: 2.6 });
        place(letter.node, { x: letter.cx, y: BASELINE + push });
      }
    }

    const fallen = share(now, BEAT.land - 0.36, 0.36);
    const drops: Ink[] = [];
    if (fallen > 0) {
      const top = mix(-80, y, fallen ** 2);
      const flat = hit > 0 ? 0.42 * Math.exp(-7 * hit) * Math.cos(2 * Math.PI * 2.7 * hit) : 0;
      const grown = spring(hit + 0.36, { damping: 1, hz: 4 });
      drops.push({
        angle: Math.PI / 2,
        goo: 20,
        shape: circle(size * grown),
        stretch: hit > 0 ? 1 - flat * 0.6 : 1.24,
        x,
        y: top + size * Math.max(0, flat) * 0.4,
      });
      if (hit < 0) drops.push({ from: [x, top - 250 * fallen, 1.5], to: [x, top, size * 0.86] });
    }
    page.pool(drops);
  };
};
