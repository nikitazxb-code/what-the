import { arenaFor } from '../config/arenas';
import { BALANCE } from '../config/balance';
import { BOSS, bossDef } from '../config/bosses';
import { ELITE, type EliteKind } from '../config/elites';
import { ENEMIES } from '../config/enemies';
import { BOWL_A, BOWL_B, MEAN_R, RING, clampToBowl, edgeSide, newFrame, ringFrame, ringPoint, ringPos, surfaceSlope, surfaceY, type Side } from '../arena/ring';
import { dirTo, distance, inArc, knockback, wrapAngle } from '../combat/combat';
import { createFighter, setState, type EnemyKind, type Fighter } from '../entities/fighter';
import { updateEnemy } from '../entities/enemies/chaser';
import { dressElite, isFaded, lightFuse, updateElite } from '../entities/enemies/elites';
import { BEAT, breakStability, createBossState, isGuarded, recover, updateBoss, type BossState } from '../entities/bosses/shkibidon';
import { breakSpeakers, hitSpeaker, updateSpeakers } from '../entities/bosses/speakers';
import { applyRule, updateChaos } from '../levels/chaos';
import { levelScale, randomKind, randomSpawn, type LevelDef, type SpawnDef } from '../levels/levels';
import type { PlayerStats } from '../progression/stats';
import { STAGES, stageBody, stageHas } from '../entities/player/stages';
import type { EventBus } from './EventBus';
import type { ArenaEventKind, ChaosRule, GameEvents, Peel, Plane, Spit } from './events';

export interface SimInput {
  /** Desired move direction in world XZ, length 0..1. */
  mx: number;
  mz: number;
  attack: boolean;
  dash: boolean;
  /** Use the ability (paper plane). */
  ability?: boolean;
  /** Use the ultimate (needs a full charge). */
  ult?: boolean;
  /**
   * Rim-normal angle the direction was built from (rim-relative controls). The sim turns the direction by
   * how far the player's rim normal has turned since, so a held key keeps following the rim.
   */
  basisAngle?: number;
}

export const NO_INPUT: SimInput = { mx: 0, mz: 0, attack: false, dash: false };

export type SpawnStyle = 'water' | 'sky' | 'floor';

export interface ArenaEvent {
  kind: ArenaEventKind;
  t: number;
  dur: number;
}

export interface Duck {
  id: number;
  x: number;
  y: number;
  z: number;
  vy: number;
  /** Seconds of warning marker left before it starts falling. */
  warn: number;
}

export interface Brush {
  /** Ring parameter the giant brush is sweeping over. */
  t: number;
  dir: 1 | -1;
  hit: Set<number>;
}

export interface WorldOptions {
  rng?: () => number;
  nameFor?: (kind: EnemyKind, giant: boolean) => string;
  player?: PlayerStats;
  /** Hero evolution stage (1..STAGES.length). Omitted: the last stage, everything unlocked (tests, sandbox). */
  stage?: number;
  /** Turn off random arena events (tests). */
  noEvents?: boolean;
}

const EVENT_KINDS: ArenaEventKind[] = ['duckRain', 'soap', 'autoFlush', 'brush', 'dance'];
/** Boss fights: no events that would flush or sweep the boss away for free. */
const BOSS_EVENT_KINDS: ArenaEventKind[] = ['duckRain', 'soap', 'dance'];
const FA = newFrame();
const FB = newFrame();
const PT = { x: 0, z: 0 };
const LOBS = { water: BOSS.spit, rocket: BOSS.rocket, toast: BALANCE.toast };

/** Pure simulation: no Three.js, no DOM. Talks to the outside only through the event bus. */
export class World {
  /** Share of normal gravity in the air (space, ocean). */
  private readonly gravity: number;
  fighters: Fighter[] = [];
  peels: Peel[] = [];
  planes: Plane[] = [];
  private nextPlaneId = 1;
  ducks: Duck[] = [];
  event: ArenaEvent | null = null;
  brush: Brush | null = null;
  readonly player: Fighter;
  time = 0;
  coins = 0;
  knockouts = 0;
  flushes = 0;
  combo = 0;
  bestCombo = 0;
  lastFlushTime = -99;
  /** Seconds the drain stays plugged by a bath plug (flushes count as plain knock-offs). */
  plugT = 0;
  /** Softness aura (stage 7): bubble up, or seconds until it regrows. */
  shieldUp = false;
  shieldCd = 0;
  /** Ultimate: charge 0..1 and seconds left while the whirlpool runs. */
  ultCharge = 0;
  ultT = 0;
  /** King of the Rim: seconds left to survive (0 on other levels). */
  surviveT = 0;
  /** Rubber duck to protect (guardDuck levels only). */
  duckling: Fighter | null = null;
  /** Chaos level: the rule in force and seconds until the next one. */
  chaosRule: ChaosRule | null = null;
  chaosT: number = BALANCE.levelTypes.chaos.first;
  /** Shkibidon fight state (boss levels only); the twins are two. */
  readonly bosses: BossState[] = [];
  /** The boss still in the fight (the first of the twins while both are). */
  get boss(): BossState | null {
    return this.bosses.find((b) => !b.flushed) ?? this.bosses[0] ?? null;
  }
  private bossOf(f: Fighter): BossState | undefined {
    return f.kind === 'boss' ? this.bosses.find((b) => b.f === f) : undefined;
  }
  spits: Spit[] = [];
  private nextSpitId = 1;
  lives: number = BALANCE.player.lives;
  waveIndex = -1;
  state: 'playing' | 'won' | 'lost' = 'playing';
  livesLost = 0;
  private waveDelay = 1.0;
  private spawnQueue: SpawnDef[] = [];
  /** Joined during this step; they enter the ring at its end (nobody is added while hits are dealt). */
  private born: Fighter[] = [];
  private spawnTimer = 0;
  private endTimer = -1;
  private nextPeelId = 1;
  private nextDuckId = 1;
  private eventTimer: number = BALANCE.events.first;
  private lastEvent: ArenaEventKind | null = null;
  private duckTimer = 0;

  readonly rng: () => number;
  private readonly nameFor: (kind: EnemyKind, giant: boolean) => string;
  private readonly scale: ReturnType<typeof levelScale>;
  private readonly eventsOn: boolean;

  constructor(
    readonly level: LevelDef,
    readonly bus: EventBus<GameEvents>,
    opts: WorldOptions = {},
  ) {
    this.rng = opts.rng ?? Math.random;
    this.nameFor = opts.nameFor ?? ((k) => k);
    this.eventsOn = !opts.noEvents;
    this.gravity = arenaFor(level.id).gravity;
    this.scale = levelScale(level.id);
    if (level.type === 'king') this.surviveT = BALANCE.levelTypes.king.duration;
    this.player = createFighter('player', 'player');
    if (opts.player) {
      const s = opts.player;
      Object.assign(this.player, { power: s.power, speed: s.speed, cdMul: s.cdMul, dmgTaken: s.dmgTaken, softness: s.softness, crit: s.crit, reach: s.reach });
    }
    const stage = opts.stage ?? STAGES.length;
    const body = stageBody(stage);
    this.player.stage = stage;
    this.player.scale = body.scale;
    this.player.radius *= body.scale;
    this.player.mass *= body.mass;
    // Start at the front of the oval, facing along the rim.
    const start = ringPoint(0);
    this.player.x = this.player.px = start.x;
    this.player.z = this.player.pz = start.z;
    this.player.facing = Math.PI / 2;
    this.fighters.push(this.player);
    this.updateRing(this.player);
    if (level.type === 'guardDuck') this.placeDuckling();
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
    return this.spawnQueue.length + this.aliveEnemies();
  }

