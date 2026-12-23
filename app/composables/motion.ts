import type { Ref } from "vue";

// The head script decides before first paint, so this only reads what it wrote.
export const useMotion = (): Ref<boolean> => {
  const isOn = ref(false);
  onMounted(() => {
    isOn.value = document.documentElement.dataset.motion === "on";
  });
  return isOn;
};
