<script setup lang="ts">
import { AgentAvatar, Composer, Space } from "@cela/design";
import { onClickOutside, useEventListener } from "@vueuse/core";

import type { Question } from "~/utils/ask/questions";
import { topics } from "~/utils/ask/topics";
import { Cast } from "~/utils/site/cast";
import { seo } from "~/utils/site/seo";

const { ask, isWriting, said, stop, unasked } = useTalk();
const route = useRoute();
const dock = useTemplateRef<HTMLElement>("dock");
const { isEven, theme, topic } = useReading(dock);
const { lift, room } = useShelter();
const isOpen = ref(false);
const words = ref("");

// About is the conversation itself, so there the questions and the answers are on the page.
const hasTray = computed(() => route.path !== seo.about.path);
const asks = computed(() => (hasTray.value ? unasked(topics[topic.value].asks) : []));

const send = (text: string): void => ask({ id: crypto.randomUUID(), isTyped: true, text }, topic.value);

// The pressed button turns into the question above its answer, so the tray takes the focus it had.
const pick = (question: Question): Promise<void> =>
  Space.move(() => {
    ask(question, topic.value);
    dock.value?.querySelector<HTMLElement>(".tray")?.focus({ preventScroll: true });
  });

const focus = (): void => dock.value?.querySelector("textarea")?.focus();
const fold = (): void => {
  isOpen.value = false;
  if (document.activeElement instanceof HTMLElement && dock.value?.contains(document.activeElement))
    document.activeElement.blur();
};

useEventListener("focusin", ({ target }) => {
  isOpen.value = target instanceof Node && !!dock.value?.contains(target);
});
onClickOutside(dock, fold);
watch(() => route.path, fold);

// Ink's Stop button names Esc as its key.
const back = (): void => (isWriting.value ? stop() : fold());
</script>

<template>
  <aside
    ref="dock"
    class="dock"
    aria-label="Ask me anything"
    :data-even="isEven"
    :data-open="isOpen"
    :data-theme="theme"
    :style="{ '--lift': `${lift}px`, '--room': room && `${room}px` }"
    @keydown.esc="back"
  >
    <Composer
      v-model="words"
      class="prompt"
      label="Your question"
      :busy="isWriting"
      :placeholder="topics[topic].hint"
      :tray-open="isOpen && hasTray"
      @send="send"
      @stop="stop"
    >
      <template #tray>
        <div class="tray" tabindex="-1">
          <SiteGlide>
            <div v-if="said.length" class="talk">
              <div class="turns">
                <AskReply
                  v-for="(turn, index) in said"
                  :key="turn.question.id"
                  :is-last="index === said.length - 1"
                  :turn
                />
              </div>
            </div>
          </SiteGlide>
          <p class="author">My Chief of Staff answers for me. It's one of my AI agents, and I can read what you ask.</p>
          <SiteGlide><AskChips class="asks" :questions="asks" @ask="pick" /></SiteGlide>
        </div>
      </template>
      <template #start>
        <AgentAvatar
          v-bind="Cast.chief"
          :follow="words ? '.prompt textarea' : 'pointer'"
          :size="28"
          :state="isWriting ? 'working' : 'idle'"
          @click="focus"
        />
      </template>
    </Composer>
  </aside>
</template>

<style scoped>
.dock {
  @apply fixed bottom-6 left-1/2 z-10 w-[min(400px,100vw-40px)] -translate-x-1/2 text-ink print:hidden;
  margin-bottom: var(--lift);
  view-transition-name: dock;

  &[data-open="true"] {
    @apply w-[min(var(--column-width),100vw-40px)];
  }

  /* What is read passes under the prompt, so it fades out before it gets there. */
  &::before {
    @apply pointer-events-none absolute -bottom-6 left-1/2 -z-1 h-30 w-screen -translate-x-1/2;
    @apply bg-linear-to-t from-ground from-40% opacity-0;
    content: "";
  }

  &[data-even="true"]::before {
    @apply opacity-100;
  }
}

/* While a pressed question travels to its place in the tray, the tray stays live and makes room for it. */
:root[data-space-moving] .dock[data-open="true"] {
  view-transition-name: none;
}

.prompt {
  [data-open="true"] > & {
    box-shadow: var(--shadow-float);
  }

  /* Safari zooms the page into a field whose words are under 16 px. */
  & :deep(.ink-composer__input) {
    @apply field-sizing-content text-base;
  }
}

/* It is as wide as the open prompt from the start, so its words don't break anew while the prompt grows. */
.tray {
  @apply flex w-[calc(min(var(--column-width),100vw-40px)-24px)] flex-col p-3 pb-4 outline-none;
}

/* Reversed, so it rests on its last line and stays there while an answer is written. */
.talk {
  @apply flex flex-col-reverse overflow-y-auto overscroll-contain;
  max-height: min(420px, calc(var(--room, 100svh) - 260px));
}

.turns {
  @apply flex flex-col gap-6 pb-4;
}

.author {
  @apply pb-3 text-sm text-ink-secondary;
}

.asks {
  @apply gap-2;
}

@media screen {
  :root[data-motion="on"] .dock {
    transition:
      width var(--duration-slow) var(--ease-out),
      translate var(--duration-arrive) var(--ease-out),
      opacity var(--duration-arrive) var(--ease-out);

    @starting-style {
      @apply translate-y-full opacity-0;
    }

    &::before {
      transition: opacity var(--duration-base);
    }
  }
}
</style>
