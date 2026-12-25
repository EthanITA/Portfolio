<script setup lang="ts">
import { Button, Icon } from "@cela/design";

import { film } from "~/utils/site/film";

const link = useTemplateRef<HTMLElement>("link");
const stage = useTemplateRef<HTMLDialogElement>("stage");
const video = useTemplateRef<HTMLVideoElement>("video");
const origin = ref({ x: 0, y: 0 });
const hasControls = ref(false);

// Closing before the first frame rejects play(), and the player's own controls cover a browser that refuses it.
const open = async (): Promise<void> => {
  if (!link.value || !stage.value || !video.value) return;
  const { height, left, top, width } = link.value.getBoundingClientRect();
  origin.value = { x: left + width / 2, y: top + height / 2 };
  hasControls.value = false;
  await nextTick();
  stage.value.showModal();
  video.value.currentTime = 0;
  await video.value.play().catch(() => undefined);
};

const close = (): void => stage.value?.close();

useSchemaOrg([
  defineVideo({
    name: film.name,
    description: film.description,
    contentUrl: film.src,
    duration: "PT30S",
    thumbnailUrl: film.poster,
    uploadDate: "2026-12-24",
  }),
]);
</script>

<template>
  <div class="film">
    <a ref="link" class="ink-btn ink-btn--secondary action" :href="film.src" @click.exact.prevent="open">
      <Icon name="play" />
      Watch the film
      <span class="length">{{ film.length }}</span>
    </a>
    <dialog
      ref="stage"
      class="stage"
      aria-label="The film"
      :style="{ '--x': `${origin.x}px`, '--y': `${origin.y}px` }"
      @close="video?.pause()"
      @keydown="hasControls = true"
      @pointerdown="hasControls = true"
      @pointermove="hasControls = true"
    >
      <video
        ref="video"
        class="picture"
        :controls="hasControls"
        playsinline
        preload="none"
        :src="film.stream"
        @ended="close"
      />
      <Button class="shut" @click="close">Close</Button>
    </dialog>
  </div>
</template>

<style scoped>
.film {
  @apply mt-7 print:hidden;
}

.length {
  @apply text-ink-tertiary tabular-nums;
}

/* The film opens out of the button that was pressed and closes back into it. */
.stage {
  @apply m-0 h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden bg-ground text-ink;
  clip-path: circle(0 at var(--x) var(--y));

  &[open] {
    @apply grid;
    clip-path: circle(150vmax at var(--x) var(--y));

    @starting-style {
      clip-path: circle(0 at var(--x) var(--y));
    }
  }

  &::backdrop {
    @apply bg-transparent;
  }
}

.picture {
  @apply max-h-full w-full outline-none;
}

.shut {
  @apply absolute top-5 right-5;
}

:global(html:has(.stage[open])) {
  @apply overflow-hidden;
}

:root[data-motion="on"] .stage {
  transition:
    clip-path var(--duration-travel) var(--ease-in-out),
    display var(--duration-travel) allow-discrete,
    overlay var(--duration-travel) allow-discrete;
}
</style>
