<script setup lang="ts">
import { Fall } from "~/utils/trunk/fall";

const { course, fall } = useFall();

const drop = computed(() => {
  if (!course.value || !fall.value) return;
  const { flood, head } = fall.value;
  if (head <= course.value.from.y + 1 || flood > 0.3) return;
  return { outline: Fall.outline(course.value, fall.value), x: Fall.across(course.value, head), y: head };
});
</script>

<template>
  <svg v-if="drop" class="drop" aria-hidden="true" :style="{ translate: `${drop.x}px ${drop.y}px` }">
    <path :d="drop.outline" />
  </svg>
</template>

<style scoped>
.drop {
  @apply pointer-events-none absolute top-0 left-0 -z-1 size-px overflow-visible fill-ink print:hidden;
}
</style>
