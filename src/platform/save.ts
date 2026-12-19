import { STAT_IDS, defaultStatLevels, type StatLevels } from '../progression/stats';

/**
 * Versioned save. Today it lives in localStorage; platform SDK cloud saves will
 * plug in here later (see CLAUDE.md). Never break old saves: add migrations.
 */
export interface SaveData {
  saveVersion: 2;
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
}

const KEY = 'roll-of-fury-save';

export function newSave(): SaveData {
  return { saveVersion: 2, coins: 0, level: 1, maxLevel: 1, stats: defaultStatLevels(), stars: {}, heroLevel: 1, xp: 0 };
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
  return { saveVersion: 2, coins: num(r.coins, 0), level, maxLevel, stats, stars, heroLevel, xp: num(r.xp, 0) };
}

export function loadSave(): SaveData {
  try {
    const s = localStorage.getItem(KEY);
    return migrate(s ? JSON.parse(s) : null);
  } catch {
    return newSave();
  }
}

export function writeSave(d: SaveData): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    // Storage may be blocked (private mode, iframe policies): the game still works for this session.
  }
}
