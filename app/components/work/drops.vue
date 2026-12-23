<script setup lang="ts">
import type { Picture } from "~/utils/work/picture";

const { picture } = defineProps<{ picture: Picture }>();
</script>

<template>
  <svg class="drops" viewBox="0 0 200 200" aria-hidden="true" :style="{ '--radius': picture.radius }">
    <circle
      v-for="({ x, y }, index) in picture.drops"
      :key="index"
      class="drop"
      r="1"
      :style="{ '--x': x.toFixed(1), '--y': y.toFixed(1), '--index': index }"
    />
  </svg>
</template>

<style scoped>
.drops {
  @apply block w-full overflow-visible;
}

.drop {
  @apply fill-ink;
  transform: translate(calc(var(--x) * 1px), calc(var(--y) * 1px)) scale(var(--radius));
}

@media screen {
  :root[data-motion="on"] .drop {
    transition: transform 850ms var(--ease-out);
    transition-delay: calc(var(--index) * 2.5ms);
  }

  /* Until the drop lands they all wait where it will, on the mark at the head of the section. */
  :root[data-motion="on"] [data-landed="false"] .drop {
    transform: translate(-340px, 20px) scale(var(--radius));

    @variant max-md {
      transform: translate(-30px, -60px) scale(var(--radius));
    }
  }
}
</style>
