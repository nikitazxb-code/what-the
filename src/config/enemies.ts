import type { EnemyKind } from '../entities/fighter';

export interface EnemyDef {
  speed: number;
  mass: number;
  radius: number;
  power: number;
  softness: number;
  attackRange: number;
  windup: number;
  cooldown: number;
  dmg: number;
  baseKb: number;
  /** Grammatical gender of the noun, for generated names. */
  gender: 'm' | 'f';
  /** Drops banana peels. */
  peels?: boolean;
  /** Sometimes catches fire and runs around in panic. */
  panics?: boolean;
}

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  // Banana Valery: average, drops peels.
  banana: { speed: 2.0, mass: 1, radius: 0.4, power: 1, softness: 1, attackRange: 0.55, windup: 0.5, cooldown: 1.6, dmg: 8, baseKb: 4.5, gender: 'm', peels: true },
  // Match Seryozha: fast and light, sets itself on fire and panics.
  match: { speed: 3.0, mass: 0.7, radius: 0.3, power: 0.9, softness: 1, attackRange: 0.5, windup: 0.4, cooldown: 1.3, dmg: 6, baseKb: 4, gender: 'f', panics: true },
  // Angry Dumpling: slow, heavy, hits hard.
  dumpling: { speed: 1.4, mass: 2.2, radius: 0.5, power: 1.3, softness: 1.2, attackRange: 0.6, windup: 0.7, cooldown: 2.0, dmg: 12, baseKb: 6, gender: 'm' },
  // Cookie Crumb: tiny, very fast, very angry, flies far.
  crumb: { speed: 3.6, mass: 0.5, radius: 0.26, power: 0.8, softness: 1, attackRange: 0.4, windup: 0.25, cooldown: 0.9, dmg: 4, baseKb: 3, gender: 'f' },
};

/** "Giant" modifier, multiplies the base def. */
export const GIANT = { scale: 1.6, mass: 2.5, power: 1.5, speed: 0.8, softness: 1.3, radius: 1.6 } as const;
