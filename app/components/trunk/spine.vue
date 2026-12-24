<script setup lang="ts">
import { clamp } from "@vueuse/core";

const { course, fall } = useFall();

const drawn = computed(() => {
  if (!course.value || !fall.value) return;
  const { end, first } = course.value;
  return clamp((fall.value.head - first) / (end - first), 0, 1);
});
const height = computed(() => course.value && `${course.value.end - course.value.first}px`);
</script>

<template>
  <span class="spine" aria-hidden="true" :data-drawn="!!fall" :style="{ '--drawn': drawn, '--height': height }" />
</template>

<style scoped>
/* It hangs from the bottom, so a page that grows would scroll along with it if the browser anchored to it. */
.spine {
  @apply absolute bottom-0 -z-1 w-0.5 origin-top bg-line-strong [overflow-anchor:none] print:hidden;
  height: var(--height, calc(100% - var(--spacing-mark) / 2));
  left: calc(var(--spacing-pad) + var(--spacing-mark) / 2 - 1px);
  scale: 1 var(--drawn, 1);
}

@media screen {
  :root[data-motion="on"] .spine[data-drawn="false"] {
    scale: 1 0;
  }
}
</style>
