import { BALANCE } from '../../config/balance';
import { ENEMIES, type EnemyDef } from '../../config/enemies';
import { MEAN_R, RING, ringPos } from '../../arena/ring';
import { dirTo, distance, inArc, wrapAngle } from '../../combat/combat';
import { hug, isFaded } from './elites';
import type { EnemyKind, Fighter } from '../fighter';
import type { World } from '../../core/World';

/**
 * Shared enemy brain: chase the player (or the duck, see World.targetOf) around the rim, wind up, slap.
 * Per-kind quirks come from the def: peels (banana), panics (match), lunges (sock),
 * idle (pickle), flees (cockroach). Positions on the oval come from the fighter's cached ring frame.
 */
export function updateEnemy(w: World, f: Fighter, dt: number): void {
  const def = ENEMIES[f.kind as EnemyKind];
  f.wx = 0;
  f.wz = 0;

  if (w.event?.kind === 'dance') {
    // Disco: everyone dances, nobody fights.
    f.windupT = 0;
    return;
  }

  if (f.elite === 'love') {
    // Forgot all about fighting.
    f.windupT = 0;
    if (f.stun <= 0) embrace(w, f);
    return;
  }

  if (def.idle) {
    // Just stands there. Staring. Suspiciously.
    const p = w.player;
    if (f.stun <= 0) f.facing = Math.atan2(p.z - f.z, p.x - f.x);
    return;
  }

  if (def.panics) updatePanicTimers(w, f, dt);
  if (f.ai.panicT > 0) {
    panicRun(w, f, dt);
    return;
  }

  if (f.ai.actT > 0 && updateSpecial(w, f, def, dt)) return;

  if (f.stun > 0) {
    f.windupT = 0;
    return;
  }

  if (def.peels) {
    f.ai.peelTimer -= dt;
    if (f.ai.peelTimer <= 0) {
      const [a, b] = BALANCE.peel.every;
      f.ai.peelTimer = a + w.rng() * (b - a);
      w.dropPeel(f);
    }
  }

  const p = w.targetOf(f);

  if (f.windupT > 0) {
    f.windupT -= dt;
    if (f.windupT <= 0) release(w, f, def);
    return;
  }
  if (f.ai.lunging) return;

  if (p.state !== 'active') {
    const c = centreLine(f, 1);
    move(f, -f.rnz * f.ai.wanderDir + c.x, f.rnx * f.ai.wanderDir + c.z, f.speed * 0.4);
    return;
  }

  if (def.flees && f.wetness >= BALANCE.flee.wetness) {
    // Run along the rim away from the player.
    const s = -Math.sign(wrapAngle(w.player.rt - f.rt)) || 1;
    const c = centreLine(f, 1);
    move(f, -f.rnz * s + c.x, f.rnx * s + c.z, f.speed * 1.1);
    return;
  }

  const dist = distance(f, p);
  // See-through hands can't slap.
  const solid = !isFaded(f);
  if (solid && f.abilityCd <= 0 && startSpecial(w, f, def, p, dist)) return;
  const reach = def.lunges ? BALANCE.lunge.range : f.radius + p.radius + def.attackRange * f.scale;
  if (solid && dist < reach && f.attackCd <= 0 && !def.prickly) {
    const d = dirTo(f, p);
    f.facing = Math.atan2(d.z, d.x);
    f.windupT = def.windup;
    w.bus.emit('windup', { fighter: f });
    return;
  }

  // The cactus walks right into your arms; the toaster prefers to stay out of reach.
  const stopDist = def.prickly ? 0 : def.shoots ? BALANCE.toast.keepAway : f.radius + p.radius + 0.25;
  approach(f, p, dist, stopDist);
}

/** Run up to someone: along the rim from afar, straight at them when close. */
function approach(f: Fighter, p: Fighter, dist: number, stopDist: number): void {
  let ax: number;
  let az: number;
  const dA = wrapAngle(p.rt - f.rt);
  if (Math.abs(dA) * MEAN_R > 1.6) {
    const s = Math.sign(dA);
    ax = -f.rnz * s;
    az = f.rnx * s;
  } else {
    ax = p.x - f.x;
    az = p.z - f.z;
    const l = Math.hypot(ax, az) || 1;
    ax /= l;
    az /= l;
  }
  const c = centreLine(f, 1);
  if (dist > stopDist) move(f, ax + c.x, az + c.z, f.speed);
  else f.facing = Math.atan2(p.z - f.z, p.x - f.x);
}

