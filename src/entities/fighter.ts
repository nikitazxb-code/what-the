import { BALANCE } from '../config/balance';
import { BOSS } from '../config/bosses';
import type { EliteKind } from '../config/elites';
import { ENEMIES, GIANT } from '../config/enemies';
import type { Side } from '../arena/ring';

export type EnemyKind = 'banana' | 'match' | 'dumpling' | 'crumb' | 'sock' | 'pickle' | 'rubber' | 'roach' | 'qtip' | 'plug' | 'toaster' | 'soap' | 'vacuum' | 'jelly' | 'ninja' | 'cactus' | 'microwave' | 'melon' | 'melonHalf' | 'potty';
/**
 * 'boss': Shkibidon (see config/bosses.ts, entities/bosses/). 'speaker': its loudspeaker, a breakable prop.
 * 'duckling': the rubber duck to protect (guardDuck levels).
 */
export type FighterKind = 'player' | EnemyKind | 'boss' | 'speaker' | 'duckling';

/**
 * spawning – jumping onto the rim (from water or after respawn)
 * active   – on the rim, can fight
 * falling  – in the air after crossing an edge
 * sinking  – swirling down the drain
 * down     – lying on the floor
 * gone     – removed
 */
export type FighterState = 'spawning' | 'active' | 'falling' | 'sinking' | 'down' | 'gone';

export interface SpawnArc {
  /** jump: arc from the water / floor; drop: falls from the sky. */
  style: 'jump' | 'drop';
  fx: number;
  fy: number;
  fz: number;
  tx: number;
  tz: number;
  dur: number;
  peak: number;
}

export interface Fighter {
  id: number;
  kind: FighterKind;
  name: string;
  giant: boolean;
  /** Elite modifier (config/elites.ts); torn foil becomes null. */
  elite: EliteKind | null;
  /** Was an elite before its foil tore or its copies left: still pays like one. */
  elitePaid: boolean;
  /** Player's evolution stage (ТЗ 3.1); 0 for enemies. */
  stage: number;
  /** Visual scale (giants are bigger). */
  scale: number;
  x: number;
  y: number;
  z: number;
  /** Previous-step position for render interpolation. */
  px: number;
  py: number;
  pz: number;
  /** Impulse (knockback / dash / slip) velocity, decays with friction. */
  vx: number;
  vz: number;
  /** Controlled movement velocity; eases toward the wished velocity (wx, wz). */
  mx: number;
  mz: number;
  /** Wished movement velocity, set by input or AI each step. */
  wx: number;
  wz: number;
  vy: number;
  /** Height above the rim surface. */
  hop: number;
  /** Direction in XZ: (cos facing, sin facing). */
  facing: number;
  radius: number;
  mass: number;
  speed: number;
  /** Cached place on the rim (see RingFrame), refreshed at the start of every step. */
  rd: number;
  rt: number;
  rnx: number;
  rnz: number;
  power: number;
  softness: number;
  /** Multiplier on incoming wetness. */
  dmgTaken: number;
  /** Chance of a critical hit. */
  crit: number;
  /** Extra attack reach. */
  reach: number;
  /** Multiplier on own cooldowns. */
  cdMul: number;
  /** Knockback multiplier in percent, like platform fighters. */
  wetness: number;
  state: FighterState;
  stateT: number;
  fallSide: Side | null;
  stun: number;
  attackCd: number;
  attackT: number;
  /** Length of the current attack animation (attackT counts down from it). */
  attackDur: number;
  /** Index of the current swing in a combo (player: 0, 1 = jabs, 2 = shove). */
  combo: number;
  /** Time left to chain the next swing into the combo. */
  comboT: number;
  /** Ability (paper plane) cooldown and throw-animation timer. */
  abilityCd: number;
  throwT: number;
  /** Ability press buffered while stunned (seconds left). */
  abilityBuf: number;
  /** Press buffered during the cooldown (seconds left). */
  attackBuf: number;
  /** Hit reaction: time left, its full length and the push direction (for the recoil animation). */
  hurtT: number;
  hurtDur: number;
  hurtX: number;
  hurtZ: number;
  windupT: number;
  dashT: number;
  dashCd: number;
  invuln: number;
  slipT: number;
  wetSlow: number;
  /** Held by an enemy in love: seconds left of being slowed. */
  heldT: number;
  hitFlash: number;
  dashHits: Set<number>;
  lastHitBy: number | null;
  /** Dragged into the bowl by the ultimate: pays plain coins, doesn't charge the next one. */
  drained: boolean;
  /** Hits left (speakers, foil). */
  hp: number;
  spawn: SpawnArc | null;
  ai: { peelTimer: number; wanderDir: number; panicT: number; panicCd: number; panicDir: number; turnT: number; springCd: number; lunging: boolean; /** Special move under way: seconds left (vacuum sucking, microwave counting down). */ actT: number; /** Elite ghost: > 0 seconds left solid, < 0 see-through. */ ghostT: number; /** Elite bomb: seconds till it blows up, 0 = not lit. */ fuseT: number; hugging: boolean };
}

