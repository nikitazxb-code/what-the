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
  laser: { fromVersion: 2, windupBeats: 3, fireBeats: 2, length: 16, width: 0.7, dmg: 14, kb: 9 },
  /** Attack order after each chase: v1 and v2+. */
  attacks: { v1: ['spit', 'ram'], v2: ['laser', 'spit', 'laser', 'ram'] },
  /** Helpers keep jumping in so the fight stays busy. */
  minions: { every: 7, max: 3 },
  /** Coins for the great flush (before level scaling) and level reward multiplier. */
  flushCoins: 40,
  rewardMul: 3,
} as const;
