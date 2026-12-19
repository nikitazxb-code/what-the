import { BALANCE } from '../config/balance';
import { RING, bowlRadius, edgeSide, ringPoint, surfaceSlope, surfaceY, type Side } from '../arena/ring';
import { dirTo, distance, inArc, knockback, wrapAngle } from '../combat/combat';
import { createFighter, setState, type EnemyKind, type Fighter } from '../entities/fighter';
import { updateEnemy } from '../entities/enemies/chaser';
import { levelScale, type LevelDef, type SpawnDef } from '../levels/levels';
import type { PlayerStats } from '../progression/stats';
import type { EventBus } from './EventBus';
import type { GameEvents, Peel } from './events';

export interface SimInput {
  /** Desired move direction in world XZ, length 0..1. */
  mx: number;
  mz: number;
  attack: boolean;
  dash: boolean;
  /**
   * Ring angle the direction was built from (rim-relative controls). The sim turns the direction by
   * how far the player has moved around the ring since, so a held key keeps following the rim.
   */
  basisAngle?: number;
}

export const NO_INPUT: SimInput = { mx: 0, mz: 0, attack: false, dash: false };

export interface WorldOptions {
  rng?: () => number;
  nameFor?: (kind: EnemyKind, giant: boolean) => string;
  player?: PlayerStats;
}

/** Pure simulation: no Three.js, no DOM. Talks to the outside only through the event bus. */
export class World {
  fighters: Fighter[] = [];
  peels: Peel[] = [];
  readonly player: Fighter;
  time = 0;
  coins = 0;
  knockouts = 0;
  flushes = 0;
  combo = 0;
  bestCombo = 0;
  lastFlushTime = -99;
  lives: number = BALANCE.player.lives;
  waveIndex = -1;
  state: 'playing' | 'won' | 'lost' = 'playing';
  private waveDelay = 1.2;
  livesLost = 0;
  private spawnQueue: SpawnDef[] = [];
  private spawnTimer = 0;
  private endTimer = -1;
  private nextPeelId = 1;

  readonly rng: () => number;
  private readonly nameFor: (kind: EnemyKind, giant: boolean) => string;
  private readonly scale: ReturnType<typeof levelScale>;

  constructor(
    readonly level: LevelDef,
    readonly bus: EventBus<GameEvents>,
    opts: WorldOptions = {},
  ) {
    this.rng = opts.rng ?? Math.random;
    this.nameFor = opts.nameFor ?? ((k) => k);
    this.scale = levelScale(level.id);
    this.player = createFighter('player', 'player');
    if (opts.player) {
      const s = opts.player;
      Object.assign(this.player, { power: s.power, speed: s.speed, cdMul: s.cdMul, dmgTaken: s.dmgTaken, softness: s.softness, crit: s.crit, reach: s.reach });
    }
    const start = ringPoint(Math.PI / 4);
    this.player.x = this.player.px = start.x;
    this.player.z = this.player.pz = start.z;
    this.player.facing = Math.PI / 4 + Math.PI / 2;
    this.fighters.push(this.player);
  }

  get totalWaves(): number {
    return this.level.waves.length;
  }

  /** 1–3 stars for a finished level. */
  get stars(): number {
    if (this.state !== 'won') return 0;
    let s = 1;
    if (this.livesLost === 0) s++;
    if (this.flushes >= this.level.flushGoal) s++;
    return s;
  }

  get enemiesLeft(): number {
    return this.spawnQueue.length + this.fighters.filter((f) => f.kind !== 'player' && f.state !== 'gone').length;
  }

  step(dt: number, input: SimInput): void {
    this.time += dt;
    for (const f of this.fighters) {
      f.px = f.x;
      f.py = f.y;
      f.pz = f.z;
      tickTimers(f, dt);
    }

    if (this.state === 'playing') this.updatePlayer(input);
    else this.player.wx = this.player.wz = 0;

    for (const f of this.fighters) {
      if (f.kind !== 'player' && f.state === 'active') updateEnemy(this, f, dt);
    }
    for (const f of this.fighters) this.integrate(f, dt);
    this.resolveCollisions();
    this.updatePeels(dt);
    this.updateWaves(dt);
    this.updateEnd(dt);
    this.fighters = this.fighters.filter((f) => f.state !== 'gone' || f === this.player);
  }

  // ---------- combat ----------

