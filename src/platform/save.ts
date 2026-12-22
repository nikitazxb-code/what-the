import { STAT_IDS, defaultStatLevels, type StatId, type StatLevels } from '../progression/stats';

/** Versioned save; the platform keeps it (see PlatformSDK). Never break old saves: add migrations. */
export interface SaveData {
  saveVersion: 3;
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
}

export function newSave(): SaveData {
  return { saveVersion: 3, coins: 0, level: 1, maxLevel: 1, stats: defaultStatLevels(), stars: {}, heroLevel: 1, xp: 0, adUps: {}, heroUpAt: 0, muted: false };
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
  return { saveVersion: 3, coins: num(r.coins, 0), level, maxLevel, stats, stars, heroLevel, xp: num(r.xp, 0), adUps, heroUpAt: num(r.heroUpAt, 0), muted: r.muted === true };
}

/** From what the platform stored: JSON text, or an object if its SDK has parsed it. */
export function parseSave(stored: unknown): SaveData {
  try {
    return migrate(typeof stored === 'string' ? JSON.parse(stored) : stored);
  } catch {
    return newSave();
  }
}
