<script setup lang="ts">
import type { Turn } from "~/utils/ask/talk";

const { turn } = defineProps<{ turn: Turn }>();
</script>

<template>
  <div class="turn" :data-space="`turn-${turn.id}`" data-space-move="carry">
    <h2 :id="turn.id" class="question" tabindex="-1" :data-space="`ask-${turn.id}`">{{ turn.question }}</h2>
    <TrunkStop>
      <template #mark><SiteMonogram /></template>
      <div class="answer">
        <AskBubble v-for="(bubble, order) in turn.answer" :key="order" :bubble :style="{ '--order': order }" />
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

.answer {
  @apply flex flex-col items-start gap-3;
}
</style>
