import { Space } from "@cela/design";
import type { ComputedRef } from "vue";

import { readReply } from "~/utils/ask/reply";
import { opening, paragraphs, plain, type Turn, turns } from "~/utils/ask/talk";

interface Talk {
  ask: (turn: Turn) => Promise<void>;
  isWriting: ComputedRef<boolean>;
  left: ComputedRef<Turn[]>;
  shown: ComputedRef<Turn[]>;
  stop: () => void;
  write: (question: string) => Promise<void>;
}

const NO_ANSWER = "\n\nThe AI can't answer right now. Email me the question and I'll answer it myself.";

const goTo = ({ id }: Turn): void => {
  const question = document.getElementById(id);
  question?.scrollIntoView({ behavior: "instant", block: "start" });
  question?.focus({ preventScroll: true });
};

// The prerendered page holds every answer, for search engines and for a browser without scripts.
export const useTalk = (): Talk => {
  const route = useRoute();
  const said = shallowRef([opening]);
  const isWhole = ref(import.meta.server || !!useNuxtApp().isHydrating);
  const writing = shallowRef<AbortController>();
  const shown = computed(() => (isWhole.value ? [opening, ...turns] : said.value));
  const left = computed(() => turns.filter((turn) => !said.value.includes(turn)));
  const isWriting = computed(() => !!writing.value);

  const say = async (turn: Turn): Promise<void> => {
    said.value = [...said.value, turn];
    await nextTick();
    goTo(turn);
  };

  const ask = (turn: Turn): Promise<void> => Space.move(() => say(turn));

  const stop = (): void => {
    writing.value?.abort();
    writing.value = undefined;
  };

  const write = async (question: string): Promise<void> => {
    stop();
    const mine = new AbortController();
    writing.value = mine;
    const before = said.value.map((turn) => ({ answer: plain(turn), question: turn.question }));
    const turn = shallowReactive<Turn>({
      ai: "thinking",
      answer: [{ kind: "waiting" }],
      id: `yours-${said.value.length}`,
      question,
    });
    const asking = ask(turn);

    let words = "";
    const onWords = (more: string): void => {
      words += more;
      turn.ai = "working";
      turn.answer = paragraphs(words);
    };
    const asked = { question, said: before.filter(({ answer }) => answer).slice(-10) };
    await readReply({ asked, onWords, signal: mine.signal }).catch(() => {
      if (!mine.signal.aborted) onWords(NO_ANSWER);
    });
    turn.ai = "idle";
    turn.answer = [...paragraphs(words), { kind: "email", question }];
    if (writing.value === mine) writing.value = undefined;
    await asking;
  };

  // A link to one question, /about#hire, opens the page with it asked. A prerendered page gets its hash only once it is mounted.
  const openLinked = async (): Promise<void> => {
    const linked = left.value.find(({ id }) => route.hash === `#${id}`);
    if (linked) await say(linked);
  };

  onMounted(() => {
    isWhole.value = false;
    return openLinked();
  });
  watch(() => route.hash, openLinked);
  onScopeDispose(stop);

  return { ask, isWriting, left, shown, stop, write };
};
