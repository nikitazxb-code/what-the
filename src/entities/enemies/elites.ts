import { ELITE, ELITES } from '../../config/elites';
import { dirTo, distance } from '../../combat/combat';
import type { Fighter } from '../fighter';
import type { World } from '../../core/World';

/** What the elite modifiers do every step. Numbers: config/elites.ts. */

/** Puts the modifier's numbers on a freshly made enemy. */
export function dressElite(f: Fighter, elite: Fighter['elite']): void {
  if (!elite) return;
  const E = ELITES[elite];
  f.elite = elite;
  f.scale *= E.scale ?? 1;
  f.radius *= E.radius ?? 1;
  f.mass *= E.mass ?? 1;
  f.power *= E.power ?? 1;
  f.speed *= E.speed ?? 1;
  if (elite === 'love') f.speed = Math.max(f.speed, ELITE.love.minSpeed);
  if (elite === 'foil') f.hp = ELITE.foil.hits;
  if (elite === 'ghost') f.ai.ghostT = ELITE.ghost.solid;
}

/** See-through right now: nothing touches it, and it touches nobody. */
export function isFaded(f: Fighter): boolean {
  return f.elite === 'ghost' && f.ai.ghostT < 0;
}

/** Clocks of the ghost and the bomb. They tick whatever the enemy is busy with. */
export function updateElite(w: World, f: Fighter, dt: number): void {
  if (f.elite === 'ghost') updateGhost(w, f, dt);
  else if (f.elite === 'bomb' && f.ai.fuseT > 0) {
    f.ai.fuseT -= dt;
    if (f.ai.fuseT <= 0) explode(w, f);
  }
}

/** ghostT > 0: seconds left solid; < 0: seconds left see-through. */
function updateGhost(w: World, f: Fighter, dt: number): void {
  const T = f.ai;
  if (T.ghostT > 0) {
    // Fades only when it has nothing better to do: a wind-up you can see must end in a slap.
    const busy = f.stun > 0 || f.windupT > 0 || f.ai.actT > 0 || f.ai.lunging;
    T.ghostT = Math.max(busy ? 0.01 : 0, T.ghostT - dt);
    if (T.ghostT > 0) return;
    T.ghostT = -ELITE.ghost.faded;
    w.bus.emit('ghost', { fighter: f, faded: true });
    return;
  }
  T.ghostT += dt;
  if (T.ghostT < 0) return;
  T.ghostT = ELITE.ghost.solid;
  w.bus.emit('ghost', { fighter: f, faded: false });
}

export function lightFuse(w: World, f: Fighter): void {
  if (f.elite !== 'bomb' || f.ai.fuseT > 0) return;
  f.ai.fuseT = ELITE.bomb.fuse;
  w.bus.emit('fuse', { fighter: f });
}

/** Everyone around is thrown away, the bomb itself takes off over the nearest edge. */
function explode(w: World, f: Fighter): void {
  const B = ELITE.bomb;
  f.ai.fuseT = 0;
  w.bus.emit('eliteBlast', { fighter: f });
  for (const o of [...w.fighters]) {
    if (o === f || o.state !== 'active' || distance(f, o) > B.radius * f.scale + o.radius) continue;
    w.hit(f, o, B.dmg, B.kb, dirTo(f, o));
  }
  const s = f.rd < 0 ? -1 : 1;
  f.vx = f.rnx * s * B.launch;
  f.vz = f.rnz * s * B.launch;
  f.vy = 9;
  f.stun = 1.5;
  f.windupT = 0;
}

/** In love: hangs on to the hero, who is slowed while held (heldT). False: no use chasing them now. */
export function hug(w: World, f: Fighter): boolean {
  const p = w.player;
  if (p.state !== 'active' || f.ai.springCd > 0) return false;
  if (distance(f, p) > f.radius + p.radius + ELITE.love.reach) {
    f.ai.hugging = false;
    return true;
  }
  if (!f.ai.hugging) {
    f.ai.hugging = true;
    w.bus.emit('hug', { fighter: f });
  }
  p.heldT = 0.12;
  return true;
}
