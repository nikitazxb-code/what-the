import { BOSS } from '../../config/bosses';
import { MEAN_R, RING } from '../../arena/ring';
import { distance, wrapAngle } from '../../combat/combat';
import { hasSpeakers, placeSpeakers } from './speakers';
import type { Fighter } from '../fighter';
import type { World } from '../../core/World';

export type BossPhase = 'chase' | 'windup' | 'ram' | 'spit' | 'laser' | 'wobble';
export type BossAttack = 'ram' | 'spit' | 'laser' | 'speakers';

/** Everything the boss fight keeps besides the boss fighter itself. */
export interface BossState {
  f: Fighter;
  /** 1 = first Shkibidon (level 5), 2 = level 10, ... */
  version: number;
  phase: BossPhase;
  /** Beats spent in the current phase. */
  phaseBeats: number;
  /** Seconds spent in the current phase. */
  t: number;
  stability: number;
  maxStability: number;
  sinceHit: number;
  ramDir: 1 | -1;
  spitsLeft: number;
  /** Index into the version's attack order. */
  attackIdx: number;
  /** Laser: unit aim direction (locked when charging starts) and whether the beam is on. */
  laserX: number;
  laserZ: number;
  laserOn: boolean;
  /** Fighters already hit by the current ram. */
  rammed: Set<number>;
  minionT: number;
  /** Song clock: beats so far and the time into the current one. */
  beat: number;
  beatT: number;
  flushed: boolean;
}

export const BEAT = 60 / BOSS.bpm;

export function createBossState(f: Fighter, version: number): BossState {
  const max = BOSS.stability.max * (1 + BOSS.stability.perVersion * (version - 1));
  return {
    f,
    version,
    phase: 'chase',
    phaseBeats: 0,
    t: 0,
    stability: max,
    maxStability: max,
    sinceHit: 99,
    ramDir: 1,
    spitsLeft: 0,
    attackIdx: 0,
    laserX: 1,
    laserZ: 0,
    laserOn: false,
    rammed: new Set(),
    minionT: BOSS.minions.every,
    beat: 0,
    beatT: 0,
    flushed: false,
  };
}

export function attackOrder(version: number): readonly BossAttack[] {
  if (version >= BOSS.speakers.fromVersion) return BOSS.attacks.v3;
  return version >= BOSS.laser.fromVersion ? BOSS.attacks.v2 : BOSS.attacks.v1;
}

export function setBossPhase(b: BossState, phase: BossPhase): void {
  b.phase = phase;
  b.phaseBeats = 0;
  b.t = 0;
}

/** Stability broken: the boss gets dizzy and light, ready to be shoved into the bowl. */
export function startWobble(w: World, b: BossState): void {
  b.stability = 0;
  b.laserOn = false;
  setBossPhase(b, 'wobble');
  b.f.mass = BOSS.wobble.mass;
  b.f.wetness = BOSS.wobble.wetness;
  b.f.wx = b.f.wz = 0;
  w.bus.emit('bossWobble', { fighter: b.f });
}

/** Back to fighting with part of its stability restored. */
export function recover(b: BossState): void {
  b.stability = Math.max(b.stability, b.maxStability * BOSS.stability.refill);
  b.f.mass = BOSS.body.mass;
  b.f.wetness = 0;
  b.laserOn = false;
  setBossPhase(b, 'chase');
}

