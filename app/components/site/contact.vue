<script setup lang="ts">
import { links } from "~/utils/site/links";
</script>

<template>
  <div class="contact" data-topic="anything">
    <h2 class="hello">Say hello.</h2>
    <div class="ways">
      <a class="ink-btn ink-btn--primary action" :href="links.linkedin" rel="me noopener">LinkedIn</a>
      {{ " " }}
      <SiteEmail class="ink-btn ink-btn--secondary action" />
      {{ " " }}
      <a class="ink-btn ink-btn--secondary action" :href="links.github" rel="me noopener">GitHub</a>
    </div>
    <SiteFooter class="foot" />
  </div>
</template>

<style scoped>
.contact {
  @apply flex min-h-[min(100svh,820px)] flex-col justify-end px-pad pt-40 pb-26;
}

.hello {
  @apply text-hello;
  margin-left: -0.04em;
}

.ways {
  @apply mt-12 flex flex-wrap gap-3;
}

.foot {
  @apply mt-30;
}
</style>
