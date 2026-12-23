/**
 * Shkibidon, the singing toilet-head mini-boss (every 5th level). All boss numbers live here.
 * Fight: knock its Stability bar down with hits → it wobbles → shove it into the bowl → GREAT FLUSH.
 * Its attacks follow the beat of its song (BPM), so you can dodge to the music.
 */
export const BOSS = {
  bpm: 112,
  /** Body: heavy and big while stable. */
  body: { speed: 2.4, mass: 6, radius: 0.95, power: 1.3, softness: 1, scale: 1.35 },
  stability: {
    max: 90,
    /** Extra max stability per boss met (level 10 = 2nd boss, ...). */
    perVersion: 0.25,
    /** Regenerates this much per second after regenDelay without being hit. */
    regen: 4,
    regenDelay: 2.5,
    /** Share of max it gets back after a wobble ends or it climbs back from the floor. */
    refill: 0.45,
  },
  /** Knockback it takes while stable (share of normal): it barely budges. */
  stableKbMul: 0.12,
  /** Broken stability: dizzy, light, flies far. */
  wobble: { duration: 4.5, mass: 1.1, kbMul: 1.5, wetness: 120 },
  /** Beats of walking toward the player between attacks. */
  chaseBeats: 6,
  ram: { windupBeats: 2, beats: 5, speed: 9.5, dmg: 12, kb: 8.5 },
  spit: { count: 3, flightTime: 0.75, startY: 1.8, gravity: 22, radius: 0.9, dmg: 9, kb: 6.5 },
  /**
   * v2+ "in Glasses": lasers. Charges (aim line shown on the floor), then fires a straight beam
   * that hits everyone on it — enemies too. Step off the line!
   */
  laser: { windupBeats: 3, fireBeats: 2, length: 16, width: 0.7, dmg: 14, kb: 9 },
  /**
   * v3+ "the DJ": drops loudspeakers on the rim. While any stands, the boss's Stability can't be damaged.
   * Every `everyBeats` beats each speaker blasts a sound wave around itself; its circle shows warnBeats before.
   */
  speakers: {
    count: 2,
    hp: 2,
    /** Where they land: ring-parameter distance from the boss and offset across the walkway. */
    spread: 0.4,
    offset: 0.4,
    everyBeats: 4,
    warnBeats: 2,
    radius: 2.7,
    dmg: 6,
    kb: 4,
    body: { speed: 0, mass: 60, radius: 0.55, power: 1, softness: 1 },
  },
  /** Mama: hatches little potties, one per beat, while fewer than `max` are around. */
  babies: { count: 3, max: 5 },
  /** Giant: leaps onto the hero again and again. The circle shows where he lands; then he catches his breath. */
  slam: { hops: 2, crouchBeats: 1, airBeats: 2, height: 4.5, reach: 12, radius: 2.3, dmg: 12, kb: 8, restBeats: 3 },
  /** Opera: while he sings everybody is slow and he can't be hurt; a wave every other beat. Hit him when he breathes. */
  aria: { beats: 8, firstWave: 3, everyBeats: 2, slow: 0.6, radius: 2.8, dmg: 7, kb: 6, restBeats: 5 },
  /** Cyber: takes off (out of reach), rains rockets on the beat, then crashes down and reboots. */
  air: { riseBeats: 2, rockets: 5, fallBeats: 2, height: 3.4, radius: 1.8, dmg: 10, kb: 7, restBeats: 5 },
  rocket: { flightTime: 1.05, startY: 1.6, gravity: 20, radius: 1.1, dmg: 9, kb: 7 },
  /** Ghost: seen only while attacking (and for a blink now and then). Appears behind the hero: BOO! */
  haunt: { warnBeats: 2, behind: 1.5, radius: 2.1, dmg: 10, kb: 7.5 },
  /** Dizzy after a big move: hits count this many times. */
  restDmgMul: 1.5,
  /** The twin left alone: attacks sooner. */
  angry: { chaseBeats: 3, speedMul: 1.3 },
  /** Emperor: every broken bar but the last blasts everyone away and starts the next phase. */
  stage: { radius: 3, dmg: 2, kb: 3.5 },
  /** Helpers keep jumping in so the fight stays busy. */
  minions: { every: 7, max: 3 },
  /** Coins for the great flush (before level scaling) and level reward multiplier. */
  flushCoins: 40,
  rewardMul: 3,
} as const;

export type BossAttack = 'ram' | 'spit' | 'laser' | 'speakers' | 'babies' | 'slam' | 'aria' | 'air' | 'haunt';
export type BossLook = 'plain' | 'glasses' | 'dj' | 'mama' | 'giant' | 'opera' | 'twins' | 'cyber' | 'ghost' | 'emperor';

export interface BossDef {
  look: BossLook;
  /** Attack orders, one after each chase. More than one list = phases (the bar has to be broken once for each). */
  stages: readonly (readonly BossAttack[])[];
  /** Body size multiplier. */
  size?: number;
  /** Multiplier of the Stability bar. */
  stability?: number;
  /** Two of them at once. */
  twins?: boolean;
  /** Invisible while walking. */
  hides?: boolean;
}

/** Level 5, 10, 15 ... 50. */
export const BOSSES: readonly BossDef[] = [
  { look: 'plain', stages: [['spit', 'ram']] },
  { look: 'glasses', stages: [['laser', 'spit', 'laser', 'ram']] },
  { look: 'dj', stages: [['speakers', 'laser', 'spit', 'ram']], stability: 0.75 },
  { look: 'mama', stages: [['babies', 'spit', 'babies', 'ram']] },
  { look: 'giant', stages: [['slam', 'ram', 'slam', 'spit']], size: 1.4 },
  { look: 'opera', stages: [['aria', 'spit', 'aria', 'ram']] },
  { look: 'twins', stages: [['ram', 'spit', 'slam', 'spit']], size: 0.8, stability: 0.55, twins: true },
  { look: 'cyber', stages: [['air', 'laser', 'air', 'ram']] },
  { look: 'ghost', stages: [['haunt', 'laser', 'haunt', 'spit']], hides: true, stability: 0.9 },
  {
    look: 'emperor',
    stages: [
      ['speakers', 'laser', 'ram'],
      ['babies', 'slam', 'haunt'],
      ['aria', 'air', 'slam'],
    ],
    size: 1.15,
    stability: 0.45,
  },
];

/** Attacks that only make sense for one boss at a time. */
const SOLO: BossAttack[] = ['laser', 'speakers', 'aria', 'babies'];
const ALL: BossAttack[] = ['ram', 'spit', 'laser', 'speakers', 'babies', 'slam', 'aria', 'air', 'haunt'];

/** Which of the ten this version looks like (1-10): after the Emperor everyone from Mama on comes round again. */
export function bossId(version: number): number {
  return version <= BOSSES.length ? version : 4 + ((version - BOSSES.length - 1) % (BOSSES.length - 3));
}

/** From level 55 on: a familiar face with a new, always the same for this level, mix of attacks. */
export function bossDef(version: number): BossDef {
  const def = BOSSES[bossId(version) - 1];
  if (version <= BOSSES.length) return def;
  let seed = version * 7919;
  const mix = (n: number) => {
    const pool = ALL.filter((a) => !(def.twins && SOLO.includes(a)));
    const list: BossAttack[] = [];
    while (list.length < n) {
      seed = (seed * 48271) % 2147483647;
      list.push(...pool.splice(seed % pool.length, 1));
    }
    return list;
  };
  return { ...def, stages: def.stages.map((s) => mix(def.twins ? 4 : s.length)) };
}
