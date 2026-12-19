import { BALANCE } from '../config/balance';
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

const b: SpawnDef = { kind: 'banana' };
const m: SpawnDef = { kind: 'match' };
const d: SpawnDef = { kind: 'dumpling' };
const c: SpawnDef = { kind: 'crumb' };
const B: SpawnDef = { kind: 'banana', giant: true };
const D: SpawnDef = { kind: 'dumpling', giant: true };

const w = (interval: number, ...enemies: SpawnDef[]): WaveDef => ({ enemies, interval });

/** Hand-made campaign. Every 5th level ends with a giant (a real boss comes in M2). */
export const LEVELS: LevelDef[] = [
  { id: 1, introKey: 'level.1', flushGoal: 3, waves: [w(0.8, b, b), w(0.7, b, b, b), w(0.6, b, b, b, b)] },
  { id: 2, introKey: 'level.2', flushGoal: 4, waves: [w(0.7, b, c), w(0.6, c, c, b), w(0.5, b, b, c, c)] },
  { id: 3, introKey: 'level.3', flushGoal: 4, waves: [w(0.8, m, m), w(0.7, b, m, b), w(0.6, m, m, c, b)] },
  { id: 4, introKey: 'level.4', flushGoal: 5, waves: [w(0.8, d), w(0.7, b, b, d), w(0.6, d, m, c, b)] },
  { id: 5, introKey: 'level.5', flushGoal: 5, waves: [w(0.6, b, b, b), w(0.5, c, c, m, m), w(0.8, B, b, b)] },
  { id: 6, introKey: 'level.6', flushGoal: 6, waves: [w(0.6, b, m, c, d), w(0.5, m, m, b, b), w(0.5, d, d, c, c, b)] },
  { id: 7, introKey: 'level.7', flushGoal: 7, waves: [w(0.35, c, c, c, c, c), w(0.4, c, c, c, c, d), w(0.35, c, c, c, c, c, m)] },
  { id: 8, introKey: 'level.8', flushGoal: 7, waves: [w(0.5, m, m, m, b), w(0.5, d, b, b, m, c), w(0.45, m, m, d, d, b, c)] },
  { id: 9, introKey: 'level.9', flushGoal: 7, waves: [w(0.8, d, d), w(0.7, d, d, b, c), w(0.6, d, d, d, m, m)] },
  { id: 10, introKey: 'level.10', flushGoal: 8, waves: [w(0.5, b, m, c, d), w(0.5, d, d, m, m, c), w(1.0, D, B, c, c)] },
];

const POOL: SpawnDef[] = [b, b, m, d, c, c];

/** Level n: the campaign, then endless generated levels that keep growing. */
export function getLevel(n: number, rng: () => number = Math.random): LevelDef {
  if (n <= LEVELS.length) return LEVELS[n - 1];
  const extra = n - LEVELS.length;
  const waves: WaveDef[] = [];
  const count = 3 + Math.floor(extra / 5);
  for (let i = 0; i < count; i++) {
    const size = Math.min(9, 4 + Math.floor(extra / 3) + i);
    const enemies: SpawnDef[] = [];
    for (let k = 0; k < size; k++) enemies.push(POOL[Math.floor(rng() * POOL.length)]);
    if (i === count - 1 && n % 5 === 0) enemies.unshift(rng() < 0.5 ? B : D);
    waves.push({ enemies, interval: Math.max(0.3, 0.6 - extra * 0.01) });
  }
  return { id: n, introKey: 'level.endless', waves, flushGoal: Math.min(15, 8 + Math.floor(extra / 2)) };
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
