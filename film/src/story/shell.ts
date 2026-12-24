import {
  blend,
  circle,
  draw,
  Ease,
  fromPath,
  type Ink,
  leap,
  mix,
  type Point,
  share,
  show,
  spring,
  type Stage,
} from "@cela/design/film";

import { BEAT } from "./beat";
import { gather, type Gather } from "./gather";
import { say } from "./say";
import { ASKED, TYPED } from "./typing";

const SIZE = 69;
const STEP = SIZE * 0.6;
const LEFT = 281;
const ROWS = [548, 660, 772];
const CARET = { height: 78, width: 38 };
const PANEL = { height: 800, radius: 42, width: 1668, x: 126, y: 402 };
const KEY = { depth: 9, height: 104, radius: 24, width: 262, x: 1480, y: 868 };
const COMMAND = "rm -r dist";

const spot = (row: number, column: number): Point => [
  LEFT + column * STEP + CARET.width / 2 + 4,
  (ROWS[row] ?? 0) - SIZE * 0.35,
];
export const LAST = spot(2, COMMAND.length);

export const shell = (stage: Stage, from: Gather["from"]): ((now: number, inks: Ink[]) => void) => {
  const panel = draw(stage.back, "g");
  draw(panel, "rect", { ...PANEL, fill: "var(--surface)", rx: PANEL.radius });
  const row = (index: number, text: string, fill = "var(--ink)", x = LEFT): SVGTextElement => {
    const node = draw(panel, "text", {
      fill,
      "font-family": "var(--font-mono)",
      "font-size": SIZE,
      x,
      y: ROWS[index] ?? 0,
    });
    node.style.whiteSpace = "pre";
    node.textContent = text;
    return node;
  };
  const prompts = [0, 2].map((index) => row(index, "~", "var(--ink-tertiary)", LEFT - 2 * STEP));
  const asked = row(0, "");
  const note = row(1, "caution · deletes files", "var(--caution)");
  const command = row(2, COMMAND);

  const key = draw(panel, "g");
  const base = draw(key, "rect", { fill: "var(--canvas)", height: KEY.height, rx: KEY.radius, width: KEY.width });
  const cap = draw(key, "g");
  draw(cap, "rect", { fill: "var(--surface-raised)", height: KEY.height, rx: KEY.radius, width: KEY.width });
  const glow = draw(cap, "rect", {
    fill: "none",
    height: KEY.height,
    rx: KEY.radius,
    stroke: "var(--ink)",
    "stroke-width": 3,
    width: KEY.width,
  });
  draw(cap, "path", {
    d: "M74 34v14a10 10 0 0 1-10 10H38m11-12L37 58l12 12",
    fill: "none",
    stroke: "var(--ink)",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": 4.5,
  });
  const name = draw(cap, "text", {
    fill: "var(--ink)",
    "font-family": "var(--font-sans)",
    "font-size": 42,
    "font-weight": 500,
    x: 102,
    y: 67,
  });
  name.textContent = "Enter";
  base.setAttribute("y", String(KEY.depth));

  const lines = [
    { at: BEAT.cursor - 0.1, out: BEAT.type - 0.1, text: "AI Shell" },
    { at: BEAT.type + 0.1, out: BEAT.staged - 0.25, text: "Say it in plain words." },
    { at: BEAT.staged, out: BEAT.burst, text: "It waits for your Enter." },
  ].map((line) => say(stage, { ...line, baseline: 262, size: 156, tracking: -0.045, x: 122 }));

  const home = spot(0, 0);
  const pool = gather({ from, start: BEAT.gather + 0.1, stagger: 0.32, time: 0.46, to: home });
  const block = fromPath(`M0 0H${CARET.width}V${CARET.height}H0Z`, {
    cx: CARET.width / 2,
    cy: CARET.height / 2,
    unit: 1,
  });
  const caret = draw(stage.front, "rect", { ...CARET, fill: "var(--ink)", rx: 4 });
  const skips = [
    { from: spot(0, ASKED.length), start: BEAT.enter + 0.08, to: spot(1, 0) },
    { from: spot(1, 0), start: BEAT.staged, to: LAST },
  ].map((way) => ({ run: leap({ ...way, radius: () => 27 }).run, start: way.start }));

  const caretAt = (now: number): Point => {
    if (now >= BEAT.staged) return LAST;
    if (now >= BEAT.enter + 0.08) return spot(1, 0);
    return spot(0, TYPED.filter((time) => time <= now).length);
  };

  const press = (now: number): number =>
    Math.max(
      ...[BEAT.enter, BEAT.burst].map(
        (at) => Ease.out(share(now, at - 0.07, 0.07)) * (1 - share(now, at + 0.06, 0.12)),
      ),
    );

  return (now, inks) => {
    for (const { render } of lines) render(now);
    const risen = spring(now - BEAT.gather - 0.45, { damping: 0.9, hz: 1.5 });
    const fallen = Ease.in(share(now, BEAT.burst + 0.05, 0.42));
    show(panel, risen > 0 && fallen < 1 ? 1 : 0);
    panel.setAttribute("transform", `translate(0 ${720 * (1 - risen) + 760 * fallen})`);

    asked.textContent = ASKED.slice(0, TYPED.filter((time) => time <= now).length);
    show(note, now > BEAT.staged ? 1 : 0);
    for (const node of [command, prompts[1]]) if (node) show(node, now > BEAT.staged ? 1 : 0);
    const waits = share(now, BEAT.staged + 0.3, 0.3) * (1 - share(now, BEAT.burst - 0.1, 0.1));
    const down = KEY.depth * press(now);
    const shown = spring(now - BEAT.cursor - 0.5, { damping: 0.7, hz: 2 });
    key.setAttribute("transform", `translate(${KEY.x} ${KEY.y + 260 * (1 - shown)})`);
    cap.setAttribute("transform", `translate(0 ${down})`);
    show(glow, waits * (0.5 - 0.5 * Math.cos((now - BEAT.staged) * Math.PI * 2)));

    pool.run(now, inks);
    const formed = spring(now - BEAT.cursor, { damping: 0.6, hz: 2.4 });
    const isDrop = now < BEAT.cursor + 0.34;
    if (now > BEAT.gather && isDrop) {
      const round = circle(mix(Math.max(1, pool.radius(now)), 27, Ease.inOut(share(now, BEAT.cursor - 0.1, 0.2))));
      const [x, y] = home;
      if (pool.radius(now) > 4) inks.push({ goo: 40, shape: blend(round, block, Math.min(1.1, formed)), x, y });
    }
    const skip = skips.find(({ start }) => now >= start && now < start + 0.32);
    skip?.run(now, inks);

    const [x, y] = caretAt(now);
    const isIdle = now > BEAT.staged + 0.5;
    const isLit = !isIdle || (now - BEAT.staged) % 1 > 0.4;
    show(caret, !isDrop && !skip && isLit && now < BEAT.burst ? 1 : 0);
    caret.setAttribute("x", String(x - CARET.width / 2));
    caret.setAttribute("y", String(y - CARET.height / 2));
  };
};
