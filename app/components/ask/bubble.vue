<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import type { Bubble } from "~/utils/ask/talk";

const { bubble, isPlain = false } = defineProps<{ bubble: Bubble; isPlain?: boolean }>();
</script>

<template>
  <div class="bubble" :data-kind="bubble.kind" :data-plain="isPlain">
    <p v-if="bubble.kind === 'text'">{{ bubble.text }}</p>
    <WorkDrops v-else-if="bubble.kind === 'picture'" :picture="bubble.picture" />
    <template v-else-if="bubble.kind === 'faces'">
      <AgentAvatar
        v-for="agent in bubble.agents"
        :key="agent.name"
        v-bind="agent"
        :size="isPlain ? 32 : 48"
        state="working"
      />
    </template>
    <NuxtLink v-else-if="bubble.kind === 'link'" class="ink-btn ink-btn--secondary action" :to="bubble.to">
      {{ bubble.label }}
    </NuxtLink>
    <p v-else-if="bubble.kind === 'waiting'" class="waiting">Thinking</p>
    <SiteEmail v-else-if="bubble.question" class="ink-btn ink-btn--secondary action" :question="bubble.question">
      Email me this question
    </SiteEmail>
    <SiteEmail v-else class="ink-btn ink-btn--primary action" />
  </div>
</template>

<style scoped>
.bubble {
  @apply max-w-155 rounded-xl bg-surface-raised px-6 py-4 text-say text-ink max-md:px-5 max-md:py-3.5;

  &[data-kind="email"],
  &[data-kind="link"] {
    @apply bg-transparent p-0;
  }

  &[data-kind="faces"] {
    @apply flex flex-wrap gap-4;
  }

  &[data-kind="picture"] {
    @apply w-64;
  }

  &[data-plain="true"] {
    @apply rounded-none bg-transparent p-0 text-row;

    &[data-kind="picture"] {
      @apply w-32;
    }
  }
}

.waiting {
  @apply text-ink-secondary motion-safe:animate-[ink-breathe_2s_var(--ease-in-out)_infinite];
}

/* A face is drawn by a script, so a browser without them gets no empty bubble. */
:root:not([data-motion]) .bubble[data-kind="faces"] {
  @apply hidden;
}

@media screen {
  :root[data-motion="on"] .bubble {
    transition:
      translate var(--duration-arrive) var(--ease-out),
      opacity var(--duration-arrive) var(--ease-out);
    transition-delay: calc(80ms + var(--order) * 110ms);

    @starting-style {
      @apply translate-y-4.5 opacity-0;
    }
  }

  :root[data-motion="on"] [data-landed="false"] .bubble {
    @apply translate-y-4.5 opacity-0;
  }
}
</style>
