/* Shared motion values: one curve, reveals that play once when a block scrolls into view. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* Fires as soon as a block starts to show, so the motion is over before the eye looks for it. */
export const ONCE = { once: true, amount: 0.15 } as const;
