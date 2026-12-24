<template>
  <a class="skip" href="#content">Skip to content</a>
  <SiteHeader />
  <main id="content" class="main" tabindex="-1">
    <slot />
  </main>
  <ClientOnly><AskDock /></ClientOnly>
</template>

<style scoped>
.main {
  @apply outline-none;
}

.skip {
  @apply sr-only;

  &:focus-visible {
    @apply not-sr-only fixed top-3 left-3 z-20 rounded-md bg-invert px-3 py-2 ink-text-body-strong text-on-invert;
  }
}
</style>
