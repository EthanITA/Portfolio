<script setup lang="ts">
import { bubblesOf, type Turn } from "~/utils/ask/talk";

const { isLast = false, turn } = defineProps<{ isLast?: boolean; turn: Turn }>();
const route = useRoute();

// A link to the page someone is already on would do nothing.
const bubbles = computed(() =>
  bubblesOf(turn, isLast).filter((bubble) => bubble.kind !== "link" || bubble.to !== route.path),
);
</script>

<template>
  <div class="reply">
    <p class="question" :data-space="`ask-${turn.question.id}`">{{ turn.question.text }}</p>
    <div class="answer" aria-live="polite">
      <AskBubble
        v-for="(bubble, order) in bubbles"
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
