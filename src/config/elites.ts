import type { EnemyKind } from '../entities/fighter';
import { ENEMIES } from './enemies';

/**
 * Elite modifiers (ТЗ 4.4): one twist on top of any enemy. They join one by one, like the newcomers do.
 * The eighth one, "giant", is older than the rest and lives in enemies.ts (GIANT).
 *
 * tiny   – small, quick, light: flies far
 * skates – on roller skates: very fast, but any push sends it rolling
 * foil   – wrapped in foil: the first hits only tear it
 * double – knocked off the rim, it leaves two tiny copies behind
 * ghost  – see-through now and then: hits and bodies pass right through it
 * bomb   – the first hit lights the fuse; then everyone around flies, itself included
 * love   – never fights: clings to the hero and slows them down
 */
export type EliteKind = 'tiny' | 'skates' | 'foil' | 'double' | 'ghost' | 'bomb' | 'love';

export interface EliteDef {
  /** Level of the first appearance. */
  from: number;
  scale?: number;
  radius?: number;
  mass?: number;
  power?: number;
  speed?: number;
}

export const ELITES: Record<EliteKind, EliteDef> = {
  tiny: { from: 17, scale: 0.6, radius: 0.75, mass: 0.5, power: 0.7, speed: 1.2 },
  skates: { from: 19, speed: 1.5 },
  ghost: { from: 22 },
  foil: { from: 24 },
  love: { from: 27, speed: 1.15 },
  bomb: { from: 29 },
  double: { from: 31 },
};

export const ELITE = {
  /** Chance that an enemy comes with a modifier: grows from the first elite level on. */
  chance: { base: 0.08, perLevel: 0.006, max: 0.25 },
  /** Coin multiplier. */
  bonus: 2,
  skates: { slideTime: 0.6 },
  /** Hits the foil takes; share of the push that gets through. */
  foil: { hits: 2, kbMul: 0.25 },
  /** Seconds of being solid and see-through. */
  ghost: { solid: 2.6, faded: 1.3 },
  double: { apart: 0.9, jump: 0.5 },
  bomb: { fuse: 1.5, radius: 2.2, dmg: 9, kb: 6.5, launch: 13 },
  love: { minSpeed: 3.2, slow: 0.6, rest: 0.8, reach: 0.3 },
} as const;

const KINDS = Object.keys(ELITES) as EliteKind[];

/** Pairs that make no sense or do the same trick twice. */
export function eliteFits(elite: EliteKind, kind: EnemyKind): boolean {
  const d = ENEMIES[kind];
  if (elite === 'skates') return !d.idle;
  if (elite === 'double') return !d.splits;
  if (elite === 'bomb') return !d.blasts;
  if (elite === 'love') return !d.prickly;
  return true;
}

/** The modifier that makes its first appearance on this level, if any. */
export function newElite(level: number): EliteKind | undefined {
  return KINDS.find((k) => ELITES[k].from === level);
}

export function eliteChance(level: number): number {
  const first = Math.min(...KINDS.map((k) => ELITES[k].from));
  if (level < first) return 0;
  return Math.min(ELITE.chance.max, ELITE.chance.base + ELITE.chance.perLevel * (level - first));
}

/** Rolls a modifier for one enemy; most get none. */
export function randomElite(rng: () => number, level: number, kind: EnemyKind): EliteKind | undefined {
  const chance = eliteChance(level);
  if (chance === 0 || rng() >= chance) return undefined;
  const pool = KINDS.filter((k) => ELITES[k].from <= level && eliteFits(k, kind));
  return pool[Math.floor(rng() * pool.length)];
}