  step(dt: number, input: SimInput): void {
    this.time += dt;
    for (const f of this.fighters) {
      f.px = f.x;
      f.py = f.y;
      f.pz = f.z;
      tickTimers(f, dt);
      this.updateRing(f);
    }

    if (stageHas(this.player.stage, 'shield') && !this.shieldUp && this.state === 'playing') {
      this.shieldCd -= dt;
      if (this.shieldCd <= 0) {
        this.shieldUp = true;
        this.bus.emit('shield', { fighter: this.player, up: true });
      }
    }

    if (this.plugT > 0) {
      this.plugT -= dt;
      if (this.plugT <= 0) {
        this.plugT = 0;
        this.bus.emit('plugged', { fighter: null, on: false });
      }
    }

    if (this.state === 'playing') this.updatePlayer(input);
    else this.player.wx = this.player.wz = 0;
    this.updateUlt(dt, !!input.ult);

    this.updateBossFight(dt);
    if (this.level.type === 'chaos') updateChaos(this, dt);
    this.updateDuckling(dt);
    for (const f of this.fighters) {
      if (!isEnemy(f) || f.state !== 'active') continue;
      if (f.elite) updateElite(this, f, dt);
      updateEnemy(this, f, dt);
    }
    this.updateDashHits();
    for (const f of this.fighters) this.integrate(f, dt);
    this.resolveCollisions();
    this.updatePeels(dt);
    this.updatePlanes(dt);
    this.updateEvents(dt);
    this.updateDucks(dt);
    this.updateSpits(dt);
    this.updateWaves(dt);
    this.updateEnd(dt);
    this.fighters = this.fighters.filter((f) => f.state !== 'gone' || f === this.player);
    if (this.born.length) this.fighters.push(...this.born.splice(0));
  }

  // ---------- combat ----------

  hit(attacker: Fighter | null, target: Fighter, dmg: number, baseKb: number, dir: { x: number; z: number }): void {
    if (target.state !== 'active' || target.invuln > 0 || isFaded(target)) return;
    // The hero and the arena never hurt the duck, only enemies do.
    if (target.kind === 'duckling' && (!attacker || attacker === this.player)) return;
    if (target.kind === 'speaker') {
      hitSpeaker(this, attacker, target, dir);
      return;
    }
    const boss = this.bossOf(target);
    if (boss) {
      this.hitBoss(boss, attacker, dmg, baseKb, dir);
      return;
    }
    if (target === this.player && this.shieldUp) {
      // The softness bubble swallows the hit: a little nudge, no soaking.
      this.shieldUp = false;
      this.shieldCd = BALANCE.shield.cooldown;
      const kb = knockback(baseKb, 0, attacker ? attacker.power : 1, target.softness, target.mass) * BALANCE.shield.kbMul;
      target.vx += dir.x * kb;
      target.vz += dir.z * kb;
      target.hitFlash = 0.1;
      this.bus.emit('shield', { fighter: target, up: false });
      return;
    }
    if (target.elite === 'foil') {
      this.hitFoil(target, attacker, baseKb, dir);
      return;
    }
    const def = isEnemy(target) ? ENEMIES[target.kind] : undefined;
    if (def?.slippery) {
      // Soap: nobody knows where it goes.
      const a = this.rng() * Math.PI * 2;
      dir = { x: Math.cos(a), z: Math.sin(a) };
      target.slipT = BALANCE.soapSlide.time;
    }
    if (target.elite === 'skates') target.slipT = Math.max(target.slipT, ELITE.skates.slideTime);
    target.wetness = Math.min(999, target.wetness + dmg * target.dmgTaken);
    let kb = knockback(baseKb, target.wetness, attacker ? attacker.power : 1, target.softness, target.mass);
    const crit = !!attacker && attacker.crit > 0 && this.rng() < attacker.crit;
    if (crit) kb *= BALANCE.stats.critMul;
    target.vx += dir.x * kb;
    target.vz += dir.z * kb;
    target.vy = 2 + kb * 0.3;
    target.stun = BALANCE.physics.kbStun + kb * 0.02;
    target.windupT = 0;
    target.hitFlash = 0.15;
    target.hurtT = target.hurtDur = Math.max(0.25, target.stun);
    target.hurtX = dir.x;
    target.hurtZ = dir.z;
    target.lastHitBy = attacker ? attacker.id : null;
    target.ai.hugging = false;
    if (target.elite === 'love') target.ai.springCd = ELITE.love.rest;
    this.bus.emit('hit', { attacker, target, strength: kb, crit });
    lightFuse(this, target);
    if (def?.wobbly && attacker && attacker.state === 'active' && distance(attacker, target) < BALANCE.jelly.range) {
      const back = Math.min(BALANCE.jelly.maxKb, kb * BALANCE.jelly.share) / Math.max(1, attacker.mass);
      attacker.vx -= dir.x * back;
      attacker.vz -= dir.z * back;
      this.bus.emit('jelly', { fighter: target });
    }
    if (def?.splits && target.wetness >= BALANCE.split.wetness) this.split(target, def.splits, dir);
  }

  /** Foil: keeps dry and hardly moves until it is torn to pieces. */
  private hitFoil(f: Fighter, attacker: Fighter | null, baseKb: number, dir: { x: number; z: number }): void {
    const kb = knockback(baseKb, 0, attacker ? attacker.power : 1, f.softness, f.mass) * ELITE.foil.kbMul;
    f.vx += dir.x * Math.min(kb, 4);
    f.vz += dir.z * Math.min(kb, 4);
    f.hitFlash = 0.1;
    f.lastHitBy = attacker ? attacker.id : null;
    if (--f.hp <= 0) {
      f.elite = null;
      f.elitePaid = true;
      f.windupT = 0;
      f.stun = Math.max(f.stun, 0.5);
    }
    this.bus.emit('foil', { fighter: f, left: f.hp });
  }

  /** Knocked off: two tiny copies jump back from where it went over. */
  private leaveCopies(f: Fighter & { kind: EnemyKind }): void {
    for (const side of [-1, 1]) {
      const c = this.makeEnemy(f.kind, false, 'tiny');
      const to = ringPos(f.rt + (side * ELITE.double.apart) / MEAN_R, 0);
      c.x = c.px = f.x;
      c.y = c.py = f.y;
      c.z = c.pz = f.z;
      c.facing = f.facing;
      c.abilityCd = 0.8;
      c.spawn = { style: 'jump', fx: c.x, fy: c.y, fz: c.z, tx: to.x, tz: to.z, dur: ELITE.double.jump, peak: 2 };
      setState(c, 'spawning');
      this.updateRing(c);
      this.born.push(c);
    }
    this.bus.emit('double', { fighter: f });
  }

  /** Fall apart into two smaller enemies that jump to both sides of the hit. */
  private split(f: Fighter, into: EnemyKind, dir: { x: number; z: number }): void {
    for (const side of [-1, 1]) {
      const h = this.makeEnemy(into, f.giant, f.elite === 'tiny' ? 'tiny' : null);
      h.x = h.px = f.x - dir.z * side * 0.3;
      h.z = h.pz = f.z + dir.x * side * 0.3;
      h.y = h.py = f.y;
      h.vx = f.vx * 0.5 - dir.z * side * BALANCE.split.kb;
      h.vz = f.vz * 0.5 + dir.x * side * BALANCE.split.kb;
      h.vy = 5;
      h.stun = 0.35;
      h.facing = f.facing;
      this.updateRing(h);
      this.born.push(h);
    }
    setState(f, 'gone');
    this.bus.emit('split', { fighter: f });
  }

  /** Hits on the boss chip its Stability; only a wobbling boss really flies. */
  private hitBoss(b: BossState, attacker: Fighter | null, dmg: number, baseKb: number, dir: { x: number; z: number }): void {
    const f = b.f;
    const crit = !!attacker && attacker.crit > 0 && this.rng() < attacker.crit;
    const power = attacker ? attacker.power : 1;
    let kb: number;
    if (b.phase === 'wobble') {
      kb = knockback(baseKb, f.wetness, power, f.softness, f.mass) * BOSS.wobble.kbMul * (crit ? BALANCE.stats.critMul : 1);
      f.vy = 2 + kb * 0.3;
    } else if (isGuarded(this, b)) {
      // The speakers' sound wall protects the boss: break them first. Or wait till he lands or stops singing.
      f.hitFlash = 0.08;
      this.bus.emit('bossBlocked', { fighter: f });
      return;
    } else {
      if (attacker === this.player) this.chargeUlt(BALANCE.ult.perBossHit);
      b.stability -= dmg * power * (crit ? BALANCE.stats.critMul : 1) * (b.phase === 'rest' ? BOSS.restDmgMul : 1);
      b.sinceHit = 0;
      kb = knockback(baseKb, 0, power, f.softness, f.mass) * BOSS.stableKbMul;
    }
    f.vx += dir.x * kb;
    f.vz += dir.z * kb;
    f.hitFlash = 0.15;
    f.hurtT = f.hurtDur = 0.25;
    f.hurtX = dir.x;
    f.hurtZ = dir.z;
    f.lastHitBy = attacker ? attacker.id : null;
    this.bus.emit('hit', { attacker, target: f, strength: Math.max(kb, dmg * 0.6), crit });
    if (b.phase !== 'wobble' && b.stability <= 0) breakStability(this, b);
  }

