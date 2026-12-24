import { draw, Ease, type Face, type Letter, place, setLine, share, show, spring, type Stage } from "@cela/design/film";

export interface Say extends Face {
  align?: "center" | "left";
  at: number;
  baseline: number;
  fill?: string;
  out?: number;
  parent?: SVGGElement;
  text: string;
  x: number;
}

export interface Said {
  letters: Letter[];
  render: (now: number) => void;
}

const STAGGER = 0.018;
const LEAVE = 0.012;

let count = 0;

export const say = (
  stage: Stage,
  { align = "left", at, baseline, fill, out = Infinity, parent, text, x, ...face }: Say,
): Said => {
  const { size } = face;
  count += 1;
  const id = `${stage.uid}-say-${count}`;
  const clip = draw(stage.defs, "clipPath", { id });
  draw(clip, "rect", { height: size * 1.06, width: stage.width * 2, x: -stage.width / 2, y: baseline - size * 0.8 });
  const line = draw(parent ?? stage.front, "g", { "clip-path": `url(#${id})` });
  const set = setLine(line, text, { cx: 0, ...face });
  const shift = align === "center" ? x : x - (set[0]?.x ?? 0);
  const letters = set.map((letter) => ({ ...letter, cx: letter.cx + shift, x: letter.x + shift }));
  if (fill) for (const { node } of letters) node.setAttribute("fill", fill);

  const render = (now: number): void => {
    const isOn = now > at && now < out + 0.3 + LEAVE * letters.length;
    show(line, isOn ? 1 : 0);
    if (!isOn) return;
    for (const [index, { cx, node }] of letters.entries()) {
      const rise = spring(now - at - STAGGER * index, { damping: 0.86, hz: 2 });
      const leave = Ease.in(share(now, out + LEAVE * index, 0.28));
      place(node, { x: cx, y: baseline + size * (1.1 * (1 - rise) - 1.1 * leave) });
    }
  };
  return { letters, render };
};
