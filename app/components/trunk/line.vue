<script setup lang="ts">
const { near = false } = defineProps<{ near?: boolean }>();

const stops = useTemplateRef<HTMLElement>("stops");
useTrunk(stops);
</script>

<template>
  <div class="trunk">
    <div ref="stops" class="fall">
      <slot name="title" />
      <div class="stops" :data-near="near">
        <TrunkSpine />
        <slot />
      </div>
      <TrunkDrop />
    </div>
    <TrunkFlood>
      <SiteContact />
    </TrunkFlood>
  </div>
</template>

<style scoped>
.trunk {
  @apply relative isolate overflow-x-clip;
}

.fall {
  @apply relative;
}

.stops {
  @apply relative flex flex-col gap-between px-pad pb-between;

  &[data-near="true"] {
    @apply gap-near;
  }
}
</style>
