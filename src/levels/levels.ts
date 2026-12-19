import { BALANCE } from '../config/balance';
import { ENEMIES } from '../config/enemies';
import type { EnemyKind } from '../entities/fighter';

export interface SpawnDef {
  kind: EnemyKind;
  giant?: boolean;
}

export interface WaveDef {
  enemies: SpawnDef[];
  /** Seconds between spawns inside the wave. */
  interval: number;
}

export interface LevelDef {
  /** 1-based level number. */
  id: number;
  introKey: string;
  waves: WaveDef[];
  /** Flushes needed for the third star. */
  flushGoal: number;
}

/** Number of intro lines in the i18n files (level.1 … level.N), cycled. */
const INTRO_LINES = 10;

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

function pick(rng: () => number): EnemyKind {
  let total = 0;
  for (const k of KINDS) total += ENEMIES[k].weight;
  let r = rng() * total;
  for (const k of KINDS) {
    r -= ENEMIES[k].weight;
    if (r < 0) return k;
  }
  return KINDS[0];
}

/**
 * Level n. Every kind of enemy shows up from level 1 (a mixed crowd is more fun than a lesson);
 * levels grow in waves, crowd size and spawn rate. Every 3rd level ends with a giant, every 5th with two.
 */
export function getLevel(n: number, rng?: () => number): LevelDef {
  const r = rng ?? seeded(n * 7919 + 17);
  const waveCount = Math.min(6, 3 + Math.floor((n - 1) / 3));
  const waves: WaveDef[] = [];
  for (let i = 0; i < waveCount; i++) {
    const size = Math.min(12, 4 + Math.floor(n / 2) + i);
    const enemies: SpawnDef[] = [];
    for (let k = 0; k < size; k++) enemies.push({ kind: pick(r) });
    if (i === waveCount - 1) {
      if (n % 3 === 0) enemies.push({ kind: pick(r), giant: true });
      if (n % 5 === 0) enemies.push({ kind: pick(r), giant: true });
    }
    waves.push({ enemies, interval: Math.max(0.2, 0.42 - n * 0.008 - i * 0.02) });
  }
  return { id: n, introKey: `level.${((n - 1) % INTRO_LINES) + 1}`, waves, flushGoal: Math.min(20, 4 + n) };
}

export function levelReward(n: number): number {
  return BALANCE.levelReward.base + BALANCE.levelReward.perLevel * n;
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
