<script setup lang="ts">
import { Cues } from "@cela/design";

const { size = "page", text } = defineProps<{ size?: "hero" | "page"; text: string }>();

const stop = useTemplateRef<HTMLElement>("stop");
const hasLeft = useOrigin(stop);

// Between pages the full stop travels from title to title, so it swells in on the first load alone.
const isFirst = import.meta.server || useNuxtApp().isHydrating;

const words = text.split(" ");
const cues = Cues.stagger({ count: words.length + 1, gap: 0.06, timing: { at: isFirst ? 0 : 0.18, for: 0.7 } });
const first = words.slice(0, -1).map((word, index) => ({ cue: Cues.style(cues[index] ?? {}), word }));
const last = { cue: Cues.style(cues[words.length - 1] ?? {}), word: words.at(-1) };
const swell = Cues.style(cues.at(-1) ?? {});
</script>

<template>
  <div class="title" :data-size="size">
    <h1 class="words">
      <template v-for="({ cue, word }, index) in first" :key="index">
        <span class="ink-kinetic__mask">
          <span class="ink-cue ink-rise" :style="cue">{{ word }}</span>
        </span>
        {{ " " }}
      </template>
      <span class="last">
        <span class="ink-kinetic__mask">
          <span class="ink-cue ink-rise" :style="last.cue">{{ last.word }}</span>
        </span>
        <span class="spoken">.</span>
        <span
          ref="stop"
          class="stop"
          :class="{ 'ink-cue ink-swell': isFirst }"
          :style="isFirst ? swell : undefined"
          :data-gone="hasLeft"
          aria-hidden="true"
        />
      </span>
    </h1>
    <div class="lead">
      <p><slot /></p>
      <slot name="after" />
    </div>
  </div>
</template>

<style scoped>
.title {
  @apply flex flex-col justify-end px-pad;

  &[data-size="hero"] {
    @apply pb-[clamp(112px,11vw,150px)];
    min-height: min(100svh - 88px, 800px);
  }

  &[data-size="page"] {
    @apply pt-[clamp(72px,12vw,180px)] pb-[clamp(88px,11vw,170px)];
  }
}

.words {
  @apply text-page;
  margin-left: -0.05em;
}

[data-size="hero"] .words {
  @apply text-hero;
}

.last {
  @apply whitespace-nowrap;
}

.spoken {
  @apply sr-only;
}

.stop {
  @apply inline-block rounded-full bg-ink;
  width: 0.15em;
  height: 0.15em;
  margin-left: 0.05em;
  view-transition-name: drop;
  transition: transform var(--duration-arrive) var(--ease-land);

  &[data-gone="true"] {
    transform: scale(0);
    transition: none;
    view-transition-name: none;
  }
}

.lead {
  @apply mt-10 w-full max-w-110 self-end text-xl/7.5 text-ink-secondary max-md:self-start;
}
</style>
