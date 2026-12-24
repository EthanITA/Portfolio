import { useDebounceFn, useEventListener, useResizeObserver } from "@vueuse/core";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import { pageTopics, type TopicName, topicNames } from "~/utils/ask/topics";

interface Reading {
  /** Whether the ground is one colour all along the foot, so words can fade into it. */
  isEven: Ref<boolean>;
  theme: Ref<string | undefined>;
  topic: ComputedRef<TopicName>;
}

// The last screen goes on flooding for a moment after the scroll has stopped.
const FLOOD_MS = 500;

/** The part of the page a reader is in, and the ground that something at its foot stands on. */
export const useReading = (foot: Readonly<ShallowRef<HTMLElement | null>>): Reading => {
  const route = useRoute();
  const isEven = ref(false);
  const part = ref<TopicName>();
  const theme = ref<string>();
  const topic = computed(() => part.value ?? pageTopics[route.path] ?? "anything");

  // While one page crosses over to the next, the browser puts the root on top, and after that finds nothing else.
  const themeAt = (x: number, y: number): string | undefined =>
    document
      .elementsFromPoint(x, y)
      .find((element) => element !== document.documentElement && !foot.value?.contains(element))
      ?.closest<HTMLElement>("[data-theme]")?.dataset.theme;

  const look = (): void => {
    if (!foot.value) return;
    const y = foot.value.offsetTop + foot.value.offsetHeight - 1;
    theme.value = themeAt(innerWidth / 2, y) ?? theme.value;
    isEven.value = [1, innerWidth - 2].every((x) => (themeAt(x, y) ?? theme.value) === theme.value);
    const parts = [...document.querySelectorAll<HTMLElement>("[data-topic]")];
    const reached = parts.findLast((element) => element.getBoundingClientRect().top < innerHeight * 0.6);
    part.value = topicNames.find((name) => name === reached?.dataset.topic);
  };

  const lookLater = useDebounceFn(look, FLOOD_MS);
  const follow = (): void => {
    look();
    void lookLater();
  };
  useEventListener("scroll", follow, { passive: true });
  useResizeObserver(() => document.body, follow);
  onScopeDispose(useNuxtApp().hook("page:finish", look));

  return { isEven, theme, topic };
};
