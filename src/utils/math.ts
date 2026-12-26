/**
 * Animation & interpolation math utilities (Items 5, 7, 8).
 */

/** Signature ease-out cubic-bezier for luxury entrances */
export const SIGNATURE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Convert a value from one range to another (Item 7: map range).
 */
export function mapRange(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) return outMin;
  return outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Clamp a value within [min, max].
 */
export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/**
 * Linear interpolation for smooth trailing motion (Item 8: lerp).
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
