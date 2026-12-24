import { BEAT } from "./beat.ts";

export const ASKED = "? delete the dist folder";

const PACE = 0.05;
const BREATH = 0.035;

/** When each letter is typed: quick inside a word, a breath between two. */
export const TYPED = Array.from(ASKED).reduce<number[]>((times, _, index) => {
  const pause = index ? PACE + (ASKED[index - 1] === " " ? BREATH : 0) : 0;
  return [...times, (times.at(-1) ?? BEAT.type) + pause];
}, []);
