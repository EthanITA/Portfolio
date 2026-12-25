<script setup lang="ts">
import { Button } from "@cela/design";

import { asking, shipping, teams } from "~/utils/sidecar/team";

const hasShipped = ref(false);
const last = computed(() => (hasShipped.value ? shipping : asking));
</script>

<template>
  <div class="teams" aria-live="polite" data-example>
    <div v-for="{ lead, members } in [...teams, last]" :key="lead.agent.name">
      <SidecarMember :member="lead" is-lead />
      <SidecarMember v-for="member in members" :key="member.agent.name" class="ink-arrive" :member />
      <Button v-if="lead.agent.state === 'needs'" class="yes" size="lg" @click="hasShipped = true">Ship it</Button>
    </div>
  </div>
</template>

<style scoped>
.teams {
  @apply grid gap-x-8 gap-y-6 md:grid-cols-3;
}

.yes {
  @apply ms-15.5 h-11;
}
</style>
