import { ALL_SKINS, slotOf, type SkinId } from '../config/skins';
import { BALANCE } from '../config/balance';
import type { SaveData } from '../platform/save';

/**
 * Chests (ТЗ 8). The plain one opens for free every few hours (or at once for an ad): coins, now and then a skin.
 * The golden one costs golden plungers and always has a new skin while there are any left. No duplicates, ever.
 */
export type ChestKind = 'plain' | 'golden';

/** What the player got, from a chest or as a daily gift. */
export interface Loot {
  coins: number;
  plungers: number;
  skin?: SkinId;
}

const C = BALANCE.chests;

/** Seconds until the free chest; 0 = ready. A clock set back must not lock it for long. */
export function chestWait(save: SaveData, now: number): number {
  const since = (now - save.chestAt) / 1000;
  return since < 0 ? 0 : Math.max(0, Math.ceil(C.plain.every - since));
}

export function canOpenGolden(save: SaveData): boolean {
  return save.plungers >= C.golden.cost;
}

export function missingSkins(save: SaveData): SkinId[] {
  return ALL_SKINS.filter((id) => !save.skins.includes(id));
}

/** Coins for winning the player's next level: gifts are measured in it, so they stay worth taking. */
export function levelCoins(save: SaveData): number {
  return BALANCE.levelReward.base + BALANCE.levelReward.perLevel * save.level;
}

export function addLoot(save: SaveData, loot: Loot): void {
  save.coins += loot.coins;
  save.plungers += loot.plungers;
  if (loot.skin) save.skins.push(loot.skin);
}

/** Opens a chest: puts what was inside into the save and tells what it was. Null: can't be opened. */
export function openChest(save: SaveData, kind: ChestKind, now: number, rng: () => number = Math.random): Loot | null {
  const base = levelCoins(save);
  const coins = (range: readonly [number, number]) => Math.round(base * (range[0] + rng() * (range[1] - range[0])));
  const left = missingSkins(save);
  const pick = () => left[Math.min(left.length - 1, Math.floor(rng() * left.length))];
  let loot: Loot;
  if (kind === 'plain') {
    save.chestAt = now;
    loot = { coins: coins(C.plain.coins), plungers: rng() < C.plain.plungerChance ? 1 : 0 };
    if (left.length && rng() < C.plain.skinChance) loot.skin = pick();
  } else {
    if (!canOpenGolden(save)) return null;
    save.plungers -= C.golden.cost;
    loot = left.length ? { coins: 0, plungers: 0, skin: pick() } : { coins: coins(C.golden.coinsInstead), plungers: 0 };
  }
  addLoot(save, loot);
  return loot;
}

/** Golden plungers for a won level: bosses, and the first three stars on a level. */
export function plungersFor(levelNumber: number, stars: number, bestBefore: number): number {
  return (levelNumber % 5 === 0 ? C.perBoss : 0) + (stars >= 3 && bestBefore < 3 ? C.perThreeStars : 0);
}

/** Puts an owned skin on, or takes it off if it is on already. */
export function toggleSkin(save: SaveData, id: SkinId): boolean {
  if (!save.skins.includes(id)) return false;
  const slot = slotOf(id);
  const on = save.outfit as Record<string, SkinId | undefined>;
  if (on[slot] === id) delete on[slot];
  else on[slot] = id;
  return true;
}
