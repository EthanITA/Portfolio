<script setup lang="ts">
import { useIntersectionObserver } from "@vueuse/core";

import type { Job } from "~/utils/work/jobs";

const { job } = defineProps<{ isOn?: boolean; job: Job }>();
const emit = defineEmits<{ reach: [] }>();

const row = useTemplateRef<HTMLElement>("row");

// A row is reached as it crosses one line, a little under the middle of the screen, so there is only ever one.
useIntersectionObserver(row, ([entry]) => entry?.isIntersecting && emit("reach"), { rootMargin: "-55% 0px -45% 0px" });
</script>

<template>
  <li ref="row" class="row" :data-on="isOn" @focusin="emit('reach')" @pointerenter="emit('reach')">
    <img class="logo" :src="job.logo" alt="" width="48" height="48" />
    <div class="body">
      <h3 class="name">
        <NuxtLink v-if="job.to" class="link" :to="job.to">{{ job.name }}</NuxtLink>
        <template v-else>{{ job.name }}</template>
      </h3>
      <p class="text">{{ job.text }}</p>
      <p v-if="job.when" class="when">{{ job.when }}</p>
    </div>
  </li>
</template>

<style scoped>
.row {
  @apply flex min-h-42 gap-5 border-t border-line py-7;
}

.logo {
  @apply size-12 shrink-0 object-contain transition duration-slow max-md:size-10;

  [data-on="false"] > & {
    @apply opacity-60 grayscale;
  }
}

.body {
  @apply text-row text-ink-secondary;
}

.name {
  @apply flex min-h-12 items-center text-name text-ink transition-colors duration-slow max-md:min-h-10;
}

.text {
  @apply max-w-120 transition-colors duration-slow;
}

.name,
.name > .link,
.text {
  [data-on="false"] & {
    @apply text-ink-tertiary;
  }
}

.when {
  @apply mt-2 text-nav text-ink-tertiary tabular-nums;
}
</style>
