<script setup lang="ts">
import type { CvEntry } from "~/utils/site/cv";

const { entry } = defineProps<{ entry: CvEntry }>();
</script>

<template>
  <div class="entry">
    <div>
      <h3 class="title">{{ entry.title }}</h3>
      <p class="sub">
        <span>{{ entry.org }}</span>
        {{ " " }}
        <span class="when">{{ entry.when }}</span>
      </p>
    </div>
    <ul v-if="entry.points" class="points">
      <li v-for="(point, index) in entry.points" :key="index"><SiteRuns :runs="point" /></li>
    </ul>
    <p v-if="entry.note" class="note"><SiteRuns :runs="entry.note" /></p>
    <p v-if="entry.tech" class="tech">{{ entry.tech.join(", ") }}</p>
  </div>
</template>

<style scoped>
.entry {
  @apply flex break-inside-avoid flex-col gap-2 text-ink-secondary print:gap-0.5;
}

.title {
  @apply ink-text-heading text-ink print:text-sm/5;
}

.sub {
  @apply flex flex-wrap items-baseline justify-between gap-x-4 text-nav print:text-xs/4.5;
}

.when {
  @apply tabular-nums;
}

.points {
  @apply flex list-disc flex-col gap-1 ps-4.5 text-nav print:gap-0 print:text-xs/4.5;

  & li::marker {
    @apply text-ink-tertiary;
  }
}

.note {
  @apply text-nav print:text-xs/4.5;
}

.tech {
  @apply ink-text-small text-ink-tertiary print:text-[11px]/4;
}
</style>
