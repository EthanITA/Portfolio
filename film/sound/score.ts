import { BEAT } from "../src/story/beat.ts";
import { TYPED } from "../src/story/typing.ts";
import { reverb } from "./filter.ts";
import { blank, lay, RATE, samples, type Take, type Tape } from "./tape.ts";
import { bass, boom, clap, drip, hat, kick, key, mallet, pad, whoosh } from "./voices.ts";

type Layer = "bass" | "clap" | "hat" | "kick" | "mallet";

const HALF = 0.5;
const STEP = HALF / 4;
const LOUDNESS = 1.75;

const CHORDS = {
  home: [50, 62, 66, 69, 76],
  low: [47, 59, 62, 66, 73],
  open: [43, 59, 62, 66, 69],
  wait: [45, 57, 62, 64, 71],
};
const HARMONY = [
  { at: 0, chord: CHORDS.home },
  { at: BEAT.stop, chord: CHORDS.open },
  { at: BEAT.wake, chord: CHORDS.home },
  { at: 6, chord: CHORDS.low },
  { at: 8, chord: CHORDS.open },
  { at: 10, chord: CHORDS.wait },
  { at: 12, chord: CHORDS.home },
  { at: BEAT.gather, chord: CHORDS.low },
  { at: BEAT.cursor, chord: CHORDS.open },
  { at: 16, chord: CHORDS.low },
  { at: BEAT.staged, chord: CHORDS.wait },
  { at: BEAT.burst, chord: CHORDS.home },
  { at: 21.5, chord: CHORDS.low },
  { at: 23.5, chord: CHORDS.open },
  { at: 25, chord: CHORDS.wait },
  { at: BEAT.land, chord: CHORDS.home },
];
const PICTURES = [BEAT.burst, 21.4, 23.4, 24.9];

const SECTIONS: { at: number; layers: Layer[] }[] = [
  { at: 0, layers: [] },
  { at: BEAT.wake, layers: ["bass", "hat", "kick"] },
  { at: BEAT.climb, layers: ["bass", "clap", "hat", "kick", "mallet"] },
  { at: BEAT.gather, layers: [] },
  { at: BEAT.cursor, layers: ["bass", "kick"] },
  { at: BEAT.type, layers: ["bass", "hat", "kick", "mallet"] },
  { at: BEAT.staged, layers: ["bass"] },
  { at: BEAT.burst, layers: ["bass", "clap", "hat", "kick", "mallet"] },
  { at: BEAT.pool, layers: [] },
];
const PATTERNS: Record<Layer, number[]> = {
  bass: [1, 0, 0, 0, 0, 0, 0.9, 0, 0, 0, 0.8, 0, 0, 0, 0, 0],
  clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  hat: [0.6, 0.25, 1, 0.25, 0.6, 0.25, 1, 0.3, 0.6, 0.25, 1, 0.25, 0.6, 0.35, 1, 0.45],
  kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  mallet: [0, 0, 0, 0.8, 0, 0, 0.55, 0, 0, 0, 0, 0.8, 0, 0, 0.6, 0],
};

const chordAt = (time: number): number[] => HARMONY.findLast(({ at }) => at <= time + 0.001)?.chord ?? CHORDS.home;
const noteAt = (time: number, index: number): number => {
  const [, ...notes] = chordAt(time);
  return (notes[index % notes.length] ?? 62) + 12 * (1 + (Math.floor(index / notes.length) % 2));
};

