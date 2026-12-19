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
  /** Attacks by lunging (sock). */
  lunges?: boolean;
  /** Never moves or attacks (pickle). Suspicious. */
  idle?: boolean;
  /** Springs off whoever it touches (rubber band). */
  bouncy?: boolean;
  /** Runs away when wet (cockroach). */
  flees?: boolean;
  /** Coin multiplier when knocked off. */
  bonus?: number;
  /** Spawn weight in the mixed pool. */
  weight: number;
}

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  // Banana Valery: average, drops peels.
  banana: { speed: 2.9, mass: 1, radius: 0.4, power: 1, softness: 1, attackRange: 0.6, windup: 0.4, cooldown: 1.2, dmg: 8, baseKb: 5, gender: 'm', peels: true, weight: 4 },
  // Match Seryozha: fast and light, sets itself on fire and panics.
  match: { speed: 4.0, mass: 0.7, radius: 0.3, power: 0.9, softness: 1, attackRange: 0.55, windup: 0.3, cooldown: 1.0, dmg: 6, baseKb: 4.5, gender: 'f', panics: true, weight: 3 },
  // Angry Dumpling: slow, heavy, hits hard.
  dumpling: { speed: 2.1, mass: 2.2, radius: 0.5, power: 1.3, softness: 1.2, attackRange: 0.65, windup: 0.5, cooldown: 1.5, dmg: 12, baseKb: 6.5, gender: 'm', weight: 2 },
  // Cookie Crumb: tiny, very fast, very angry, flies far.
  crumb: { speed: 4.8, mass: 0.5, radius: 0.26, power: 0.8, softness: 1, attackRange: 0.45, windup: 0.2, cooldown: 0.7, dmg: 4, baseKb: 3.5, gender: 'f', weight: 3 },
  // Lonely Sock: looks for its pair, missile-lunges into everyone who isn't a sock.
  sock: { speed: 3.4, mass: 0.8, radius: 0.32, power: 1.1, softness: 1, attackRange: 0.5, windup: 0.35, cooldown: 1.6, dmg: 7, baseKb: 5.5, gender: 'm', lunges: true, weight: 3 },
  // Pickle in a Hat: does nothing, just stands. That's suspicious. Worth triple.
  pickle: { speed: 0, mass: 0.9, radius: 0.3, power: 0.5, softness: 0.9, attackRange: 0, windup: 1, cooldown: 99, dmg: 0, baseKb: 0, gender: 'm', idle: true, bonus: 3, weight: 1 },
  // Money Rubber Band: bounces off everyone like a spring.
  rubber: { speed: 3.3, mass: 0.6, radius: 0.34, power: 1, softness: 0.85, attackRange: 0.55, windup: 0.35, cooldown: 1.3, dmg: 6, baseKb: 5, gender: 'f', bouncy: true, weight: 2 },
  // Cockroach in a Suit: quick; runs and hides once it gets wet.
  roach: { speed: 5.0, mass: 0.7, radius: 0.3, power: 0.9, softness: 1, attackRange: 0.5, windup: 0.25, cooldown: 0.9, dmg: 5, baseKb: 4, gender: 'm', flees: true, weight: 2 },
};

/** "Giant" modifier, multiplies the base def. */
export const GIANT = { scale: 1.6, mass: 2.5, power: 1.5, speed: 0.8, softness: 1.3, radius: 1.6 } as const;
