/** All gameplay numbers live here. Tune feel only in this file (enemy stats: enemies.ts). */
export const BALANCE = {
  player: { speed: 7.4, power: 1, softness: 1, mass: 0.8, radius: 0.36, lives: 3 },
  slap: { range: 0.85, arcDeg: 160, dmg: 10, baseKb: 7, cooldown: 0.2, duration: 0.14 },
  /**
   * Player punches: jab-jab-shove. Each swing steps forward (impulse kept under physics.lipBreak so it never
   * hops over the rim's edge), aim assist turns toward the nearest enemy within assistReach.
   */
  punch: {
    range: 1.0,
    step: 1.8,
    assistReach: 2.2,
    /** Swings within this time chain into a combo; every comboLen-th is a two-handed shove. */
    comboWindow: 0.6,
    comboLen: 3,
    /** A press during the cooldown is remembered this long and fires as soon as it ends. */
    buffer: 0.2,
    /** Attacking during a dash or this soon after it is a ram: an instant shove, whatever the combo. */
    ramWindow: 0.3,
    shove: { dmgMul: 1.4, kbMul: 1.6, range: 0.3, step: 2.1, duration: 0.24, cooldown: 0.38 },
  },
  /**
   * Paper plane (ability, L / RMB): tears off a sheet and launches it forward. Homes gently toward
   * the enemy nearest the aim line (within assistDeg / assistRange) and shoves the first one it touches.
   */
  plane: { cooldown: 1.8, speed: 13, life: 1.0, dmg: 9, baseKb: 7.5, radius: 0.35, height: 0.75, turnRate: 3.5, assistDeg: 70, assistRange: 9, throwDuration: 0.28 },
  /** Unrolling whip (stage 6): the 3rd hit of the series lashes all around instead of a shove. */
  whip: { extraRange: 1.1, arcDeg: 360, kbMul: 1.3 },
  /** Softness aura (stage 7): a bubble that swallows one hit, then regrows after cooldown seconds. */
  shield: { cooldown: 7, kbMul: 0.15 },
  dash: { speed: 14, duration: 0.18, cooldown: 0.45, dmg: 6, baseKb: 6 },
  physics: {
    friction: 5,
    slipFriction: 1.2,
    /** Impulse friction while airborne (hop > 0): knocked-up fighters fly a bit farther. */
    airFriction: 2.2,
    gravity: 30,
    kbStun: 0.2,
    /** How fast controlled velocity reaches the wished one (1/s): on the ground, in the air, on a peel. */
    accel: 22,
    airAccel: 4,
    slipAccel: 1.5,
    /** Share of gravity that rolls fighters down the curved rim toward its edges. */
    slope: 0.08,
    /** Bounciness of fighter-vs-fighter bumps (impulse velocity only). */
    restitution: 0.45,
    /**
     * Lips along the walkway's edges stop grounded fighters from walking or rolling off.
     * Airborne fighters and anyone flung faster than this (outward impulse speed) go over.
     */
    lipBreak: 2.2,
  },
  peel: { life: 10, radius: 0.3, slipKb: 8, slipStun: 0.6, grace: 1.2, every: [4, 7] as [number, number], max: 4 },
  panic: { chancePerSec: 0.25, duration: 2.2, cooldown: 3, speedMul: 1.6, turnEvery: 0.4, dmg: 6, baseKb: 5 },
  /** Sock: winds up, then lunges like a missile and slaps everyone who isn't a sock. */
  lunge: { range: 3.2, speed: 12, duration: 0.3 },
  /** Rubber band: springs off whoever it touches. */
  spring: { kb: 7, selfKb: 5, cooldown: 0.5 },
  /** Bath plug in the drain: flushes count as plain knock-offs this long. Q-tip's back end: arc behind it. */
  plug: { duration: 10 },
  poke: { backArcDeg: 110 },
  /** Toaster: lobs toast at whoever is within range, stays keepAway off. */
  toast: { range: 9, keepAway: 4.5, every: 2.4, flightTime: 0.8, startY: 1.4, gravity: 22, radius: 0.65, dmg: 7, kb: 5.5 },
  /** Soap: friction-free time after a hit. */
  soapSlide: { time: 0.7 },
  /** Vacuum: pull (acceleration for mass 1) on everyone in the cone in front of it. */
  suck: { range: 5, arcDeg: 80, duration: 1.8, every: 4.5, pull: 26 },
  /** Jelly: share of the knockback given back, at most maxKb; only to those close by. */
  jelly: { share: 0.45, maxKb: 6, range: 2.6 },
  /** Ninja: teleports to `behind` past the target when it is farther than `from`. */
  teleport: { from: 1.8, range: 9, behind: 1.25, every: 4 },
  /** Cactus: pause between pricks. */
  prick: { cooldown: 1 },
  /** Microwave: starts the countdown this close, blast radius. */
  blast: { trigger: 2.6, radius: 2.5, countdown: 1.3, every: 4.5 },
  /** Watermelon: splits at this wetness; the halves jump apart. */
  split: { wetness: 60, kb: 5 },
  /** Cockroach: runs away once this wet. */
  flee: { wetness: 35 },
  reward: { knockout: 4, flush: 8, comboWindow: 3, perLevel: 0.05 },
  /**
   * Ultimate "Flush" (Space): pulls the tank's handle, the whirlpool drags everyone off the rim into the bowl.
   * Charge runs 0..1 and starts empty on every level. Enemies it drains pay plain flush coins (no combo multiplier)
   * and don't charge the next one.
   */
  ult: { perFlush: 0.13, perKnockout: 0.05, perBossHit: 0.04, duration: 2, pull: 32, swirl: 9, bossDmg: 30 },
  /** Special level types (see levels/levelTypes.ts). */
  levelTypes: {
    /** King of the Rim: survive this long; enemies keep coming, at most `max` (+perLevel * level) at once. */
    king: { duration: 45, spawnEvery: 1.1, max: 5, perLevel: 0.2, maxCap: 10, giantChance: 0.07, finaleKb: 15 },
    /** Slippery Day: milder than the soap event, because it lasts the whole level. */
    soapDay: { friction: 3.4, accel: 8 },
    /** Only flushes: smaller waves, because whoever is knocked to the floor comes back (soaked a bit more). */
    flushOnly: { sizeMul: 0.5, climbWetness: 35 },
    /** Night: radius (world units) of the hero's light, fully clear and fully dark. Visual only. */
    night: { clear: 3.6, dark: 6.8 },
    /**
     * Guard the duck: enemies go for the duck unless the hero is within `distract` of them. It waddles back to the
     * middle of the walkway and dries by `dry` % per second. Its softness grows with the enemies' power.
     */
    guardDuck: {
      body: { speed: 1.6, mass: 1.6, radius: 0.5, power: 1, softness: 4 },
      angle: 0.35,
      distract: 2.4,
      dry: 7,
    },
    /** Chaos: rules follow each other without a break, never the same one twice in a row. */
    chaos: {
      first: 3,
      every: 10,
      /** Gravity goes up: weak gravity, and enemies keep bobbing into the air. */
      lowGravity: { mul: 0.35, hop: 4.5 },
      giantHero: { scale: 1.7, radius: 1.5, mass: 2.5, power: 1.5 },
      tinyFoes: { scale: 0.55, radius: 0.65, mass: 0.5, power: 0.6 },
    },
  },
  wet: { wetness: 25, slowDuration: 4, slowFactor: 0.6 },
  respawn: { invuln: 1.5, jumpDuration: 0.55, downTime: 0.3 },
  spawn: {
    jumpDuration: 0.6,
    peak: 4,
    /** Falling from the sky: start height and time to land. */
    dropHeight: 18,
    dropDuration: 0.7,
    /** Landing from the sky shoves neighbours. */
    stompRadius: 1.6,
    stompKb: 5,
    /** Weights of entry styles: from the water, from the sky, from the floor. */
    styles: { water: 4, sky: 4, floor: 2 },
  },
  /** Next wave starts when this many enemies of the current one are left (keeps the action going). */
  waveOverlap: 1,
  waveDelay: 0.2,
  /** Random arena events. */
  events: {
    first: 5,
    every: [7, 11] as [number, number],
    duckRain: { duration: 5, every: 0.3, warn: 0.8, height: 16, radius: 1.7, kb: 6.5, dmg: 6 },
    soap: { duration: 6 },
    autoFlush: { duration: 3.5, pull: 9 },
    brush: { duration: 5.5, speed: 1.35, width: 1.1, kb: 7, dmg: 8 },
    dance: { duration: 5.5 },
  },
  /** Enemy growth per level: value = base ^ (level - 1). */
  levelScale: { power: 1.06, softness: 1.05, speedPerLevel: 0.015, speedMax: 1.25 },
  /** Coins for finishing a level: base + perLevel * level. */
  levelReward: { base: 15, perLevel: 5 },
  /**
   * Chests. Plain: free every `every` seconds, coins = level reward x range. Golden: costs plungers, always a new skin,
   * or coins once everything is collected. Plungers come from bosses and from the first three stars on a level.
   */
  chests: {
    plain: { every: 3 * 3600, coins: [1, 2.5] as [number, number], plungerChance: 0.35, skinChance: 0.12 },
    golden: { cost: 10, coinsInstead: [8, 12] as [number, number] },
    perBoss: 5,
    perThreeStars: 1,
  },
  /** Achievements: what each of the three steps pays (coins: times the reward of the player's level). */
  feats: { rewards: [{ coins: 2, plungers: 0 }, { coins: 2, plungers: 1 }, { coins: 4, plungers: 3 }] },
  /** Daily gifts, seven in a row. coins: times the reward of the player's level. coinsInstead: day 7 with every skin found. */
  daily: {
    gifts: [{ coins: 1.5 }, { plungers: 1 }, { coins: 2.5 }, { plungers: 2 }, { coins: 4 }, { plungers: 3 }, { skin: true }] as { coins?: number; plungers?: number; skin?: boolean }[],
    coinsInstead: 10,
  },
  /** Hero XP: per knockout, extra per flush, for a win (base + per level number). XP to next = nextBase + nextPerLevel * level. */
  xp: { knockout: 5, flush: 3, winBase: 20, winPerLevel: 3, nextBase: 65, nextPerLevel: 40, maxLevel: 60 },
  /** Hero size by stage (ТЗ 3.1 size s): scale = scaleBase + scalePerSize * s, mass multiplier likewise. */
  stage: { scaleBase: 0.55, scalePerSize: 0.5, massBase: 0.6, massPerSize: 0.8 },
  /** Player upgrades. Cost to go from lvl to lvl+1 = costBase * costGrowth^(lvl-1). */
  stats: {
    maxLevel: 100,
    costBase: 30,
    costGrowth: 1.18,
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