function embrace(w: World, f: Fighter): void {
  const p = w.player;
  if (hug(w, f)) approach(f, p, distance(f, p), 0);
}

/** Special moves run on their own clock (abilityCd). True: a move has started, nothing else this step. */
function startSpecial(w: World, f: Fighter, def: EnemyDef, p: Fighter, dist: number): boolean {
  if (def.shoots && dist < BALANCE.toast.range) {
    f.abilityCd = BALANCE.toast.every * (0.8 + w.rng() * 0.4);
    f.facing = Math.atan2(p.z - f.z, p.x - f.x);
    f.throwT = BALANCE.plane.throwDuration;
    w.spitAt(f, p, 'toast');
    return true;
  }
  if (def.sucks && dist < BALANCE.suck.range) {
    f.abilityCd = BALANCE.suck.every;
    f.ai.actT = BALANCE.suck.duration;
    w.bus.emit('suck', { fighter: f });
    return true;
  }
  if (def.blasts && dist < BALANCE.blast.trigger) {
    f.abilityCd = BALANCE.blast.every;
    f.ai.actT = BALANCE.blast.countdown;
    w.bus.emit('blastCharge', { fighter: f });
    return true;
  }
  if (def.teleports && dist > BALANCE.teleport.from && dist < BALANCE.teleport.range) {
    const T = BALANCE.teleport;
    f.abilityCd = T.every * (0.8 + w.rng() * 0.4);
    const from = { x: f.x, y: f.y, z: f.z };
    // Behind the target's back, along the rim.
    const side = Math.sign(Math.cos(p.facing) * p.rnz - Math.sin(p.facing) * p.rnx) || 1;
    const to = ringPos(p.rt + (side * (T.behind + p.radius)) / MEAN_R, Math.max(-1, Math.min(1, p.rd)));
    f.x = f.px = to.x;
    f.z = f.pz = to.z;
    f.vx = f.vz = f.mx = f.mz = 0;
    f.facing = Math.atan2(p.z - f.z, p.x - f.x);
    f.windupT = def.windup;
    w.bus.emit('teleport', { fighter: f, ...from });
    return true;
  }
  return false;
}

/** A special move under way. True: the enemy does nothing else meanwhile. */
function updateSpecial(w: World, f: Fighter, def: EnemyDef, dt: number): boolean {
  if (def.blasts) {
    // The countdown does not care about being hit: punch the microwave into the crowd.
    f.ai.actT -= dt;
    if (f.ai.actT > 0) return true;
    f.ai.actT = 0;
    w.bus.emit('blast', { fighter: f });
    const R = BALANCE.blast.radius * f.scale;
    for (const o of [...w.fighters]) {
      if (o === f || o.state !== 'active' || distance(f, o) > R + o.radius) continue;
      w.hit(f, o, def.dmg, def.baseKb, dirTo(f, o));
    }
    return true;
  }
  if (f.stun > 0) {
    // A good slap switches the vacuum off.
    f.ai.actT = 0;
    return false;
  }
  f.ai.actT = Math.max(0, f.ai.actT - dt);
  const p = w.targetOf(f);
  if (p.state === 'active') f.facing += wrapAngle(Math.atan2(p.z - f.z, p.x - f.x) - f.facing) * Math.min(1, dt * 4);
  const S = BALANCE.suck;
  for (const o of w.fighters) {
    if (o === f || o.state !== 'active' || o.kind === 'boss' || o.kind === 'speaker') continue;
    if (distance(f, o) < f.radius + o.radius + 0.1 || !inArc(f, o, S.range, S.arcDeg)) continue;
    // Along the rim only: it must not drag anyone over the edge.
    const k = ((S.pull * dt) / Math.max(0.6, o.mass)) * (Math.sign(wrapAngle(f.rt - o.rt)) || 1);
    o.vx -= o.rnz * k;
    o.vz += o.rnx * k;
  }
  // Got you: end the pull with a bump.
  if (p.state === 'active' && distance(f, p) < f.radius + p.radius + 0.3) f.ai.actT = 0;
  return true;
}

