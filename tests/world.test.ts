import { describe, expect, it } from 'vitest';
import { RING, edgeSide, ringFrame, ringPoint, ringPos, surfaceSlope, surfaceY } from '../src/arena/ring';
import { BALANCE } from '../src/config/balance';
import { knockback } from '../src/combat/combat';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { getLevel } from '../src/levels/levels';

const STEP = 1 / 60;

function makeWorld() {
  const bus = new EventBus<GameEvents>();
  const world = new World(getLevel(1), bus, { rng: () => 0.5, noEvents: true });
  return { bus, world };
}

function run(world: World, seconds: number) {
  for (let i = 0; i < seconds * 60; i++) world.step(STEP, NO_INPUT);
}

describe('ring (oval)', () => {
  it('is an oval, not a circle', () => {
    expect(RING.A).toBeGreaterThan(RING.B * 1.15);
  });
  it('projects points onto the centre line', () => {
    for (const t of [0, 0.4, 1.3, 2.5, -2.2]) {
      const p = ringPoint(t);
      const f = ringFrame(p.x, p.z);
      expect(f.d).toBeCloseTo(0, 3);
      expect(f.cx).toBeCloseTo(p.x, 3);
      const q = ringPos(t, 0.9);
      expect(ringFrame(q.x, q.z).d).toBeCloseTo(0.9, 3);
      const r = ringPos(t, -1.2);
      expect(ringFrame(r.x, r.z).d).toBeCloseTo(-1.2, 3);
    }
  });
  it('detects edges by offset', () => {
    expect(edgeSide(0)).toBeNull();
    expect(edgeSide(-RING.halfWidth - 0.01)).toBe('in');
    expect(edgeSide(RING.halfWidth + 0.01)).toBe('out');
  });
  it('walkway top is at y = 0 and curves down', () => {
    expect(surfaceY(0)).toBeCloseTo(0);
    expect(surfaceY(RING.halfWidth)).toBeLessThan(0);
    expect(surfaceSlope(0)).toBeCloseTo(0);
    expect(surfaceSlope(1)).toBeLessThan(0);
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
    e.vx = 14; // at the back end (-A, 0): +x points to the centre
    run(world, 3);
    expect(flushes).toEqual([BALANCE.reward.flush]);
    expect(world.flushes).toBe(1);
  });

  it('a flushed bath plug plugs the drain: next flushes count as knock-offs until it clears', () => {
    // A quiet level (one far-off pickle), so no random wave enemy falls in meanwhile.
    const bus = new EventBus<GameEvents>();
    const quiet = { id: 1, flushGoal: 1, waves: [{ enemies: [{ kind: 'pickle' as const }], interval: 999 }] };
    const world = new World(quiet, bus, { rng: () => 0.5, noEvents: true });
    const plugged: boolean[] = [];
    bus.on('plugged', (e) => plugged.push(e.on));
    const plug = world.spawnEnemy('plug', { angle: Math.PI, instant: true });
    plug.stun = 10;
    plug.vx = 14;
    run(world, 3);
    expect(world.flushes).toBe(0);
    expect(world.knockouts).toBe(1);
    expect(world.plugT).toBeGreaterThan(0);
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.vx = 14;
    run(world, 3);
    expect(world.flushes).toBe(0);
    expect(world.knockouts).toBe(2);
    run(world, 10);
    expect(world.plugT).toBe(0);
    expect(plugged).toEqual([true, false]);
  });

  it('q-tip pokes the one behind it too', () => {
    const { bus, world } = makeWorld();
    const q = world.spawnEnemy('qtip', { angle: 0.3, instant: true });
    const back = world.spawnEnemy('banana', { angle: 0.3, instant: true });
    const pokes: number[] = [];
    bus.on('poke', () => pokes.push(1));
    // Player just in front, banana just behind (along x).
    world.player.x = q.x + 0.7;
    world.player.z = q.z;
    back.x = q.x - 0.7;
    back.z = q.z;
    back.stun = 10;
    run(world, 1);
    expect(pokes.length).toBeGreaterThan(0);
    expect(back.wetness).toBeGreaterThan(0);
  });

  it('enemy pushed outward is a knockout', () => {
    const { bus, world } = makeWorld();
    let ko = 0;
    bus.on('knockout', () => ko++);
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.vx = -14;
    run(world, 1);
    expect(ko).toBe(1);
    expect(world.coins).toBe(BALANCE.reward.knockout);
  });

  it('the pickle is worth triple', () => {
    const { world } = makeWorld();
    const e = world.spawnEnemy('pickle', { angle: Math.PI, instant: true });
    e.vx = -14;
    run(world, 1);
    expect(world.coins).toBe(BALANCE.reward.knockout * 3);
  });

  it('player falling outside loses a life and respawns', () => {
    const { world } = makeWorld();
    const p = world.player;
    p.vx = 15; // starts at the front end (A, 0)
    run(world, 5);
    expect(world.lives).toBe(2);
    expect(p.state).toBe('active');
    expect(edgeSide(ringFrame(p.x, p.z).d)).toBeNull();
  });

  it('the lip stops a fighter walking off the edge', () => {
    const { world } = makeWorld();
    const p = world.player;
    for (let i = 0; i < 180; i++) world.step(STEP, { mx: 1, mz: 0, attack: false, dash: false });
    expect(world.lives).toBe(3);
    expect(p.state).toBe('active');
    expect(ringFrame(p.x, p.z).d).toBeCloseTo(RING.halfWidth, 2);
  });
});

