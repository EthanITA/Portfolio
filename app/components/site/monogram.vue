<script setup lang="ts">
const { size = 72 } = defineProps<{ size?: number }>();
</script>

<template>
  <span class="ink-person monogram" aria-hidden="true" :style="{ '--s': `${size}px`, fontSize: `${size / 3}px` }">
    MD
  </span>
</template>

<style scoped>
.monogram {
  @apply border-ink bg-ground;
}
</style>
