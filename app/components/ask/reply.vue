<script setup lang="ts">
import { bubblesOf, type Turn } from "~/utils/ask/talk";

const { isLast = false, turn } = defineProps<{ isLast?: boolean; turn: Turn }>();
</script>

<template>
  <div class="reply">
    <p class="question" :data-space="`ask-${turn.question.id}`">{{ turn.question.text }}</p>
    <div class="answer" aria-live="polite">
      <AskBubble
        v-for="(bubble, order) in bubblesOf(turn, isLast)"
        :key="order"
        :bubble
        is-plain
        :style="{ '--order': order }"
      />
    </div>
  </div>
</template>

<style scoped>
.reply {
  @apply flex flex-col gap-2;
}

.question {
  @apply text-base wrap-anywhere text-ink-secondary;
}

.answer {
  @apply flex flex-col items-start gap-3;
}
</style>
