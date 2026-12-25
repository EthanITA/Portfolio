<script setup lang="ts">
import { details, tiers } from "~/utils/shell/facts";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

const { description, name } = seo.shell;

usePage(seo.shell);
useSchemaOrg([
  defineSoftwareApp({
    name,
    description,
    applicationCategory: "DeveloperApplication",
    author: { "@id": links.identity },
  }),
]);
</script>

<template>
  <TrunkLine>
    <template #title>
      <TrunkTitle text="Plain words in, a shell command out">
        AI Shell sits in your terminal. Type
        <code class="key">?</code>
        and say what you want.
      </TrunkTitle>
    </template>

    <TrunkStop title="Try it">
      <template #mark><ShellMark /></template>
      <ShellDemo />
    </TrunkStop>

    <TrunkStop title="The command decides what happens">
      <SiteRows :rows="tiers" />
    </TrunkStop>

    <TrunkStop
      title="A second model rates every command"
      say="The model that wrote a command is never asked whether it's dangerous. When the second one can't answer, the command waits for you. It's a seatbelt, not a locked door, so read what lands on your line."
    />

    <TrunkStop title="The details">
      <SiteRows :rows="details" />
    </TrunkStop>
  </TrunkLine>
</template>

<style scoped>
.key {
  @apply font-mono text-ink;
}
</style>
