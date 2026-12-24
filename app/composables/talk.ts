import { Space } from "@cela/design";
import type { ComputedRef, ShallowRef } from "vue";

import { readReply } from "~/utils/ask/reply";
import { opening, type Question, questions, type Turn } from "~/utils/ask/talk";

interface Talk {
  ask: (question: Question) => Promise<void>;
  isWriting: ComputedRef<boolean>;
  left: ComputedRef<Question[]>;
  said: ShallowRef<Turn[]>;
  stop: () => void;
}

const start = (question: Question): Turn => shallowReactive({ question, state: "thinking", words: "" });

const goTo = ({ question: { id } }: Turn): void => {
  const heading = document.getElementById(id);
  heading?.scrollIntoView({ behavior: "instant", block: "start" });
  heading?.focus({ preventScroll: true });
};

export const useTalk = (): Talk => {
  const route = useRoute();
  const first = start(opening);
  const said = shallowRef([first]);
  const asked = new Set<string>();
  const writing = shallowReactive(new Set<AbortController>());
  const isWriting = computed(() => writing.size > 0);
  const left = computed(() => questions.filter(({ id }) => !said.value.some(({ question }) => question.id === id)));

  const answer = async (turn: Turn): Promise<void> => {
    const mine = new AbortController();
    writing.add(mine);
    const earlier = said.value.filter(({ state, words }) => state === "idle" && words).slice(-10);
    const conversation = {
      question: turn.question.text,
      said: earlier.map(({ question, words }) => ({ answer: words, question: question.text })),
    };
    const onWords = (words: string): void => {
      turn.state = "working";
      turn.words += words;
    };
    const hasFailed = await readReply({ asked: conversation, onWords, signal: mine.signal }).then(
      () => false,
      () => !mine.signal.aborted,
    );
    turn.state = hasFailed ? "error" : "idle";
    writing.delete(mine);
  };

  // A page opened by a link hears of its hash twice, on mount and from the route, and a question can be pressed twice as it moves.
  const ask = async (question: Question): Promise<void> => {
    if (asked.has(question.id)) return;
    asked.add(question.id);
    const turn = start(question);
    const show = async (): Promise<void> => {
      said.value = [...said.value, turn];
      await nextTick();
      goTo(turn);
    };
    await Promise.all([answer(turn), Space.move(show)]);
  };

  const stop = (): void => {
    for (const each of writing) each.abort();
  };

  const linked = (): Question | undefined => left.value.find(({ id }) => route.hash === `#${id}`);

  // A link to one question, /about#hire, opens the page with it asked. A prerendered page gets its hash only once it is mounted.
  onMounted(() => {
    const question = linked();
    if (!question) return answer(first);
    said.value = [];
    return ask(question);
  });
  watch(
    () => route.hash,
    () => {
      const question = linked();
      if (question) return ask(question);
    },
  );
  onScopeDispose(stop);

  return { ask, isWriting, left, said, stop };
};
