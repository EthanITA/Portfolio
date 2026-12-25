<script setup lang="ts">
import { useIntersectionObserver, useTimeoutFn } from "@vueuse/core";

import { asks } from "~/utils/shell/asks";
import { Replay } from "~/utils/shell/replay";

const isOn = useMotion();
const screen = useTemplateRef<HTMLElement>("screen");
const ask = ref(asks[0]);
const replay = ref<Replay>({ phase: "done" });

const typed = computed(() =>
  replay.value.phase === "typing" ? ask.value.typed.slice(0, replay.value.typed) : ask.value.typed,
);

const { start } = useTimeoutFn(
  () => {
    replay.value = Replay.next(replay.value, ask.value.typed.length);
    if (replay.value.phase !== "done") start();
  },
  () => Replay.PAUSE[replay.value.phase],
  { immediate: false },
);

const play = (picked = ask.value): void => {
  ask.value = picked;
  replay.value = isOn.value ? { phase: "typing", typed: 1 } : { phase: "done" };
  start();
};

const { stop } = useIntersectionObserver(
  screen,
  ([entry]) => {
    if (!entry?.isIntersecting) return;
    stop();
    play();
  },
  { threshold: 0.6 },
);
</script>

<template>
  <div class="demo">
    <div class="asks">
      <button
        v-for="one in asks"
        :key="one.label"
        class="ask"
        type="button"
        :aria-pressed="one.label === ask.label"
        @click="play(one)"
      >
        {{ one.label }}
      </button>
    </div>
    <div ref="screen" class="screen" aria-live="polite" :aria-busy="replay.phase !== 'done'">
      <p class="line">
        <span class="prompt" aria-hidden="true">~</span>
        <span>
          <span>{{ typed }}</span>
          <span v-if="replay.phase === 'typing'" class="caret" />
        </span>
      </p>
      <p v-if="replay.phase === 'waiting'" class="out waiting">thinking</p>
      <template v-if="replay.phase === 'done'">
        <p v-if="ask.note" class="note" :data-tier="ask.tier">{{ ask.note }}</p>
        <p v-if="ask.tier === 'caution'" class="line">
          <span class="prompt" aria-hidden="true">~</span>
          <span>
            <span>{{ ask.command }}</span>
            <span class="caret" />
          </span>
        </p>
        <p v-else class="out">{{ ask.command }}</p>
        <p v-if="ask.output" class="out">{{ ask.output }}</p>
        <p v-if="ask.tier === 'danger'" class="line">
          <span class="prompt" aria-hidden="true">?</span>
          <span>
            put it on your line? [y/N]
            <span class="caret" />
          </span>
        </p>
        <p class="says">{{ ask.says }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.demo {
  @apply flex flex-col gap-5;
}

.asks {
  @apply flex flex-wrap gap-2;
}

.ask {
  @apply h-11 cursor-pointer rounded-full bg-surface px-4.5 text-nav text-ink-secondary transition-colors duration-quick hover:text-ink;

  &[aria-pressed="true"] {
    @apply bg-invert text-on-invert;
  }

  &:focus-visible {
    @apply rounded-full;
  }
}

.screen {
  @apply flex min-h-83 flex-col rounded-xl bg-surface p-8 font-mono text-nav/6.5 max-md:min-h-100 max-md:p-5 max-md:text-[13px]/5.5;
}

.line {
  @apply flex gap-3 wrap-anywhere;
}

.prompt {
  @apply shrink-0 text-ink-tertiary;
}

.out {
  @apply ps-5.25 whitespace-pre-wrap text-ink-secondary wrap-anywhere;
}

.note {
  @apply ps-5.25;

  &[data-tier="caution"] {
    @apply text-caution;
  }

  &[data-tier="danger"] {
    @apply text-danger;
  }
}

.caret {
  @apply ms-0.75 inline-block h-4.5 w-2.25 bg-ink align-[-3px];
}

.says {
  @apply mt-auto pt-6 ink-text-body-lg text-ink;
}

@media (prefers-reduced-motion: no-preference) {
  .caret {
    animation: blink 1.06s steps(1) infinite;
  }

  .waiting {
    animation: ink-breathe 2s var(--ease-in-out) infinite;
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
