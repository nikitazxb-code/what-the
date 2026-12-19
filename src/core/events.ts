import type { Fighter } from '../entities/fighter';
import type { Side } from '../arena/ring';

export interface Peel {
  id: number;
  x: number;
  z: number;
  age: number;
  owner: number;
}

export type GameEvents = {
  swing: { fighter: Fighter };
  windup: { fighter: Fighter };
  hit: { attacker: Fighter; target: Fighter; strength: number; crit: boolean };
  panic: { fighter: Fighter };
  dash: { fighter: Fighter };
  spawn: { fighter: Fighter };
  landed: { fighter: Fighter };
  fell: { fighter: Fighter; side: Side };
  flush: { fighter: Fighter; combo: number; coins: number };
  knockout: { fighter: Fighter; coins: number };
  splash: { x: number; z: number; big: boolean };
  landFloor: { fighter: Fighter };
  peelDrop: { peel: Peel };
  slip: { fighter: Fighter };
  playerFell: { side: Side; lives: number };
  wave: { index: number; total: number };
  win: Record<string, never>;
  lose: Record<string, never>;
};
