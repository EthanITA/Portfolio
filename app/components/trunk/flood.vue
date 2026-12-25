<script setup lang="ts">
const { fall } = useFall();
</script>

<template>
  <section class="flood" data-theme="light" :data-full="!fall || fall.flood >= 1" :style="{ '--flood': fall?.flood }">
    <slot />
  </section>
</template>

<style scoped>
.flood {
  @apply relative bg-ground text-ink print:hidden;

  &[data-full="false"] {
    clip-path: circle(
      calc(var(--flood) * var(--flood) * hypot(100vw, 100vh) * 1.05) at
        calc(var(--spacing-pad) + var(--spacing-mark) / 2) 0
    );
  }
}
</style>
