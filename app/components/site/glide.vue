<script setup lang="ts">
import { Clock } from "@cela/design";
import { useResizeObserver } from "@vueuse/core";

const shell = useTemplateRef<HTMLElement>("shell");
const content = useTemplateRef<HTMLElement>("content");
let height = 0;
let glide: Animation | undefined;

const frameOf = (tall: number): Keyframe => ({ height: `${tall}px`, overflow: "clip" });

// The layout is at its new height at once, so whatever measures it is right, and only the picture catches up.
useResizeObserver(content, () => {
  if (!shell.value || !content.value) return;
  const from = glide?.playState === "running" ? shell.value.offsetHeight : height;
  height = content.value.offsetHeight;
  glide?.cancel();
  if (from === height || Clock.reduced()) return;
  const { transitionDuration, transitionTimingFunction: easing } = getComputedStyle(shell.value);
  const duration = Number.parseFloat(transitionDuration) * 1000;
  glide = shell.value.animate([from, height].map(frameOf), { duration, easing });
});
</script>

<template>
  <div ref="shell" class="glide">
    <div ref="content"><slot /></div>
  </div>
</template>

<style scoped>
.glide {
  transition: height var(--duration-base) var(--ease-out);
}
</style>
