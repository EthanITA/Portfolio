<script setup lang="ts">
import { Menu } from "@cela/design";

import { nav } from "~/utils/site/links";

const items = nav.map(({ label, to }) => ({ id: to, label }));

const go = (to: string): void => {
  navigateTo(to, { external: URL.canParse(to) });
};
</script>

<template>
  <header class="header">
    <NuxtLink class="home" to="/">Marco Dong</NuxtLink>
    <nav class="nav" aria-label="Main">
      <NuxtLink v-for="{ label, to } in nav" :key="to" class="item" :to>{{ label }}</NuxtLink>
    </nav>
    <!-- Ink's popover reaches for the browser's frames as it is set up, so it can't be drawn on the server. -->
    <div class="menu">
      <ClientOnly><Menu align="end" label="Menu" size="lg" :items @select="go" /></ClientOnly>
    </div>
  </header>
</template>

<style scoped>
.header {
  @apply relative z-10 flex h-22 items-center justify-between gap-6 px-pad text-nav print:hidden;
  view-transition-name: header;
}

.home {
  @apply py-2.5 font-medium text-ink no-underline;
}

.nav {
  @apply flex flex-wrap gap-x-7 max-md:hidden;
}

.item {
  @apply py-2.5 text-ink-secondary no-underline transition-colors duration-quick hover:text-ink;

  &[aria-current="page"] {
    @apply text-ink;
  }
}

.menu {
  @apply md:hidden;
}

/* The menu needs scripts to open, so without them a phone gets the links themselves. */
:root:not([data-motion]) .header {
  @apply max-md:h-auto max-md:flex-col max-md:items-start max-md:gap-0 max-md:py-5;
}

:root:not([data-motion]) .nav {
  @apply flex;
}

:root:not([data-motion]) .menu {
  @apply hidden;
}
</style>
