<script setup lang="ts">
import type { Question } from "~/utils/ask/questions";

const { questions } = defineProps<{ questions: Question[] }>();
const emit = defineEmits<{ ask: [question: Question] }>();
</script>

<template>
  <div v-if="questions.length" class="chips" role="group" aria-label="Questions">
    <button
      v-for="question in questions"
      :key="question.id"
      class="ink-btn ink-btn--secondary action"
      type="button"
      :data-space="`ask-${question.id}`"
      @click="emit('ask', question)"
    >
      {{ question.text }}
    </button>
  </div>
</template>

<style scoped>
.chips {
  @apply flex flex-wrap gap-3;
}
</style>
