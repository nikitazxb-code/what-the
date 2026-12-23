/** Looks (and small rules) of the arena; a new one every LEVELS_PER_ARENA levels (ТЗ 2.6). Data only. */
export type FloorKind = 'checker' | 'grass' | 'sand' | 'stars' | 'grid' | 'waffle' | 'lava';
export type PropKind = 'none' | 'palace' | 'space' | 'village' | 'ocean' | 'neon' | 'cake' | 'volcano';

export interface ArenaDef {
  /** Also the i18n key suffix: arena.<id>. */
  id: 'classic' | 'gold' | 'space' | 'village' | 'ocean' | 'neon' | 'cake' | 'volcano';
  /** Share of normal gravity for everyone in the air. */
  gravity: number;
  sky: number;
  /** Tank, lid, pedestal and the walkway. */
  body: number;
  rim: number;
  lip: number;
  /** Lips shine by themselves. */
  lipGlow?: boolean;
  bowl: number;
  metal: number;
  /** Bath mat on the floor; null: none. */
  mat: number | null;
  water: { deep: string; mid: string; edge: string; swirl: string };
  /** Drops flying up when someone lands in the bowl. */
  splash: number;
  floor: { kind: FloorKind; a: string; b: string; line: string };
  /** null: outdoors. */
  walls: { a: string; line: string; skirt: number } | null;
  props: PropKind;
  /** Bits floating around: per second, colours, and fall speed-up (negative: they rise). */
  drift: { rate: number; colors: number[]; grav: number; size: number } | null;
}

export const LEVELS_PER_ARENA = 10;

const WATER = { deep: '#1fa3c4', mid: '#45d4e6', edge: '#8af0f5', swirl: 'rgba(255,255,255,0.55)' };

