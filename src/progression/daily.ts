import { BALANCE } from '../config/balance';
import type { SaveData } from '../platform/save';
import { addLoot, levelCoins, missingSkins, type Loot } from './chests';

/**
 * Daily gifts (ТЗ 8): seven in a row, the last one is a new skin, then from the start.
 * A missed day burns nothing: the next gift just waits.
 */
const D = BALANCE.daily;

/** What a gift holds; coins already fit the player's level. */
export interface DailyGift {
  coins: number;
  plungers: number;
  skin: boolean;
}

/** Number of the player's calendar day. offset: minutes, as Date.getTimezoneOffset gives. */
export function dayNumber(now: number, offset = new Date(now).getTimezoneOffset()): number {
  return Math.floor((now / 60_000 - offset) / 1440);
}

/** One gift per calendar day. Yesterday again (a flight west) waits; a clock that was far ahead does not lock it. */
export function dailyReady(save: SaveData, today: number): boolean {
  return today > save.dailyDay || today < save.dailyDay - 1;
}

/** The seven gifts. With every skin found, the last one is coins. */
export function dailyGifts(save: SaveData): DailyGift[] {
  const all = missingSkins(save).length === 0;
  return D.gifts.map((g) => {
    const skin = !!g.skin && !all;
    return { coins: Math.round(levelCoins(save) * (g.skin && all ? D.coinsInstead : (g.coins ?? 0))), plungers: g.plungers ?? 0, skin };
  });
}

/** Takes today's gift; mul: 2 after an ad (a skin is never doubled). Null: already taken today. */
export function claimDaily(save: SaveData, today: number, mul = 1, rng: () => number = Math.random): Loot | null {
  if (!dailyReady(save, today)) return null;
  const g = dailyGifts(save)[save.dailyStep];
  const loot: Loot = { coins: g.coins * mul, plungers: g.plungers * mul };
  if (g.skin) {
    const left = missingSkins(save);
    loot.skin = left[Math.min(left.length - 1, Math.floor(rng() * left.length))];
  }
  save.dailyDay = today;
  save.dailyStep = (save.dailyStep + 1) % D.gifts.length;
  addLoot(save, loot);
  return loot;
}