  hit(attacker: Fighter, target: Fighter, dmg: number, baseKb: number, dir: { x: number; z: number }): void {
    if (target.state !== 'active' || target.invuln > 0) return;
    target.wetness = Math.min(999, target.wetness + dmg * target.dmgTaken);
    let kb = knockback(baseKb, target.wetness, attacker.power, target.softness, target.mass);
    const crit = attacker.crit > 0 && this.rng() < attacker.crit;
    if (crit) kb *= BALANCE.stats.critMul;
    target.vx += dir.x * kb;
    target.vz += dir.z * kb;
    target.vy = 2 + kb * 0.3;
    target.stun = BALANCE.physics.kbStun + kb * 0.02;
    target.windupT = 0;
    target.hitFlash = 0.15;
    target.lastHitBy = attacker.id;
    this.bus.emit('hit', { attacker, target, strength: kb, crit });
  }

  dropPeel(owner: Fighter): void {
    if (this.peels.length >= BALANCE.peel.max) return;
    if (edgeSide(Math.hypot(owner.x, owner.z))) return;
    const peel: Peel = { id: this.nextPeelId++, x: owner.x, z: owner.z, age: 0, owner: owner.id };
    this.peels.push(peel);
    this.bus.emit('peelDrop', { peel });
  }

  spawnEnemy(spawn: SpawnDef | EnemyKind, opts: { angle?: number; instant?: boolean } = {}): Fighter {
    const { kind, giant = false } = typeof spawn === 'string' ? { kind: spawn } : spawn;
    const f = createFighter(kind, this.nameFor(kind, giant), giant);
    f.power *= this.scale.power;
    f.softness *= this.scale.softness;
    f.speed *= this.scale.speed;
    const pAng = Math.atan2(this.player.z, this.player.x);
    let angle = opts.angle ?? 0;
    if (opts.angle === undefined) {
      for (let i = 0; i < 10; i++) {
        angle = this.rng() * Math.PI * 2;
        if (Math.abs(wrapAngle(angle - pAng)) > 1.3) break;
      }
    }
    const to = ringPoint(angle);
    f.facing = angle + Math.PI;
    if (opts.instant) {
      f.x = f.px = to.x;
      f.z = f.pz = to.z;
    } else {
      const a = this.rng() * Math.PI * 2;
      const rr = this.rng() * RING.bowlRadiusAtWater * 0.4;
      f.x = f.px = Math.cos(a) * rr;
      f.z = f.pz = Math.sin(a) * rr;
      f.y = f.py = RING.waterY;
      f.spawn = { fx: f.x, fy: f.y, fz: f.z, tx: to.x, tz: to.z, dur: BALANCE.spawn.jumpDuration, peak: BALANCE.spawn.peak };
      f.facing = Math.atan2(to.z - f.z, to.x - f.x);
      setState(f, 'spawning');
    }
    this.fighters.push(f);
    this.bus.emit('spawn', { fighter: f });
    return f;
  }

  // ---------- player ----------

  private updatePlayer(input: SimInput): void {
    const p = this.player;
    if (p.state !== 'active') {
      p.wx = p.wz = 0;
      return;
    }
    let ix = input.mx;
    let iz = input.mz;
    if (input.basisAngle !== undefined && Math.hypot(p.x, p.z) > RING.R * 0.5) {
      const d = wrapAngle(Math.atan2(p.z, p.x) - input.basisAngle);
      const c = Math.cos(d);
      const s = Math.sin(d);
      [ix, iz] = [ix * c - iz * s, ix * s + iz * c];
    }
    const len = Math.hypot(ix, iz);
    if (len > 1) {
      ix /= len;
      iz /= len;
    }
    const canAct = p.stun <= 0;
    const speed = p.speed * (p.wetSlow > 0 ? BALANCE.wet.slowFactor : 1);
    if (canAct) {
      p.wx = ix * speed;
      p.wz = iz * speed;
      if (len > 0.1) p.facing = Math.atan2(iz, ix);
    } else {
      p.wx = p.wz = 0;
    }

    const S = BALANCE.slap;
    if (canAct && input.attack && p.attackCd <= 0) {
      this.aimAssist(p, S.range + p.reach + 0.6);
      p.attackCd = S.cooldown * p.cdMul;
      p.attackT = S.duration;
      this.bus.emit('swing', { fighter: p });
      const fx = Math.cos(p.facing);
      const fz = Math.sin(p.facing);
      for (const e of this.enemies()) {
        if (e.state !== 'active' || !inArc(p, e, S.range + p.reach, S.arcDeg)) continue;
        const d = dirTo(p, e);
        const bx = d.x + fx;
        const bz = d.z + fz;
        const bl = Math.hypot(bx, bz) || 1;
        this.hit(p, e, S.dmg, S.baseKb, { x: bx / bl, z: bz / bl });
      }
    }

    const D = BALANCE.dash;
    if (canAct && input.dash && p.dashCd <= 0) {
      const dx = len > 0.1 ? ix / Math.max(len, 1e-4) : Math.cos(p.facing);
      const dz = len > 0.1 ? iz / Math.max(len, 1e-4) : Math.sin(p.facing);
      p.facing = Math.atan2(dz, dx);
      p.vx += dx * D.speed;
      p.vz += dz * D.speed;
      p.dashT = D.duration;
      p.dashCd = D.cooldown * p.cdMul;
      p.dashHits.clear();
      this.bus.emit('dash', { fighter: p });
    }
    if (p.dashT > 0) {
      for (const e of this.enemies()) {
        if (e.state !== 'active' || p.dashHits.has(e.id)) continue;
        if (distance(p, e) < p.radius + e.radius + 0.12) {
          p.dashHits.add(e.id);
          this.hit(p, e, D.dmg, D.baseKb, dirTo(p, e));
        }
      }
    }
  }

