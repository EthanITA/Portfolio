<script setup lang="ts">
import { Space } from "@cela/design";

import { opening, type Question } from "~/utils/ask/questions";
import type { Turn } from "~/utils/ask/talk";
import { topics } from "~/utils/ask/topics";
import { seo } from "~/utils/site/seo";

usePage(seo.about);

const { ask, said, unasked } = useTalk();
const route = useRoute();

const arriving: Turn = { question: opening, state: "thinking", words: "" };
const shown = computed(() => (said.value.length ? said.value : [arriving]));
const left = computed(() => unasked(topics.about.asks));

const move = (question: Question): Promise<void> => Space.move(() => ask(question));

// A link to one question, /about#hire, asks it. A prerendered page gets its hash only once it is mounted.
const askLinked = async (): Promise<void> => {
  const linked = left.value.find(({ id }) => route.hash === `#${id}`);
  if (linked) await move(linked);
};

onMounted(async () => {
  await askLinked();
  if (!said.value.length) ask(opening);
});
watch(() => route.hash, askLinked);

watch(
  () => said.value.at(-1)?.question,
  (question, before) => {
    if (!question || (question.id === opening.id && !before)) return;
    const heading = document.getElementById(question.id);
    heading?.scrollIntoView({ behavior: "instant", block: "start" });
    if (!question.isTyped) heading?.focus({ preventScroll: true });
  },
  { flush: "post" },
);
</script>

<template>
  <TrunkLine is-eager near>
    <template #title>
      <TrunkTitle text="Ask me anything">
        Pick a question, or type your own, and my Chief of Staff answers for me. It's one of my AI agents, and I can
        read what you ask.
      </TrunkTitle>
    </template>

    <AskTurn
      v-for="(turn, index) in shown"
      :key="turn.question.id"
      class="turn"
      :is-last="index === shown.length - 1"
      :turn
    />
    <AskChips class="left" :questions="left" @ask="move" />
    <p class="unanswered">
      My Chief of Staff needs JavaScript to answer.
      <NuxtLink class="link" to="/cv">My CV</NuxtLink>
      has the facts.
    </p>
  </TrunkLine>
</template>

<style scoped>
.left {
  @apply ml-[calc(var(--spacing-mark)+var(--spacing-gap))] justify-end;
}

/* Without scripts nobody can ask, and nothing would answer. */
:root[data-motion] .unanswered,
:root:not([data-motion]) .turn,
:root:not([data-motion]) .left {
  @apply hidden;
}

.unanswered {
  @apply text-say text-ink-secondary;
}
</style>
