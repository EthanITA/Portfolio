<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import type { Row } from "~/components/site/rows.vue";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

useHead({ titleTemplate: "%s" });
usePage(seo.home);
useSchemaOrg([
  defineSoftwareApp({
    name: "Sidecar",
    description: "A Mac app that runs many Claude Code agents at once. A lead splits the work and a team builds it.",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS",
    url: links.sidecar,
    author: { "@id": links.identity },
  }),
]);

const work: Row[] = [
  { name: "Klarna", text: ["The app 100 million people open every month"], aside: "Since 2025" },
  {
    name: "Moneyfarm",
    text: ["An AI concierge for clients, and the tests that decide when it ships"],
    aside: "Since 2026",
  },
  { name: "LexSA", text: ["An assistant that answers tax questions for professionals"], aside: "2024–2025" },
  { name: "Intellectual.AI", text: ["A custom GPT, 200,000 conversations in"], aside: "Since 2023" },
  { name: "Sage", text: ["A voice assistant in the Mac's notch"], aside: "My own", to: "/sage" },
];
</script>

<template>
  <TrunkLine>
    <template #title>
      <TrunkTitle size="hero" text="I build AI products end to end">
        Software engineer at Klarna, AI product engineer at Moneyfarm, and the maker of Sidecar and AI Shell.
      </TrunkTitle>
    </template>

    <TrunkStop
      title="Sidecar"
      say="Many Claude Code agents, one Mac app. A lead splits the work, a team builds it, and you only hear from them when they need an answer."
    >
      <template #mark><AgentAvatar name="Chief of Staff" rank="chief" :size="72" follow="pointer" /></template>
      <div class="ways">
        <a class="ink-btn ink-btn--primary action" :href="links.sidecar">See Sidecar</a>{{ " " }}
        <a class="ink-btn ink-btn--secondary action" :href="links.sidecarSource">GitHub</a>
      </div>
      <SidecarTeams class="show" />
    </TrunkStop>

    <TrunkStop
      title="AI Shell"
      say="Say what you want in plain words. It writes the command, runs it if it only looks, and stops before anything you can't take back."
    >
      <template #mark><ShellMark /></template>
      <div class="ways">
        <NuxtLink class="ink-btn ink-btn--secondary action" to="/shell">See AI Shell</NuxtLink>
      </div>
      <ShellDemo class="show" />
    </TrunkStop>

    <TrunkStop title="Work">
      <template #mark><SiteMonogram /></template>
      <SiteRows :rows="work" />
    </TrunkStop>

    <TrunkStop>
      <p class="pledge beside">
        Agents write a lot of my code. I wrote the rules they work under, I review what they ship, and nothing goes out
        under my name that I can't explain.
      </p>
      <div class="more"><NuxtLink class="link" to="/how">The eight rules</NuxtLink></div>
    </TrunkStop>
  </TrunkLine>
</template>

<style scoped>
.ways {
  @apply flex flex-wrap gap-3;
}

.show {
  @apply pt-10;
}

.more {
  @apply text-row;
}
</style>
