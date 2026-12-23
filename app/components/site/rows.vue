<script setup lang="ts">
import type { Run } from "~/utils/site/text";

export interface Row {
  aside?: string;
  name: string;
  text: Run[];
  to?: string;
}

const { rows } = defineProps<{ rows: Row[] }>();
</script>

<template>
  <ul>
    <li v-for="{ aside, name, text, to } in rows" :key="name" class="row">
      <h3 class="name">
        <NuxtLink v-if="to" class="link" :to>{{ name }}</NuxtLink>
        <template v-else>{{ name }}</template>
      </h3>
      <p><SiteRuns :runs="text" /></p>
      <p v-if="aside" class="aside">{{ aside }}</p>
    </li>
  </ul>
</template>

<style scoped>
.row {
  @apply grid items-baseline gap-x-8 gap-y-2 border-t border-line py-6 text-row text-ink-secondary md:grid-cols-[minmax(0,260px)_minmax(0,1fr)_auto];
}

.name {
  @apply text-name text-ink;
}

.aside {
  @apply text-ink tabular-nums;
}
</style>
