<script setup lang="ts">
const { title = "Marco Dong" } = defineProps<{ title?: string }>();

// The renderer resolves no CSS custom properties, so the card spells out Ink's dark canvas and its ink.
const page = { backgroundColor: "#161616", color: "#ededed", fontFamily: "Geist" };
const words = { fontSize: "104px", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1, textWrap: "balance" };
</script>

<template>
  <div class="flex h-full w-full flex-col justify-between p-20" :style="page">
    <span class="text-3xl">Marco Dong</span>
    <span :style="words">{{ title }}.</span>
  </div>
</template>
