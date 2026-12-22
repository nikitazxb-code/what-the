import { describe, expect, it } from 'vitest';
import { RING, ringPos } from '../src/arena/ring';
import { BOSS } from '../src/config/bosses';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { getLevel, levelReward } from '../src/levels/levels';

const STEP = 1 / 60;
const run = (w: World, s: number) => {
  for (let i = 0; i < s * 60; i++) w.step(STEP, NO_INPUT);
};

function bossWorld() {
  const bus = new EventBus<GameEvents>();
  const level = { id: 5, flushGoal: 1, boss: 1, waves: [{ enemies: [], interval: 1 }] };
  // Stage 6: everything but the softness bubble, which would swallow the spits.
  const world = new World(level, bus, { rng: () => 0.5, noEvents: true, stage: 6 });
  run(world, 3); // boss jumps out of the bowl
  return { bus, world, boss: world.boss! };
}

describe('boss levels', () => {
  it('every 5th level is a boss level with a bigger reward', () => {
    expect(getLevel(5).boss).toBe(1);
    expect(getLevel(10).boss).toBe(2);
    expect(getLevel(4).boss).toBeUndefined();
    expect(levelReward(5)).toBeGreaterThan(levelReward(6) * 2);
  });
});

describe('Shkibidon', () => {
  it('rises from the bowl onto the rim', () => {
    const { boss } = bossWorld();
    expect(boss.f.state).toBe('active');
    expect(Math.abs(boss.f.rd)).toBeLessThan(RING.halfWidth + 0.01);
  });

  it('cannot be shoved off while stable', () => {
    const { world, boss } = bossWorld();
    boss.f.vx = -boss.f.rnx * 20;
    boss.f.vz = -boss.f.rnz * 20;
    run(world, 1);
    expect(boss.f.state).toBe('active');
  });

  it('hits drain stability, then it wobbles and a shove into the bowl wins the level', () => {
    const { bus, world, boss } = bossWorld();
    const got: string[] = [];
    bus.on('bossWobble', () => got.push('wobble'));
    bus.on('bossFlush', () => got.push('flush'));
    bus.on('win', () => got.push('win'));
    const f = boss.f;
    const inward = { x: -f.rnx, z: -f.rnz };
    for (let i = 0; i < 30 && boss.phase !== 'wobble'; i++) world.hit(world.player, f, 10, 5, inward);
    expect(got).toEqual(['wobble']);
    for (let i = 0; i < 3; i++) world.hit(world.player, f, 10, 9, inward);
    run(world, 4);
    expect(got).toEqual(['wobble', 'flush', 'win']);
    expect(world.flushes).toBe(1);
  });

  it('climbs back if knocked to the floor', () => {
    const { bus, world, boss } = bossWorld();
    let back = 0;
    bus.on('bossBack', () => back++);
    const f = boss.f;
    while (boss.phase !== 'wobble') world.hit(world.player, f, 20, 5, { x: f.rnx, z: f.rnz });
    for (let i = 0; i < 3; i++) world.hit(world.player, f, 10, 9, { x: f.rnx, z: f.rnz });
    run(world, 5);
    expect(back).toBe(1);
    expect(f.state).toBe('active');
    expect(boss.stability).toBeGreaterThan(0);
    expect(world.state).toBe('playing');
  });

  it('spits water blobs that land and soak the player', () => {
    const { world, boss } = bossWorld();
    const p = world.player;
    const q = ringPos(boss.f.rt + 0.6, 0);
    p.x = q.x;
    p.z = q.z;
    world.spitAt(boss.f, p);
    run(world, BOSS.spit.flightTime + 0.2);
    expect(world.spits.length).toBe(0);
    expect(p.wetness).toBeGreaterThan(0);
  });
});
