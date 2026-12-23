<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import { seo } from "~/utils/site/seo";

interface Rule {
  rule: string;
  why: string;
}

interface Step {
  isMine?: boolean;
  name: string;
  what: string;
}

useSeoMeta({ title: seo.how.title, description: seo.how.description });
defineOgImage("Card", { title: "Eight rules my agents work under" });

const rules: Rule[] = [
  {
    rule: "The board goes up before the first edit.",
    why: "I run several agents at once, and the board is how I see what each one is doing.",
  },
  { rule: "Never guess a fact a lookup could settle.", why: "Every claim rests on something read in that session." },
  {
    rule: "A comment says why, or it doesn't exist.",
    why: "A comment that narrates the code is the first thing to go stale.",
  },
  { rule: "Files change through file tools, never the shell.", why: "So every change is one I can read before it lands." },
  {
    rule: "Nothing is created under my name unless I asked for it.",
    why: "No ticket, merge request or pushed branch shows up as a side effect.",
  },
  {
    rule: "Fix the cause, not the symptom.",
    why: "Cleaning up the damage is step one. The fix is whatever made it possible.",
  },
  {
    rule: "Whether it looks right is my call.",
    why: "Agents prove the logic with types, builds and tests, and I look at what people will see.",
  },
  {
    rule: "A rule I keep breaking is a missing hook.",
    why: "A rule that matters gets a script that stops the agent, not another sentence.",
  },
];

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
      <template #mark><span class="number">{{ index + 1 }}</span></template>
    </TrunkStop>

    <TrunkStop title="From the ask to shipped">
      <ol>
        <li v-for="{ isMine, name, what } in steps" :key="name" class="step">
          <SiteMonogram v-if="isMine" :size="40" />
          <AgentAvatar v-else name="Nova" :size="40" />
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