export const ARENAS: ArenaDef[] = [
  {
    id: 'classic', gravity: 1, sky: 0xbfe9ff, body: 0xffffff, rim: 0xffffff, lip: 0xb9d6f0, bowl: 0xdce9f5, metal: 0xb9c6d6, mat: 0xff9ec4,
    water: WATER, splash: 0x6fdcee,
    floor: { kind: 'checker', a: '#9fd8e8', b: '#e9f8fc', line: '#6fb5c9' },
    walls: { a: '#c7f0dc', line: '#94d3b6', skirt: 0x6fb5c9 },
    props: 'none', drift: null,
  },
  {
    id: 'gold', gravity: 1, sky: 0x4a1f66, body: 0xffc62e, rim: 0xffe08a, lip: 0xe0493f, bowl: 0xffd968, metal: 0xfff3c4, mat: 0xd6263f,
    water: WATER, splash: 0x6fdcee,
    floor: { kind: 'checker', a: '#7a2f8f', b: '#f7e6ff', line: '#4f1c66' },
    walls: { a: '#a83a5c', line: '#ffc62e', skirt: 0xffc62e },
    props: 'palace', drift: { rate: 5, colors: [0xffe98a, 0xffffff], grav: 1.2, size: 0.07 },
  },
  {
    id: 'space', gravity: 0.5, sky: 0x140a33, body: 0xd9d4ff, rim: 0xefecff, lip: 0x8c5cff, bowl: 0xb9b0f0, metal: 0x8f9ad6, mat: null,
    water: { deep: '#3a0f8a', mid: '#8c3bff', edge: '#ff7be5', swirl: 'rgba(255,255,255,0.7)' }, splash: 0xc77bff,
    floor: { kind: 'stars', a: '#140a33', b: '#ffffff', line: '#3b1f7a' },
    walls: null, props: 'space', drift: { rate: 6, colors: [0xffffff, 0xffe14d, 0x9fe3ff], grav: 0, size: 0.06 },
  },
  {
    id: 'village', gravity: 1, sky: 0x9fdcff, body: 0xc98a4b, rim: 0xf0c88a, lip: 0x8a5a2b, bowl: 0xe0b070, metal: 0x9aa3ad, mat: null,
    water: WATER, splash: 0x6fdcee,
    floor: { kind: 'grass', a: '#7ccf4f', b: '#92de62', line: '#5fae3a' },
    walls: null, props: 'village', drift: { rate: 5, colors: [0xffffff, 0xfff3a8], grav: 0.4, size: 0.06 },
  },
  {
    id: 'ocean', gravity: 0.8, sky: 0x1f8fbf, body: 0x5fd0c0, rim: 0xc9fff2, lip: 0xff7f6b, bowl: 0x8fe6da, metal: 0xffd36b, mat: null,
    water: { deep: '#0b3f8a', mid: '#1f78d6', edge: '#6fc3ff', swirl: 'rgba(255,255,255,0.6)' }, splash: 0x6fc3ff,
    floor: { kind: 'sand', a: '#7fc7c4', b: '#a5dcd0', line: '#5fb0b5' },
    walls: null, props: 'ocean', drift: { rate: 14, colors: [0xd9f7ff, 0xffffff], grav: -2.5, size: 0.13 },
  },
  {
    id: 'neon', gravity: 1, sky: 0x0d0824, body: 0x4a3f8f, rim: 0x9188d9, lip: 0x19f0ff, lipGlow: true, bowl: 0x3d2f7a, metal: 0xff2fb0, mat: 0xff2fb0,
    water: { deep: '#0a5a3a', mid: '#19d68a', edge: '#b6ff5f', swirl: 'rgba(255,255,255,0.8)' }, splash: 0x5fff9b,
    floor: { kind: 'grid', a: '#160d3a', b: '#1f1450', line: '#ff2fb0' },
    walls: { a: '#1b1147', line: '#19c8e8', skirt: 0x19f0ff },
    props: 'neon', drift: { rate: 5, colors: [0x19f0ff, 0xff2fb0, 0xb6ff5f], grav: -0.8, size: 0.07 },
  },
  {
    id: 'cake', gravity: 1, sky: 0xffd6e8, body: 0xffc9dd, rim: 0xfffaf0, lip: 0xff6fa8, bowl: 0xffe3c2, metal: 0xffd23f, mat: 0x9fe3ff,
    water: { deep: '#ff5f9b', mid: '#ff9ac2', edge: '#ffd0e2', swirl: 'rgba(255,255,255,0.8)' }, splash: 0xff9ac2,
    floor: { kind: 'waffle', a: '#f0b868', b: '#ffd590', line: '#d1924a' },
    walls: null, props: 'cake', drift: { rate: 8, colors: [0xff5fa2, 0x5fe0ff, 0xffe14d, 0x7dff9b], grav: 1.5, size: 0.07 },
  },
  {
    id: 'volcano', gravity: 1, sky: 0x3a1420, body: 0x6d6475, rim: 0xb8aebc, lip: 0xff7a1a, lipGlow: true, bowl: 0x5a4a58, metal: 0xffb23f, mat: null,
    water: { deep: '#c41f0a', mid: '#ff6a1a', edge: '#ffd23f', swirl: 'rgba(255,255,170,0.8)' }, splash: 0xff8a1f,
    floor: { kind: 'lava', a: '#4a3440', b: '#5a404c', line: '#ff7a1a' },
    walls: null, props: 'volcano', drift: { rate: 14, colors: [0xff7a1a, 0xffd23f, 0xff4d2a], grav: -2, size: 0.08 },
  },
];

/** The arena level n is played on; after the last one they start over. */
export function arenaFor(level: number): ArenaDef {
  return ARENAS[Math.floor((Math.max(1, level) - 1) / LEVELS_PER_ARENA) % ARENAS.length];
}

/** First level on a new arena (the very first level of the game does not count). */
export function isNewArena(level: number): boolean {
  return level > 1 && (level - 1) % LEVELS_PER_ARENA === 0;
}
