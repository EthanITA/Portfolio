import { clamp } from "@vueuse/core";

const LEAST_RADIUS = 7;
const LONGEST_TAIL = 420;
const TAIL_SECONDS = 0.16;

const across = ({ first, from, spine }: Fall.Course, y: number): number => {
  const share = clamp((y - from.y) / (first - from.y), 0, 1);
  return from.x + (spine - from.x) * share * share * (3 - 2 * share);
};

const start = ({ from }: Fall.Course): Fall => ({ far: 0, flood: 0, head: from.y, speed: 0 });

const ease = (from: number, to: number, share: number, settled: number): number =>
  Math.abs(to - from) < settled ? to : from + (to - from) * share;

// The drop only ever falls, so scrolling back up leaves the line it has drawn; the flood is the one thing that runs back.
const next = (fall: Fall, { course, height, isEager, seconds, seen }: Fall.Look): Fall => {
  if (seen < 6 && !fall.far && !isEager) return start(course);
  const far = Math.max(fall.far, seen + height * 0.64, isEager ? course.first : 0);
  const goal = clamp(far, course.from.y, course.end);
  const from = Math.min(goal, Math.max(fall.head, seen + height * 0.2));
  const head = ease(from, goal, 1 - Math.exp(-seconds * 5.5), 0.3);
  const speed = fall.speed + ((head - from) / Math.max(seconds, 0.008) - fall.speed) * 0.3;
  const open = head < course.end ? 0 : clamp((seen + height * 0.64 - course.end) / (height * 0.46), 0, 1);
  const flood = ease(fall.flood, open, 1 - Math.exp(-seconds * 12), 0.002);
  return { far, flood, head, speed: speed < 1 ? 0 : speed };
};

const circle = (radius: number): string =>
  `M${-radius} 0a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;

// A round head with a neck that flares into it and a tail that follows the way the drop came.
const outline = (course: Fall.Course, { head, speed }: Fall): string => {
  const radius = Math.max(LEAST_RADIUS, course.radius * (0.92 + Math.min(0.12, speed / 9000)));
  const tail = Math.min(LONGEST_TAIL, speed * TAIL_SECONDS);
  if (tail < radius * 2.4) return circle(radius);

  const x = across(course, head);
  const back = (length: number): Fall.Spot => {
    const y = Math.max(course.from.y, head - length);
    return { x: across(course, y) - x, y: y - head };
  };
  const [tip, bend] = [back(tail), back(tail * 0.45)];
  const lean = Math.atan2(across(course, head - 24) - x, 24);
  const [side, up] = [Math.cos(lean), Math.sin(lean)];
  const neck = Math.max(1, radius * 0.22);
  const at = (along: number, out: number, { x, y }: Fall.Spot = { x: 0, y: 0 }): string =>
    `${x + up * along + side * out} ${y - side * along + up * out}`;

  return [
    `M${tip.x} ${tip.y}`,
    `Q${at(0, -neck, bend)} ${at(radius * 2, -neck)}`,
    `C${at(radius * 1.4, -neck)} ${at(radius * 0.7, -radius)} ${at(0, -radius)}`,
    `A${radius} ${radius} 0 0 0 ${at(0, radius)}`,
    `C${at(radius * 0.7, radius)} ${at(radius * 1.4, neck)} ${at(radius * 2, neck)}`,
    `Q${at(0, neck, bend)} ${tip.x} ${tip.y}Z`,
  ].join("");
};

export const Fall = { across, next, outline, start };

export interface Fall {
  far: number;
  flood: number;
  head: number;
  speed: number;
}

export namespace Fall {
  export interface Spot {
    x: number;
    y: number;
  }

  export interface Course {
    end: number;
    first: number;
    from: Spot;
    radius: number;
    spine: number;
    top: number;
  }

  export interface Look {
    course: Course;
    height: number;
    isEager?: boolean;
    seconds: number;
    seen: number;
  }
}
