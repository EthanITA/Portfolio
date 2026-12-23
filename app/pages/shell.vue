<script setup lang="ts">
import type { Row } from "~/components/site/rows.vue";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

const { description, title } = seo.shell;

useSeoMeta({ title, description });
defineOgImage("Card", { title: "Plain words in, a shell command out" });
useSchemaOrg([
  defineSoftwareApp({
    name: title,
    description,
    applicationCategory: "DeveloperApplication",
    author: { "@id": links.identity },
  }),
]);

const tiers: Row[] = [
  { name: "It looks", text: ["Runs straight away, the way it would if you'd typed it."] },
  {
    name: "It changes something",
    text: ["Lands on your line with a note saying what it would do, and waits for Enter."],
  },
  {
    name: "It can't be undone",
    text: ["Explains itself and asks first. Yes only puts it on your line, so it takes two deliberate acts."],
  },
];

const details: Row[] = [
  { name: "Quick", text: ["It starts in about 25 milliseconds and has no dependencies."] },
  { name: "Follow-ups", text: ["Ask again within ten minutes and it remembers what you were doing."] },
  {
    name: "Pipes",
    text: [{ code: "ai -p" }, " works like ", { code: "claude -p" }, ". Pipe in a staged diff and get a commit message back."],
  },
  {
    name: "Privacy",
    text: ["Your ask and a little context leave the machine, with keys, auth headers and passwords in URLs taken out first."],
  },
];
</script>

<template>
  <TrunkLine>
    <template #title>
      <TrunkTitle text="Plain words in, a shell command out">
        AI Shell sits in your terminal. Type <code class="key">?</code> and say what you want.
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
