<script setup lang="ts">
import { seo } from "~/utils/site/seo";

usePage(seo.about);

const { ask, left, shown, write } = useTalk();
</script>

<template>
  <TrunkLine is-eager near>
    <template #title>
      <TrunkTitle text="Ask me anything">No bot here. Pick a question, or send me your own.</TrunkTitle>
    </template>

    <AskTurn v-for="turn in shown" :key="turn.id" class="turn" :turn />
    <AskNext class="next" :left @ask="ask" @write="write" />
  </TrunkLine>
</template>

<style scoped>
/* Until the app takes over, the page shows how it opens; a browser without scripts keeps every answer and nothing to press. */
:root[data-motion]:not([data-ready]) .turn ~ .turn,
:root:not([data-motion]) .next {
  @apply hidden;
}
</style>
