import type { Asked } from "./asked";

interface Reading {
  asked: Asked;
  onWords: (words: string) => void;
  signal: AbortSignal;
}

export const readReply = async ({ asked, onWords, signal }: Reading): Promise<void> => {
  const response = await fetch("/api/ask", {
    body: JSON.stringify(asked),
    headers: { "content-type": "application/json" },
    method: "POST",
    signal,
  });
  if (!response.ok || !response.body) throw new Error(`The question got no answer: ${response.status}`);

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  for (let next = await reader.read(); !next.done; next = await reader.read()) onWords(next.value);
};
