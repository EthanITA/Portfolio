<script setup lang="ts">
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

interface Chapter {
  what: string[];
  when: string;
}

useSeoMeta({ title: seo.about.title, description: seo.about.description });
useSchemaOrg([defineWebPage({ "@type": ["AboutPage", "ProfilePage"], mainEntity: { "@id": links.identity } })]);
defineOgImage("Card", { title: "I don't know what I don't know, so I go and find out" });

const chapters: Chapter[] = [
  { when: "High school", what: ["Built a small humanoid robot driven from a smartphone, for my diploma."] },
  { when: "2017", what: ["Computer science at the University of Bologna."] },
  {
    when: "2021",
    what: ["Salesforce consultant at Deloitte Digital. I led the rollout of Receptionist 2.0 across client branches."],
  },
  { when: "2022", what: ["Started freelancing. Seven engagements since, each run from the first call to the invoice."] },
  {
    when: "2023",
    what: [
      "Full stack engineer on Onesait Platform at Indra, a B2B product for Italian energy companies.",
      "Twilight, a demand test with paid ads: 979 visitors and 113 leads.",
    ],
  },
  {
    when: "2024",
    what: [
      "MBA at Bologna Business School, and Startup Geeks.",
      "LexSA, an AI assistant for tax professionals, built alone end to end.",
    ],
  },
  { when: "2025", what: ["Software engineer at Klarna."] },
  { when: "2026", what: ["AI product engineer at Moneyfarm, and Cela, where I build Sidecar and AI Shell."] },
];
</script>

<template>
  <TrunkLine near>
    <template #title>
      <TrunkTitle text="I don't know what I don't know, so I go and find out">
        I studied computer science in Bologna and later took an MBA, because I want to build a business and not only the
        software inside it. Based in Milan, Italian native, English at work.
      </TrunkTitle>
    </template>

    <TrunkStop v-for="{ what, when } in chapters" :key="when" :title="when">
      <p v-for="line in what" :key="line" class="what">{{ line }}</p>
    </TrunkStop>
  </TrunkLine>
</template>

<style scoped>
.what {
  @apply max-w-155 text-say text-ink-secondary;
}
</style>
