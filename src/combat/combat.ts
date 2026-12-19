import type { Fighter } from '../entities/fighter';

export function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/** Knockback speed: grows with the target's wetness, like a platform fighter's damage %. */
export function knockback(base: number, wetness: number, power: number, softness: number, mass: number): number {
  return (base * (1 + wetness / 100) * power) / (softness * mass);
}

export function dirTo(a: Fighter, b: Fighter): { x: number; z: number } {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const d = Math.hypot(dx, dz);
  if (d < 1e-4) return { x: Math.cos(a.facing), z: Math.sin(a.facing) };
  return { x: dx / d, z: dz / d };
}

export function distance(a: Fighter, b: Fighter): number {
  return Math.hypot(b.x - a.x, b.z - a.z);
}

/** Is target inside attacker's frontal arc within reach? */
export function inArc(attacker: Fighter, target: Fighter, range: number, arcDeg: number): boolean {
  const d = distance(attacker, target);
  if (d > attacker.radius + target.radius + range) return false;
  if (d < 1e-3) return true;
  const ang = Math.atan2(target.z - attacker.z, target.x - attacker.x);
  return Math.abs(wrapAngle(ang - attacker.facing)) <= (arcDeg * Math.PI) / 360;
}
