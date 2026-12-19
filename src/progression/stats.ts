import { BALANCE } from '../config/balance';

export const STAT_IDS = ['strength', 'agility', 'absorbency', 'softness', 'plies', 'length'] as const;
export type StatId = (typeof STAT_IDS)[number];
export type StatLevels = Record<StatId, number>;

export function defaultStatLevels(): StatLevels {
  return { strength: 1, agility: 1, absorbency: 1, softness: 1, plies: 1, length: 1 };
}

/** Everything the simulation needs to know about the upgraded hero. */
export interface PlayerStats {
  power: number;
  speed: number;
  /** Multiplier on slap and dash cooldowns. */
  cdMul: number;
  /** Multiplier on incoming wetness. */
  dmgTaken: number;
  softness: number;
  crit: number;
  /** Extra slap reach in world units. */
  reach: number;
}

const S = BALANCE.stats;

export function computePlayerStats(l: StatLevels): PlayerStats {
  return {
    power: BALANCE.player.power * (1 + S.strengthPerLevel * (l.strength - 1)),
    speed: BALANCE.player.speed * Math.min(S.agilitySpeedMax, 1 + S.agilitySpeedPerLevel * (l.agility - 1)),
    cdMul: Math.max(S.agilityCdMin, 1 - S.agilityCdPerLevel * (l.agility - 1)),
    dmgTaken: 1 / (1 + S.absorbencyPerLevel * (l.absorbency - 1)),
    softness: BALANCE.player.softness * (1 + S.softnessPerLevel * (l.softness - 1)),
    crit: Math.min(S.critMax, S.critBase + S.critPerLevel * (l.plies - 1)),
    reach: Math.min(S.reachMax, S.reachPerLevel * (l.length - 1)),
  };
}

export function statCost(level: number): number {
  return Math.round(S.costBase * Math.pow(S.costGrowth, level - 1));
}

export function isMaxed(level: number): boolean {
  return level >= S.maxLevel;
}

/** Human-readable value of a stat at a level, e.g. "116%". */
export function statValueText(id: StatId, level: number): string {
  const l = { ...defaultStatLevels(), [id]: level };
  const p = computePlayerStats(l);
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  switch (id) {
    case 'strength':
      return pct(p.power / BALANCE.player.power);
    case 'agility':
      return pct(p.speed / BALANCE.player.speed);
    case 'absorbency':
      return pct(p.dmgTaken);
    case 'softness':
      return pct(1 / p.softness);
    case 'plies':
      return pct(p.crit);
    case 'length':
      return pct((BALANCE.slap.range + p.reach) / BALANCE.slap.range);
  }
}
