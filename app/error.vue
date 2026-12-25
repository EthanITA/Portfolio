<script setup lang="ts">
import { AgentAvatar } from "@cela/design";
import type { NuxtError } from "#app";

import { Cast } from "~/utils/site/cast";

const { error } = defineProps<{ error: NuxtError }>();

useSeoMeta({ title: String(error.status) });
</script>

<template>
  <NuxtLayout>
    <section class="lost">
      <AgentAvatar v-bind="Cast.chief" :size="72" asleep />
      <h1 class="title">There's nothing at this address.</h1>
      <NuxtLink class="ink-btn ink-btn--primary action" to="/">Back to the start</NuxtLink>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.lost {
  @apply flex min-h-[calc(100svh-88px)] flex-col items-start justify-end gap-10 px-pad pb-[clamp(112px,11vw,150px)];
}

.title {
  @apply text-page;
}
</style>
