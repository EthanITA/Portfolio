import { Space } from "@cela/design";
import type { ComputedRef } from "vue";

import { opening, type Turn, turns, written } from "~/utils/ask/talk";
import { emailParts } from "~/utils/site/links";

interface Talk {
  ask: (turn: Turn) => Promise<void>;
  left: ComputedRef<Turn[]>;
  shown: ComputedRef<Turn[]>;
  write: (question: string) => Promise<void>;
}

const SUBJECT = "A question from madong.me";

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
  const shown = computed(() => (isWhole.value ? [opening, ...turns] : said.value));
  const left = computed(() => turns.filter((turn) => !said.value.includes(turn)));

  const say = async (turn: Turn): Promise<void> => {
    said.value = [...said.value, turn];
    await nextTick();
    goTo(turn);
  };

  const ask = (turn: Turn): Promise<void> => Space.move(() => say(turn));

  const write = async (question: string): Promise<void> => {
    await ask(written(question, said.value.length));
    const mail = new URL(`mailto:${emailParts.join("@")}`);
    mail.search = `subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(question)}`;
    location.href = mail.href;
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

  return { ask, left, shown, write };
};
