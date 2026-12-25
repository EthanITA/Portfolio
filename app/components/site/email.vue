<script setup lang="ts">
import { emailParts } from "~/utils/site/links";

const { question, reveal = false } = defineProps<{ question?: string; reveal?: boolean }>();

const address = ref<string>();
const href = computed(() => {
  const words =
    question && `?subject=${encodeURIComponent("A question from madong.me")}&body=${encodeURIComponent(question)}`;
  return `mailto:${address.value}${words ?? ""}`;
});

// Joined only in the browser, so the address never appears in the prerendered HTML or the .md twins.
onMounted(() => {
  address.value = emailParts.join("@");
});
</script>

<template>
  <a v-if="address" :href>
    <slot>{{ reveal ? address : "Email" }}</slot>
  </a>
  <span v-else><slot>Email</slot></span>
</template>
