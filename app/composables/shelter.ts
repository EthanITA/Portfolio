import { useEventListener } from "@vueuse/core";
import type { Ref } from "vue";

interface Shelter {
  lift: Ref<number>;
  room: Ref<number | undefined>;
}

/** How far the keyboard of a phone reaches up from the foot of the page, and the height it leaves. */
export const useShelter = (): Shelter => {
  const lift = ref(0);
  const room = ref<number>();

  // Zooming in shrinks the same view, and nothing should follow that.
  const measure = (): void => {
    const { visualViewport: seen } = window;
    if (!seen || seen.scale > 1.01) return;
    lift.value = Math.max(0, document.documentElement.clientHeight - seen.offsetTop - seen.height);
    room.value = seen.height;
  };

  onMounted(measure);
  useEventListener(() => window.visualViewport, ["resize", "scroll"], measure);
  return { lift, room };
};