  /** Song clock, boss brain and helpers jumping in. */
  private updateBossFight(dt: number): void {
    const lead = this.boss;
    if (!lead || this.state !== 'playing' || lead.flushed) return;
    let onBeat = false;
    // One song for everybody: the clocks tick together.
    for (const b of this.bosses) {
      b.beatT += dt;
      if (b.beatT < BEAT) continue;
      b.beatT -= BEAT;
      b.beat++;
      onBeat = true;
    }
    if (onBeat) this.bus.emit('bossBeat', { beat: lead.beat });
    for (const b of this.bosses) if (!b.flushed && b.f.state === 'active') updateBoss(this, b, dt, onBeat);
    if (onBeat) updateSpeakers(this, lead);
    lead.minionT -= dt;
    if (lead.minionT <= 0) {
      lead.minionT = BOSS.minions.every;
      const helpers = this.aliveEnemies() - this.bosses.filter((b) => !b.flushed).length;
      if (this.spawnQueue.length === 0 && helpers < BOSS.minions.max) this.spawnEnemy(randomSpawn(this.rng, this.level.id));
    }
  }

  /** Mama's little potty jumps out of her bowl. */
  hatch(mama: Fighter, side: 1 | -1): void {
    const to = ringPos(mama.rt + (side * (1.8 + this.rng())) / MEAN_R, 0);
    const e = this.spawnEnemy('potty', { angle: mama.rt, instant: true });
    e.x = e.px = mama.x;
    e.z = e.pz = mama.z;
    e.y = e.py = mama.y + 1.6;
    e.spawn = { style: 'jump', fx: e.x, fy: e.y, fz: e.z, tx: to.x, tz: to.z, dur: 0.6, peak: 2.5 };
    setState(e, 'spawning');
    this.bus.emit('hatch', { fighter: e });
  }

  private spawnBoss(version: number, twin = 0): void {
    const def = bossDef(version);
    const f = createFighter('boss', 'Shkibidon');
    f.scale = BOSS.body.scale * (def.size ?? 1);
    f.radius *= def.size ?? 1;
    f.power *= this.scale.power;
    const angle = this.player.rt + Math.PI + (def.twins ? (twin ? 0.5 : -0.5) : 0);
    const to = ringPoint(angle);
    f.x = f.px = 0;
    f.z = f.pz = 0;
    f.y = f.py = RING.waterY;
    f.facing = Math.atan2(to.z, to.x);
    f.spawn = { style: 'jump', fx: 0, fy: RING.waterY, fz: 0, tx: to.x, tz: to.z, dur: 1.3, peak: 6 };
    setState(f, 'spawning');
    this.updateRing(f);
    this.fighters.push(f);
    this.bosses.push(createBossState(f, version, twin));
    if (def.twins && !twin) this.spawnBoss(version, 1);
    else this.bus.emit('bossAppear', { fighter: f });
  }

  /** Lob a water blob (boss) or a slice of toast at where the target stands now. */
  spitAt(from: Fighter, target: Fighter, kind: Spit['kind'] = 'water'): void {
    const S = LOBS[kind];
    const T = S.flightTime;
    const y0 = from.y + S.startY;
    const tx = target.x + target.mx * T * 0.3;
    const tz = target.z + target.mz * T * 0.3;
    const ty = surfaceY(ringFrame(tx, tz).d);
    const spit: Spit = {
      id: this.nextSpitId++,
      kind,
      owner: from.kind === 'boss' ? null : from,
      x: from.x,
      y: y0,
      z: from.z,
      vx: (tx - from.x) / T,
      vz: (tz - from.z) / T,
      vy: (ty - y0 + 0.5 * S.gravity * T * T) / T,
      tx,
      tz,
    };
    this.spits.push(spit);
    this.bus.emit('spit', { spit });
  }

  private updateSpits(dt: number): void {
    if (!this.spits.length) return;
    const keep: Spit[] = [];
    for (const sp of this.spits) {
      const S = LOBS[sp.kind];
      sp.vy -= S.gravity * dt;
      sp.x += sp.vx * dt;
      sp.z += sp.vz * dt;
      sp.y += sp.vy * dt;
      const F = ringFrame(sp.x, sp.z);
      const onRim = Math.abs(F.d) <= RING.halfWidth + 0.3;
      const ground = onRim ? surfaceY(F.d) : RING.waterY;
      if (sp.y > ground || sp.vy > 0) {
        keep.push(sp);
        continue;
      }
      for (const f of this.fighters) {
        if (f.state !== 'active' || f.kind === 'boss' || f === sp.owner) continue;
        const d = Math.hypot(f.x - sp.x, f.z - sp.z);
        if (d > S.radius + f.radius) continue;
        const l = d || 1;
        this.hit(sp.owner, f, S.dmg, S.kb, d > 1e-3 ? { x: (f.x - sp.x) / l, z: (f.z - sp.z) / l } : { x: f.rnx, z: f.rnz });
      }
      this.bus.emit('spitLand', { x: sp.x, y: ground, z: sp.z, kind: sp.kind });
    }
    this.spits = keep;
  }

  dropPeel(owner: Fighter): void {
    if (this.peels.length >= BALANCE.peel.max) return;
    if (edgeSide(owner.rd)) return;
    const peel: Peel = { id: this.nextPeelId++, x: owner.x, z: owner.z, age: 0, owner: owner.id };
    this.peels.push(peel);
    this.bus.emit('peelDrop', { peel });
  }

  spawnEnemy(spawn: SpawnDef | EnemyKind, opts: { angle?: number; instant?: boolean; style?: SpawnStyle } = {}): Fighter {
    const { kind, giant = false, elite }: SpawnDef = typeof spawn === 'string' ? { kind: spawn } : spawn;
    const f = this.makeEnemy(kind, giant, elite);
    // Look around first, tricks later.
    f.abilityCd = 0.8;
    let angle = opts.angle ?? 0;
    if (opts.angle === undefined) {
      for (let i = 0; i < 10; i++) {
        angle = this.rng() * Math.PI * 2;
        if (Math.abs(wrapAngle(angle - this.player.rt)) > 0.9) break;
      }
    }
    const to = ringPoint(angle);
    f.facing = Math.atan2(-to.z, -to.x);
    if (opts.instant) {
      f.x = f.px = to.x;
      f.z = f.pz = to.z;
    } else {
      const style = opts.style ?? this.pickStyle();
      const S = BALANCE.spawn;
      if (style === 'sky') {
        f.x = to.x;
        f.z = to.z;
        f.y = S.dropHeight;
        f.spawn = { style: 'drop', fx: to.x, fy: S.dropHeight, fz: to.z, tx: to.x, tz: to.z, dur: S.dropDuration, peak: 0 };
      } else if (style === 'floor') {
        const from = ringPos(angle, RING.tube + 2.5);
        f.x = from.x;
        f.z = from.z;
        f.y = RING.floorY;
        f.spawn = { style: 'jump', fx: f.x, fy: f.y, fz: f.z, tx: to.x, tz: to.z, dur: S.jumpDuration * 1.2, peak: S.peak + 2 };
      } else {
        const a = this.rng() * Math.PI * 2;
        const rr = this.rng() * 0.4 * RING.waterScale;
        f.x = Math.cos(a) * rr * BOWL_A;
        f.z = Math.sin(a) * rr * BOWL_B;
        f.y = RING.waterY;
        f.spawn = { style: 'jump', fx: f.x, fy: f.y, fz: f.z, tx: to.x, tz: to.z, dur: S.jumpDuration, peak: S.peak };
      }
      f.px = f.x;
      f.py = f.y;
      f.pz = f.z;
      if (style !== 'sky') f.facing = Math.atan2(to.z - f.z, to.x - f.x);
      setState(f, 'spawning');
    }
    this.updateRing(f);
    this.fighters.push(f);
    this.bus.emit('spawn', { fighter: f });
    return f;
  }

