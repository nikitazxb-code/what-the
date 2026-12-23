import type { EnemyKind } from '../entities/fighter';

export interface EnemyDef {
  speed: number;
  mass: number;
  radius: number;
  power: number;
  softness: number;
  attackRange: number;
  windup: number;
  cooldown: number;
  dmg: number;
  baseKb: number;
  /** Grammatical gender of the noun, for generated names. */
  gender: 'm' | 'f';
  /** Drops banana peels. */
  peels?: boolean;
  /** Sometimes catches fire and runs around in panic. */
  panics?: boolean;
  /** Attacks by lunging (sock). */
  lunges?: boolean;
  /** Never moves or attacks (pickle). Suspicious. */
  idle?: boolean;
  /** Springs off whoever it touches (rubber band). */
  bouncy?: boolean;
  /** Runs away when wet (cockroach). */
  flees?: boolean;
  /** Pokes with both ends: the swing also hits whoever stands behind (Q-tip). */
  pokesBoth?: boolean;
  /** Plugs the drain when flushed: no flushes count for a while (bath plug). */
  plugs?: boolean;
  /** Lobs toast at the target from afar (toaster). */
  shoots?: boolean;
  /** Flies off in a random direction from any hit, and slides far (soap). */
  slippery?: boolean;
  /** Sucks everyone in front toward itself (robot vacuum). */
  sucks?: boolean;
  /** Pushes whoever hits it back (jelly). */
  wobbly?: boolean;
  /** Teleports behind the target (sausage ninja). */
  teleports?: boolean;
  /** Only wants a hug: hurts everyone it touches (cactus). */
  prickly?: boolean;
  /** Counts down and blows up all around, itself unharmed (microwave). */
  blasts?: boolean;
  /** Falls apart into two halves once soaked (watermelon). */
  splits?: EnemyKind;
  /** First level it shows up on; omitted = from the start. */
  from?: number;
  /** Coin multiplier when knocked off. */
  bonus?: number;
  /** Spawn weight in the mixed pool. */
  weight: number;
}

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  // Banana Valery: average, drops peels.
  banana: { speed: 3.5, mass: 1, radius: 0.4, power: 1, softness: 1, attackRange: 0.6, windup: 0.32, cooldown: 1.02, dmg: 8, baseKb: 5, gender: 'm', peels: true, weight: 4 },
  // Match Seryozha: fast and light, sets itself on fire and panics.
  match: { speed: 4.8, mass: 0.7, radius: 0.3, power: 0.9, softness: 1, attackRange: 0.55, windup: 0.24, cooldown: 0.85, dmg: 6, baseKb: 4.5, gender: 'f', panics: true, weight: 3 },
  // Angry Dumpling: slow, heavy, hits hard.
  dumpling: { speed: 2.5, mass: 2.2, radius: 0.5, power: 1.3, softness: 1.2, attackRange: 0.65, windup: 0.4, cooldown: 1.27, dmg: 12, baseKb: 6.5, gender: 'm', weight: 2 },
  // Cookie Crumb: tiny, very fast, very angry, flies far.
  crumb: { speed: 5.8, mass: 0.5, radius: 0.26, power: 0.8, softness: 1, attackRange: 0.45, windup: 0.16, cooldown: 0.59, dmg: 4, baseKb: 3.5, gender: 'f', weight: 3 },
  // Lonely Sock: looks for its pair, missile-lunges into everyone who isn't a sock.
  sock: { speed: 4.1, mass: 0.8, radius: 0.32, power: 1.1, softness: 1, attackRange: 0.5, windup: 0.28, cooldown: 1.36, dmg: 7, baseKb: 5.5, gender: 'm', lunges: true, weight: 3 },
  // Pickle in a Hat: does nothing, just stands. That's suspicious. Worth triple.
  pickle: { speed: 0, mass: 0.9, radius: 0.3, power: 0.5, softness: 0.9, attackRange: 0, windup: 1, cooldown: 99, dmg: 0, baseKb: 0, gender: 'm', idle: true, bonus: 3, weight: 1 },
  // Money Rubber Band: bounces off everyone like a spring.
  rubber: { speed: 4, mass: 0.6, radius: 0.34, power: 1, softness: 0.85, attackRange: 0.55, windup: 0.28, cooldown: 1.1, dmg: 6, baseKb: 5, gender: 'f', bouncy: true, weight: 2 },
  // Cockroach in a Suit: quick; runs and hides once it gets wet.
  roach: { speed: 6, mass: 0.7, radius: 0.3, power: 0.9, softness: 1, attackRange: 0.5, windup: 0.2, cooldown: 0.77, dmg: 5, baseKb: 4, gender: 'm', flees: true, weight: 2 },
  // Q-Tip: pokes with both ends at once, front and back — friends behind it get poked too.
  qtip: { speed: 4.2, mass: 0.7, radius: 0.3, power: 1, softness: 1, attackRange: 0.75, windup: 0.26, cooldown: 0.9, dmg: 6, baseKb: 5, gender: 'f', pokesBoth: true, weight: 3 },
  // Bath Plug: heavy and slow; flush it and it plugs the drain — flushes stop counting for a while.
  plug: { speed: 2.6, mass: 1.6, radius: 0.38, power: 1.1, softness: 1.1, attackRange: 0.55, windup: 0.36, cooldown: 1.1, dmg: 8, baseKb: 5.5, gender: 'f', plugs: true, weight: 1 },

  // ---- newcomers: one more kind every few levels from 11 on
  // Toaster with Legs: keeps its distance and lobs toast, even across the bowl.
  toaster: { speed: 3, mass: 1.2, radius: 0.42, power: 1, softness: 1, attackRange: 0.5, windup: 0.35, cooldown: 1.2, dmg: 7, baseKb: 5, gender: 'm', shoots: true, from: 11, weight: 3 },
  // Slippery Soap: any hit sends it sliding who knows where.
  soap: { speed: 5, mass: 0.7, radius: 0.36, power: 1, softness: 0.9, attackRange: 0.5, windup: 0.24, cooldown: 0.9, dmg: 6, baseKb: 5, gender: 'm', slippery: true, from: 13, weight: 3 },
  // Robot Vacuum: low and heavy, sucks everyone in, then bumps them.
  vacuum: { speed: 3.2, mass: 1.9, radius: 0.5, power: 1.2, softness: 1.05, attackRange: 0.5, windup: 0.3, cooldown: 1.1, dmg: 9, baseKb: 6.5, gender: 'm', sucks: true, from: 16, weight: 2 },
  // Jelly Vasya: part of every hit bounces back to whoever threw it.
  jelly: { speed: 3.4, mass: 1.1, radius: 0.44, power: 1, softness: 0.95, attackRange: 0.55, windup: 0.32, cooldown: 1.05, dmg: 7, baseKb: 5.5, gender: 'm', wobbly: true, from: 18, weight: 3 },
  // Sausage Ninja: poof, and it is behind you.
  ninja: { speed: 5, mass: 0.7, radius: 0.3, power: 1.1, softness: 1, attackRange: 0.6, windup: 0.36, cooldown: 0.9, dmg: 8, baseKb: 5.5, gender: 'f', teleports: true, from: 21, weight: 3 },
  // Hugging Cactus: arms wide open. Do not let it.
  cactus: { speed: 3.4, mass: 1, radius: 0.36, power: 1, softness: 1, attackRange: 0, windup: 1, cooldown: 1, dmg: 6, baseKb: 3.6, gender: 'm', prickly: true, from: 23, weight: 3 },
  // Doomsday Microwave: comes close, counts down, DING.
  microwave: { speed: 3.1, mass: 2, radius: 0.46, power: 1.1, softness: 1.05, attackRange: 0.5, windup: 0.36, cooldown: 1.3, dmg: 11, baseKb: 7.5, gender: 'f', blasts: true, from: 26, weight: 2 },
  // Sumo Watermelon: heavy; soak it and it splits into two angry halves.
  melon: { speed: 2.6, mass: 2.4, radius: 0.52, power: 1.15, softness: 1.2, attackRange: 0.6, windup: 0.4, cooldown: 1.25, dmg: 11, baseKb: 6.8, gender: 'm', splits: 'melonHalf', from: 28, weight: 2 },
  melonHalf: { speed: 4.3, mass: 0.8, radius: 0.36, power: 0.9, softness: 1, attackRange: 0.5, windup: 0.24, cooldown: 0.85, dmg: 6, baseKb: 4.8, gender: 'f', weight: 0 },
  // Mama Shkibidon's little one: tiny, fast and loud. Comes only with her.
  potty: { speed: 5, mass: 0.6, radius: 0.3, power: 0.9, softness: 0.9, attackRange: 0.45, windup: 0.24, cooldown: 0.9, dmg: 5, baseKb: 4, gender: 'm', weight: 0 },
};

/** "Giant" modifier, multiplies the base def. */
export const GIANT = { scale: 1.6, mass: 2.5, power: 1.5, speed: 0.8, softness: 1.3, radius: 1.6 } as const;
