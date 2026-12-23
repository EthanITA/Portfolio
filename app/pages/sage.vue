<script setup lang="ts">
import type { Row } from "~/components/site/rows.vue";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

const { description, title } = seo.sage;

useSeoMeta({ title, description });
defineOgImage("Card", { title: "Sage, a Mac assistant in the notch" });
useSchemaOrg([
  defineSoftwareApp({
    name: title,
    description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS",
    author: { "@id": links.identity },
  }),
]);

const habits: Row[] = [
  { name: "Hold to talk", text: ["Hold right Option and talk, in English, Italian or Chinese."] },
  {
    name: "Steps you can watch",
    text: ['Say "I want to join the standup" and it finds the event, opens the call and turns your mic and camera off.'],
  },
  { name: "Asks first", text: ["A step others would see, that moves money or can't be undone, waits for your yes."] },
  { name: "Hands it back", text: ["It never presses Pay or Send. It outlines the button and leaves it to you."] },
];
</script>

<template>
  <TrunkLine>
    <template #title>
      <TrunkTitle text="Sage, a Mac assistant in the notch">
        Hold a key, say what you want, let go. Sage does the steps one after another.
      </TrunkTitle>
    </template>

    <TrunkStop title="How it behaves">
      <SiteRows :rows="habits" />
    </TrunkStop>
  </TrunkLine>
</template>