  private aimAssist(p: Fighter, reach: number): void {
    let best: Fighter | null = null;
    let bestD = Infinity;
    for (const e of this.enemies()) {
      if (e.state !== 'active') continue;
      const d = distance(p, e);
      if (d > reach + e.radius) continue;
      const ang = Math.abs(wrapAngle(Math.atan2(e.z - p.z, e.x - p.x) - p.facing));
      if (ang < 1.9 && d < bestD) {
        best = e;
        bestD = d;
      }
    }
    if (best) p.facing = Math.atan2(best.z - p.z, best.x - p.x);
  }

  private *enemies(): Iterable<Fighter> {
    for (const f of this.fighters) if (f.kind !== 'player') yield f;
  }

  // ---------- physics ----------

  private integrate(f: Fighter, dt: number): void {
    const g = BALANCE.physics.gravity;
    switch (f.state) {
      case 'spawning': {
        const s = f.spawn!;
        const t = Math.min(1, f.stateT / s.dur);
        f.x = s.fx + (s.tx - s.fx) * t;
        f.z = s.fz + (s.tz - s.fz) * t;
        const ty = surfaceY(Math.hypot(s.tx, s.tz));
        f.y = s.fy + (ty - s.fy) * t + Math.sin(Math.PI * t) * s.peak;
        if (t >= 1) {
          f.spawn = null;
          f.hop = 0;
          f.vx = f.vz = f.vy = 0;
          setState(f, 'active');
          if (f === this.player) f.invuln = BALANCE.respawn.invuln;
          this.bus.emit('landed', { fighter: f });
        }
        return;
      }
      case 'active': {
        const P = BALANCE.physics;
        const airborne = f.hop > 0.02;
        const fr = f.slipT > 0 ? P.slipFriction : airborne ? P.airFriction : P.friction;
        const k = Math.exp(-fr * dt);
        f.vx *= k;
        f.vz *= k;
        // Controlled velocity has inertia: fighters speed up, brake and turn smoothly.
        const acc = f.slipT > 0 ? P.slipAccel : airborne ? P.airAccel : P.accel;
        const ka = 1 - Math.exp(-acc * dt);
        f.mx += (f.wx - f.mx) * ka;
        f.mz += (f.wz - f.mz) * ka;
        if (!airborne) {
          // The rim is a curved tube: gravity rolls fighters toward the nearest edge.
          const r0 = Math.hypot(f.x, f.z);
          if (r0 > 1e-4) {
            const a = -g * P.slope * surfaceSlope(r0) * dt;
            f.vx += (f.x / r0) * a;
            f.vz += (f.z / r0) * a;
          }
        }
        // Running is rim-relative: the controlled part of the motion is applied in the ring's polar
        // coordinates and its velocity turns with the fighter, so running "along the rim" follows the
        // curve instead of drifting off on a tangent. Impulses (hits, dashes, slips) fly straight.
        const rr = Math.hypot(f.x, f.z);
        let da = 0;
        if (rr > 1e-3) {
          const ux = f.x / rr;
          const uz = f.z / rr;
          const vr = f.mx * ux + f.mz * uz;
          const vt = -f.mx * uz + f.mz * ux;
          const a1 = Math.atan2(uz, ux) + (vt * dt) / rr;
          const r1 = rr + vr * dt;
          da = (vt * dt) / rr;
          f.x = Math.cos(a1) * r1;
          f.z = Math.sin(a1) * r1;
        } else {
          f.x += f.mx * dt;
          f.z += f.mz * dt;
        }
        f.x += f.vx * dt;
        f.z += f.vz * dt;
        if (da !== 0) {
          const c = Math.cos(da);
          const sn = Math.sin(da);
          const mx = f.mx * c - f.mz * sn;
          f.mz = f.mx * sn + f.mz * c;
          f.mx = mx;
        }
        f.vy -= g * dt;
        f.hop += f.vy * dt;
        if (f.hop <= 0) {
          f.hop = 0;
          f.vy = 0;
        }
        const r = Math.hypot(f.x, f.z);
        const side = edgeSide(r);
        if (side) this.startFall(f, side);
        else f.y = surfaceY(r) + f.hop;
        return;
      }
      case 'falling': {
        f.vy -= g * dt;
        f.x += f.vx * dt;
        f.z += f.vz * dt;
        f.y += f.vy * dt;
        const r = Math.hypot(f.x, f.z);
        if (f.fallSide === 'in') {
          const maxR = bowlRadius(f.y) - f.radius * 0.5;
          if (r > maxR && r > 1e-4) {
            const ux = f.x / r;
            const uz = f.z / r;
            f.x = ux * maxR;
            f.z = uz * maxR;
            const vr = f.vx * ux + f.vz * uz;
            if (vr > 0) {
              f.vx -= ux * vr;
              f.vz -= uz * vr;
            }
          }
          if (f.y <= RING.waterY) {
            f.y = RING.waterY;
            setState(f, 'sinking');
            this.onSplash(f);
          }
        } else {
          const minR = RING.R + RING.tube * 0.9 + f.radius;
          if (f.y > -6 && r < minR && r > 1e-4) {
            f.x = (f.x / r) * minR;
            f.z = (f.z / r) * minR;
          }
          if (f.y <= RING.floorY) {
            f.y = RING.floorY;
            f.vx = f.vz = f.vy = 0;
            setState(f, 'down');
            this.bus.emit('landFloor', { fighter: f });
          }
        }
        return;
      }
      case 'sinking': {
        const r0 = Math.hypot(f.x, f.z);
        const r = Math.max(0, r0 - dt * 1.8);
        const ang = Math.atan2(f.z, f.x) + dt * (3 + 4 / (r + 0.6));
        f.x = Math.cos(ang) * r;
        f.z = Math.sin(ang) * r;
        f.facing += dt * 12;
        f.y = RING.waterY - Math.min(1, f.stateT * 0.7) * 0.8;
        if (f.stateT > 1.4) this.finishFall(f);
        return;
      }
      case 'down':
        if (f.stateT > 0.9) this.finishFall(f);
        return;
      case 'gone':
        return;
    }
  }

