/**
 * Pure geometry of the arena. The rim is a flattened torus lying on the XZ plane,
 * its top at y = 0. Fighters walk on it; crossing the inner edge drops them into
 * the bowl (flush), crossing the outer edge drops them to the floor.
 */
export const RING = {
  /** Radius of the rim's centre line. */
  R: 9,
  /** Walkable half-width of the rim. */
  halfWidth: 1.35,
  /** Torus tube radius (before flattening). */
  tube: 1.55,
  /** Vertical squash of the torus. */
  flatten: 0.45,
  waterY: -2.6,
  floorY: -9,
  bowlRadiusAtWater: 4.6,
} as const;

export type Side = 'in' | 'out';

/** Height of the rim surface at distance r from the centre. */
export function surfaceY(r: number): number {
  const d = r - RING.R;
  const t = RING.tube;
  const q = t * t - d * d;
  if (q <= 0) return -RING.flatten * t;
  return RING.flatten * (Math.sqrt(q) - t);
}

/** dY/dr of the rim surface: 0 on the centre line, negative toward the outer edge. */
export function surfaceSlope(r: number): number {
  const d = r - RING.R;
  const t = RING.tube;
  const q = t * t - d * d;
  if (q <= 1e-4) return 0;
  return (-RING.flatten * d) / Math.sqrt(q);
}

/** Which edge a point at distance r has crossed, or null if still on the rim. */
export function edgeSide(r: number): Side | null {
  if (r < RING.R - RING.halfWidth) return 'in';
  if (r > RING.R + RING.halfWidth) return 'out';
  return null;
}

const BOWL_TOP_Y = -0.5;
const BOWL_TOP_R = RING.R - RING.tube * 0.85;

/** Radius of the inner bowl wall at height y. Shared by physics and the bowl mesh. */
export function bowlRadius(y: number): number {
  if (y >= BOWL_TOP_Y) return BOWL_TOP_R;
  const t = (BOWL_TOP_Y - y) / (BOWL_TOP_Y - RING.waterY);
  if (t <= 1) return BOWL_TOP_R + (RING.bowlRadiusAtWater - BOWL_TOP_R) * Math.pow(t, 0.75);
  return Math.max(0.6, RING.bowlRadiusAtWater - (t - 1) * 3);
}

export function ringPoint(angle: number): { x: number; z: number } {
  return { x: Math.cos(angle) * RING.R, z: Math.sin(angle) * RING.R };
}
