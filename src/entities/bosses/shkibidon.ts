import { BOSS, bossDef, type BossDef } from '../../config/bosses';
import { MEAN_R, RING, ringPos } from '../../arena/ring';
import { dirTo, distance, wrapAngle } from '../../combat/combat';
import { hasSpeakers, placeSpeakers } from './speakers';
import type { Fighter } from '../fighter';
import type { World } from '../../core/World';

export type BossPhase = 'chase' | 'windup' | 'ram' | 'spit' | 'laser' | 'babies' | 'slam' | 'aria' | 'air' | 'haunt' | 'rest' | 'wobble';

/** A circle on the rim: danger ahead, or a shock wave running outward. */
export interface Circle {
  x: number;
  z: number;
  r: number;
  /** Seconds since it was set. */
  t: number;
}

/** Everything the boss fight keeps besides the boss fighter itself. */
export interface BossState {
  f: Fighter;
  /** 1 = first Shkibidon (level 5), 2 = level 10, ... */
  version: number;
  def: BossDef;
  /** Which one of the twins (0 or 1). */
  twin: number;
  /** The other twin is gone. */
  angry: boolean;
  /** Phase of the fight (index into def.stages). */
  stage: number;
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
  /** Slam: where the leap goes (ring parameter, offset) and seconds in the air; -1 = on the ground. */
  aimT: number;
  aimD: number;
  hopT: number;
  hops: number;
  /** Beats of rest after a big move. */
  restBeats: number;
  /** The circle to stay out of, and the last wave. */
  warn: Circle | null;
  wave: Circle | null;
  /** Fighters already hit by the current ram. */
  rammed: Set<number>;
  minionT: number;
  /** Song clock: beats so far and the time into the current one. */
  beat: number;
  beatT: number;
  flushed: boolean;
}

export const BEAT = 60 / BOSS.bpm;

export function createBossState(f: Fighter, version: number, twin = 0): BossState {
  const def = bossDef(version);
  const max = BOSS.stability.max * (def.stability ?? 1) * (1 + BOSS.stability.perVersion * (version - 1));
  return {
    f,
    version,
    def,
    twin,
    angry: false,
    stage: 0,
    phase: 'chase',
    // Twins take turns.
    phaseBeats: -3 * twin,
    t: 0,
    stability: max,
    maxStability: max,
    sinceHit: 99,
    ramDir: 1,
    spitsLeft: 0,
    attackIdx: twin,
    laserX: 1,
    laserZ: 0,
    laserOn: false,
    aimT: 0,
    aimD: 0,
    hopT: -1,
    hops: 0,
    restBeats: 0,
    warn: null,
    wave: null,
    rammed: new Set(),
    minionT: BOSS.minions.every,
    beat: 0,
    beatT: 0,
    flushed: false,
  };
}

/** Can't be hurt now: behind the speakers, singing an aria or up in the air. */
export function isGuarded(w: World, b: BossState): boolean {
  return hasSpeakers(w) || b.phase === 'aria' || (b.phase === 'air' && b.f.hop > 1);
}

/** The ghost can't be seen (but for a blink every other beat, when hit and right after an attack). */
export function isHidden(b: BossState): boolean {
  if (!b.def.hides || b.phase !== 'chase' || b.phaseBeats < 1 || b.f.state !== 'active' || b.f.hitFlash > 0) return false;
  return b.beat % 2 === 1 || b.beatT > BEAT * 0.4;
}

export function setBossPhase(b: BossState, phase: BossPhase): void {
  b.phase = phase;
  b.phaseBeats = 0;
  b.t = 0;
  b.hopT = -1;
  b.warn = null;
}

/** The bar is empty: the next phase of the fight, or the wobble if it was the last one. */
export function breakStability(w: World, b: BossState): void {
  if (b.stage >= b.def.stages.length - 1) {
    startWobble(w, b);
    return;
  }
  b.stage++;
  b.attackIdx = 0;
  b.stability = b.maxStability;
  b.laserOn = false;
  setBossPhase(b, 'chase');
  w.bus.emit('bossStage', { fighter: b.f });
  shockWave(w, b, BOSS.stage);
}