  /** A new enemy with everything that applies to it: level growth, its modifier, the rule of a chaos level. */
  private makeEnemy(kind: EnemyKind, giant: boolean, elite: EliteKind | null = null): Fighter {
    const f = createFighter(kind, this.nameFor(kind, giant), giant);
    this.scaleEnemy(f);
    dressElite(f, elite);
    if (this.chaosRule) applyRule(this, f, this.chaosRule);
    return f;
  }

  /** Turn an enemy into another kind on the spot, keeping its place, motion and wetness. */
  transform(f: Fighter, kind: EnemyKind): void {
    const s = createFighter(kind, this.nameFor(kind, f.giant), f.giant);
    this.scaleEnemy(s);
    dressElite(s, f.elite);
    Object.assign(f, { kind, name: s.name, radius: s.radius, mass: s.mass, speed: s.speed, power: s.power, softness: s.softness, windupT: 0 });
    f.ai.panicT = 0;
    f.ai.actT = 0;
    f.ai.lunging = false;
  }

  /** Enemy stats grow with the level. */
  private scaleEnemy(f: Fighter): void {
    f.power *= this.scale.power;
    f.softness *= this.scale.softness;
    f.speed *= this.scale.speed;
  }

  private pickStyle(): SpawnStyle {
    const w = BALANCE.spawn.styles;
    let r = this.rng() * (w.water + w.sky + w.floor);
    if ((r -= w.water) < 0) return 'water';
    if ((r -= w.sky) < 0) return 'sky';
    return 'floor';
  }

  aliveEnemies(): number {
    let n = this.born.length;
    for (const f of this.fighters) if (f.kind !== 'player' && f.kind !== 'speaker' && f.kind !== 'duckling' && f.state !== 'gone') n++;
    return n;
  }

  // ---------- rubber duck ----------

  private placeDuckling(): void {
    const G = BALANCE.levelTypes.guardDuck;
    const f = createFighter('duckling', 'duckling');
    f.softness *= this.scale.power;
    const at = ringPoint(G.angle);
    f.x = f.px = at.x;
    f.z = f.pz = at.z;
    f.facing = Math.atan2(at.z, at.x);
    this.updateRing(f);
    this.fighters.push(f);
    this.duckling = f;
  }

  /** Waddles back to the middle of the walkway and slowly dries. */
  private updateDuckling(dt: number): void {
    const f = this.duckling;
    if (!f || f.state !== 'active') return;
    f.wetness = Math.max(0, f.wetness - BALANCE.levelTypes.guardDuck.dry * dt);
    const k = f.stun > 0 || Math.abs(f.rd) < 0.15 ? 0 : -Math.sign(f.rd) * f.speed;
    f.wx = f.rnx * k;
    f.wz = f.rnz * k;
  }

  /** Who this enemy is after: the hero, or the duck when there is one and the hero isn't in the way. */
  targetOf(f: Fighter): Fighter {
    const d = this.duckling;
    if (!d || d.state !== 'active') return this.player;
    return this.player.state === 'active' && distance(f, this.player) < BALANCE.levelTypes.guardDuck.distract ? this.player : d;
  }

  // ---------- ultimate ----------

  private chargeUlt(amount: number): void {
    if (this.ultT > 0 || this.ultCharge >= 1) return;
    this.ultCharge = Math.min(1, this.ultCharge + amount);
    if (this.ultCharge > 0.999) {
      this.ultCharge = 1;
      this.bus.emit('ultReady', {});
    }
  }

  /** "Flush": a whirlpool drags everyone but the hero into the bowl (the pull itself is in integrate). */
  private updateUlt(dt: number, pressed: boolean): void {
    const U = BALANCE.ult;
    if (this.ultT > 0) this.ultT = Math.max(0, this.ultT - dt);
    // Works while stunned too: it doubles as a panic button.
    if (pressed && this.state === 'playing' && this.ultT <= 0 && this.ultCharge >= 1 && this.player.state === 'active') {
      this.ultCharge = 0;
      this.ultT = U.duration;
      this.player.invuln = Math.max(this.player.invuln, U.duration);
      this.player.vy = 9;
      this.bus.emit('ult', { fighter: this.player });
      if (this.plugT > 0) {
        this.plugT = 0;
        this.bus.emit('plugged', { fighter: null, on: false });
      }
      breakSpeakers(this);
      for (const b of this.bosses) {
        if (b.flushed || b.f.state !== 'active' || b.phase === 'wobble') continue;
        b.stability -= U.bossDmg;
        b.sinceHit = 0;
        if (b.stability <= 0) breakStability(this, b);
      }
    }
    if (this.ultT <= 0) return;
    for (const e of this.enemies()) {
      if (e.state !== 'active' || e.kind === 'boss' || e.kind === 'speaker') continue;
      e.stun = Math.max(e.stun, 0.25);
      e.ai.panicT = 0;
      e.ai.lunging = false;
      e.wx = e.wz = 0;
    }
  }

