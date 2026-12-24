<script setup lang="ts">
import type { TopicName } from "~/utils/ask/topics";

const { say, title, topic } = defineProps<{ say?: string; title?: string; topic?: TopicName }>();

const mark = useTemplateRef<HTMLElement>("mark");
const hasLanded = useStation(mark);
</script>

<template>
  <section class="stop" :data-landed="hasLanded" :data-topic="topic">
    <div ref="mark" class="cell">
      <div class="mark">
        <slot name="mark"><span class="dot" /></slot>
      </div>
    </div>
    <div class="body">
      <h2 v-if="title" class="title beside">{{ title }}</h2>
      <p v-if="say" class="say">{{ say }}</p>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.stop {
  @apply relative grid gap-x-gap;
  grid-template-columns: var(--spacing-mark) minmax(0, 1fr);
}

.cell {
  @apply size-mark;
}

/* Marks are drawn once, at 72 px, and a phone shows them at the size of its own spine. */
.mark {
  @apply grid size-18 place-items-center max-md:[zoom:calc(40/72)];
}

.dot {
  @apply size-3.5 rounded-full bg-ink;
}

.body {
  @apply min-w-0;

  & > * + :slotted(*) {
    @apply mt-8;
  }

  & > .title + :slotted(p) {
    @apply mt-5;
  }

  & > :slotted(p + p) {
    @apply mt-4;
  }
}

.title {
  @apply text-stop;
}

[data-near="true"] > .stop .title {
  @apply text-step;
}

.body > .say {
  @apply mt-5 max-w-155 text-say text-ink-secondary;
}

@media screen {
  :root[data-motion="on"] .stop .mark {
    transition:
      scale 620ms var(--ease-land),
      opacity var(--duration-instant);
  }

  :root[data-motion="on"] .body > *,
  :root[data-motion="on"] .body > :slotted(*) {
    transition:
      translate var(--duration-arrive) var(--ease-out),
      opacity var(--duration-arrive) var(--ease-out);
    transition-delay: calc(80ms + var(--order, 0) * 70ms);
  }

  :root[data-motion="on"] .stop[data-landed="false"] .mark {
    @apply scale-12 opacity-0;
  }

  :root[data-motion="on"] .stop[data-landed="false"] .body > *,
  :root[data-motion="on"] .stop[data-landed="false"] .body > :slotted(*) {
    @apply translate-y-4.5 opacity-0;
  }
}

.say {
  --order: 1;
}

.body > :slotted(:nth-child(2)) {
  --order: 1;
}

.body > :slotted(:nth-child(3)) {
  --order: 2;
}

.body > :slotted(:nth-child(4)) {
  --order: 3;
}
</style>