/** Everyone but the bosses in the circle around the boss gets hit. */
function shockWave(w: World, b: BossState, A: { radius: number; dmg: number; kb: number }): void {
  const f = b.f;
  b.warn = null;
  b.wave = { x: f.x, z: f.z, r: A.radius, t: 0 };
  for (const o of [...w.fighters]) {
    if (o.state !== 'active' || o.kind === 'boss' || o.kind === 'speaker') continue;
    if (distance(f, o) <= A.radius) w.hit(f, o, A.dmg, A.kb, dirTo(f, o));
  }
}

function rest(b: BossState, beats: number): void {
  setBossPhase(b, 'rest');
  b.restBeats = beats;
}

/** Stability broken: the boss gets dizzy and light, ready to be shoved into the bowl. */
function startWobble(w: World, b: BossState): void {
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
  if (b.warn) b.warn.t += dt;
  if (b.wave && (b.wave.t += dt) > 0.4) b.wave = null;

  if (b.phase === 'wobble') {
    if (b.t >= BOSS.wobble.duration) recover(b);
    return;
  }
  if (b.sinceHit > S.regenDelay) b.stability = Math.min(b.maxStability, b.stability + S.regen * dt);
  // Disco: even the boss can't resist.
  if (w.event?.kind === 'dance') {
    // Whatever he was doing up there, he comes down to dance.
    if (AIRY.includes(b.phase)) setBossPhase(b, 'chase');
    return;
  }
  if (f.stun > 0 && b.phase !== 'ram' && !AIRY.includes(b.phase)) return;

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
        if (distance(f, p) > f.radius + p.radius + 0.3) steer(f, ax, az, f.speed * (b.angry ? BOSS.angry.speedMul : 1));
        f.facing = Math.atan2(p.z - f.z, p.x - f.x);
      }
      if (b.phaseBeats >= (b.angry ? BOSS.angry.chaseBeats : BOSS.chaseBeats)) {
        const order = b.def.stages[b.stage];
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
        } else if (next === 'spit' || next === 'speakers') {
          b.spitsLeft = BOSS.spit.count;
          setBossPhase(b, 'spit');
        } else {
          b.spitsLeft = next === 'babies' ? BOSS.babies.count : BOSS.air.rockets;
          b.hops = BOSS.slam.hops;
          setBossPhase(b, next);
          w.bus.emit('bossTrick', { fighter: f, trick: next });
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
        if (o === f || o.kind === 'boss' || o.state !== 'active' || b.rammed.has(o.id)) continue;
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
    case 'babies': {
      if (onBeat && b.spitsLeft > 0) {
        b.spitsLeft--;
        let n = 0;
        for (const o of w.fighters) if (o.kind === 'potty' && o.state !== 'gone') n++;
        if (n < BOSS.babies.max) w.hatch(f, b.spitsLeft % 2 ? 1 : -1);
      }
      if (b.spitsLeft === 0 && b.phaseBeats >= BOSS.babies.count + 1) setBossPhase(b, 'chase');
      return;
    }
    case 'slam':
      updateSlam(w, b, dt);
      return;
    case 'aria': {
      const A = BOSS.aria;
      if (p.state === 'active') f.facing = Math.atan2(p.z - f.z, p.x - f.x);
      const k = b.phaseBeats - A.firstWave;
      const last = b.phaseBeats >= A.beats;
      if (onBeat && k >= 0 && k % A.everyBeats === 0 && !last) {
        shockWave(w, b, A);
        w.bus.emit('soundWave', { x: f.x, y: f.y, z: f.z });
      } else if (!b.warn && !last && (k + A.everyBeats) % A.everyBeats === A.everyBeats - 1) b.warn = { x: f.x, z: f.z, r: A.radius, t: 0 };
      if (last) rest(b, A.restBeats);
      return;
    }
    case 'air':
      updateAir(w, b, onBeat);
      return;
    case 'haunt': {
      const H = BOSS.haunt;
      if (!b.warn) {
        // Out of thin air behind the hero.
        const from = { x: f.x, y: f.y, z: f.z };
        const side = Math.sign(Math.cos(p.facing) * p.rnz - Math.sin(p.facing) * p.rnx) || 1;
        const to = ringPos(p.rt + (side * (H.behind + p.radius)) / MEAN_R, 0);
        f.x = f.px = to.x;
        f.z = f.pz = to.z;
        f.vx = f.vz = f.mx = f.mz = 0;
        b.warn = { x: f.x, z: f.z, r: H.radius, t: 0 };
        w.bus.emit('bossHaunt', { fighter: f, ...from });
      }
      b.warn.x = f.x;
      b.warn.z = f.z;
      f.facing = Math.atan2(p.z - f.z, p.x - f.x);
      if (b.phaseBeats >= H.warnBeats) {
        shockWave(w, b, H);
        w.bus.emit('bossBoo', { fighter: f });
        setBossPhase(b, 'chase');
      }
      return;
    }
    case 'rest':
      if (b.phaseBeats >= b.restBeats) setBossPhase(b, 'chase');
      return;
  }
}

