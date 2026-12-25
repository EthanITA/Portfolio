<script setup lang="ts">
import { links, nav } from "~/utils/site/links";
</script>

<template>
  <footer class="footer">
    <nav class="nav" aria-label="Footer">
      <NuxtLink v-for="{ label, to } in nav" :key="to" class="item" :to>{{ label }}</NuxtLink>
    </nav>
    <p class="made">
      <span>Milan</span>
      {{ " " }}
      <a class="item" :href="links.ink">Set in Ink</a>
    </p>
  </footer>
</template>

<style scoped>
.footer {
  @apply flex flex-wrap justify-between gap-x-10 gap-y-4 text-nav text-ink-secondary print:hidden;
}

.nav,
.made {
  @apply flex flex-wrap items-center gap-x-7;
}

.item {
  @apply py-2.5 text-ink-secondary no-underline transition-colors duration-quick hover:text-ink;
}
</style>
