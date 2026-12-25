<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import { bubblesOf, type Turn } from "~/utils/ask/talk";
import { Cast } from "~/utils/site/cast";

const { isLast = false, turn } = defineProps<{ isLast?: boolean; turn: Turn }>();
const isWriting = computed(() => turn.state === "thinking" || turn.state === "working");
</script>

<template>
  <div class="turn" :data-space="`turn-${turn.question.id}`" data-space-move="carry">
    <h2 :id="turn.question.id" class="question" tabindex="-1" :data-space="`ask-${turn.question.id}`">
      {{ turn.question.text }}
    </h2>
    <TrunkStop>
      <template #mark>
        <AgentAvatar v-bind="Cast.chief" follow="pointer" :size="72" :state="turn.state" />
      </template>
      <div class="answer" :aria-busy="isWriting" aria-live="polite">
        <p class="author">An AI answers for me</p>
        <AskBubble
          v-for="(bubble, order) in bubblesOf(turn, isLast)"
          :key="order"
          :bubble
          :style="{ '--order': order }"
        />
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