const AIRY: BossPhase[] = ['slam', 'air'];

/** Crouch, leap at the hero, BOOM; a few times in a row, then a rest. */
function updateSlam(w: World, b: BossState, dt: number): void {
  const S = BOSS.slam;
  const f = b.f;
  const p = w.player;
  const T = S.airBeats * BEAT;
  const radius = S.radius * (b.def.size ?? 1);
  if (b.hopT < 0) {
    f.facing = Math.atan2(p.z - f.z, p.x - f.x);
    if (b.phaseBeats < S.crouchBeats || p.state !== 'active') {
      // Nobody to jump on: forget it.
      if (b.phaseBeats > 6) setBossPhase(b, 'chase');
      return;
    }
    const max = S.reach / MEAN_R;
    b.aimT = f.rt + Math.max(-max, Math.min(max, wrapAngle(p.rt - f.rt)));
    b.aimD = Math.max(-0.8, Math.min(0.8, p.rd));
    b.hopT = 0;
    const to = ringPos(b.aimT, b.aimD);
    b.warn = { x: to.x, z: to.z, r: radius, t: 0 };
    w.bus.emit('dash', { fighter: f });
  }
  b.hopT += dt;
  const left = T - b.hopT;
  f.vx = f.vz = f.vy = 0;
  if (left > 0) {
    // Fly along the rim so that the landing is exactly on the mark.
    const to = ringPos(b.aimT, b.aimD);
    const k = Math.min(1, dt / left);
    f.x += (to.x - f.x) * k;
    f.z += (to.z - f.z) * k;
    f.mx = f.mz = 0;
    const q = b.hopT / T;
    f.hop = 4 * S.height * q * (1 - q);
    return;
  }
  f.hop = 0;
  shockWave(w, b, { ...S, radius });
  w.bus.emit('bossSlam', { fighter: f });
  b.hopT = -1;
  b.phaseBeats = 0;
  if (--b.hops <= 0) rest(b, S.restBeats);
}

/** Take off, a rocket on every beat, crash. */
function updateAir(w: World, b: BossState, onBeat: boolean): void {
  const A = BOSS.air;
  const f = b.f;
  const p = w.player;
  const beats = b.phaseBeats + b.beatT / BEAT;
  const fall = A.riseBeats + A.rockets;
  f.vx = f.vz = f.vy = 0;
  f.facing = Math.atan2(p.z - f.z, p.x - f.x);
  if (onBeat && b.spitsLeft > 0 && b.phaseBeats >= A.riseBeats) {
    b.spitsLeft--;
    if (p.state === 'active') w.spitAt(f, p, 'rocket');
  }
  if (beats < fall) {
    const k = Math.min(1, beats / A.riseBeats);
    f.hop = A.height * k * (2 - k) + Math.sin(b.t * 5) * 0.15 * k;
    return;
  }
  if (!b.warn) b.warn = { x: f.x, z: f.z, r: A.radius, t: 0 };
  const k = (beats - fall) / A.fallBeats;
  f.hop = A.height * (1 - k * k * k);
  if (k < 1) return;
  f.hop = 0;
  shockWave(w, b, A);
  w.bus.emit('bossSlam', { fighter: f });
  rest(b, A.restBeats);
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
