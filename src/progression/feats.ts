import { BALANCE } from '../config/balance';
import { FEATS, type FeatCounter, type FeatDef, type FeatId } from '../config/feats';
import type { SaveData } from '../platform/save';
import { addLoot, levelCoins, type Loot } from './chests';

/** Achievements: counted during fights, rewards are taken by hand, one step at a time. */

export function countFeat(save: SaveData, id: FeatCounter, by = 1): void {
  save.feats[id] = (save.feats[id] ?? 0) + by;
}

/** For "best so far" counters. */
export function bestFeat(save: SaveData, id: FeatCounter, value: number): void {
  save.feats[id] = Math.max(save.feats[id] ?? 0, value);
}

export function featValue(save: SaveData, id: FeatId): number {
  if (id === 'level') return save.maxLevel;
  if (id === 'skins') return save.skins.length;
  if (id === 'stars') return Object.values(save.stars).reduce((a, b) => a + b, 0);
  return save.feats[id] ?? 0;
}

/** Steps reached, 0-3. */
export function featSteps(save: SaveData, def: FeatDef): number {
  const v = featValue(save, def.id);
  return def.goals.filter((g) => v >= g).length;
}

export interface FeatView {
  def: FeatDef;
  value: number;
  /** Goal of the next step to take a reward for. */
  goal: number;
  /** Steps already paid, 0-3. */
  taken: number;
  ready: boolean;
  reward: Loot;
}

/** All of them, those with a reward waiting on top, finished ones at the bottom. */
export function featList(save: SaveData): FeatView[] {
  const list = FEATS.map((def): FeatView => {
    const taken = save.featsTaken[def.id] ?? 0;
    const last = def.goals.length - 1;
    const r = BALANCE.feats.rewards[Math.min(taken, last)];
    return {
      def,
      value: featValue(save, def.id),
      goal: def.goals[Math.min(taken, last)],
      taken,
      ready: taken < featSteps(save, def),
      reward: { coins: Math.round(levelCoins(save) * r.coins), plungers: r.plungers },
    };
  });
  const rank = (f: FeatView) => (f.ready ? 0 : f.taken > 2 ? 2 : 1);
  return list.sort((a, b) => rank(a) - rank(b));
}

export function anyFeatReady(save: SaveData): boolean {
  return FEATS.some((d) => (save.featsTaken[d.id] ?? 0) < featSteps(save, d));
}

/** Pays the next step. Null: nothing to take. */
export function takeFeat(save: SaveData, id: FeatId): Loot | null {
  const f = featList(save).find((x) => x.def.id === id);
  if (!f?.ready) return null;
  save.featsTaken[id] = f.taken + 1;
  addLoot(save, f.reward);
  return f.reward;
}