  private startFall(f: Fighter, side: Side): void {
    f.vx += f.mx;
    f.vz += f.mz;
    f.mx = f.mz = f.wx = f.wz = 0;
    f.vy = Math.max(f.vy, 3);
    f.fallSide = side;
    f.windupT = 0;
    setState(f, 'falling');
    this.bus.emit('fell', { fighter: f, side });
    if (f === this.player) {
      if (side === 'out') {
        this.lives--;
        this.livesLost++;
      }
      this.bus.emit('playerFell', { side, lives: this.lives });
    } else if (side === 'out') {
      const coins = Math.round(BALANCE.reward.knockout * this.scale.coins * (f.giant ? 3 : 1));
      this.coins += coins;
      this.knockouts++;
      this.bus.emit('knockout', { fighter: f, coins });
    }
  }

  private onSplash(f: Fighter): void {
    this.bus.emit('splash', { x: f.x, z: f.z, big: true });
    if (f === this.player) {
      f.wetness += BALANCE.wet.wetness * f.dmgTaken;
      f.wetSlow = BALANCE.wet.slowDuration + 2;
      return;
    }
    this.combo = this.time - this.lastFlushTime <= BALANCE.reward.comboWindow ? this.combo + 1 : 1;
    this.lastFlushTime = this.time;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    const coins = Math.round(BALANCE.reward.flush * this.combo * this.scale.coins * (f.giant ? 3 : 1));
    this.coins += coins;
    this.knockouts++;
    this.flushes++;
    this.bus.emit('flush', { fighter: f, combo: this.combo, coins });
  }

  private finishFall(f: Fighter): void {
    if (f !== this.player) {
      setState(f, 'gone');
      return;
    }
    if (this.lives <= 0) {
      setState(f, 'gone');
      if (this.state === 'playing') {
        this.state = 'lost';
        this.endTimer = 0.4;
      }
      return;
    }
    // Jump back onto the rim at the nearest point.
    if (f.fallSide === 'out') f.wetness = 0;
    const ang = Math.atan2(f.z, f.x);
    const to = ringPoint(ang);
    f.spawn = { fx: f.x, fy: f.y, fz: f.z, tx: to.x, tz: to.z, dur: BALANCE.respawn.jumpDuration, peak: 4 };
    f.vx = f.vz = f.vy = 0;
    f.mx = f.mz = f.wx = f.wz = 0;
    f.stun = 0;
    f.fallSide = null;
    setState(f, 'spawning');
    this.bus.emit('spawn', { fighter: f });
  }

