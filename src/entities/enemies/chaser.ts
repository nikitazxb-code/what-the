import { BALANCE } from '../../config/balance';
import { ENEMIES, type EnemyDef } from '../../config/enemies';
import { MEAN_R, RING } from '../../arena/ring';
import { dirTo, distance, inArc, wrapAngle } from '../../combat/combat';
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
  const reach = def.lunges ? BALANCE.lunge.range : f.radius + p.radius + def.attackRange * f.scale;
  if (dist < reach && f.attackCd <= 0) {
    const d = dirTo(f, p);
    f.facing = Math.atan2(d.z, d.x);
    f.windupT = def.windup;
    w.bus.emit('windup', { fighter: f });
    return;
  }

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
  const stopDist = f.radius + p.radius + 0.25;
  if (dist > stopDist) move(f, ax + c.x, az + c.z, f.speed);
  else f.facing = Math.atan2(p.z - f.z, p.x - f.x);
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
