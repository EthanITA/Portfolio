import { createSharedComposable } from "@vueuse/core";
import type { ComputedRef, ShallowRef } from "vue";

import type { Question } from "~/utils/ask/questions";
import { readReply } from "~/utils/ask/reply";
import type { Turn } from "~/utils/ask/talk";
import type { TopicName } from "~/utils/ask/topics";

interface Talk {
  ask: (question: Question, topic?: TopicName) => void;
  isWriting: ComputedRef<boolean>;
  said: ShallowRef<Turn[]>;
  stop: () => void;
  unasked: (questions: Question[]) => Question[];
}

// One conversation for the whole visit, so what was asked at the foot of one page is still there on the next.
export const useTalk = createSharedComposable((): Talk => {
  const id = crypto.randomUUID();
  const said = shallowRef<Turn[]>([]);
  const writing = shallowReactive(new Set<AbortController>());
  const isWriting = computed(() => writing.size > 0);

  const answer = async (turn: Turn, topic?: TopicName): Promise<void> => {
    const mine = new AbortController();
    writing.add(mine);
    const earlier = said.value.filter(({ state, words }) => state === "idle" && words).slice(-10);
    const asked = {
      isTyped: !!turn.question.isTyped,
      question: turn.question.text,
      said: earlier.map(({ question, words }) => ({ answer: words, question: question.text })),
      talk: id,
      topic,
    };
    const onWords = (words: string): void => {
      turn.state = "working";
      turn.words += words;
    };
    const hasFailed = await readReply({ asked, onWords, signal: mine.signal }).then(
      () => false,
      () => !mine.signal.aborted,
    );
    turn.state = hasFailed ? "error" : "idle";
    writing.delete(mine);
  };

  const unasked = (questions: Question[]): Question[] =>
    questions.filter(({ id }) => !said.value.some(({ question }) => question.id === id));

  const ask = (question: Question, topic?: TopicName): void => {
    if (!unasked([question]).length) return;
    const turn: Turn = shallowReactive({ question, state: "thinking", words: "" });
    said.value = [...said.value, turn];
    void answer(turn, topic);
  };

  const stop = (): void => {
    for (const each of writing) each.abort();
  };
  onScopeDispose(stop);

  return { ask, isWriting, said, stop, unasked };
});
