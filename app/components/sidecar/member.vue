<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import type { Member } from "~/utils/sidecar/team";

const { isLead = false, member } = defineProps<{ isLead?: boolean; member: Member }>();
</script>

<template>
  <div class="member" :data-lead="isLead">
    <AgentAvatar
      :name="member.name"
      :rank="isLead ? 'lead' : 'member'"
      :state="member.state"
      :size="isLead ? 48 : 32"
    />
    <p>
      <span class="name">{{ member.name }}</span>
      {{ " " }}
      <span class="says">{{ member.says }}</span>
    </p>
  </div>
</template>

<style scoped>
.member {
  @apply flex items-center gap-3.5 py-2.5 ps-2;

  &[data-lead="true"] {
    @apply ps-0 pt-0 pb-5;
  }
}

.name {
  @apply block ink-text-body-lg font-medium;

  [data-lead="true"] & {
    @apply text-xl/6.5;
  }
}

.says {
  @apply block text-nav/5 text-ink-secondary;
}
</style>