  /** Is the whirlpool of the ultimate dragging this fighter? */
  private ultPulls(f: Fighter): boolean {
    if (this.ultT <= 0 || f === this.player || f === this.duckling) return false;
    return f.kind !== 'boss' || this.bossOf(f)?.phase === 'wobble';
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
    if (input.basisAngle !== undefined && Math.abs(p.rd) < RING.tube * 2) {
      const d = wrapAngle(Math.atan2(p.rnz, p.rnx) - input.basisAngle);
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
    const speed = p.speed * (p.wetSlow > 0 ? BALANCE.wet.slowFactor : 1) * (p.heldT > 0 ? ELITE.love.slow : 1);
    if (canAct) {
      p.wx = ix * speed;
      p.wz = iz * speed;
      if (len > 0.1) p.facing = Math.atan2(iz, ix);
    } else {
      p.wx = p.wz = 0;
    }

    const S = BALANCE.slap;
    const P = BALANCE.punch;
    if (input.attack) p.attackBuf = P.buffer;
    if (canAct && p.attackBuf > 0 && p.attackCd <= 0) {
      p.attackBuf = 0;
      // Swings always happen, target or not: jab, jab, shove.
      const D0 = BALANCE.dash;
      // Before the shove opens (early stages) the combo is just alternating jabs.
      const canShove = stageHas(p.stage, 'shove');
      const len = canShove ? P.comboLen : P.comboLen - 1;
      const ram = canShove && (p.dashT > 0 || p.dashCd > D0.cooldown * p.cdMul - P.ramWindow);
      p.combo = ram ? P.comboLen - 1 : p.comboT > 0 ? (p.combo + 1) % len : 0;
      const shove = p.combo === P.comboLen - 1;
      const whip = shove && stageHas(p.stage, 'whip');
      const W = BALANCE.whip;
      const range = P.range + p.reach + (shove ? P.shove.range : 0) + (whip ? W.extraRange : 0);
      const arc = whip ? W.arcDeg : S.arcDeg;
      this.aimAssist(p, P.assistReach + p.reach);
      const dur = shove ? P.shove.duration : S.duration;
      p.attackCd = (shove ? P.shove.cooldown : S.cooldown) * p.cdMul;
      p.attackT = p.attackDur = dur;
      p.comboT = dur + P.comboWindow;
      const fx = Math.cos(p.facing);
      const fz = Math.sin(p.facing);
      const step = shove ? P.shove.step : P.step;
      p.vx += fx * step;
      p.vz += fz * step;
      this.bus.emit('swing', { fighter: p, ram, whip });
      for (const e of this.enemies()) {
        if (e.state !== 'active' || !inArc(p, e, range, arc)) continue;
        const d = dirTo(p, e);
        const bx = d.x + fx;
        const bz = d.z + fz;
        const bl = Math.hypot(bx, bz) || 1;
        const dmg = shove ? S.dmg * P.shove.dmgMul : S.dmg;
        const kb = (shove ? S.baseKb * P.shove.kbMul : S.baseKb) * (whip ? W.kbMul : 1);
        this.hit(p, e, dmg, kb, { x: bx / bl, z: bz / bl });
      }
    }

    if (input.ability) p.abilityBuf = P.buffer;
    if (canAct && p.abilityBuf > 0 && p.abilityCd <= 0 && stageHas(p.stage, 'plane')) {
      p.abilityBuf = 0;
      this.throwPlane(p);
    }

    const D = BALANCE.dash;
    if (canAct && input.dash && p.dashCd <= 0 && stageHas(p.stage, 'dash')) {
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
  }

  /** Dashing player and lunging socks hit whoever they ram (the player rams enemies, socks ram non-socks). */
  private updateDashHits(): void {
    for (const a of this.fighters) {
      if (a.state !== 'active' || a.dashT <= 0) continue;
      const isPlayer = a.kind === 'player';
      if (!isPlayer && !a.ai.lunging) continue;
      for (const b of this.fighters) {
        if (b === a || b.state !== 'active' || a.dashHits.has(b.id)) continue;
        if (isPlayer ? b.kind === 'player' : b.kind === a.kind) continue;
        if (distance(a, b) >= a.radius + b.radius + 0.12) continue;
        a.dashHits.add(b.id);
        const dmg = isPlayer ? BALANCE.dash.dmg : ENEMIES[a.kind as EnemyKind].dmg;
        const kb = isPlayer ? BALANCE.dash.baseKb : ENEMIES[a.kind as EnemyKind].baseKb;
        this.hit(a, b, dmg, kb, dirTo(a, b));
      }
    }
  }

  /** Tear off a sheet and launch it along the facing; it locks on the enemy nearest the aim line. */
  private throwPlane(p: Fighter): void {
    const PL = BALANCE.plane;
    p.abilityCd = PL.cooldown * p.cdMul;
    p.throwT = PL.throwDuration;
    const target = this.planeTarget(p.x, p.z, p.facing);
    if (target) p.facing = Math.atan2(target.z - p.z, target.x - p.x);
    const dx = Math.cos(p.facing);
    const dz = Math.sin(p.facing);
    const x = p.x + dx * (p.radius + 0.2);
    const z = p.z + dz * (p.radius + 0.2);
    const plane: Plane = {
      id: this.nextPlaneId++,
      x,
      y: p.y + PL.height,
      z,
      px: x,
      pz: z,
      dx,
      dz,
      age: 0,
      owner: p.id,
      target: target ? target.id : null,
    };
    this.planes.push(plane);
    this.bus.emit('throw', { fighter: p, plane });
  }

  private planeTarget(x: number, z: number, heading: number): Fighter | null {
    const PL = BALANCE.plane;
    const cone = (PL.assistDeg * Math.PI) / 360;
    let best: Fighter | null = null;
    let bestScore = Infinity;
    for (const e of this.enemies()) {
      if (e.state !== 'active' || isFaded(e)) continue;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d > PL.assistRange) continue;
      const ang = Math.abs(wrapAngle(Math.atan2(e.z - z, e.x - x) - heading));
      if (ang > cone) continue;
      const score = d * (1 + ang * 2);
      if (score < bestScore) {
        best = e;
        bestScore = score;
      }
    }
    return best;
  }

  private updatePlanes(dt: number): void {
    if (!this.planes.length) return;
    const PL = BALANCE.plane;
    let removed = false;
    for (const pl of this.planes) {
      pl.px = pl.x;
      pl.pz = pl.z;
      pl.age += dt;
      // Home in: turn the heading toward the target at a limited rate.
      const t = pl.target !== null ? this.fighters.find((f) => f.id === pl.target) : undefined;
      if (t && t.state === 'active') {
        const want = Math.atan2(t.z - pl.z, t.x - pl.x);
        const cur = Math.atan2(pl.dz, pl.dx);
        const turn = Math.max(-PL.turnRate * dt, Math.min(PL.turnRate * dt, wrapAngle(want - cur)));
        pl.dx = Math.cos(cur + turn);
        pl.dz = Math.sin(cur + turn);
      }
      pl.x += pl.dx * PL.speed * dt;
      pl.z += pl.dz * PL.speed * dt;
      let hit = false;
      for (const e of this.enemies()) {
        if (e.state !== 'active' || isFaded(e)) continue;
        if (Math.hypot(e.x - pl.x, e.z - pl.z) > PL.radius + e.radius) continue;
        const owner = this.fighters.find((f) => f.id === pl.owner) ?? null;
        this.hit(owner, e, PL.dmg, PL.baseKb, { x: pl.dx, z: pl.dz });
        hit = true;
        break;
      }
      if (hit || pl.age > PL.life) {
        pl.age = -1;
        removed = true;
        this.bus.emit('planeGone', { plane: pl, hit });
      }
    }
    if (removed) this.planes = this.planes.filter((pl) => pl.age >= 0);
  }

  private aimAssist(p: Fighter, reach: number): void {
    let best: Fighter | null = null;
    let bestD = Infinity;
    for (const e of this.enemies()) {
      if (e.state !== 'active' || isFaded(e)) continue;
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

  /** Everyone the hero fights, the boss and its speakers included. */
  *enemies(): Iterable<Fighter> {
    for (const f of this.fighters) if (f.kind !== 'player' && f.kind !== 'duckling') yield f;
  }

  // ---------- physics ----------

  private updateRing(f: Fighter): void {
    const fr = ringFrame(f.x, f.z);
    f.rd = fr.d;
    f.rt = fr.t;
    f.rnx = fr.nx;
    f.rnz = fr.nz;
  }

  private integrate(f: Fighter, dt: number): void {
    const g = BALANCE.physics.gravity;
    switch (f.state) {
      case 'spawning': {
        const s = f.spawn!;
        const t = Math.min(1, f.stateT / s.dur);
        f.x = s.fx + (s.tx - s.fx) * t;
        f.z = s.fz + (s.tz - s.fz) * t;
        const ty = surfaceY(0);
        if (s.style === 'drop') f.y = s.fy + (ty - s.fy) * t * t;
        else f.y = s.fy + (ty - s.fy) * t + Math.sin(Math.PI * t) * s.peak;
        if (t >= 1) {
          const dropped = s.style === 'drop';
          f.spawn = null;
          f.hop = 0;
          f.vx = f.vz = f.vy = 0;
          f.mx = f.mz = f.wx = f.wz = 0;
          setState(f, 'active');
          if (f === this.player) f.invuln = BALANCE.respawn.invuln;
          this.bus.emit('landed', { fighter: f });
          if (dropped) this.stomp(f);
        }
        return;
      }
      case 'active': {
        if (f.kind === 'speaker') {
          // Bolted to the porcelain, but keeps its cones on the hero.
          f.facing = Math.atan2(this.player.z - f.z, this.player.x - f.x);
          f.vx = f.vz = f.vy = f.mx = f.mz = f.hop = 0;
          f.y = surfaceY(f.rd);
          return;
        }
        const P = BALANCE.physics;
        const ev = this.event?.kind;
        if (f.kind !== 'boss' && this.boss?.phase === 'aria' && !this.boss.flushed) {
          // Such a long note: everything goes slow.
          f.wx *= BOSS.aria.slow;
          f.wz *= BOSS.aria.slow;
        }
        const soapDay = this.level.type === 'soapDay' ? BALANCE.levelTypes.soapDay : null;
        const airborne = f.hop > 0.02;
        const slippy = f.slipT > 0 || ev === 'soap';
        const fr = slippy ? P.slipFriction : soapDay ? soapDay.friction : airborne ? P.airFriction : P.friction;
        const k = Math.exp(-fr * dt);
        f.vx *= k;
        f.vz *= k;
        // Controlled velocity has inertia: fighters speed up, brake and turn smoothly.
        const acc = slippy ? P.slipAccel : airborne ? P.airAccel : soapDay ? soapDay.accel : P.accel;
        const ka = 1 - Math.exp(-acc * dt);
        f.mx += (f.wx - f.mx) * ka;
        f.mz += (f.wz - f.mz) * ka;
        if (!airborne) {
          // The rim is a curved tube: gravity rolls fighters toward the nearest edge.
          const a = -g * P.slope * surfaceSlope(f.rd) * dt;
          f.vx += f.rnx * a;
          f.vz += f.rnz * a;
        }
        if (ev === 'autoFlush' && f.rd < RING.halfWidth * 0.6 && f.kind !== 'boss' && f.kind !== 'duckling') {
          // The flush sucks everyone on the inner half toward the bowl.
          const pull = BALANCE.events.autoFlush.pull * (0.6 + (RING.halfWidth - f.rd) / (RING.halfWidth * 2)) * dt;
          f.vx -= f.rnx * pull;
          f.vz -= f.rnz * pull;
        }

        const drained = this.ultPulls(f);
        if (drained) {
          const U = BALANCE.ult;
          const k2 = dt / Math.sqrt(Math.max(1, f.mass));
          f.vx += (-f.rnx * U.pull - f.rnz * U.swirl) * k2;
          f.vz += (-f.rnz * U.pull + f.rnx * U.swirl) * k2;
        }

        // Running is rim-relative: the controlled part of the motion follows the oval's curve (offset
        // across the walkway + travel along it) and its velocity turns with the rim normal.
        // Impulses (hits, dashes, slips) fly straight.
        const F0 = ringFrame(f.x, f.z, FA);
        if (Math.abs(F0.d) < RING.tube * 2) {
          const vn = f.mx * F0.nx + f.mz * F0.nz;
          const vt = -f.mx * F0.nz + f.mz * F0.nx;
          const d1 = F0.d + vn * dt;
          const F1 = ringFrame(f.x - F0.nz * vt * dt, f.z + F0.nx * vt * dt, FB);
          f.x = F1.cx + F1.nx * d1;
          f.z = F1.cz + F1.nz * d1;
          const da = wrapAngle(Math.atan2(F1.nz, F1.nx) - Math.atan2(F0.nz, F0.nx));
          if (da !== 0) {
            const c = Math.cos(da);
            const sn = Math.sin(da);
            const mx = f.mx * c - f.mz * sn;
            f.mz = f.mx * sn + f.mz * c;
            f.mx = mx;
          }
        } else {
          f.x += f.mx * dt;
          f.z += f.mz * dt;
        }
        f.x += f.vx * dt;
        f.z += f.vz * dt;
        f.vy -= (this.chaosRule === 'lowGravity' ? BALANCE.levelTypes.chaos.lowGravity.mul : 1) * g * this.gravity * dt;
        f.hop += f.vy * dt;
        if (f.hop <= 0) {
          f.hop = 0;
          f.vy = 0;
        }

        const F = ringFrame(f.x, f.z, FA);
        let side = edgeSide(F.d);
        if (side) {
          const s = side === 'out' ? 1 : -1;
          const outV = (f.vx * F.nx + f.vz * F.nz) * s;
          const sucked = (ev === 'autoFlush' || drained) && side === 'in';
          const own = this.bossOf(f);
          const stableBoss = !!own && own.phase !== 'wobble';
          const over = !stableBoss && (f.hop > 0.02 || outV > P.lipBreak || f.ai.panicT > 0 || sucked);
          if (!over) {
            // The lip holds: stay on the edge, lose the outward motion (with a small bounce).
            f.x = F.cx + F.nx * s * RING.halfWidth;
            f.z = F.cz + F.nz * s * RING.halfWidth;
            F.d = s * RING.halfWidth;
            if (outV > 0) {
              f.vx -= F.nx * s * outV * 1.3;
              f.vz -= F.nz * s * outV * 1.3;
            }
            const mo = (f.mx * F.nx + f.mz * F.nz) * s;
            if (mo > 0) {
              f.mx -= F.nx * s * mo;
              f.mz -= F.nz * s * mo;
            }
            side = null;
          }
        }
        if (side) this.startFall(f, side);
        else f.y = surfaceY(F.d) + f.hop;
        return;
      }
      case 'falling': {
        f.vy -= g * this.gravity * dt;
        f.x += f.vx * dt;
        f.z += f.vz * dt;
        f.y += f.vy * dt;
        if (f.fallSide === 'in') {
          PT.x = f.x;
          PT.z = f.z;
          const n = clampToBowl(PT, f.y, f.radius * 0.5);
          if (n) {
            f.x = PT.x;
            f.z = PT.z;
            const vr = f.vx * n.nx + f.vz * n.nz;
            if (vr > 0) {
              f.vx -= n.nx * vr;
              f.vz -= n.nz * vr;
            }
          }
          if (f.y <= RING.waterY) {
            f.y = RING.waterY;
            setState(f, 'sinking');
            this.onSplash(f);
          }
        } else {
          const F = ringFrame(f.x, f.z, FA);
          const minD = RING.tube * 0.9 + f.radius;
          if (f.y > -6 && F.d < minD) {
            f.x = F.cx + F.nx * minD;
            f.z = F.cz + F.nz * minD;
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
        const r = Math.max(0, r0 - dt * 2.4);
        const ang = Math.atan2(f.z, f.x) + dt * (3 + 4 / (r + 0.6));
        f.x = Math.cos(ang) * r;
        f.z = Math.sin(ang) * r;
        f.facing += dt * 12;
        f.y = RING.waterY - Math.min(1, f.stateT * 0.7) * 0.8;
        if (f.stateT > 1.2) this.finishFall(f);
        return;
      }
      case 'down':
        if (f.stateT > BALANCE.respawn.downTime) this.finishFall(f);
        return;
      case 'gone':
        return;
    }
  }

  /** Landing from the sky shoves everyone around. */
  private stomp(f: Fighter): void {
    const S = BALANCE.spawn;
    const R = S.stompRadius * f.scale;
    for (const o of this.fighters) {
      if (o === f || o.state !== 'active' || o === this.duckling) continue;
      const d = distance(f, o);
      if (d > R + o.radius) continue;
      const dir = dirTo(f, o);
      const k = (S.stompKb * (1 - d / (R + o.radius)) + 1.5) / o.mass;
      o.vx += dir.x * k;
      o.vz += dir.z * k;
      o.vy = Math.max(o.vy, 4.5);
      o.stun = Math.max(o.stun, 0.25);
    }
    this.bus.emit('stomp', { fighter: f });
  }

  private startFall(f: Fighter, side: Side): void {
    f.vx += f.mx;
    f.vz += f.mz;
    f.mx = f.mz = f.wx = f.wz = 0;
    f.vy = Math.max(f.vy, 3);
    f.fallSide = side;
    f.drained = side === 'in' && this.ultPulls(f);
    f.windupT = 0;
    f.ai.lunging = false;
    f.ai.fuseT = 0;
    setState(f, 'falling');
    this.bus.emit('fell', { fighter: f, side });
    if (f.elite === 'double' && isEnemy(f) && !f.drained && this.state === 'playing') {
      // Once is enough, even if it climbs back.
      f.elite = null;
      f.elitePaid = true;
      this.leaveCopies(f);
    }
    if (f === this.duckling) {
      if (this.state === 'playing') {
        this.state = 'lost';
        this.endTimer = 1.2;
        this.bus.emit('duckLost', { fighter: f });
      }
      return;
    }
    if (f === this.player) {
      if (side === 'out') {
        this.lives--;
        this.livesLost++;
      }
      this.bus.emit('playerFell', { side, lives: this.lives });
    } else if (side === 'out' && f.kind !== 'boss' && this.level.type !== 'flushOnly') {
      this.chargeUlt(BALANCE.ult.perKnockout);
      const coins = Math.round(BALANCE.reward.knockout * this.scale.coins * this.coinMul(f));
      this.coins += coins;
      this.knockouts++;
      this.bus.emit('knockout', { fighter: f, coins });
    }
  }

  private coinMul(f: Fighter): number {
    return (f.giant ? 3 : 1) * (f.elite || f.elitePaid ? ELITE.bonus : 1) * (ENEMIES[f.kind as EnemyKind]?.bonus ?? 1);
  }

  private onSplash(f: Fighter): void {
    this.bus.emit('splash', { x: f.x, z: f.z, big: true });
    if (f === this.duckling) return;
    if (f === this.player) {
      f.wetness += BALANCE.wet.wetness * f.dmgTaken;
      f.wetSlow = BALANCE.wet.slowDuration + 2;
      return;
    }
    const b = this.bossOf(f);
    if (b) {
      b.flushed = true;
      const other = this.bosses.find((o) => !o.flushed);
      const coins = Math.round((BOSS.flushCoins * this.scale.coins) / this.bosses.length);
      this.coins += coins;
      this.knockouts++;
      this.flushes++;
      this.bestCombo = Math.max(this.bestCombo, 1);
      if (other) {
        // One twin down: the other is furious.
        other.angry = true;
        if (other.phase === 'wobble') recover(other);
        other.stability = other.maxStability;
        this.bus.emit('twinFlush', { fighter: f, left: other.f, coins });
        return;
      }
      // GREAT FLUSH: the fight is won.
      this.spits = [];
      breakSpeakers(this);
      this.bus.emit('bossFlush', { fighter: f, coins });
      if (this.state === 'playing') {
        this.state = 'won';
        this.endTimer = 2.2;
      }
      return;
    }
    // The ultimate's whirlpool swallows plugs whole.
    const plugs = ENEMIES[f.kind as EnemyKind]?.plugs && !f.drained;
    if (plugs || this.plugT > 0) {
      // Plugged drain: no flush, just a plain knock-off.
      const coins = Math.round(BALANCE.reward.knockout * this.scale.coins * this.coinMul(f));
      this.coins += coins;
      this.knockouts++;
      this.bus.emit('knockout', { fighter: f, coins });
      if (plugs) {
        this.plugT = BALANCE.plug.duration;
        this.bus.emit('plugged', { fighter: f, on: true });
      }
      return;
    }
    this.combo = this.time - this.lastFlushTime <= BALANCE.reward.comboWindow ? this.combo + 1 : 1;
    this.lastFlushTime = this.time;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    const coins = Math.round(BALANCE.reward.flush * (f.drained ? 1 : this.combo) * this.scale.coins * this.coinMul(f));
    this.coins += coins;
    this.knockouts++;
    this.flushes++;
    if (!f.drained) this.chargeUlt(BALANCE.ult.perFlush);
    this.bus.emit('flush', { fighter: f, combo: this.combo, coins });
  }

  private finishFall(f: Fighter): void {
    const boss = this.bossOf(f);
    if (boss && f.fallSide === 'out') {
      // Fell to the floor: climbs back, a bit steadier.
      const F = ringFrame(f.x, f.z, FA);
      f.spawn = { style: 'jump', fx: f.x, fy: f.y, fz: f.z, tx: F.cx, tz: F.cz, dur: 1.0, peak: 5 };
      f.vx = f.vz = f.vy = 0;
      f.mx = f.mz = f.wx = f.wz = 0;
      f.fallSide = null;
      recover(boss);
      setState(f, 'spawning');
      this.bus.emit('bossBack', { fighter: f });
      return;
    }
    if (f === this.duckling) {
      setState(f, 'gone');
      return;
    }
    if (f !== this.player) {
      if (f.fallSide !== 'out' || this.level.type !== 'flushOnly' || this.state !== 'playing') {
        setState(f, 'gone');
        return;
      }
      // Only flushes count here: back onto the rim, wetter, so the next shove sends it farther.
      f.wetness += BALANCE.levelTypes.flushOnly.climbWetness;
      const F = ringFrame(f.x, f.z, FA);
      f.spawn = { style: 'jump', fx: f.x, fy: f.y, fz: f.z, tx: F.cx, tz: F.cz, dur: 0.8, peak: 5 };
      f.vx = f.vz = f.vy = 0;
      f.mx = f.mz = f.wx = f.wz = 0;
      f.stun = 0;
      f.fallSide = null;
      setState(f, 'spawning');
      this.bus.emit('climbBack', { fighter: f });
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
    if (f.fallSide === 'out') f.wetness = 0;
    this.jumpBack(f);
  }

  /** The hero ran out of lives (not: lost the duck) and may be brought back. */
  get canRevive(): boolean {
    return this.state === 'lost' && this.lives <= 0;
  }

  /** One more life: the hero jumps back dry and the level goes on where it stopped. */
  revive(): void {
    if (!this.canRevive) return;
    this.state = 'playing';
    this.endTimer = -1;
    this.lives = 1;
    this.player.wetness = 0;
    this.jumpBack(this.player);
  }

  /** The hero jumps back onto the rim at the nearest point. */
  private jumpBack(f: Fighter): void {
    const F = ringFrame(f.x, f.z, FA);
    f.spawn = { style: 'jump', fx: f.x, fy: f.y, fz: f.z, tx: F.cx, tz: F.cz, dur: BALANCE.respawn.jumpDuration, peak: 4 };
    f.vx = f.vz = f.vy = 0;
    f.mx = f.mz = f.wx = f.wz = 0;
    f.stun = 0;
    f.fallSide = null;
    setState(f, 'spawning');
    this.bus.emit('spawn', { fighter: f });
  }

  private resolveCollisions(): void {
    const list = this.fighters.filter((f) => f.state === 'active' && !isFaded(f));
    const SP = BALANCE.spring;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz);
        const min = a.radius + b.radius;
        if (d >= min || d < 1e-4) continue;
        // Nobody bumps into a boss flying overhead.
        if ((a.kind === 'boss' && a.hop > 1) || (b.kind === 'boss' && b.hop > 1)) continue;
        // The boss rolls right past its own speakers.
        if ((a.kind === 'speaker' && b.kind === 'boss') || (a.kind === 'boss' && b.kind === 'speaker')) continue;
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
          const j2 = (-(1 + BALANCE.physics.restitution) * vrel) / (1 / a.mass + 1 / b.mass);
          a.vx -= (nx * j2) / a.mass;
          a.vz -= (nz * j2) / a.mass;
          b.vx += (nx * j2) / b.mass;
          b.vz += (nz * j2) / b.mass;
        }
        // Rubber band: boing!
        for (const [s, o, sign] of [
          [a, b, 1],
          [b, a, -1],
        ] as const) {
          if (isEnemy(s) && ENEMIES[s.kind].prickly && s.ai.springCd <= 0 && s.stun <= 0 && o.kind !== 'boss' && o.kind !== 'speaker') {
            // Cactus: a hug.
            const D = ENEMIES[s.kind];
            s.ai.springCd = BALANCE.prick.cooldown;
            this.bus.emit('prick', { fighter: s });
            this.hit(s, o, D.dmg, D.baseKb, { x: nx * sign, z: nz * sign });
          }
          if (o.kind === 'duckling' || !isEnemy(s) || !ENEMIES[s.kind].bouncy || s.ai.springCd > 0 || s.stun > 0) continue;
          s.ai.springCd = SP.cooldown;
          const k = SP.kb * (1 + o.wetness / 200);
          o.vx += (nx * sign * k) / o.mass;
          o.vz += (nz * sign * k) / o.mass;
          o.vy = Math.max(o.vy, 3.5);
          o.stun = Math.max(o.stun, 0.2);
          s.vx -= nx * sign * SP.selfKb;
          s.vz -= nz * sign * SP.selfKb;
          this.bus.emit('spring', { fighter: s });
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
        if (f.state !== 'active' || f.hop > 0.15 || f === this.duckling) continue;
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

  // ---------- arena events ----------

  startEvent(kind: ArenaEventKind): void {
    const E = BALANCE.events;
    this.event = { kind, t: 0, dur: E[kind].duration };
    this.lastEvent = kind;
    if (kind === 'brush') {
      this.brush = { t: this.player.rt + Math.PI, dir: this.rng() < 0.5 ? 1 : -1, hit: new Set() };
    } else if (kind === 'duckRain') {
      this.duckTimer = 0;
    } else if (kind === 'dance') {
      for (const e of this.enemies()) {
        e.windupT = 0;
        e.ai.lunging = false;
      }
    }
    this.bus.emit('arenaEvent', { kind });
  }

  private endEvent(): void {
    const ev = this.event;
    if (!ev) return;
    this.event = null;
    this.brush = null;
    this.eventTimer = BALANCE.events.every[0] + this.rng() * (BALANCE.events.every[1] - BALANCE.events.every[0]);
    this.bus.emit('arenaEventEnd', { kind: ev.kind });
  }

  private updateEvents(dt: number): void {
    if (this.state !== 'playing') {
      if (this.event) this.endEvent();
      return;
    }
    const ev = this.event;
    if (!ev) {
      if (!this.eventsOn) return;
      this.eventTimer -= dt;
      if (this.eventTimer > 0 || this.aliveEnemies() === 0) return;
      const pool = (this.level.boss ? BOSS_EVENT_KINDS : EVENT_KINDS).filter((k) => k !== this.lastEvent && !(k === 'soap' && this.level.type === 'soapDay'));
      this.startEvent(pool[Math.floor(this.rng() * pool.length)]);
      return;
    }
    ev.t += dt;
    const E = BALANCE.events;
    switch (ev.kind) {
      case 'duckRain': {
        this.duckTimer -= dt;
        if (this.duckTimer <= 0) {
          this.duckTimer = E.duckRain.every;
          this.dropDuck();
        }
        break;
      }
      case 'brush': {
        const b = this.brush!;
        const B = E.brush;
        b.t = wrapAngle(b.t + b.dir * B.speed * dt);
        for (const f of this.fighters) {
          if (f.state !== 'active' || b.hit.has(f.id)) continue;
          if (Math.abs(wrapAngle(f.rt - b.t)) * MEAN_R > B.width || Math.abs(f.rd) > RING.halfWidth + 0.6) continue;
          b.hit.add(f.id);
          // Swept along and outward.
          const tx = -f.rnz * b.dir;
          const tz = f.rnx * b.dir;
          const dx = tx * 0.75 + f.rnx * 0.65;
          const dz = tz * 0.75 + f.rnz * 0.65;
          const l = Math.hypot(dx, dz);
          this.hit(null, f, B.dmg, B.kb, { x: dx / l, z: dz / l });
        }
        break;
      }
      case 'dance': {
        const left = ev.dur - ev.t;
        for (const e of this.enemies()) {
          if (e.state !== 'active') continue;
          e.stun = Math.max(e.stun, Math.min(left, 0.3));
          e.wx = e.wz = 0;
        }
        break;
      }
      default:
        break;
    }
    if (ev.t >= ev.dur) this.endEvent();
  }

  private dropDuck(): void {
    const E = BALANCE.events.duckRain;
    const p = this.player;
    let t: number;
    let d: number;
    if (this.rng() < 0.35 && p.state === 'active') {
      t = p.rt + (this.rng() - 0.5) * 0.3;
      d = p.rd + (this.rng() - 0.5) * 1.2;
    } else {
      // Mostly where the enemies are, so ducks help more than they hurt.
      const foes = this.fighters.filter((f) => f.kind !== 'player' && f.kind !== 'duckling' && f.state === 'active');
      const target = foes.length && this.rng() < 0.7 ? foes[Math.floor(this.rng() * foes.length)] : null;
      t = target ? target.rt + (this.rng() - 0.5) * 0.15 : this.rng() * Math.PI * 2;
      d = target ? target.rd + (this.rng() - 0.5) * 0.8 : (this.rng() - 0.5) * 2 * RING.halfWidth;
    }
    d = Math.max(-RING.halfWidth, Math.min(RING.halfWidth, d));
    const pos = ringPos(t, d);
    this.ducks.push({ id: this.nextDuckId++, x: pos.x, z: pos.z, y: E.height, vy: 0, warn: E.warn });
  }

  private updateDucks(dt: number): void {
    if (!this.ducks.length) return;
    const E = BALANCE.events.duckRain;
    const g = BALANCE.physics.gravity;
    const keep: Duck[] = [];
    for (const duck of this.ducks) {
      if (duck.warn > 0) {
        duck.warn -= dt;
        keep.push(duck);
        continue;
      }
      duck.vy -= g * dt;
      duck.y += duck.vy * dt;
      const ground = surfaceY(ringFrame(duck.x, duck.z).d);
      if (duck.y > ground) {
        keep.push(duck);
        continue;
      }
      for (const f of this.fighters) {
        if (f.state !== 'active') continue;
        const dist = Math.hypot(f.x - duck.x, f.z - duck.z);
        if (dist > E.radius + f.radius) continue;
        let dx = f.x - duck.x;
        let dz = f.z - duck.z;
        const l = Math.hypot(dx, dz);
        if (l < 1e-3) {
          dx = f.rnx;
          dz = f.rnz;
        } else {
          dx /= l;
          dz /= l;
        }
        this.hit(null, f, E.dmg, E.kb, { x: dx, z: dz });
      }
      this.bus.emit('duckLand', { x: duck.x, y: ground, z: duck.z });
    }
    this.ducks = keep;
  }

  // ---------- flow ----------

  /** King of the Rim: enemies without end until the clock runs out, then everyone is blown off. */
  private updateKing(dt: number): void {
    const K = BALANCE.levelTypes.king;
    this.surviveT = Math.max(0, this.surviveT - dt);
    if (this.surviveT <= 0) {
      this.state = 'won';
      this.endTimer = 1.6;
      for (const e of this.enemies()) {
        if (e.state !== 'active') continue;
        e.vx += e.rnx * K.finaleKb;
        e.vz += e.rnz * K.finaleKb;
        e.vy = 7;
        e.stun = 2;
      }
      return;
    }
    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;
    this.spawnTimer = K.spawnEvery;
    if (this.level.first && this.waveIndex < 0) {
      this.waveIndex = 0;
      this.spawnEnemy(this.level.first);
      return;
    }
    if (this.aliveEnemies() < Math.min(K.maxCap, K.max + K.perLevel * this.level.id)) {
      this.spawnEnemy(this.rng() < K.giantChance ? { kind: randomKind(this.rng, this.level.id), giant: true } : randomSpawn(this.rng, this.level.id));
    }
  }

  private updateWaves(dt: number): void {
    if (this.state !== 'playing') return;
    if (this.level.type === 'king') {
      this.updateKing(dt);
      return;
    }
    if (this.spawnQueue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnEnemy(this.spawnQueue.shift()!);
        this.spawnTimer = this.level.waves[this.waveIndex].interval;
      }
      return;
    }
    const alive = this.aliveEnemies();
    const last = this.waveIndex + 1 >= this.level.waves.length;
    // Keep the action going: the next wave pours in while the last few of this one are still around.
    if (alive > (last || this.waveIndex < 0 ? 0 : BALANCE.waveOverlap)) return;
    this.waveDelay -= dt;
    if (this.waveDelay > 0) return;
    if (!last) {
      this.waveIndex++;
      if (this.waveIndex === 0 && this.level.boss && !this.bosses.length) this.spawnBoss(this.level.boss);
      this.spawnQueue = [...this.level.waves[this.waveIndex].enemies];
      this.spawnTimer = 0;
      this.waveDelay = BALANCE.waveDelay;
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

/** A regular enemy: not the hero, the boss, a speaker or the duck. */
export function isEnemy(f: Fighter): f is Fighter & { kind: EnemyKind } {
  return f.kind !== 'player' && f.kind !== 'boss' && f.kind !== 'speaker' && f.kind !== 'duckling';
}

function tickTimers(f: Fighter, dt: number): void {
  f.stateT += dt;
  f.stun = Math.max(0, f.stun - dt);
  f.attackCd = Math.max(0, f.attackCd - dt);
  f.attackT = Math.max(0, f.attackT - dt);
  f.comboT = Math.max(0, f.comboT - dt);
  f.attackBuf = Math.max(0, f.attackBuf - dt);
  f.abilityCd = Math.max(0, f.abilityCd - dt);
  f.throwT = Math.max(0, f.throwT - dt);
  f.abilityBuf = Math.max(0, f.abilityBuf - dt);
  f.hurtT = Math.max(0, f.hurtT - dt);
  f.dashT = Math.max(0, f.dashT - dt);
  if (f.dashT <= 0) f.ai.lunging = false;
  f.dashCd = Math.max(0, f.dashCd - dt);
  f.invuln = Math.max(0, f.invuln - dt);
  f.slipT = Math.max(0, f.slipT - dt);
  f.wetSlow = Math.max(0, f.wetSlow - dt);
  f.heldT = Math.max(0, f.heldT - dt);
  f.hitFlash = Math.max(0, f.hitFlash - dt);
  f.ai.springCd = Math.max(0, f.ai.springCd - dt);
}