const groove = () => {
  const drums: Take[] = [];
  const music: Take[] = [];
  const kicks: number[] = [];
  let picked = 0;
  for (let step = 0; step * STEP < BEAT.pool; step++) {
    const time = step * STEP;
    const layers = SECTIONS.findLast(({ at }) => at <= time)?.layers ?? [];
    const [strike, strong] = [
      (layer: Layer) => (layers.includes(layer) ? (PATTERNS[layer][step % 16] ?? 0) : 0),
      step % 4 === 0,
    ];
    const late = time + (step % 2 ? 0.012 : 0);
    if (strike("kick")) {
      kicks.push(time);
      drums.push({ at: time, gain: 0.42, sound: kick() });
    }
    if (strike("clap")) drums.push({ at: time, gain: 0.3, pan: 0.06, sound: clap(step + 7) });
    if (strike("hat"))
      drums.push({
        at: late,
        gain: 0.075 * strike("hat"),
        pan: strong ? -0.25 : 0.25,
        sound: hat(step + 91, step % 16 === 14),
      });
    if (strike("bass"))
      music.push({
        at: time,
        gain: 0.34 * strike("bass"),
        sound: bass((chordAt(time)[0] ?? 50) - (step % 16 === 10 ? 5 : 12), STEP * 1.7),
      });
    if (strike("mallet")) {
      music.push({
        at: late,
        gain: 0.15 * strike("mallet"),
        pan: Math.sin(picked * 1.9) * 0.5,
        sound: mallet(noteAt(time, picked * 3)),
      });
      picked += 1;
    }
  }
  for (const [index, { at, chord }] of HARMONY.entries()) {
    const until = HARMONY[index + 1]?.at ?? BEAT.end - 0.6;
    music.push({ at, gain: 0.2, sound: pad(chord.slice(1), until - at) });
  }
  return { drums, kicks, music };
};

const effects = (): Take[] => [
  ...[0, 0.4, 0.8].flatMap((after, index) => [
    {
      at: BEAT.headline + after + 0.1,
      gain: 0.19,
      pan: -0.2 + 0.2 * index,
      sound: mallet([62, 66, 69][index] ?? 62, 0.5),
    },
    { at: BEAT.headline + after + 0.1, gain: 0.1, sound: mallet(50, 0.4) },
  ]),
  { at: BEAT.stop, gain: 0.4, pan: 0.2, sound: drip(76, 0.06) },
  { at: BEAT.fall, gain: 0.3, sound: whoosh(3, { from: 3200, length: 1.05, to: 260 }) },
  ...[0, 0.14, 0.28].map((after, index) => ({
    at: BEAT.wake + after,
    gain: 0.34,
    pan: 0.25,
    sound: drip(57 + index * 5, 0.07),
  })),
  { at: BEAT.wake, gain: 0.34, sound: boom() },
  ...[0, 0.12].map((after, index) => ({
    at: BEAT.wake + 0.42 + after,
    gain: 0.16,
    pan: 0.2,
    sound: mallet(81 + index * 5, 0.16),
  })),
  { at: BEAT.climb - 0.02, gain: 0.16, sound: whoosh(5, { from: 400, length: 0.42, to: 2600 }) },
  ...[0, 1, 2].map((lead) => ({
    at: BEAT.split + 0.6 + 0.06 * lead,
    gain: 0.3,
    pan: (lead - 1) * 0.6,
    sound: drip(69 + lead * 5, 0.05),
  })),
  ...[0, 1, 2, 3].map((mate) => ({
    at: BEAT.build + 0.05 * mate,
    gain: 0.24,
    pan: mate * 0.3 - 0.7,
    sound: drip([78, 81, 83, 86][mate] ?? 78, 0.035),
  })),
  ...[0, 0.13].map((after, index) => ({
    at: BEAT.ask + 0.1 + after,
    gain: 0.17,
    pan: 0.4,
    sound: mallet([81, 88][index] ?? 81, 0.34),
  })),
  { at: BEAT.ship, gain: 0.5, pan: 0.3, sound: key(11, true) },
  ...[0, 0.08, 0.16].map((after, index) => ({
    at: BEAT.ship + 0.08 + after,
    gain: 0.2,
    pan: 0.3,
    sound: mallet([74, 78, 81][index] ?? 74, 0.3),
  })),
  { at: BEAT.gather, gain: 0.2, sound: whoosh(8, { from: 300, length: 1, to: 1900 }) },
  ...[62, 66, 69, 71, 74, 78, 81, 83].map((note, drop) => ({
    at: BEAT.gather + 0.56 + drop * 0.045,
    gain: 0.24,
    pan: 0.6 - drop * 0.16,
    sound: drip(note, 0.05),
  })),
  ...TYPED.map((at, index) => ({ at, gain: 0.2, pan: -0.4 + index * 0.02, sound: key(index + 40) })),
  { at: BEAT.enter, gain: 0.55, pan: 0.3, sound: key(71, true) },
  { at: BEAT.staged, gain: 0.3, pan: -0.2, sound: mallet(57, 0.5) },
  { at: BEAT.staged + 0.1, gain: 0.22, pan: -0.2, sound: mallet(64, 0.5) },
  ...[0, 1, 2, 3].map((pulse) => ({ at: BEAT.staged + pulse * HALF, gain: 0.3 + pulse * 0.03, sound: kick() })),
  { at: BEAT.burst - 1.1, gain: 0.26, sound: whoosh(13, { from: 240, length: 1.15, to: 5200 }) },
  { at: BEAT.burst, gain: 0.6, pan: 0.3, sound: key(72, true) },
  { at: BEAT.burst, gain: 0.5, sound: boom() },
  ...PICTURES.flatMap((at, picture) =>
    Array.from({ length: 14 }, (_, drop) => ({
      at: at + 0.04 + drop * 0.036,
      gain: 0.11 * (1 - drop / 22),
      pan: 0.1 + 0.7 * Math.sin(drop * 2.4 + picture),
      sound: drip(noteAt(at + 0.12, (drop * 5) % 8) + 12, 0.03),
    })),
  ),
  { at: BEAT.pool + 0.05, gain: 0.3, sound: whoosh(21, { from: 260, length: 1.1, to: 3400 }) },
  ...Array.from({ length: 9 }, (_, drop) => ({
    at: BEAT.pool + 0.24 + drop * 0.03,
    gain: 0.16,
    pan: 0.5 - drop * 0.08,
    sound: drip(66 + drop * 2, 0.04),
  })),
  { at: BEAT.flood + 0.02, gain: 0.55, sound: boom() },
  { at: BEAT.land - 0.4, gain: 0.12, sound: whoosh(31, { from: 4200, length: 0.42, to: 700 }) },
  { at: BEAT.land, gain: 0.6, pan: 0.15, sound: drip(74, 0.1) },
  { at: BEAT.land, gain: 0.55, sound: kick() },
  { at: BEAT.land, gain: 0.32, sound: bass(38, 1.1) },
  ...[62, 66, 69, 74, 81].map((note, index) => ({
    at: BEAT.land + 0.02 * index,
    gain: 0.2,
    pan: index * 0.2 - 0.4,
    sound: mallet(note, 0.7),
  })),
];

