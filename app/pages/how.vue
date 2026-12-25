<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import { rules } from "~/utils/how/rules";
import { Cast } from "~/utils/site/cast";
import { seo } from "~/utils/site/seo";

interface Step {
  isMine?: boolean;
  name: string;
  what: string;
}

usePage(seo.how);

const steps: Step[] = [
  { name: "Read", what: "What I typed, what I meant and what it forces." },
  { name: "Board", what: "The tasks, up before the first edit." },
  { name: "Build", what: "In small steps." },
  { name: "Prove", what: "Each step, with a check that could disagree." },
  { name: "Review", what: "Mine, before anything leaves.", isMine: true },
  { name: "Ship", what: "Merged into main." },
];
</script>

<template>
  <TrunkLine near>
    <template #title>
      <TrunkTitle text="Eight rules my agents work under">
        Agents write a lot of my code. I review what they ship, and nothing goes out under my name that I can't explain.
      </TrunkTitle>
    </template>

    <TrunkStop v-for="({ rule, why }, index) in rules" :key="rule" :title="rule" :say="why">
      <template #mark>
        <span class="number">{{ index + 1 }}</span>
      </template>
    </TrunkStop>

    <TrunkStop title="From the ask to shipped">
      <ol>
        <li v-for="{ isMine, name, what } in steps" :key="name" class="step">
          <SiteMonogram v-if="isMine" :size="40" />
          <AgentAvatar v-else v-bind="Cast.pike" :size="40" />
          <h3 class="name">{{ name }}</h3>
          <p>{{ what }}</p>
        </li>
      </ol>
    </TrunkStop>
  </TrunkLine>
</template>

<style scoped>
.number {
  @apply grid size-14 place-items-center rounded-full border border-line-strong bg-ground font-mono text-xl font-medium tabular-nums;
}

.step {
  @apply grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-5 gap-y-1 border-t border-line py-5 text-row text-ink-secondary md:grid-cols-[40px_160px_minmax(0,1fr)];

  & > p {
    @apply max-md:col-start-2;
  }
}

.name {
  @apply text-name text-ink;
}
</style>
