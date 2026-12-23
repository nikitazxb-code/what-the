/**
 * Achievements: silly goals in three steps each. count: a counter kept in the save (see FeatCounter);
 * the rest is read from what the save already knows. icon: name from ui/icons.ts; names are `feat.<id>` in i18n.
 */
export const FEAT_COUNTERS = ['flush', 'floor', 'combo', 'boss', 'elite', 'plane', 'slip', 'ult', 'self'] as const;
export type FeatCounter = (typeof FEAT_COUNTERS)[number];
export type FeatId = FeatCounter | 'level' | 'stars' | 'skins';

export interface FeatDef {
  id: FeatId;
  icon: 'flush' | 'boom' | 'fire' | 'toilet' | 'crown' | 'plane' | 'banana' | 'wave' | 'drop' | 'run' | 'star' | 'chest';
  goals: readonly [number, number, number];
}

export const FEATS: readonly FeatDef[] = [
  { id: 'flush', icon: 'flush', goals: [10, 100, 1000] },
  { id: 'floor', icon: 'boom', goals: [10, 100, 500] },
  { id: 'combo', icon: 'fire', goals: [2, 4, 6] },
  { id: 'boss', icon: 'toilet', goals: [1, 5, 20] },
  { id: 'elite', icon: 'crown', goals: [3, 30, 150] },
  { id: 'plane', icon: 'plane', goals: [10, 100, 500] },
  { id: 'slip', icon: 'banana', goals: [3, 30, 150] },
  { id: 'ult', icon: 'wave', goals: [3, 30, 150] },
  { id: 'self', icon: 'drop', goals: [1, 10, 50] },
  { id: 'level', icon: 'run', goals: [10, 25, 50] },
  { id: 'stars', icon: 'star', goals: [15, 60, 140] },
  { id: 'skins', icon: 'chest', goals: [2, 8, 16] },
];