const press = (tape: Tape, parts: Tape[], gainAt: (index: number) => number): void => {
  for (const { left, right } of parts)
    for (let index = 0; index < tape.left.length; index++) {
      const gain = gainAt(index);
      tape.left[index] = (tape.left[index] ?? 0) + (left[index] ?? 0) * gain;
      tape.right[index] = (tape.right[index] ?? 0) + (right[index] ?? 0) * gain;
    }
};

export const score = (): Tape => {
  const { drums, kicks, music } = groove();
  const [beat, band, picture, whole] = [blank(BEAT.end), blank(BEAT.end), blank(BEAT.end), blank(BEAT.end)];
  for (const take of drums) lay(beat, take);
  for (const take of music) lay(band, take);
  for (const take of effects()) lay(picture, take);

  const duck = new Float32Array(samples(BEAT.end)).fill(1);
  for (const at of kicks)
    for (let index = 0; index < samples(0.3); index++) {
      const time = index / RATE;
      const spot = samples(at) + index;
      duck[spot] = Math.min(duck[spot] ?? 1, 1 - 0.38 * Math.min(1, time / 0.004) * Math.exp(-time / 0.1));
    }

  press(whole, [beat], () => 1);
  press(whole, [band], (index) => duck[index] ?? 1);
  press(whole, [picture], () => 1);
  press(whole, [reverb(band)], (index) => 0.1 * (duck[index] ?? 1));
  press(whole, [reverb(picture)], () => 0.13);
  const soft = (value: number): number => Math.tanh(value * LOUDNESS) * 0.89;
  return { left: whole.left.map(soft), right: whole.right.map(soft) };
};