  private resolveCollisions(): void {
    const list = this.fighters.filter((f) => f.state === 'active');
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz);
        const min = a.radius + b.radius;
        if (d >= min || d < 1e-4) continue;
        const overlap = min - d;
        const nx = dx / d;
        const nz = dz / d;
        const wa = b.mass / (a.mass + b.mass);
        const wb = 1 - wa;
        a.x -= nx * overlap * wa;
        a.z -= nz * overlap * wa;
        b.x += nx * overlap * wb;
        b.z += nz * overlap * wb;
        // Momentum transfer for flying bodies: a knocked-back fighter bowls others over.
        // Only impulse velocity counts, so simply walking into someone doesn't launch them.
        const vrel = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
        if (vrel < 0) {
          const j = (-(1 + BALANCE.physics.restitution) * vrel) / (1 / a.mass + 1 / b.mass);
          a.vx -= (nx * j) / a.mass;
          a.vz -= (nz * j) / a.mass;
          b.vx += (nx * j) / b.mass;
          b.vz += (nz * j) / b.mass;
        }
      }
    }
  }

  private updatePeels(dt: number): void {
    const P = BALANCE.peel;
    const removed = new Set<number>();
    for (const peel of this.peels) {
      peel.age += dt;
      if (peel.age > P.life) {
        removed.add(peel.id);
        continue;
      }
      for (const f of this.fighters) {
        if (f.state !== 'active' || f.hop > 0.15) continue;
        if (peel.owner === f.id && peel.age < P.grace) continue;
        if (Math.hypot(f.x - peel.x, f.z - peel.z) > P.radius + f.radius * 0.6) continue;
        let dx = f.mx + f.vx;
        let dz = f.mz + f.vz;
        let l = Math.hypot(dx, dz);
        if (l < 0.1) {
          dx = Math.cos(f.facing);
          dz = Math.sin(f.facing);
          l = 1;
        }
        f.vx += (dx / l) * P.slipKb;
        f.vz += (dz / l) * P.slipKb;
        f.vy = 5;
        f.stun = P.slipStun;
        f.slipT = 0.8;
        f.windupT = 0;
        removed.add(peel.id);
        this.bus.emit('slip', { fighter: f });
        break;
      }
    }
    if (removed.size) this.peels = this.peels.filter((p) => !removed.has(p.id));
  }

  // ---------- flow ----------

  private updateWaves(dt: number): void {
    if (this.state !== 'playing') return;
    if (this.spawnQueue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnEnemy(this.spawnQueue.shift()!);
        this.spawnTimer = this.level.waves[this.waveIndex].interval;
      }
      return;
    }
    if (this.fighters.some((f) => f.kind !== 'player' && f.state !== 'gone')) return;
    this.waveDelay -= dt;
    if (this.waveDelay > 0) return;
    if (this.waveIndex + 1 < this.level.waves.length) {
      this.waveIndex++;
      this.spawnQueue = [...this.level.waves[this.waveIndex].enemies];
      this.spawnTimer = 0;
      this.waveDelay = 1.2;
      this.bus.emit('wave', { index: this.waveIndex, total: this.level.waves.length });
    } else {
      this.state = 'won';
      this.endTimer = 0.8;
    }
  }

  private updateEnd(dt: number): void {
    if (this.endTimer < 0) return;
    this.endTimer -= dt;
    if (this.endTimer >= 0) return;
    if (this.state === 'won') this.bus.emit('win', {});
    else if (this.state === 'lost') this.bus.emit('lose', {});
  }
}

function tickTimers(f: Fighter, dt: number): void {
  f.stateT += dt;
  f.stun = Math.max(0, f.stun - dt);
  f.attackCd = Math.max(0, f.attackCd - dt);
  f.attackT = Math.max(0, f.attackT - dt);
  f.dashT = Math.max(0, f.dashT - dt);
  f.dashCd = Math.max(0, f.dashCd - dt);
  f.invuln = Math.max(0, f.invuln - dt);
  f.slipT = Math.max(0, f.slipT - dt);
  f.wetSlow = Math.max(0, f.wetSlow - dt);
  f.hitFlash = Math.max(0, f.hitFlash - dt);
}
