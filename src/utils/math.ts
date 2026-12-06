/**
 * Shared deterministic math and PRNG utilities used across canvas and 3D scenes.
 */

/** Clamps a numeric value inclusively between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Lehmer linear congruential PRNG (Park–Miller) returning uniform floats in [0, 1).
 * Deterministic across frames and sessions for reproducible starfields and textures.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}
