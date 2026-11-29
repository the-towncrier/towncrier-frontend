/** Shared motion tokens for the story experience. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Well-damped spring on scroll progress: smooths jitter without overshoot or lag. */
export const SCROLL_SPRING = { stiffness: 90, damping: 28, mass: 0.5, restDelta: 0.0005 };