<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import { type Bubble, bubblesOf, opening, type Turn } from "~/utils/ask/talk";
import { chief } from "~/utils/site/chief";

const { isLast = false, turn } = defineProps<{ isLast?: boolean; turn: Turn }>();
const isWriting = computed(() => turn.state === "thinking" || turn.state === "working");

const email = computed((): Bubble[] => {
  const { id, isTyped, text } = turn.question;
  if (!isLast || isWriting.value || id === opening.id) return [];
  return [{ kind: "email", question: isTyped ? text : undefined }];
});
const bubbles = computed(() => [...bubblesOf(turn), ...email.value]);
</script>

<template>
  <div class="turn" :data-space="`turn-${turn.question.id}`" data-space-move="carry">
    <h2 :id="turn.question.id" class="question" tabindex="-1" :data-space="`ask-${turn.question.id}`">
      {{ turn.question.text }}
    </h2>
    <TrunkStop>
      <template #mark>
        <AgentAvatar v-bind="chief" follow="pointer" :size="72" :state="turn.state" />
      </template>
      <div class="answer" :aria-busy="isWriting" aria-live="polite">
        <p class="author">An AI answers for me</p>
        <AskBubble v-for="(bubble, order) in bubbles" :key="order" :bubble :style="{ '--order': order }" />
      </div>
    </TrunkStop>
  </div>
</template>

<style scoped>
.turn {
  @apply flex flex-col gap-10 max-md:gap-7;
}

.question {
  @apply ml-auto w-fit max-w-4/5 scroll-mt-20 rounded-xl bg-invert px-6 py-4 text-step text-wrap wrap-anywhere text-on-invert max-md:px-5 max-md:py-3.5;
}

.author {
  @apply text-sm text-ink-secondary;
}

.answer {
  @apply flex flex-col items-start gap-3;
}
</style>
