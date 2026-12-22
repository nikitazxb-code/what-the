import { BALANCE } from '../../config/balance';

/** What a stage lets the hero do (see ТЗ 3.1). */
export type StageSkill = 'dash' | 'shove' | 'plane' | 'whip' | 'shield';

export interface StageDef {
  /** 1-based stage number; also the i18n key suffix: stage.<n>. */
  n: number;
  /** Player (hero) level this stage starts at. */
  minLevel: number;
  /** Size from the design doc (Ленточка = 1.0). */
  size: number;
  /** Which model the renderer builds. */
  model: 'scrap' | 'piece' | 'sheet' | 'twoSheets' | 'threeSheets';
}

/** Data from ТЗ 3.1. Later stages reuse the three-sheet model until their own models exist. */
export const STAGES: StageDef[] = [
  { n: 1, minLevel: 1, size: 0.5, model: 'scrap' },
  { n: 2, minLevel: 3, size: 0.6, model: 'piece' },
  { n: 3, minLevel: 6, size: 0.7, model: 'sheet' },
  { n: 4, minLevel: 10, size: 0.8, model: 'twoSheets' },
  { n: 5, minLevel: 15, size: 0.9, model: 'threeSheets' },
  { n: 6, minLevel: 20, size: 1.0, model: 'threeSheets' },
  { n: 7, minLevel: 25, size: 1.1, model: 'threeSheets' },
  { n: 8, minLevel: 30, size: 1.3, model: 'threeSheets' },
  { n: 9, minLevel: 35, size: 1.5, model: 'threeSheets' },
  { n: 10, minLevel: 42, size: 1.8, model: 'threeSheets' },
  { n: 11, minLevel: 50, size: 2.2, model: 'threeSheets' },
];

/** Stage each skill opens at. */
export const SKILL_STAGE: Record<StageSkill, number> = { dash: 2, shove: 3, plane: 5, whip: 6, shield: 7 };

export function stageForLevel(level: number): StageDef {
  let s = STAGES[0];
  for (const st of STAGES) if (level >= st.minLevel) s = st;
  return s;
}

export function stageHas(stage: number, skill: StageSkill): boolean {
  return stage >= SKILL_STAGE[skill];
}

/** Skills that open exactly at this stage (for the evolution screen). */
export function skillsOpenedAt(stage: number): StageSkill[] {
  return (Object.keys(SKILL_STAGE) as StageSkill[]).filter((k) => SKILL_STAGE[k] === stage);
}

/** Body multipliers for a stage: bigger hero is heavier and harder to fling. */
export function stageBody(stage: number): { scale: number; mass: number } {
  const s = STAGES[Math.max(0, Math.min(STAGES.length, stage) - 1)].size;
  const B = BALANCE.stage;
  return { scale: B.scaleBase + B.scalePerSize * s, mass: B.massBase + B.massPerSize * s };
}

/** XP needed to go from `level` to `level + 1`. */
export function xpToNext(level: number): number {
  return BALANCE.xp.nextBase + BALANCE.xp.nextPerLevel * level;
}

/** XP for one played level. */
export function levelXp(knockouts: number, flushes: number, won: boolean, levelNumber: number): number {
  const X = BALANCE.xp;
  return knockouts * X.knockout + flushes * X.flush + (won ? X.winBase + X.winPerLevel * levelNumber : 0);
}

/** Add XP to a hero: returns the new level and leftover XP. */
export function addXp(level: number, xp: number, gained: number): { level: number; xp: number } {
  let l = level;
  let x = xp + gained;
  while (l < BALANCE.xp.maxLevel && x >= xpToNext(l)) {
    x -= xpToNext(l);
    l++;
  }
  if (l >= BALANCE.xp.maxLevel) x = 0;
  return { level: l, xp: x };
}
