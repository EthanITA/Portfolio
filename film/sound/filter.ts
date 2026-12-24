import { RATE, type Tape } from "./tape.ts";

type Filter = (value: number) => number;

export const noise = (seed: number): (() => number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2_147_483_648 - 1;
  };
};

export const sweep = (kind: "band" | "high" | "low", q = 0.8): ((value: number, cutoff: number) => number) => {
  let [low, band] = [0, 0];
  return (value, cutoff) => {
    const step = 2 * Math.sin((Math.PI * Math.min(cutoff, RATE / 7)) / RATE);
    const high = value - low - band / q;
    band += step * high;
    low += step * band;
    return { band, high, low }[kind];
  };
};

export const fixed = (kind: "band" | "high" | "low", cutoff: number, q?: number): Filter => {
  const run = sweep(kind, q);
  return (value) => run(value, cutoff);
};

const COMBS = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
const PASSES = [556, 441, 341, 225];

const room = (dry: Float32Array, spread: number): Float32Array => {
  const line = (length: number) => ({
    at: 0,
    held: 0,
    tape: new Float32Array(Math.round(((length + spread) * RATE) / 44_100)),
  });
  const [combs, passes] = [COMBS.map(line), PASSES.map(line)];
  return dry.map((value) => {
    let wet = 0;
    for (const comb of combs) {
      const read = comb.tape[comb.at] ?? 0;
      comb.held = read * 0.62 + comb.held * 0.38;
      comb.tape[comb.at] = value * 0.09 + comb.held * 0.84;
      comb.at = (comb.at + 1) % comb.tape.length;
      wet += read;
    }
    for (const pass of passes) {
      const read = pass.tape[pass.at] ?? 0;
      pass.tape[pass.at] = wet + read * 0.5;
      wet = read - wet;
      pass.at = (pass.at + 1) % pass.tape.length;
    }
    return wet;
  });
};

export const reverb = ({ left, right }: Tape): Tape => {
  const dry = left.map((value, index) => (value + (right[index] ?? 0)) / 2);
  return { left: room(dry, 0), right: room(dry, 23) };
};
