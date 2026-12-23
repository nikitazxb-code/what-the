/** Everything the hero can wear (ТЗ 3.4). Looks only: skins never change the fight. */
export type SkinSlot = 'hat' | 'face' | 'print' | 'trail';

export const SKINS = {
  hat: ['bucket', 'pot', 'skullcap', 'viking', 'crown'],
  face: ['mustache', 'shades', 'nerd', 'hearts'],
  print: ['daisies', 'newspaper', 'pizza', 'camo'],
  trail: ['bubbles', 'stars', 'notes'],
} as const satisfies Record<SkinSlot, readonly string[]>;

export type HatId = (typeof SKINS)['hat'][number];
export type FaceId = (typeof SKINS)['face'][number];
export type PrintId = (typeof SKINS)['print'][number];
export type TrailId = (typeof SKINS)['trail'][number];
export type SkinId = HatId | FaceId | PrintId | TrailId;

/** What is on right now, at most one thing per slot. */
export interface Outfit {
  hat?: HatId;
  face?: FaceId;
  print?: PrintId;
  trail?: TrailId;
}

export const SLOTS = Object.keys(SKINS) as SkinSlot[];
export const ALL_SKINS: readonly SkinId[] = SLOTS.flatMap((s) => SKINS[s] as readonly SkinId[]);

export function slotOf(id: SkinId): SkinSlot {
  return SLOTS.find((s) => (SKINS[s] as readonly string[]).includes(id))!;
}

export function isSkin(id: unknown): id is SkinId {
  return (ALL_SKINS as readonly unknown[]).includes(id);
}
