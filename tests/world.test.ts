import { describe, expect, it } from 'vitest';
import { RING, edgeSide, surfaceSlope, surfaceY } from '../src/arena/ring';
import { knockback } from '../src/combat/combat';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { LEVELS } from '../src/levels/levels';

const STEP = 1 / 60;

function makeWorld() {
  const bus = new EventBus<GameEvents>();
  const world = new World(LEVELS[0], bus, { rng: () => 0.5 });
  return { bus, world };
}

describe('ring', () => {
  it('detects edges', () => {
    expect(edgeSide(RING.R)).toBeNull();
    expect(edgeSide(RING.R - RING.halfWidth - 0.01)).toBe('in');
    expect(edgeSide(RING.R + RING.halfWidth + 0.01)).toBe('out');
  });
  it('rim top is at y = 0', () => {
    expect(surfaceY(RING.R)).toBeCloseTo(0);
    expect(surfaceY(RING.R + 0.9)).toBeLessThan(0);
  });
});

describe('knockback', () => {
  it('grows with wetness', () => {
    expect(knockback(5, 100, 1, 1, 1)).toBeCloseTo(2 * knockback(5, 0, 1, 1, 1));
  });
});

describe('world', () => {
  it('enemy pushed inward is flushed with a bonus', () => {
    const { bus, world } = makeWorld();
    const flushes: number[] = [];
    bus.on('flush', (e) => flushes.push(e.coins));
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.vx = 12; // angle π → pushing +x points to the centre
    for (let i = 0; i < 180; i++) world.step(STEP, NO_INPUT);
    expect(flushes).toEqual([20]);
    expect(world.flushes).toBe(1);
  });

  it('enemy pushed outward is a knockout', () => {
    const { bus, world } = makeWorld();
    let ko = 0;
    bus.on('knockout', () => ko++);
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.vx = -12;
    for (let i = 0; i < 60; i++) world.step(STEP, NO_INPUT);
    expect(ko).toBe(1);
    expect(world.coins).toBe(10);
  });

  it('player falling outside loses a life and respawns', () => {
    const { world } = makeWorld();
    const p = world.player;
    const r = Math.hypot(p.x, p.z);
    p.vx = (p.x / r) * 15;
    p.vz = (p.z / r) * 15;
    for (let i = 0; i < 300; i++) world.step(STEP, NO_INPUT);
    expect(world.lives).toBe(2);
    expect(p.state).toBe('active');
    expect(edgeSide(Math.hypot(p.x, p.z))).toBeNull();
  });
});

describe('physics', () => {
  it('movement has inertia: speed ramps up instead of snapping', () => {
    const { world } = makeWorld();
    const p = world.player;
    // Run along the rim (tangent at the start angle π/4).
    const input = { mx: -Math.SQRT1_2, mz: Math.SQRT1_2, attack: false, dash: false };
    world.step(STEP, input);
    expect(Math.hypot(p.mx, p.mz)).toBeGreaterThan(0);
    expect(Math.hypot(p.mx, p.mz)).toBeLessThan(p.speed * 0.5);
    for (let i = 0; i < 30; i++) world.step(STEP, input);
    expect(Math.hypot(p.mx, p.mz)).toBeGreaterThan(p.speed * 0.95);
  });

  it('holding "along the rim" circles it without drifting off', () => {
    const { world } = makeWorld();
    const p = world.player;
    let a = Math.atan2(p.z, p.x);
    for (let i = 0; i < 60 * 12; i++) {
      // Like the game: the direction is rebuilt once per (30 fps) frame, so it is a step stale.
      if (i % 2 === 0) a = Math.atan2(p.z, p.x);
      world.step(STEP, { mx: -Math.sin(a), mz: Math.cos(a), attack: false, dash: false, basisAngle: a });
      world.fighters = [p]; // no enemies to bump into
    }
    expect(world.lives).toBe(3);
    expect(Math.abs(Math.hypot(p.x, p.z) - RING.R)).toBeLessThan(0.05);
  });

  it('the curved rim rolls a standing fighter toward the nearer edge', () => {
    const { world } = makeWorld();
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.x = e.px = -(RING.R + 0.6);
    for (let i = 0; i < 30; i++) world.step(STEP, NO_INPUT);
    expect(-e.x).toBeGreaterThan(RING.R + 0.6);
    expect(surfaceSlope(RING.R)).toBeCloseTo(0);
    expect(surfaceSlope(RING.R + 1)).toBeLessThan(0);
  });

  it('a flying fighter passes momentum to the one it hits', () => {
    const { world } = makeWorld();
    const a = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    const b = world.spawnEnemy('banana', { angle: Math.PI - 0.15, instant: true });
    a.stun = b.stun = 10;
    const tx = -Math.sin(Math.PI);
    const tz = Math.cos(Math.PI);
    // Throw a along the rim toward b.
    a.vx = -tx * 8;
    a.vz = -tz * 8;
    let maxB = 0;
    for (let i = 0; i < 20; i++) {
      world.step(STEP, NO_INPUT);
      maxB = Math.max(maxB, Math.hypot(b.vx, b.vz));
    }
    expect(maxB).toBeGreaterThan(2);
  });
});

describe('progression', () => {
  it('upgrades change player stats and costs grow', async () => {
    const { computePlayerStats, defaultStatLevels, statCost } = await import('../src/progression/stats');
    const base = computePlayerStats(defaultStatLevels());
    const up = computePlayerStats({ ...defaultStatLevels(), strength: 11, agility: 11, length: 6 });
    expect(up.power).toBeCloseTo(base.power * 1.8);
    expect(up.speed).toBeGreaterThan(base.speed);
    expect(up.cdMul).toBeLessThan(1);
    expect(up.reach).toBeCloseTo(0.2);
    expect(statCost(2)).toBeGreaterThan(statCost(1));
  });

  it('player stats reach the simulation', async () => {
    const { computePlayerStats, defaultStatLevels } = await import('../src/progression/stats');
    const bus = new EventBus<GameEvents>();
    const stats = computePlayerStats({ ...defaultStatLevels(), strength: 21 });
    const world = new World(LEVELS[0], bus, { rng: () => 0.99, player: stats });
    expect(world.player.power).toBeCloseTo(2.6);
  });

  it('save migration repairs junk', async () => {
    const { migrate } = await import('../src/platform/save');
    const s = migrate({ coins: -5, level: 'x', stats: { strength: 7 }, stars: { 1: 9 } });
    expect(s.coins).toBe(0);
    expect(s.level).toBe(1);
    expect(s.stats.strength).toBe(7);
    expect(s.stats.agility).toBe(1);
    expect(s.stars['1']).toBe(3);
  });

  it('levels: 10 hand-made, then endless', async () => {
    const { getLevel } = await import('../src/levels/levels');
    expect(getLevel(10).id).toBe(10);
    const l = getLevel(15, () => 0.1);
    expect(l.id).toBe(15);
    expect(l.waves.length).toBeGreaterThanOrEqual(3);
    expect(l.waves.at(-1)!.enemies.some((e) => e.giant)).toBe(true);
  });

  it('stars: win, no lives lost, flush goal', () => {
    const { world } = makeWorld();
    world.state = 'won';
    world.flushes = 3;
    expect(world.stars).toBe(3);
    world.livesLost = 1;
    expect(world.stars).toBe(2);
  });
});
