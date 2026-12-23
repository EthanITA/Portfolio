<script setup lang="ts">
import { cv } from "~/utils/site/cv";
import { links } from "~/utils/site/links";
import { seo } from "~/utils/site/seo";

useSeoMeta({ title: seo.cv.title, description: seo.cv.description });
defineOgImage("Card", { title: cv.headline.replace(/\.$/, "") });

const side = [
  { title: "Selected work", entries: cv.work },
  { title: "Education", entries: cv.education },
];
</script>

<template>
  <div class="page" data-theme="light">
    <article class="sheet">
      <header class="masthead">
        <div class="who">
          <h1 class="name">{{ cv.name }}</h1>
          <p class="headline">{{ cv.headline }}</p>
        </div>
        <a class="ink-btn ink-btn--primary action download" href="/marco-dong-cv.pdf" download>Download PDF</a>
        <ul class="contact">
          <li>{{ cv.location }}</li>
          <li><SiteEmail reveal /></li>
          <li><a :href="links.site">madong.me</a></li>
          <li><a :href="links.github">github.com/EthanITA</a></li>
          <li><a :href="links.linkedin">linkedin.com/in/marcodong-838453</a></li>
        </ul>
      </header>

      <p class="profile"><SiteRuns :runs="cv.profile" /></p>

      <div class="columns">
        <section class="section" data-area="experience">
          <h2 class="heading">Experience</h2>
          <SiteCvEntry v-for="entry in cv.experience" :key="entry.title + entry.org" :entry />
        </section>

        <div class="side">
          <section v-for="section in side" :key="section.title" class="section">
            <h2 class="heading">{{ section.title }}</h2>
            <SiteCvEntry v-for="entry in section.entries" :key="entry.title + entry.org" :entry />
          </section>
        </div>

        <section class="section" data-area="skills">
          <h2 class="heading">Skills</h2>
          <dl class="skills">
            <div v-for="{ group, items } in cv.skills" :key="group">
              <dt class="group">{{ group }}</dt>
              <dd class="items">{{ items.join(", ") }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
    <SiteFooter class="foot" />
  </div>
</template>

<style scoped>
.page {
  @apply bg-ground px-pad pt-[clamp(48px,7vw,104px)] pb-10 text-ink print:bg-transparent print:p-0;
}

.sheet {
  @apply mx-auto flex max-w-300 flex-col gap-14 print:max-w-none print:gap-3;
}

.masthead {
  @apply flex flex-wrap items-end justify-between gap-x-8 gap-y-8 print:gap-y-1;
}

.name {
  @apply text-page print:text-3xl/9 print:tracking-tight;
}

.headline {
  @apply mt-5 text-say text-ink-secondary print:mt-0 print:text-sm/5;
}

.download {
  @apply print:hidden;
}

.contact {
  @apply flex w-full flex-wrap gap-x-7 gap-y-1 text-nav print:gap-x-4 print:text-xs/4.5;

  & a {
    @apply link inline-block py-1.5 print:py-0 print:no-underline;
  }

  & li {
    @apply py-1.5 print:py-0 [&:has(a)]:py-0;
  }
}

.profile {
  @apply max-w-200 text-say text-ink-secondary print:max-w-none print:text-xs/4.5;
}

.columns {
  @apply grid gap-x-16 gap-y-14 print:gap-x-6 print:gap-y-4;
  grid-template-areas: "experience" "side" "skills";

  @media (width >= 48rem) {
    grid-template-areas: "experience side" "experience skills";
    grid-template-columns: 1.42fr 1fr;
    grid-template-rows: auto 1fr;
  }

  @media print {
    grid-template-areas: "experience side" "skills skills";
    grid-template-columns: 1.75fr 1fr;
    grid-template-rows: auto auto;
  }
}

.side {
  @apply flex flex-col gap-14 print:gap-4;
  grid-area: side;
}

.section {
  @apply flex flex-col gap-8 border-t border-line-strong pt-5 print:gap-2.5 print:pt-2;

  &[data-area="experience"] {
    grid-area: experience;
  }

  &[data-area="skills"] {
    grid-area: skills;
  }
}

.heading {
  @apply text-name print:text-base/5;
}

.skills {
  @apply flex flex-col gap-4 text-nav print:grid print:grid-cols-5 print:gap-4 print:text-xs/4.5;
}

.group {
  @apply font-medium;
}

.items {
  @apply text-ink-secondary;
}

.foot {
  @apply mx-auto mt-24 max-w-300;
}
</style>