let nextId = 1;

export function createFighter(kind: FighterKind, name: string, giant = false): Fighter {
  const s = kind === 'player' ? { ...BALANCE.player, radius: BALANCE.player.radius } : kind === 'boss' ? BOSS.body : kind === 'speaker' ? BOSS.speakers.body : kind === 'duckling' ? BALANCE.levelTypes.guardDuck.body : ENEMIES[kind];
  const g = giant ? GIANT : null;
  return {
    id: nextId++,
    kind,
    name,
    giant,
    elite: null,
    elitePaid: false,
    stage: 0,
    scale: g ? g.scale : 1,
    x: 0,
    y: 0,
    z: 0,
    px: 0,
    py: 0,
    pz: 0,
    vx: 0,
    vz: 0,
    mx: 0,
    mz: 0,
    wx: 0,
    wz: 0,
    vy: 0,
    hop: 0,
    facing: 0,
    rd: 0,
    rt: 0,
    rnx: 1,
    rnz: 0,
    radius: s.radius * (g ? g.radius : 1),
    mass: s.mass * (g ? g.mass : 1),
    speed: s.speed * (g ? g.speed : 1),
    power: s.power * (g ? g.power : 1),
    softness: s.softness * (g ? g.softness : 1),
    dmgTaken: 1,
    crit: 0,
    reach: 0,
    cdMul: 1,
    wetness: 0,
    state: 'active',
    stateT: 0,
    fallSide: null,
    stun: 0,
    attackCd: 0,
    attackT: 0,
    attackDur: BALANCE.slap.duration,
    combo: 0,
    comboT: 0,
    attackBuf: 0,
    abilityCd: 0,
    throwT: 0,
    abilityBuf: 0,
    hurtT: 0,
    hurtDur: 1,
    hurtX: 0,
    hurtZ: 0,
    windupT: 0,
    dashT: 0,
    dashCd: 0,
    invuln: 0,
    slipT: 0,
    wetSlow: 0,
    heldT: 0,
    hitFlash: 0,
    dashHits: new Set(),
    lastHitBy: null,
    drained: false,
    hp: kind === 'speaker' ? BOSS.speakers.hp : 0,
    spawn: null,
    ai: {
      peelTimer: 3 + Math.random() * 3,
      wanderDir: Math.random() < 0.5 ? -1 : 1,
      panicT: 0,
      panicCd: 2 + Math.random() * 3,
      panicDir: 0,
      turnT: 0,
      springCd: 0,
      lunging: false,
      actT: 0,
      ghostT: 0,
      fuseT: 0,
      hugging: false,
    },
  };
}

export function setState(f: Fighter, state: FighterState): void {
  f.state = state;
  f.stateT = 0;
}
