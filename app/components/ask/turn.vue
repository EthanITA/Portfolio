<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import type { Turn } from "~/utils/ask/talk";
import { chief } from "~/utils/site/chief";

const { turn } = defineProps<{ turn: Turn }>();
const isWriting = computed(() => !!turn.ai && turn.ai !== "idle");
</script>

<template>
  <div class="turn" :data-space="`turn-${turn.id}`" data-space-move="carry">
    <h2 :id="turn.id" class="question" tabindex="-1" :data-space="`ask-${turn.id}`">{{ turn.question }}</h2>
    <TrunkStop>
      <template #mark>
        <AgentAvatar v-if="turn.ai" v-bind="chief" follow="pointer" :size="72" :state="turn.ai" />
        <SiteMonogram v-else />
      </template>
      <div class="answer" :aria-busy="isWriting" :aria-live="turn.ai && 'polite'">
        <p v-if="turn.ai" class="author">An AI answers for me</p>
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

.author {
  @apply text-sm text-ink-secondary;
}

.answer {
  @apply flex flex-col items-start gap-3;
}
</style>
