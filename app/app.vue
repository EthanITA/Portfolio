<script setup lang="ts">
onMounted(() => {
  document.documentElement.dataset.ready = "true";
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
