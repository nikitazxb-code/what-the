import { BALANCE } from '../config/balance';
import { BOSS } from '../config/bosses';
import { newElite, randomElite, eliteFits, type EliteKind } from '../config/elites';
import { ENEMIES } from '../config/enemies';
import type { EnemyKind } from '../entities/fighter';
import { levelType, type LevelType } from './levelTypes';

export interface SpawnDef {
  kind: EnemyKind;
  giant?: boolean;
  elite?: EliteKind;
}

export interface WaveDef {
  enemies: SpawnDef[];
  /** Seconds between spawns inside the wave. */
  interval: number;
}

export interface LevelDef {
  /** 1-based level number. */
  id: number;
  waves: WaveDef[];
  /** Flushes needed for the third star. */
  flushGoal: number;
  /** Special rules; omitted = knock everyone off. */
  type?: LevelType;
  /** King of the Rim: who comes first (the debut of an elite). */
  first?: SpawnDef;
  /** Boss level: which Shkibidon (1 = first met on level 5). */
  boss?: number;
}

const KINDS = Object.keys(ENEMIES) as EnemyKind[];

/** Small deterministic RNG so a level number always gives the same level. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The kind that makes its first appearance on this level, if any. */
export function newcomer(level: number): EnemyKind | undefined {
  return KINDS.find((k) => ENEMIES[k].from === level);
}

/** Random enemy kind by spawn weight. */
export function randomKind(rng: () => number, level: number): EnemyKind {
  return pick(rng, level);
}

/** Random enemy, sometimes with an elite modifier. */
export function randomSpawn(rng: () => number, level: number, noPlugs = false): SpawnDef {
  const kind = pick(rng, level, noPlugs);
  const elite = randomElite(rng, level, kind);
  return elite ? { kind, elite } : { kind };
}

/** noPlugs: leave out enemies that block flushes (levels where only flushes count). */
function pick(rng: () => number, level: number, noPlugs = false): EnemyKind {
  const pool = KINDS.filter((k) => (ENEMIES[k].from ?? 1) <= level && !(noPlugs && ENEMIES[k].plugs));
  let total = 0;
  for (const k of pool) total += ENEMIES[k].weight;
  let r = rng() * total;
  for (const k of pool) {
    r -= ENEMIES[k].weight;
    if (r < 0) return k;
  }
  return KINDS[0];
}

/**
 * Level n. The first ten kinds show up from level 1 (a mixed crowd is more fun than a lesson), one more joins
 * every few levels from 11 on;
 * levels grow in waves, crowd size and spawn rate. Every 3rd level ends with a giant; every 5th is a boss level.
 */
export function getLevel(n: number, rng?: () => number): LevelDef {
  const r = rng ?? seeded(n * 7919 + 17);
  if (n % 5 === 0) {
    // Boss level: Shkibidon plus a few helpers (more keep jumping in during the fight).
    const helpers: SpawnDef[] = [];
    for (let k = 0; k < Math.min(5, 2 + Math.floor(n / 10)); k++) helpers.push(randomSpawn(r, n));
    return { id: n, waves: [{ enemies: helpers, interval: 1.2 }], flushGoal: 1, boss: n / 5 };
  }
  const type = levelType(n);
  // King of the Rim has no waves: the world keeps spawning until the time is up.
  if (type === 'king') {
    const twist = newElite(n);
    return { id: n, type, waves: [], flushGoal: Math.min(20, 4 + n), first: twist && { kind: 'banana', elite: twist } };
  }
  const flushOnly = type === 'flushOnly';
  const waveCount = Math.min(6, 3 + Math.floor((n - 1) / 3));
  const waves: WaveDef[] = [];
  for (let i = 0; i < waveCount; i++) {
    const full = Math.min(12, 4 + Math.floor(n / 2) + i);
    const size = flushOnly ? Math.ceil(full * BALANCE.levelTypes.flushOnly.sizeMul) : full;
    const enemies: SpawnDef[] = [];
    for (let k = 0; k < size; k++) enemies.push(randomSpawn(r, n, flushOnly));
    // A newcomer opens the first wave and leads every next one.
    const fresh = newcomer(n);
    if (fresh) enemies[0] = { kind: fresh };
    // So does a new elite modifier.
    const twist = newElite(n);
    if (twist) enemies[0] = { kind: eliteFits(twist, enemies[0].kind) ? enemies[0].kind : 'banana', elite: twist };
    if (i === waveCount - 1) {
      if (n % 3 === 0) enemies.push({ kind: pick(r, n, flushOnly), giant: true });
    }
    waves.push({ enemies, interval: Math.max(0.15, 0.3 - n * 0.006 - i * 0.015) });
  }
  return { id: n, type, waves, flushGoal: Math.min(20, 4 + n) };
}

export function levelReward(n: number): number {
  const base = BALANCE.levelReward.base + BALANCE.levelReward.perLevel * n;
  return n % 5 === 0 ? base * BOSS.rewardMul : base;
}

/** Enemy stat multipliers for level n. */
export function levelScale(n: number): { power: number; softness: number; speed: number; coins: number } {
  const L = BALANCE.levelScale;
  return {
    power: Math.pow(L.power, n - 1),
    softness: Math.pow(L.softness, n - 1),
    speed: Math.min(L.speedMax, 1 + L.speedPerLevel * (n - 1)),
    coins: 1 + BALANCE.reward.perLevel * (n - 1),
  };
}