describe('physics', () => {
  it('movement has inertia: speed ramps up instead of snapping', () => {
    const { world } = makeWorld();
    const p = world.player;
    const input = { mx: 0, mz: 1, attack: false, dash: false };
    world.step(STEP, input);
    expect(Math.hypot(p.mx, p.mz)).toBeGreaterThan(0);
    expect(Math.hypot(p.mx, p.mz)).toBeLessThan(p.speed * 0.5);
    for (let i = 0; i < 30; i++) world.step(STEP, input);
    expect(Math.hypot(p.mx, p.mz)).toBeGreaterThan(p.speed * 0.95);
  });

  it('holding "along the rim" circles the oval without drifting off', () => {
    // A level that never ends: the second pickle waits forever.
    const endless = { id: 1, flushGoal: 1, waves: [{ enemies: [{ kind: 'pickle' as const }, { kind: 'pickle' as const }], interval: 999 }] };
    const world = new World(endless, new EventBus<GameEvents>(), { rng: () => 0.5, noEvents: true });
    const p = world.player;
    let a = 0;
    let travelled = 0;
    let prevT = ringFrame(p.x, p.z).t;
    for (let i = 0; i < 60 * 15; i++) {
      // Like the game: the direction is rebuilt once per (30 fps) frame, so it is a step stale.
      if (i % 2 === 0) {
        const f = ringFrame(p.x, p.z);
        a = Math.atan2(f.nz, f.nx);
      }
      world.step(STEP, { mx: -Math.sin(a), mz: Math.cos(a), attack: false, dash: false, basisAngle: a });
      world.fighters = [p]; // no enemies to bump into
      const t = ringFrame(p.x, p.z).t;
      travelled += Math.abs(Math.atan2(Math.sin(t - prevT), Math.cos(t - prevT)));
      prevT = t;
    }
    expect(world.lives).toBe(3);
    expect(Math.abs(ringFrame(p.x, p.z).d)).toBeLessThan(0.1);
    // And it really went around: more than a full lap.
    expect(travelled).toBeGreaterThan(Math.PI * 2);
  });

  it('the curved rim rolls a standing fighter toward the nearer edge', () => {
    const { world } = makeWorld();
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    e.stun = 10;
    e.x = e.px = -(RING.A + 0.8);
    run(world, 0.5);
    expect(ringFrame(e.x, e.z).d).toBeGreaterThan(0.8);
  });

  it('a flying fighter passes momentum to the one it hits', () => {
    const { world } = makeWorld();
    const a = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    const b = world.spawnEnemy('banana', { angle: Math.PI - 0.12, instant: true });
    a.stun = b.stun = 10;
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const l = Math.hypot(dx, dz);
    a.vx = (dx / l) * 9;
    a.vz = (dz / l) * 9;
    let maxB = 0;
    for (let i = 0; i < 20; i++) {
      world.step(STEP, NO_INPUT);
      maxB = Math.max(maxB, Math.hypot(b.vx, b.vz));
    }
    expect(maxB).toBeGreaterThan(2);
  });

  it('enemies dropping from the sky land and shove neighbours', () => {
    const { bus, world } = makeWorld();
    let stomps = 0;
    bus.on('stomp', () => stomps++);
    const e = world.spawnEnemy('dumpling', { angle: 2, style: 'sky' });
    run(world, 1.2);
    expect(stomps).toBe(1);
    expect(e.state).toBe('active');
  });
});

