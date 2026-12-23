<script setup lang="ts">
import { type Job, jobs } from "~/utils/work/jobs";

const reached = ref<Job>();
const picture = computed(() => (reached.value ?? jobs[0])?.picture);
</script>

<template>
  <div class="stage">
    <ul class="jobs">
      <WorkRow
        v-for="job in jobs"
        :key="job.name"
        :job
        :is-on="!reached || reached.name === job.name"
        @reach="reached = job"
      />
    </ul>
    <div class="aside">
      <WorkDrops v-if="picture" class="picture" :picture />
    </div>
  </div>
</template>

<style scoped>
.stage {
  @apply grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-x-20;
}

.aside {
  @apply sticky self-start md:top-[calc(55svh-220px)];

  /* On a phone the rows pass under the picture, so it covers them and they fade out below it. */
  @variant max-md {
    @apply top-0 z-1 row-start-1 bg-ground pt-6 after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-linear-to-b after:from-ground;
  }
}

.picture {
  @apply max-md:max-w-52;
}
</style>
