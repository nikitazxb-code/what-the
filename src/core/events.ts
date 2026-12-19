import type { Fighter } from '../entities/fighter';
import type { Side } from '../arena/ring';

export interface Peel {
  id: number;
  x: number;
  z: number;
  age: number;
  owner: number;
}

export type ArenaEventKind = 'duckRain' | 'soap' | 'autoFlush' | 'brush' | 'dance';

export type GameEvents = {
  swing: { fighter: Fighter };
  windup: { fighter: Fighter };
  /** attacker is null for arena hazards (ducks, the brush). */
  hit: { attacker: Fighter | null; target: Fighter; strength: number; crit: boolean };
  panic: { fighter: Fighter };
  dash: { fighter: Fighter };
  lunge: { fighter: Fighter };
  spring: { fighter: Fighter };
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
  win: Record<string, never>;
  lose: Record<string, never>;
};