describe('arena events', () => {
  it('auto-flush sucks enemies on the inner half into the bowl', () => {
    const { world } = makeWorld();
    const e = world.spawnEnemy('banana', { angle: Math.PI, instant: true });
    const q = ringPos(Math.PI, -0.6);
    e.x = e.px = q.x;
    e.z = e.pz = q.z;
    e.stun = 10;
    world.startEvent('autoFlush');
    run(world, 4);
    expect(world.flushes).toBe(1);
  });

  it('duck rain drops ducks that land', () => {
    const { bus, world } = makeWorld();
    let landed = 0;
    bus.on('duckLand', () => landed++);
    world.spawnEnemy('banana', { angle: 2, instant: true });
    world.startEvent('duckRain');
    run(world, 7);
    expect(landed).toBeGreaterThan(5);
    expect(world.ducks.length).toBe(0);
  });

  it('the giant brush sweeps everyone on the rim', () => {
    const { bus, world } = makeWorld();
    const hit = new Set<number>();
    bus.on('hit', (h) => {
      if (!h.attacker) hit.add(h.target.id);
    });
    const e = world.spawnEnemy('dumpling', { angle: 1.5, instant: true });
    e.stun = 10;
    world.startEvent('brush');
    run(world, 6);
    expect(hit.has(e.id)).toBe(true);
    expect(world.event).toBeNull();
  });

  it('during the disco enemies dance instead of attacking', () => {
    const { world } = makeWorld();
    const p = world.player;
    const e = world.spawnEnemy('crumb', { angle: 0.12, instant: true });
    world.startEvent('dance');
    for (let i = 0; i < 120; i++) {
      world.step(STEP, NO_INPUT);
      expect(e.windupT).toBe(0);
    }
    expect(p.wetness).toBe(0);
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
    const world = new World(getLevel(1), bus, { rng: () => 0.99, player: stats });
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

  it('levels mix every kind of enemy from the start and are deterministic', () => {
    const kinds = new Set<string>();
    for (let n = 1; n <= 3; n++) for (const w of getLevel(n).waves) for (const e of w.enemies) kinds.add(e.kind);
    expect(kinds.size).toBeGreaterThanOrEqual(6);
    expect(getLevel(4)).toEqual(getLevel(4));
    expect(getLevel(1).waves.length).toBeGreaterThanOrEqual(3);
    expect(getLevel(6).waves.at(-1)!.enemies.some((e) => e.giant)).toBe(true);
    expect(getLevel(40).waves.length).toBeLessThanOrEqual(6);
  });

  it('stars: win, no lives lost, flush goal', () => {
    const { world } = makeWorld();
    world.state = 'won';
    world.flushes = world.level.flushGoal;
    expect(world.stars).toBe(3);
    world.livesLost = 1;
    expect(world.stars).toBe(2);
  });
});

describe('player punches', () => {
  it('swings with no one around and chains jab, jab, shove', () => {
    const { world } = makeWorld();
    const p = world.player;
    const combos: number[] = [];
    for (let i = 0; i < 60; i++) {
      const before = p.attackT;
      world.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
      if (p.attackT > before) combos.push(p.combo);
    }
    expect(combos.slice(0, 4)).toEqual([0, 1, 2, 0]);
  });

  it('punching toward the edge never steps over the lip', () => {
    const { world } = makeWorld();
    const p = world.player;
    for (let i = 0; i < 300; i++) world.step(STEP, { mx: 1, mz: 0, attack: true, dash: false });
    expect(world.lives).toBe(3);
    expect(p.state).toBe('active');
  });

  it('a press during the cooldown is buffered and fires when it ends', () => {
    const { world } = makeWorld();
    const p = world.player;
    world.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
    expect(p.combo).toBe(0);
    for (let i = 0; i < 6; i++) world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false });
    expect(p.attackCd).toBeGreaterThan(0);
    world.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
    for (let i = 0; i < 20; i++) world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false });
    expect(p.combo).toBe(1);
  });

  it('attacking right after a dash is a ram: straight to the shove', () => {
    const { world } = makeWorld();
    const p = world.player;
    world.step(STEP, { mx: 0, mz: 0, attack: false, dash: true });
    world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false });
    world.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
    expect(p.combo).toBe(2);
  });
});

describe('paper plane', () => {
  it('flies forward, hits the enemy in front and goes on cooldown', () => {
    const { world } = makeWorld();
    const p = world.player;
    const e = world.spawnEnemy('banana', { instant: true });
    const fx = Math.cos(p.facing);
    const fz = Math.sin(p.facing);
    e.x = e.px = p.x + fx * 3;
    e.z = e.pz = p.z + fz * 3;
    e.state = 'active';
    world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false, ability: true });
    expect(world.planes.length).toBe(1);
    expect(p.abilityCd).toBeGreaterThan(0);
    // A second press during the cooldown does nothing.
    world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false, ability: true });
    expect(world.planes.length).toBe(1);
    for (let i = 0; i < 30; i++) world.step(STEP, NO_INPUT);
    expect(e.wetness).toBeGreaterThan(0);
    expect(world.planes.length).toBe(0);
  });

  it('disappears after its flight time when it hits nothing', () => {
    const { world } = makeWorld();
    for (const e of world.enemies()) e.state = 'spawning';
    world.step(STEP, { mx: 0, mz: 0, attack: false, dash: false, ability: true });
    for (let i = 0; i < 90; i++) world.step(STEP, NO_INPUT);
    expect(world.planes.length).toBe(0);
  });
});
