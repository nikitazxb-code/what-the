import type { Fighter } from '../entities/fighter';
import type { Side } from '../arena/ring';

export interface Peel {
  id: number;
  x: number;
  z: number;
  age: number;
  owner: number;
}

/** Paper plane in flight (player's ability). */
export interface Plane {
  id: number;
  x: number;
  y: number;
  z: number;
  /** Previous-step position for render interpolation. */
  px: number;
  pz: number;
  /** Unit heading in XZ. */
  dx: number;
  dz: number;
  age: number;
  owner: number;
  /** Enemy it homes on, if any. */
  target: number | null;
}

/** A lob that lands on a marked spot: a water blob of the boss or a slice of toast. */
export interface Spit {
  id: number;
  kind: 'water' | 'toast' | 'rocket';
  /** The enemy that threw it; null: the boss (hurts everybody else alike). */
  owner: Fighter | null;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  /** Where it will land (for the marker). */
  tx: number;
  tz: number;
}

/** Rules of the Chaos level. */
export type ChaosRule = 'lowGravity' | 'bananas' | 'giantHero' | 'tinyFoes';

export type ArenaEventKind = 'duckRain' | 'soap' | 'autoFlush' | 'brush' | 'dance';

export type GameEvents = {
  /** ram: a dash turned into a shove. */
  swing: { fighter: Fighter; ram?: boolean; whip?: boolean };
  windup: { fighter: Fighter };
  /** attacker is null for arena hazards (ducks, the brush). */
  hit: { attacker: Fighter | null; target: Fighter; strength: number; crit: boolean };
  panic: { fighter: Fighter };
  dash: { fighter: Fighter };
  throw: { fighter: Fighter; plane: Plane };
  /** A plane ran out of air (hit is reported by 'hit'). */
  planeGone: { plane: Plane; hit: boolean };
  lunge: { fighter: Fighter };
  spring: { fighter: Fighter };
  /** Q-tip poked with both ends. */
  poke: { fighter: Fighter };
  /** A bath plug fell into the bowl and plugged the drain (or the drain cleared). */
  plugged: { fighter: Fighter | null; on: boolean };
  spawn: { fighter: Fighter };
  landed: { fighter: Fighter };
  /** Someone landed from the sky and shoved the neighbours. */
  stomp: { fighter: Fighter };
  fell: { fighter: Fighter; side: Side };
  flush: { fighter: Fighter; combo: number; coins: number };
  knockout: { fighter: Fighter; coins: number };
  splash: { x: number; z: number; big: boolean };
  landFloor: { fighter: Fighter };
  peelDrop: { peel: Peel };
  slip: { fighter: Fighter };
  playerFell: { side: Side; lives: number };
  wave: { index: number; total: number };
  arenaEvent: { kind: ArenaEventKind };
  arenaEventEnd: { kind: ArenaEventKind };
  duckLand: { x: number; y: number; z: number };
  /** Shkibidon rose from the bowl. */
  bossAppear: { fighter: Fighter };
  /** Every beat of the boss song (attacks are timed to it). */
  bossBeat: { beat: number };
  bossWindup: { fighter: Fighter };
  /** Stability broken: dizzy, shove it into the bowl now. */
  bossWobble: { fighter: Fighter };
  /** Climbed back onto the rim after falling to the floor. */
  bossBack: { fighter: Fighter };
  bossFlush: { fighter: Fighter; coins: number };
  /** One of the twins is flushed, the other one is furious. */
  twinFlush: { fighter: Fighter; left: Fighter; coins: number };
  /** Emperor: the next phase of the fight. */
  bossStage: { fighter: Fighter };
  /** A special move starts. */
  bossTrick: { fighter: Fighter; trick: 'babies' | 'slam' | 'aria' | 'air' | 'haunt' };
  /** Landed on the rim with all his weight. */
  bossSlam: { fighter: Fighter };
  /** Ghost: moved behind the hero from x, y, z; then BOO. */
  bossHaunt: { fighter: Fighter; x: number; y: number; z: number };
  bossBoo: { fighter: Fighter };
  /** Mama's little one jumped out. */
  hatch: { fighter: Fighter };
  /** v2+ laser: charging (aim line) or firing. */
  bossLaser: { fighter: Fighter; firing: boolean };
  /** v3+: hit the boss while its speakers still protect it. */
  bossBlocked: { fighter: Fighter };
  soundWave: { x: number; y: number; z: number };
  /** left: speakers still standing (0 = the boss is open). */
  speakerBroken: { fighter: Fighter; left: number };
  spit: { spit: Spit };
  spitLand: { x: number; y: number; z: number; kind: Spit['kind'] };
  /** Vacuum switched on. */
  suck: { fighter: Fighter };
  /** Jelly gave a hit back. */
  jelly: { fighter: Fighter };
  /** Ninja vanished from here (and is already behind its target). */
  teleport: { fighter: Fighter; x: number; y: number; z: number };
  /** Cactus pricked someone. */
  prick: { fighter: Fighter };
  /** Microwave: the countdown is on / it blew up. */
  blastCharge: { fighter: Fighter };
  blast: { fighter: Fighter };
  /** Watermelon fell apart. */
  split: { fighter: Fighter };
  /** Elites: a hit only tore the foil (left: hits it still takes). */
  foil: { fighter: Fighter; left: number };
  /** Ghost turned see-through / solid again. */
  ghost: { fighter: Fighter; faded: boolean };
  /** The bomb's fuse is lit / it blew up. */
  fuse: { fighter: Fighter };
  eliteBlast: { fighter: Fighter };
  /** Double: two tiny copies jump back onto the rim. */
  double: { fighter: Fighter };
  /** An enemy in love got hold of the hero. */
  hug: { fighter: Fighter };
  /** Player's softness bubble regrew / swallowed a hit. */
  shield: { fighter: Fighter; up: boolean };
  ultReady: Record<string, never>;
  ult: { fighter: Fighter };
  /** "Only flushes" level: an enemy that fell to the floor climbs back. */
  climbBack: { fighter: Fighter };
  /** Guard-the-duck level: the duck was knocked off, the level is lost. */
  duckLost: { fighter: Fighter };
  /** Chaos level: a new rule is on. */
  chaosRule: { rule: ChaosRule };
  win: Record<string, never>;
  lose: Record<string, never>;
};
