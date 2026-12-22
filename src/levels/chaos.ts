import { BALANCE } from '../config/balance';
import type { ChaosRule } from '../core/events';
import type { World } from '../core/World';
import type { Fighter } from '../entities/fighter';

/** Chaos level: every few seconds the old rule is taken back and a new silly one kicks in. */

export const CHAOS_RULES: ChaosRule[] = ['lowGravity', 'bananas', 'giantHero', 'tinyFoes'];

const C = BALANCE.levelTypes.chaos;

export function updateChaos(w: World, dt: number): void {
  if (w.state !== 'playing') return;
  w.chaosT -= dt;
  if (w.chaosT <= 0) {
    w.chaosT += C.every;
    const pool = CHAOS_RULES.filter((r) => r !== w.chaosRule);
    setRule(w, pool[Math.floor(w.rng() * pool.length)]);
  }
  if (w.chaosRule === 'lowGravity') {
    for (const e of w.enemies()) if (e.state === 'active' && e.hop <= 0) e.vy = C.lowGravity.hop;
  }
}

export function setRule(w: World, rule: ChaosRule): void {
  const old = w.chaosRule;
  if (old) for (const f of w.fighters) undoRule(w, f, old);
  w.chaosRule = rule;
  for (const f of w.fighters) applyRule(w, f, rule);
  w.bus.emit('chaosRule', { rule });
}

/** Bring one fighter under the rule; also called for enemies that spawn while it is on. */
export function applyRule(w: World, f: Fighter, rule: ChaosRule): void {
  const hero = f === w.player;
  if (rule === 'giantHero' && hero) resize(f, C.giantHero, 1);
  else if (rule === 'tinyFoes' && !hero) resize(f, C.tinyFoes, 1);
  // Bananas stay bananas when the rule is over: there is no way back.
  else if (rule === 'bananas' && !hero && f.kind !== 'banana') w.transform(f, 'banana');
}

function undoRule(w: World, f: Fighter, rule: ChaosRule): void {
  const hero = f === w.player;
  if (rule === 'giantHero' && hero) resize(f, C.giantHero, -1);
  else if (rule === 'tinyFoes' && !hero) resize(f, C.tinyFoes, -1);
}

function resize(f: Fighter, k: { scale: number; radius: number; mass: number; power: number }, dir: 1 | -1): void {
  f.scale *= k.scale ** dir;
  f.radius *= k.radius ** dir;
  f.mass *= k.mass ** dir;
  f.power *= k.power ** dir;
}
