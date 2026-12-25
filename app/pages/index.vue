<script setup lang="ts">
import { AgentAvatar } from "@cela/design";

import { Cast } from "~/utils/site/cast";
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
</script>

<template>
  <TrunkLine>
    <template #title>
      <TrunkTitle size="hero" text="I build AI products end to end">
        Software engineer at Klarna, AI product engineer at Moneyfarm, and the maker of Sidecar and AI Shell.
        <template #after><SiteFilm /></template>
      </TrunkTitle>
    </template>

    <TrunkStop
      title="Sidecar"
      topic="sidecar"
      say="Many Claude Code agents, one Mac app. A lead splits the work, a team builds it, and you only hear from them when they need an answer."
    >
      <template #mark><AgentAvatar v-bind="Cast.chief" :size="72" follow="pointer" /></template>
      <div class="ways">
        <a class="ink-btn ink-btn--primary action" :href="links.sidecar">See Sidecar</a>
        {{ " " }}
        <a class="ink-btn ink-btn--secondary action" :href="links.sidecarSource">GitHub</a>
      </div>
      <SidecarTeams class="show" />
    </TrunkStop>

    <TrunkStop
      title="AI Shell"
      topic="shell"
      say="Say what you want in plain words. It writes the command, runs it if it only looks, and stops before anything you can't take back."
    >
      <template #mark><ShellMark /></template>
      <div class="ways">
        <NuxtLink class="ink-btn ink-btn--secondary action" to="/shell">See AI Shell</NuxtLink>
      </div>
      <ShellDemo class="show" />
    </TrunkStop>

    <TrunkStop title="Work" topic="work">
      <template #mark><SiteMonogram /></template>
      <WorkStage />
    </TrunkStop>

    <TrunkStop topic="how">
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
