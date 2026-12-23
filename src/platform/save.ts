import { BALANCE } from '../config/balance';
import { FEATS, FEAT_COUNTERS, type FeatCounter, type FeatId } from '../config/feats';
import { SLOTS, isSkin, slotOf, type Outfit, type SkinId } from '../config/skins';
import { STAT_IDS, defaultStatLevels, type StatId, type StatLevels } from '../progression/stats';

/** Versioned save; the platform keeps it (see PlatformSDK). Never break old saves: add migrations. */
export interface SaveData {
  saveVersion: 6;
  coins: number;
  /** Level the player plays next. */
  level: number;
  /** Highest level ever reached. */
  maxLevel: number;
  stats: StatLevels;
  /** Best stars per level number. */
  stars: Record<string, number>;
  /** Hero level (drives the paper's evolution stage) and XP toward the next one. Added in v2. */
  heroLevel: number;
  xp: number;
  /** Free ad upgrades used per stat since the last finished level. Added in v3. */
  adUps: Partial<Record<StatId, number>>;
  /** When (Date.now) the last "+1 hero level" ad was watched. Added in v3. */
  heroUpAt: number;
  /** The player turned the sound off. Added in v3. */
  muted: boolean;
  /** Golden plungers (hard currency), skins found, what is on, and when the last free chest was opened. Added in v4. */
  plungers: number;
  skins: SkinId[];
  outfit: Outfit;
  chestAt: number;
  /** Daily gifts: calendar day of the last one taken (see dayNumber) and which of the seven is next (0-6). Added in v5. */
  dailyDay: number;
  dailyStep: number;
  /** Achievements: counters, and how many steps of each have been paid. Added in v6. */
  feats: Partial<Record<FeatCounter, number>>;
  featsTaken: Partial<Record<FeatId, number>>;
}

export function newSave(): SaveData {
  return { saveVersion: 6, coins: 0, level: 1, maxLevel: 1, stats: defaultStatLevels(), stars: {}, heroLevel: 1, xp: 0, adUps: {}, heroUpAt: 0, muted: false, plungers: 0, skins: [], outfit: {}, chestAt: 0, dailyDay: 0, dailyStep: 0, feats: {}, featsTaken: {} };
}

export function migrate(raw: unknown): SaveData {
  const base = newSave();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<SaveData>;
  const num = (v: unknown, d: number, min = 0) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.floor(v)) : d);
  const stats = defaultStatLevels();
  for (const id of STAT_IDS) stats[id] = num(r.stats?.[id], 1, 1);
  const stars: Record<string, number> = {};
  if (r.stars && typeof r.stars === 'object') {
    for (const [k, v] of Object.entries(r.stars)) stars[k] = Math.min(3, num(v, 0));
  }
  const level = num(r.level, 1, 1);
  const maxLevel = Math.max(level, num(r.maxLevel, 1, 1));
  // v1 -> v2: no hero level yet; start it at the highest level reached so old progress isn't set back.
  const heroLevel = (r.saveVersion as number) === 1 || r.heroLevel === undefined ? maxLevel : num(r.heroLevel, 1, 1);
  // v2 -> v3: ad limits start clean.
  const adUps: SaveData['adUps'] = {};
  for (const id of STAT_IDS) {
    const used = num(r.adUps?.[id], 0);
    if (used > 0) adUps[id] = used;
  }
  // v3 -> v4: bosses beaten before there were plungers pay now.
  const plungers = r.plungers === undefined ? Math.floor((maxLevel - 1) / 5) * BALANCE.chests.perBoss : num(r.plungers, 0);
  const skins = Array.isArray(r.skins) ? [...new Set(r.skins.filter(isSkin))] : [];
  const outfit: Record<string, SkinId> = {};
  for (const slot of SLOTS) {
    const id = r.outfit?.[slot];
    if (id && skins.includes(id) && slotOf(id) === slot) outfit[slot] = id;
  }
  // v4 -> v5: daily gifts start from the first.
  // v5 -> v6: beaten bosses are known from the level, everything else counts from now.
  const feats: SaveData['feats'] = r.feats ? {} : { boss: Math.floor((maxLevel - 1) / 5) };
  for (const id of FEAT_COUNTERS) if (r.feats?.[id]) feats[id] = num(r.feats[id], 0);
  const featsTaken: SaveData['featsTaken'] = {};
  for (const { id, goals } of FEATS) if (r.featsTaken?.[id]) featsTaken[id] = Math.min(goals.length, num(r.featsTaken[id], 0));
  return { saveVersion: 6, coins: num(r.coins, 0), level, maxLevel, stats, stars, heroLevel, xp: num(r.xp, 0), adUps, heroUpAt: num(r.heroUpAt, 0), muted: r.muted === true, plungers, skins, outfit: outfit as Outfit, chestAt: num(r.chestAt, 0), dailyDay: num(r.dailyDay, 0), dailyStep: num(r.dailyStep, 0) % BALANCE.daily.gifts.length, feats, featsTaken };
}

/** From what the platform stored: JSON text, or an object if its SDK has parsed it. */
export function parseSave(stored: unknown): SaveData {
  try {
    return migrate(typeof stored === 'string' ? JSON.parse(stored) : stored);
  } catch {
    return newSave();
  }
}
