<script setup lang="ts">
import { seo } from "~/utils/site/seo";

usePage(seo.about);

const { ask, isWriting, left, said, stop } = useTalk();
</script>

<template>
  <TrunkLine is-eager near>
    <template #title>
      <TrunkTitle text="Ask me anything">Pick a question, or type your own and an AI answers for me.</TrunkTitle>
    </template>

    <AskTurn
      v-for="(turn, index) in said"
      :key="turn.question.id"
      class="turn"
      :is-last="index === said.length - 1"
      :turn
    />
    <AskNext class="next" :is-writing :left @ask="ask" @stop="stop" />
    <p class="unanswered">
      The AI needs JavaScript to answer. <NuxtLink class="link" to="/cv">My CV</NuxtLink> has the facts.
    </p>
  </TrunkLine>
</template>

<style scoped>
/* Without scripts nobody can ask, and nothing would answer. */
:root[data-motion] .unanswered,
:root:not([data-motion]) .turn,
:root:not([data-motion]) .next {
  @apply hidden;
}

.unanswered {
  @apply text-say text-ink-secondary;
}
</style>
