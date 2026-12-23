<script setup lang="ts">
import type { Run } from "~/utils/site/text";

const { runs } = defineProps<{ runs: Run[] }>();
</script>

<template>
  <template v-for="(run, index) in runs" :key="index">
    <template v-if="typeof run === 'string'">{{ run }}</template>
    <code v-else-if="'code' in run" class="code">{{ run.code }}</code>
    <strong v-else-if="'strong' in run" class="strong">{{ run.strong }}</strong>
    <span v-else class="metric">{{ run.metric }}</span>
  </template>
</template>

<style scoped>
.code {
  @apply font-mono text-[0.92em] text-ink;
}

.strong {
  @apply font-medium text-ink;
}

.metric {
  @apply font-medium text-ink tabular-nums;
}
</style>
