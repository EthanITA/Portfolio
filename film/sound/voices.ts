import { fixed, noise, sweep } from "./filter.ts";
import { RATE, sound } from "./tape.ts";

const TURN = Math.PI * 2;

export const pitch = (note: number): number => 440 * 2 ** ((note - 69) / 12);

const wave = (): ((frequency: number) => number) => {
  let phase = 0;
  return (frequency) => {
    phase = (phase + frequency / RATE) % 1;
    return phase;
  };
};
const sine = (): ((frequency: number) => number) => {
  const run = wave();
  return (frequency) => Math.sin(run(frequency) * TURN);
};
const attack = (time: number, length: number): number => Math.min(1, time / length);

export const kick = (): Float32Array => {
  const run = sine();
  return sound(0.4, (time) => run(46 + 100 * Math.exp(-time / 0.026)) * attack(time, 0.0015) * Math.exp(-time / 0.14));
};

export const boom = (): Float32Array => {
  const run = sine();
  return sound(1.8, (time) => run(34 + 60 * Math.exp(-time / 0.07)) * attack(time, 0.002) * Math.exp(-time / 0.5));
};

export const hat = (seed: number, isOpen = false): Float32Array => {
  const [hiss, high] = [noise(seed), fixed("high", 6800)];
  return sound(isOpen ? 0.22 : 0.08, (time) => high(hiss()) * Math.exp(-time / (isOpen ? 0.06 : 0.014)));
};

export const clap = (seed: number): Float32Array => {
  const [hiss, band] = [noise(seed), fixed("band", 1700, 1)];
  const bursts = [0, 0.011, 0.023];
  return sound(0.26, (time) => {
    const loud = bursts.reduce((sum, at) => sum + (time < at ? 0 : Math.exp(-(time - at) / (at ? 0.05 : 0.012))), 0);
    return band(hiss() * loud);
  });
};

export const bass = (note: number, length: number): Float32Array => {
  const [run, saw, low] = [sine(), wave(), sweep("low", 1.1)];
  const frequency = pitch(note);
  return sound(length + 0.05, (time) => {
    const held = time < length ? 0.6 + 0.4 * Math.exp(-time / 0.1) : 0.6 * Math.exp(-(time - length) / 0.014);
    const edge = low(saw(frequency) * 2 - 1, 240 + 500 * Math.exp(-time / 0.07));
    return (run(frequency) * 0.75 + edge * 0.45) * attack(time, 0.005) * held;
  });
};

export const mallet = (note: number, ring = 0.32): Float32Array => {
  const [body, knock, air] = [sine(), sine(), sine()];
  const frequency = pitch(note);
  return sound(ring * 5, (time) => {
    const tone = body(frequency) * Math.exp(-time / ring);
    const strike = knock(frequency * 3.93) * 0.3 * Math.exp(-time / 0.035);
    return (tone + strike + air(frequency * 2) * 0.12 * Math.exp(-time / (ring * 0.6))) * attack(time, 0.0015);
  });
};

export const pad = (notes: number[], length: number): Float32Array => {
  const voices = notes.flatMap((note) => [0.997, 1.0035].map((off) => ({ frequency: pitch(note) * off, run: wave() })));
  const low = sweep("low", 0.7);
  return sound(length + 0.9, (time) => {
    const sum = voices.reduce((total, { frequency, run }) => total + run(frequency) * 2 - 1, 0) / voices.length;
    const swell = Math.min(1, time / 0.5) * (time < length ? 1 : Math.exp(-(time - length) / 0.3));
    return low(sum, 620 + 380 * Math.sin((Math.PI * time) / (length + 0.9))) * swell;
  });
};

export const drip = (note: number, depth = 0.05): Float32Array => {
  const [run, over] = [sine(), sine()];
  const frequency = pitch(note);
  return sound(depth * 9, (time) => {
    const rising = frequency * (1 + 0.95 * (1 - Math.exp(-time / (depth * 0.9))));
    return (run(rising) + 0.16 * over(rising * 2.01)) * attack(time, 0.003) * Math.exp(-time / depth);
  });
};

export const whoosh = (
  seed: number,
  { from, length, to }: { from: number; length: number; to: number },
): Float32Array => {
  const [hiss, band] = [noise(seed), sweep("band", 1.1)];
  return sound(length, (time) => {
    const share = time / length;
    const loud =
      share < 0.55
        ? Math.sin((share / 0.55) * (Math.PI / 2)) ** 2
        : Math.cos(((share - 0.55) / 0.45) * (Math.PI / 2)) ** 2;
    return band(hiss(), from * (to / from) ** share) * loud;
  });
};

export const key = (seed: number, isDeep = false): Float32Array => {
  const hiss = noise(seed);
  const [run, band] = [sine(), fixed("band", 2500 + 500 * hiss(), 0.9)];
  const frequency = (isDeep ? 120 : 190) * (1 + 0.07 * hiss());
  return sound(0.12, (time) => {
    const body = run(frequency) * Math.exp(-time / (isDeep ? 0.032 : 0.018));
    return 0.6 * body + 0.9 * band(hiss()) * Math.exp(-time / 0.0045);
  });
};
