<script setup lang="ts">
import { seo } from "~/utils/site/seo";

usePage(seo.about);

const { ask, isWriting, left, shown, stop, write } = useTalk();
</script>

<template>
  <TrunkLine is-eager near>
    <template #title>
      <TrunkTitle text="Ask me anything">Pick a question, or type your own and an AI answers for me.</TrunkTitle>
    </template>

    <AskTurn v-for="turn in shown" :key="turn.id" class="turn" :turn />
    <AskNext class="next" :is-writing :left @ask="ask" @stop="stop" @write="write" />
  </TrunkLine>
</template>

<style scoped>
/* Until the app takes over, the page shows how it opens; a browser without scripts keeps every answer and nothing to press. */
:root[data-motion]:not([data-ready]) .turn ~ .turn,
:root:not([data-motion]) .next {
  @apply hidden;
}
</style>
