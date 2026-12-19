/**
 * Pure geometry of the arena. The rim is an oval (elliptical) tube lying on the XZ plane, its top at y = 0.
 * The centre line is an ellipse with semi-axes A (x, front at +x, tank at -x) and B (z).
 * A fighter's place on the rim is described by a RingFrame: the nearest centre-line point, the outward
 * normal there, and the signed offset d across the walkway (negative = toward the bowl).
 * Crossing the inner edge drops a fighter into the bowl (flush), crossing the outer edge drops them to the floor.
 */
export const RING = {
  /** Semi-axes of the rim's centre line. */
  A: 10.5,
  B: 8,
  /** Walkable half-width of the rim. */
  halfWidth: 1.8,
  /** Tube half-width of the porcelain (the walkway plus the rounded sides). */
  tube: 2.15,
  /** Vertical squash of the tube's cross-section. */
  flatten: 0.36,
  /** Height of the small lips along both edges of the walkway. */
  lipHeight: 0.16,
  waterY: -2.8,
  floorY: -9,
  /** Water ellipse as a share of the bowl's top opening. */
  waterScale: 0.55,
} as const;

/** Mean radius, for turning a difference of ring parameters into an approximate distance. */
export const MEAN_R = (RING.A + RING.B) / 2;

export type Side = 'in' | 'out';

export interface RingFrame {
  /** Nearest point on the centre line. */
  cx: number;
  cz: number;
  /** Outward unit normal at that point (tangent = (-nz, nx), toward growing t). */
  nx: number;
  nz: number;
  /** Signed offset across the walkway: < 0 toward the bowl. */
  d: number;
  /** Ellipse parameter of the nearest point: (A cos t, B sin t). */
  t: number;
}

export function newFrame(): RingFrame {
  return { cx: 0, cz: 0, nx: 1, nz: 0, d: 0, t: 0 };
}

const scratch = newFrame();

/**
 * Project (x, z) onto the centre-line ellipse. Not re-entrant with the default `out`:
 * pass your own frame when two are needed at once.
 */
export function ringFrame(x: number, z: number, out: RingFrame = scratch): RingFrame {
  const a = RING.A;
  const b = RING.B;
  const px = Math.abs(x);
  const pz = Math.abs(z);
  let tx = Math.SQRT1_2;
  let ty = Math.SQRT1_2;
  // Fixed-iteration nearest point on an ellipse (evolute trick); 3 rounds are plenty here.
  for (let i = 0; i < 3; i++) {
    const ex = ((a * a - b * b) * tx * tx * tx) / a;
    const ey = ((b * b - a * a) * ty * ty * ty) / b;
    const rx = a * tx - ex;
    const ry = b * ty - ey;
    const qx = px - ex;
    const qy = pz - ey;
    const r = Math.hypot(rx, ry);
    const q = Math.hypot(qx, qy) || 1e-9;
    tx = Math.min(1, Math.max(0, ((qx * r) / q + ex) / a));
    ty = Math.min(1, Math.max(0, ((qy * r) / q + ey) / b));
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
  }
  const cx = a * tx * (x < 0 ? -1 : 1);
  const cz = b * ty * (z < 0 ? -1 : 1);
  let nx = cx / (a * a);
  let nz = cz / (b * b);
  const nl = Math.hypot(nx, nz);
  nx /= nl;
  nz /= nl;
  out.cx = cx;
  out.cz = cz;
  out.nx = nx;
  out.nz = nz;
  out.d = (x - cx) * nx + (z - cz) * nz;
  out.t = Math.atan2(cz / b, cx / a);
  return out;
}

/** Centre-line point for ellipse parameter t. */
export function ringPoint(t: number): { x: number; z: number } {
  return { x: Math.cos(t) * RING.A, z: Math.sin(t) * RING.B };
}

/** Point at offset d across the walkway, at parameter t. */
export function ringPos(t: number, d: number): { x: number; z: number } {
  const x = Math.cos(t) * RING.A;
  const z = Math.sin(t) * RING.B;
  let nx = x / (RING.A * RING.A);
  let nz = z / (RING.B * RING.B);
  const l = Math.hypot(nx, nz);
  nx /= l;
  nz /= l;
  return { x: x + nx * d, z: z + nz * d };
}

/** Height of the walkway at offset d (the lips are drawn, not walked on). */
export function surfaceY(d: number): number {
  const t = RING.tube;
  const q = t * t - d * d;
  if (q <= 0) return -RING.flatten * t;
  return RING.flatten * (Math.sqrt(q) - t);
}

/** dY/dd of the walkway: 0 on the centre line, negative toward the outer edge. */
export function surfaceSlope(d: number): number {
  const t = RING.tube;
  const q = t * t - d * d;
  if (q <= 1e-4) return 0;
  return (-RING.flatten * d) / Math.sqrt(q);
}

/** Which edge offset d has crossed, or null if still on the walkway. */
export function edgeSide(d: number): Side | null {
  if (d < -RING.halfWidth) return 'in';
  if (d > RING.halfWidth) return 'out';
  return null;
}

const BOWL_TOP_Y = -0.5;
/** Semi-axes of the bowl's top opening (tucked under the rim). */
export const BOWL_A = RING.A - RING.tube * 0.85;
export const BOWL_B = RING.B - RING.tube * 0.85;

/** Scale of the bowl's opening at height y (1 at the top). Shared by physics and the bowl mesh. */
export function bowlScale(y: number): number {
  if (y >= BOWL_TOP_Y) return 1;
  const t = (BOWL_TOP_Y - y) / (BOWL_TOP_Y - RING.waterY);
  if (t <= 1) return 1 + (RING.waterScale - 1) * Math.pow(t, 0.75);
  return Math.max(0.08, RING.waterScale - (t - 1) * 0.6);
}

/**
 * Keep a point inside the bowl wall at height y, `margin` away from it.
 * Returns the outward wall normal if the point was pushed back, else null.
 */
export function clampToBowl(p: { x: number; z: number }, y: number, margin: number): { nx: number; nz: number } | null {
  const s = bowlScale(y);
  const a = BOWL_A * s;
  const b = BOWL_B * s;
  const q = Math.hypot(p.x / a, p.z / b);
  const lim = Math.max(0.05, 1 - margin / b);
  if (q <= lim || q < 1e-6) return null;
  p.x *= lim / q;
  p.z *= lim / q;
  let nx = p.x / (a * a);
  let nz = p.z / (b * b);
  const l = Math.hypot(nx, nz) || 1;
  nx /= l;
  nz /= l;
  return { nx, nz };
}