/** Called every simulation step while the boss stands on the rim. */
export function updateBoss(w: World, b: BossState, dt: number, onBeat: boolean): void {
  const f = b.f;
  const S = BOSS.stability;
  b.t += dt;
  b.sinceHit += dt;
  if (onBeat) b.phaseBeats++;
  f.wx = f.wz = 0;

  if (b.phase === 'wobble') {
    if (b.t >= BOSS.wobble.duration) recover(b);
    return;
  }
  if (b.sinceHit > S.regenDelay) b.stability = Math.min(b.maxStability, b.stability + S.regen * dt);
  // Disco: even the boss can't resist.
  if (w.event?.kind === 'dance') return;
  if (f.stun > 0 && b.phase !== 'ram') return;

  const p = w.player;
  const along = Math.sign(wrapAngle(p.rt - f.rt)) || 1;

  switch (b.phase) {
    case 'chase': {
      if (p.state === 'active') {
        let ax: number;
        let az: number;
        if (Math.abs(wrapAngle(p.rt - f.rt)) * MEAN_R > 2) {
          ax = -f.rnz * along;
          az = f.rnx * along;
        } else {
          ax = p.x - f.x;
          az = p.z - f.z;
        }
        if (distance(f, p) > f.radius + p.radius + 0.3) steer(f, ax, az, f.speed);
        f.facing = Math.atan2(p.z - f.z, p.x - f.x);
      }
      if (b.phaseBeats >= BOSS.chaseBeats) {
        const order = attackOrder(b.version);
        const next = order[b.attackIdx % order.length];
        b.attackIdx++;
        if (next === 'ram') {
          b.ramDir = along as 1 | -1;
          setBossPhase(b, 'windup');
          w.bus.emit('bossWindup', { fighter: f });
        } else if (next === 'laser') {
          const dx = p.x - f.x;
          const dz = p.z - f.z;
          const l = Math.hypot(dx, dz) || 1;
          b.laserX = dx / l;
          b.laserZ = dz / l;
          b.laserOn = false;
          b.rammed.clear();
          setBossPhase(b, 'laser');
          w.bus.emit('bossLaser', { fighter: f, firing: false });
        } else if (next === 'speakers' && !hasSpeakers(w)) {
          placeSpeakers(w, b);
          setBossPhase(b, 'chase');
        } else {
          b.spitsLeft = BOSS.spit.count;
          setBossPhase(b, 'spit');
        }
      }
      return;
    }
    case 'windup': {
      // Faces along the rim, revving up.
      f.facing = Math.atan2(f.rnx * b.ramDir, -f.rnz * b.ramDir);
      if (b.phaseBeats >= BOSS.ram.windupBeats) {
        b.rammed.clear();
        setBossPhase(b, 'ram');
      }
      return;
    }
    case 'ram': {
      const tx = -f.rnz * b.ramDir;
      const tz = f.rnx * b.ramDir;
      steer(f, tx, tz, BOSS.ram.speed);
      f.mx = f.wx;
      f.mz = f.wz;
      for (const o of w.fighters) {
        if (o === f || o.state !== 'active' || b.rammed.has(o.id)) continue;
        if (distance(f, o) > f.radius + o.radius + 0.1) continue;
        b.rammed.add(o.id);
        // Bulldozed along the rim and outward.
        const dx = tx * 0.6 + o.rnx * 0.8;
        const dz = tz * 0.6 + o.rnz * 0.8;
        const l = Math.hypot(dx, dz);
        w.hit(f, o, BOSS.ram.dmg, BOSS.ram.kb, { x: dx / l, z: dz / l });
      }
      if (b.phaseBeats >= BOSS.ram.beats) setBossPhase(b, 'chase');
      return;
    }
    case 'laser': {
      const L = BOSS.laser;
      f.facing = Math.atan2(b.laserZ, b.laserX);
      if (!b.laserOn && b.phaseBeats >= L.windupBeats) {
        b.laserOn = true;
        w.bus.emit('bossLaser', { fighter: f, firing: true });
      }
      if (b.laserOn) {
        for (const o of w.fighters) {
          if (o === f || o.state !== 'active' || b.rammed.has(o.id)) continue;
          if (!onBeam(f, b, o)) continue;
          b.rammed.add(o.id);
          // Pushed sideways off the beam.
          const along2 = (o.x - f.x) * b.laserX + (o.z - f.z) * b.laserZ;
          let sx = o.x - (f.x + b.laserX * along2);
          let sz = o.z - (f.z + b.laserZ * along2);
          const sl = Math.hypot(sx, sz);
          if (sl < 1e-3) {
            sx = -b.laserZ;
            sz = b.laserX;
          } else {
            sx /= sl;
            sz /= sl;
          }
          w.hit(f, o, L.dmg, L.kb, { x: sx * 0.7 + b.laserX * 0.3, z: sz * 0.7 + b.laserZ * 0.3 });
        }
      }
      if (b.phaseBeats >= L.windupBeats + L.fireBeats) {
        b.laserOn = false;
        setBossPhase(b, 'chase');
      }
      return;
    }
    case 'spit': {
      if (p.state === 'active') f.facing = Math.atan2(p.z - f.z, p.x - f.x);
      if (onBeat && b.spitsLeft > 0) {
        b.spitsLeft--;
        w.spitAt(f, p);
      }
      if (b.spitsLeft === 0 && b.phaseBeats >= BOSS.spit.count + 1) setBossPhase(b, 'chase');
      return;
    }
  }
}

/** Is the fighter standing on the laser beam (a segment from the boss along its aim)? */
export function onBeam(f: Fighter, b: BossState, o: Fighter): boolean {
  const dx = o.x - f.x;
  const dz = o.z - f.z;
  const along = dx * b.laserX + dz * b.laserZ;
  if (along < 0 || along > BOSS.laser.length) return false;
  const side = Math.abs(dx * b.laserZ - dz * b.laserX);
  return side < BOSS.laser.width / 2 + o.radius;
}

/** Steer toward a direction, pulled back toward the middle of the walkway. */
function steer(f: Fighter, ax: number, az: number, speed: number): void {
  const k = Math.abs(f.rd) > RING.halfWidth * 0.3 ? 2 : 0.6;
  ax += -f.rnx * f.rd * k;
  az += -f.rnz * f.rd * k;
  const l = Math.hypot(ax, az);
  if (l < 1e-4) return;
  f.wx = (ax / l) * speed;
  f.wz = (az / l) * speed;
  f.facing = Math.atan2(f.wz, f.wx);
}