/** End of the wind-up: slap, or (sock) launch into a lunge toward the player. */
function release(w: World, f: Fighter, def: EnemyDef): void {
  const p = w.targetOf(f);
  f.attackCd = def.cooldown;
  if (def.lunges) {
    const d = p.state === 'active' ? dirTo(f, p) : { x: Math.cos(f.facing), z: Math.sin(f.facing) };
    f.facing = Math.atan2(d.z, d.x);
    f.vx += d.x * BALANCE.lunge.speed;
    f.vz += d.z * BALANCE.lunge.speed;
    f.dashT = BALANCE.lunge.duration;
    f.ai.lunging = true;
    f.dashHits.clear();
    w.bus.emit('lunge', { fighter: f });
    return;
  }
  f.attackT = f.attackDur = BALANCE.slap.duration;
  w.bus.emit('swing', { fighter: f });
  const reach = def.attackRange * f.scale + 0.15;
  if (p.state === 'active' && inArc(f, p, reach, 110)) {
    w.hit(f, p, def.dmg, def.baseKb, dirTo(f, p));
  }
  if (def.pokesBoth) {
    // The other end pokes whoever is behind — the player or a friend, it doesn't care.
    w.bus.emit('poke', { fighter: f });
    const front = f.facing;
    f.facing = wrapAngle(front + Math.PI);
    for (const o of w.fighters) {
      if (o === f || o.state !== 'active') continue;
      if (inArc(f, o, reach, BALANCE.poke.backArcDeg)) w.hit(f, o, def.dmg, def.baseKb, dirTo(f, o));
    }
    f.facing = front;
  }
}

function updatePanicTimers(w: World, f: Fighter, dt: number): void {
  const P = BALANCE.panic;
  if (f.ai.panicT > 0) {
    f.ai.panicT -= dt;
    if (f.ai.panicT <= 0) f.ai.panicCd = P.cooldown;
    return;
  }
  f.ai.panicCd -= dt;
  if (f.ai.panicCd <= 0 && f.stun <= 0 && f.windupT <= 0 && w.rng() < P.chancePerSec * dt) {
    f.ai.panicT = P.duration;
    f.ai.turnT = 0;
    f.ai.panicDir = w.rng() * Math.PI * 2;
    w.bus.emit('panic', { fighter: f });
  }
}

/** On fire: run around blindly, burn whoever you bump into (even friends), maybe fall off. */
function panicRun(w: World, f: Fighter, dt: number): void {
  const P = BALANCE.panic;
  f.windupT = 0;
  f.ai.turnT -= dt;
  if (f.ai.turnT <= 0) {
    f.ai.turnT = P.turnEvery;
    f.ai.panicDir += (w.rng() - 0.5) * 2.5;
  }
  const c = centreLine(f, 0.35);
  move(f, Math.cos(f.ai.panicDir) + c.x, Math.sin(f.ai.panicDir) + c.z, f.speed * P.speedMul);
  if (f.attackCd > 0) return;
  for (const o of w.fighters) {
    if (o === f || o.state !== 'active') continue;
    if (distance(f, o) < f.radius + o.radius + 0.05) {
      w.hit(f, o, P.dmg, P.baseKb, dirTo(f, o));
      f.attackCd = 0.4;
      break;
    }
  }
}

/** Steering back toward the middle of the walkway. */
function centreLine(f: Fighter, strength: number): { x: number; z: number } {
  const off = f.rd;
  const k = (Math.abs(off) > RING.halfWidth * 0.4 ? 2.2 : 0.8) * strength;
  return { x: -f.rnx * off * k, z: -f.rnz * off * k };
}

function move(f: Fighter, ax: number, az: number, speed: number): void {
  const l = Math.hypot(ax, az);
  if (l < 1e-4) return;
  f.wx = (ax / l) * speed;
  f.wz = (az / l) * speed;
  f.facing = Math.atan2(f.wz, f.wx);
}
