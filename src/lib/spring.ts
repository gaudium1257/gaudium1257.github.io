import { spring } from "motion";

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * A Motion spring as timing for `element.animate()`. Browser animations leave no inline styles
 * behind, so an interrupted one can never strand an element half way. Browsers without
 * `linear()` easing get a plain ease-out.
 */
export function springTiming(stiffness: number, damping: number) {
  // "500ms linear(0, 0.13, …)"
  const [ms, ...rest] = spring({ keyframes: [0, 1], stiffness, damping })
    .toString()
    .split(" ");
  const easing = rest.join(" ");
  return CSS.supports("transition-timing-function", easing)
    ? { duration: parseFloat(ms), easing }
    : { duration: 300, easing: EASE_OUT };
}
