/** All gameplay numbers live here. Tune feel only in this file (enemy stats: enemies.ts). */
export const BALANCE = {
  player: { speed: 4.8, power: 1, softness: 1, mass: 0.8, radius: 0.36, lives: 3 },
  slap: { range: 0.75, arcDeg: 150, dmg: 9, baseKb: 5.5, cooldown: 0.3, duration: 0.18 },
  dash: { speed: 9, duration: 0.18, cooldown: 0.8, dmg: 5, baseKb: 4.5 },
  physics: {
    friction: 6,
    slipFriction: 1.2,
    /** Impulse friction while airborne (hop > 0): knocked-up fighters fly a bit farther. */
    airFriction: 2.5,
    gravity: 30,
    kbStun: 0.22,
    /** How fast controlled velocity reaches the wished one (1/s): on the ground, in the air, on a peel. */
    accel: 13,
    airAccel: 3.5,
    slipAccel: 1.5,
    /** Share of gravity that rolls fighters down the curved rim toward its edges. */
    slope: 0.08,
    /** Bounciness of fighter-vs-fighter bumps (impulse velocity only). */
    restitution: 0.45,
  },
  peel: { life: 10, radius: 0.3, slipKb: 7, slipStun: 0.7, grace: 1.2, every: [5, 9] as [number, number], max: 3 },
  panic: { chancePerSec: 0.18, duration: 2.2, cooldown: 4, speedMul: 1.7, turnEvery: 0.45, dmg: 6, baseKb: 4.5 },
  reward: { knockout: 10, flush: 20, comboWindow: 3, perLevel: 0.1 },
  wet: { wetness: 25, slowDuration: 5, slowFactor: 0.55 },
  respawn: { invuln: 1.5, jumpDuration: 0.9 },
  spawn: { jumpDuration: 0.9, peak: 4 },
  /** Enemy growth per level: value = base ^ (level - 1). */
  levelScale: { power: 1.07, softness: 1.05, speedPerLevel: 0.02, speedMax: 1.3 },
  /** Coins for finishing a level: base + perLevel * level. */
  levelReward: { base: 40, perLevel: 15 },
  /** Player upgrades. Cost to go from lvl to lvl+1 = costBase * costGrowth^(lvl-1). */
  stats: {
    maxLevel: 100,
    costBase: 30,
    costGrowth: 1.15,
    strengthPerLevel: 0.08,
    agilitySpeedPerLevel: 0.03,
    agilitySpeedMax: 1.8,
    agilityCdPerLevel: 0.015,
    agilityCdMin: 0.55,
    absorbencyPerLevel: 0.05,
    softnessPerLevel: 0.05,
    critBase: 0.02,
    critPerLevel: 0.015,
    critMax: 0.4,
    critMul: 1.8,
    reachPerLevel: 0.04,
    reachMax: 1.0,
  },
} as const;
