<script setup lang="ts">
import { habits } from "~/utils/sage/habits";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

const { description, name } = seo.sage;

usePage(seo.sage);
useSchemaOrg([
  defineSoftwareApp({
    name,
    description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS",
    author: { "@id": links.identity },
  }),
]);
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
