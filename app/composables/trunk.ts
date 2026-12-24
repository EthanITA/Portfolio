import { clamp, useEventListener, useRafFn, useResizeObserver } from "@vueuse/core";
import type { ComputedRef, InjectionKey, Ref, ShallowRef } from "vue";

import { Fall } from "~/utils/trunk/fall";

type Target = Readonly<ShallowRef<HTMLElement | null>>;

interface Station {
  at: number;
  hasLanded: Ref<boolean>;
  mark: Target;
}

interface Trunk {
  course: ShallowRef<Fall.Course | undefined>;
  fall: ShallowRef<Fall | undefined>;
  origin: ShallowRef<HTMLElement | undefined>;
  stations: Set<Station>;
}

const TrunkScope: InjectionKey<Trunk> = Symbol("trunk");

// The first animation brings the full stop in; the second is Ink's way out, set for a day later, so it never finishes.
const untilSwollen = async (stop?: HTMLElement): Promise<void> => {
  const [swell] = stop?.getAnimations() ?? [];
  await swell?.finished;
};

const useTrunkScope = (): Trunk => {
  const trunk = inject(TrunkScope);
  if (!trunk) throw new Error("This part of the trunk needs a <TrunkLine> around it.");
  return trunk;
};

export const useTrunk = (root: Target, { isEager = false }: { isEager?: boolean } = {}): void => {
  const isOn = useMotion();
  const course = shallowRef<Fall.Course>();
  const fall = shallowRef<Fall>();
  const origin = shallowRef<HTMLElement>();
  const stations = new Set<Station>();
  let isWaiting = isEager;
  provide(TrunkScope, { course, fall, origin, stations });

  const measure = (): void => {
    if (isWaiting || !isOn.value || !root.value || !origin.value) return;
    const base = root.value.getBoundingClientRect();
    const within = (element: HTMLElement): Fall.Spot => {
      const { height, left, top, width } = element.getBoundingClientRect();
      return { x: left + width / 2 - base.left, y: top + height / 2 - base.top };
    };
    const marks = [...stations].flatMap((station) => {
      if (!station.mark.value) return [];
      const spot = within(station.mark.value);
      station.at = spot.y;
      return spot;
    });
    const [first] = marks.sort((one, other) => one.y - other.y);
    if (!first) return;
    course.value = {
      end: base.height,
      first: first.y,
      from: within(origin.value),
      radius: origin.value.offsetWidth / 2,
      spine: first.x,
      top: base.top + scrollY,
    };
  };

  const { pause, resume } = useRafFn(
    ({ delta }) => {
      if (!course.value) return pause();
      const before = fall.value ?? Fall.start(course.value);
      const seconds = clamp(delta, 4, 50) / 1000;
      const seen = scrollY - course.value.top;
      const now = Fall.next(before, { course: course.value, height: innerHeight, isEager, seconds, seen });
      fall.value = now;
      for (const station of stations) station.hasLanded.value ||= now.head > station.at - 4;
      if (now.head === before.head && now.speed === before.speed && now.flood === before.flood) pause();
    },
    { immediate: false },
  );

  const wake = (): void => {
    measure();
    if (course.value) resume();
  };

  useResizeObserver(root, wake);
  useEventListener("resize", wake);
  useEventListener("scroll", () => course.value && resume(), { passive: true });
  watch(isOn, async (now) => {
    if (!now) return;
    await document.fonts.ready;
    if (isEager) await untilSwollen(origin.value);
    isWaiting = false;
    wake();
  });
};

export const useStation = (mark: Target): Ref<boolean> => {
  const { stations } = useTrunkScope();
  const hasLanded = ref(false);
  const station: Station = { at: Infinity, hasLanded, mark };
  stations.add(station);
  onBeforeUnmount(() => stations.delete(station));
  return hasLanded;
};

export const useOrigin = (stop: Target): ComputedRef<boolean> => {
  const { course, fall, origin } = useTrunkScope();
  onMounted(() => {
    origin.value = stop.value ?? undefined;
  });
  return computed(() => {
    if (!course.value || !fall.value) return false;
    const fallen = fall.value.head - course.value.from.y;
    return fallen > 1 && fallen < 420;
  });
};

export const useFall = (): Pick<Trunk, "course" | "fall"> => useTrunkScope();
