const PAUSE: Record<Replay["phase"], number> = { done: 0, typing: 24, waiting: 900 };

const next = (replay: Replay, length: number): Replay => {
  if (replay.phase !== "typing") return { phase: "done" };
  return replay.typed < length ? { phase: "typing", typed: replay.typed + 1 } : { phase: "waiting" };
};

export const Replay = { PAUSE, next };

export type Replay = { phase: "done" } | { phase: "typing"; typed: number } | { phase: "waiting" };
