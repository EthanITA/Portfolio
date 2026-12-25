import {
  type Actor,
  actor,
  blink,
  circle,
  draw,
  Ease,
  type Glance,
  glance,
  hop,
  type Ink,
  mix,
  place,
  type Point,
  pour,
  type Route,
  route,
  share,
  show,
  spring,
  type Stage,
  waking,
  type Who,
} from "@cela/design/film";

import { Cast } from "../../../app/utils/site/cast";
import { BEAT } from "./beat";
import { SEAT } from "./chief";

interface Mate {
  actor: Actor;
  at: Point;
  isAsking?: boolean;
  label?: SVGTextElement;
  land: number;
  size: number;
}

// A padlock can be seen through, so its string is tied to the top of it and not to its middle.
const LEADS = [
  { lead: Cast.lachlan, members: [Cast.odin, Cast.esme], tie: 364, x: 440 },
  { lead: Cast.bill, members: [Cast.mo, Cast.rui], tie: 446, x: 960 },
  { lead: Cast.wren, members: [], tie: 446, x: 1480 },
];
const LEAD = { bar: 316, size: 150, y: 446 };
const MEMBER = { bar: 632, gap: 260, size: 108, y: 742 };
const FOOT = 604;

const working = (from: number, seed: number): Glance[] =>
  Array.from({ length: 5 }, (_, loop) => from + seed + loop * 1.6).flatMap((at): Glance[] => [
    [at, -24, -17],
    [at + 0.35, -12, -13],
    [at + 0.55, 0, -13],
    [at + 0.75, 12, -13],
    [at + 0.95, 24, -13],
  ]);

export interface Team {
  mates: { at: Point; size: number }[];
  render: (now: number, inks: Ink[]) => void;
}

export const team = (stage: Stage): Team => {
  const chart = draw(stage.back, "g", { fill: "none", stroke: "var(--line-strong)", "stroke-width": 2.5 });
  const wires: ((now: number, left: number) => void)[] = [];
  const pours: ReturnType<typeof pour>[] = [];
  const mates: Mate[] = [];

  const ring = draw(stage.cast, "path", { fill: "none", stroke: "var(--invert)", "stroke-width": 1.6 });
  ring.setAttribute("d", window.InkAvatar.head("tile", Cast.wren.wear)?.path ?? "");

  const wire = (d: string, { length, start, time }: Record<"length" | "start" | "time", number>): void => {
    const node = draw(chart, "path", { d, "stroke-dasharray": `${length} ${length}` });
    wires.push((now, left) => {
      const drawn = Ease.inOut(share(now, start, time)) * left;
      show(node, drawn > 0 ? 1 : 0);
      node.setAttribute("stroke-dashoffset", String(length * (1 - drawn)));
    });
  };
  const seat = (who: Who, mate: Omit<Mate, "actor">): void => {
    mates.push({ ...mate, actor: actor(stage.cast, who) });
  };

  for (const [index, { lead, members, tie, x }] of LEADS.entries()) {
    const start = BEAT.split + 0.06 * index;
    const downTo = (y: number): Route =>
      route(
        [
          [SEAT.x, SEAT.y],
          [SEAT.x, LEAD.bar],
          [x, LEAD.bar],
          [x, y],
        ],
        18,
      );
    const string = downTo(tie);
    const run = pour(stage.back, { radius: 24, route: downTo(LEAD.y), start, time: 0.6, tip: 50 });
    pours.push(run);
    wire(string.d, { length: string.length, start, time: 0.6 });
    const label = draw(stage.front, "text", {
      fill: "var(--ink-secondary)",
      "font-family": "var(--font-sans)",
      "font-size": 36,
      "font-weight": 500,
      "text-anchor": "middle",
      x,
      y: LEAD.y + LEAD.size / 2 + 50,
    });
    label.textContent = lead.name;
    const isAsking = !members.length;
    seat(lead, { at: [x, LEAD.y], isAsking, label, land: run.land, size: LEAD.size });

    for (const [place, member] of members.entries()) {
      const from = BEAT.build - 0.42 + 0.05 * (index * 2 + place);
      const memberX = x + (place - 0.5) * MEMBER.gap;
      const across = route(
        [
          [x, FOOT],
          [x, MEMBER.bar],
          [memberX, MEMBER.bar],
          [memberX, MEMBER.y],
        ],
        16,
      );
      const flow = pour(stage.back, { radius: 13, route: across, start: from, time: 0.42, tip: 30 });
      pours.push(flow);
      wire(across.d, { length: across.length, start: from, time: 0.42 });
      seat(member, { at: [memberX, MEMBER.y], land: flow.land, size: MEMBER.size });
    }
  }

  const act = (
    { actor: one, at: [x, y], isAsking, label, land, size }: Mate,
    index: number,
    now: number,
    inks: Ink[],
  ): void => {
    const born = now - land;
    const woken = born - 0.12;
    const grown = mix(0.7, 1, spring(born + 0.04, { damping: 0.6, hz: 2.4 }));
    const melted = Ease.inOut(share(now, BEAT.gather + 0.04, 0.2));
    if (born > 0 && woken < 0.3) inks.push({ goo: 30, shape: circle(size * 0.44 * grown), x, y });
    const awake = waking(woken);
    const asks = isAsking ? now - BEAT.ask : -1;
    const cheer = now - BEAT.ship - 0.08 - 0.035 * index;
    const jump = [asks, asks - 0.72, cheer]
      .map((elapsed) => hop(elapsed, 6))
      .find(({ lift, squash }) => lift || squash);
    const looks: Glance[] = isAsking
      ? [...working(land + 0.3, 0.1).filter(([at]) => at < BEAT.ask), [BEAT.ask, 0, 2]]
      : [
          [0, 0, 0],
          [land + 0.3, x < SEAT.x ? 12 : -12, 22],
          ...working(land + 0.75, (index * 0.37) % 0.6),
          [BEAT.ship + 0.1, 0, 4],
        ];
    looks.sort(([a], [b]) => a - b);
    one.act({
      color: awake.color * (1 - melted),
      form: awake.form * (1 - melted),
      open: awake.open * (1 - share(now, BEAT.gather, 0.16)),
      opacity: born > -0.02 && now < BEAT.gather + 0.26 ? 1 : 0,
      pose: {
        ...glance(looks, now),
        ...jump,
        lid: Math.min(...[0.8, 2.1 + index * 0.13, 3.7 - index * 0.11].map((after) => blink(now, land + after))),
      },
      size: size * grown,
      x,
      y,
    });
    if (label) {
      const [come, go] = [Ease.out(share(now, land + 0.4, 0.3)), share(now, BEAT.gather - 0.1, 0.2)];
      show(label, come * (1 - go));
    }
    if (!isAsking) return;
    const lift = ((jump?.lift ?? 0) * size) / 32;
    const wide = spring(asks - 0.05, { damping: 0.55, hz: 2.6 }) * (1 - Ease.inOut(share(now, BEAT.ship, 0.22)));
    show(ring, wide > 0.05 ? 1 : 0);
    place(ring, { scale: (size / 32) * mix(0.9, 1.24, wide), x, y: y - lift });
    ring.setAttribute("transform", `${ring.getAttribute("transform")} translate(-16 -16)`);
  };

  const render = (now: number, inks: Ink[]): void => {
    for (const { run } of pours) run(now, inks);
    const left = 1 - Ease.inOut(share(now, BEAT.gather - 0.1, 0.24));
    for (const string of wires) string(now, left);
    for (const [index, mate] of mates.entries()) act(mate, index, now, inks);
  };
  return { mates: mates.map(({ at, size }) => ({ at, size })), render };
};
