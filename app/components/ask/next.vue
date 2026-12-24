<script setup lang="ts">
import { AgentAvatar, Composer } from "@cela/design";

import type { Turn } from "~/utils/ask/talk";
import { chief } from "~/utils/site/chief";

const { isWriting = false, left } = defineProps<{ isWriting?: boolean; left: Turn[] }>();
const emit = defineEmits<{ ask: [turn: Turn]; stop: []; write: [question: string] }>();
const words = ref("");
</script>

<template>
  <div class="next">
    <div v-if="left.length" class="left" role="group" aria-label="Questions">
      <button
        v-for="turn in left"
        :key="turn.id"
        class="ink-btn ink-btn--secondary action"
        type="button"
        :data-space="`ask-${turn.id}`"
        @click="emit('ask', turn)"
      >
        {{ turn.question }}
      </button>
    </div>
    <div data-space="ask-write" data-space-move="carry">
      <Composer
        v-model="words"
        class="own"
        label="Your question"
        placeholder="Ask something else"
        :busy="isWriting"
        @send="emit('write', $event)"
        @stop="emit('stop')"
      >
        <template #start>
          <AgentAvatar
            v-bind="chief"
            :follow="words ? '.own textarea' : 'pointer'"
            :size="28"
            :state="isWriting ? 'working' : 'idle'"
          />
        </template>
      </Composer>
    </div>
  </div>
</template>

<style scoped>
.next {
  @apply ml-[calc(var(--spacing-mark)+var(--spacing-gap))] flex flex-col gap-6;
}

.left {
  @apply flex flex-wrap justify-end gap-3;
}

/* Safari zooms the page into a field whose words are under 16 px. */
.own {
  @apply max-w-none;

  & :deep(.ink-composer__input) {
    @apply field-sizing-content text-base;
  }
}
</style>
