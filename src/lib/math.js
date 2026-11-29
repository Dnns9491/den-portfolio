export const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value))

export const lerp = (a, b, t) => a + (b - a) * t

/** Maps `value` from [start, end] onto 0..1, clamped. */
export const range = (value, start, end) => clamp((value - start) / (end - start))

export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
