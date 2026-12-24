export const RATE = 48_000;

export interface Tape {
  left: Float32Array;
  right: Float32Array;
}

export const samples = (seconds: number): number => Math.round(seconds * RATE);

export const blank = (seconds: number): Tape => ({
  left: new Float32Array(samples(seconds)),
  right: new Float32Array(samples(seconds)),
});

export interface Take {
  at: number;
  gain: number;
  pan?: number;
  sound: Float32Array;
}

export const lay = ({ left, right }: Tape, { at, gain, pan = 0, sound }: Take): void => {
  const start = samples(at);
  const angle = ((pan + 1) * Math.PI) / 4;
  const [toLeft, toRight] = [Math.cos(angle) * gain, Math.sin(angle) * gain];
  const length = Math.min(sound.length, left.length - start);
  for (let index = 0; index < length; index++) {
    const value = sound[index] ?? 0;
    left[start + index] = (left[start + index] ?? 0) + value * toLeft;
    right[start + index] = (right[start + index] ?? 0) + value * toRight;
  }
};

/** Draws a sound from its value at each moment, with a short fade so that it never ends in a click. */
export const sound = (seconds: number, valueAt: (time: number) => number): Float32Array => {
  const fade = Math.min(0.02, seconds / 4);
  return new Float32Array(samples(seconds)).map((_, index) => {
    const time = index / RATE;
    return valueAt(time) * Math.min(1, (seconds - time) / fade);
  });
};

export const toWav = ({ left, right }: Tape): Buffer => {
  const body = Buffer.alloc(left.length * 6);
  for (const [index, value] of left.entries()) {
    body.writeIntLE(Math.round(value * 8_388_607), index * 6, 3);
    body.writeIntLE(Math.round((right[index] ?? 0) * 8_388_607), index * 6 + 3, 3);
  }
  const head = Buffer.alloc(44);
  head.write("RIFF", 0);
  head.writeUInt32LE(36 + body.length, 4);
  head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(2, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 6, 28);
  head.writeUInt16LE(6, 32);
  head.writeUInt16LE(24, 34);
  head.write("data", 36);
  head.writeUInt32LE(body.length, 40);
  return Buffer.concat([head, body]);
};
