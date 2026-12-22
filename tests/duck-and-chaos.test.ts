import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/config/balance';
import { EventBus } from '../src/core/EventBus';
import type { ChaosRule, GameEvents } from '../src/core/events';
import { NO_INPUT, World, type SimInput } from '../src/core/World';
import { setRule } from '../src/levels/chaos';
import type { LevelDef } from '../src/levels/levels';
import { levelType } from '../src/levels/levelTypes';

const STEP = 1 / 60;

function make(def: Partial<LevelDef>) {
  const bus = new EventBus<GameEvents>();
  const world = new World({ id: 1, flushGoal: 1, waves: [{ enemies: [], interval: 999 }, { enemies: [{ kind: 'pickle' }], interval: 999 }], ...def }, bus, { rng: () => 0.5, noEvents: true });
  return { bus, world };
}
const run = (w: World, s: number, input: SimInput = NO_INPUT) => {
  for (let i = 0; i < s * 60; i++) w.step(STEP, input);
};

describe('guard the duck', () => {
  it('shows up on levels 12 and 14 together with chaos', () => {
    expect(levelType(12)).toBe('guardDuck');
    expect(levelType(14)).toBe('chaos');
  });

  it('losing the duck on either side loses the level and pays nothing', () => {
    for (const s of [1, -1]) {
      const { bus, world } = make({ type: 'guardDuck' });
      let lost = 0;
      let lose = 0;
      bus.on('duckLost', () => lost++);
      bus.on('lose', () => lose++);
      const d = world.duckling!;
      world.step(STEP, NO_INPUT);
      d.vx = d.rnx * 20 * s;
      d.vz = d.rnz * 20 * s;
      run(world, 4);
      expect([lost, lose, world.state]).toEqual([1, 1, 'lost']);
      expect([world.coins, world.knockouts, world.flushes]).toEqual([0, 0, 0]);
      expect(world.lives).toBe(BALANCE.player.lives);
    }
  });

  it('is hurt by enemies, never by the hero, the arena or the ultimate', () => {
    const { world } = make({ type: 'guardDuck' });
    const d = world.duckling!;
    world.hit(world.player, d, 10, 7, { x: 1, z: 0 });
    world.hit(null, d, 10, 7, { x: 1, z: 0 });
    expect(d.wetness).toBe(0);
    world.ultCharge = 1;
    run(world, 3, { ...NO_INPUT, ult: true });
    world.startEvent('autoFlush');
    run(world, 4);
    expect(d.state).toBe('active');
    const e = world.spawnEnemy('banana', { angle: 2, instant: true });
    world.hit(e, d, 10, 5, { x: 1, z: 0 });
    expect(d.wetness).toBeGreaterThan(0);
  });

  it('enemies go for the duck, but turn on a hero who stands in the way', () => {
    const { world } = make({ type: 'guardDuck' });
    const e = world.spawnEnemy('banana', { angle: 3, instant: true });
    expect(world.targetOf(e)).toBe(world.duckling);
    world.player.x = e.x + 1;
    world.player.z = e.z;
    expect(world.targetOf(e)).toBe(world.player);
  });

  it('does not count as an enemy', () => {
    const { world } = make({ type: 'guardDuck' });
    expect(world.aliveEnemies()).toBe(0);
  });
});

describe('chaos', () => {
  it('starts on its own and never repeats a rule back to back', () => {
    const { bus, world } = make({ type: 'chaos' });
    const seen: ChaosRule[] = [];
    bus.on('chaosRule', ({ rule }) => seen.push(rule));
    world.spawnEnemy('pickle', { angle: 3, instant: true });
    world.lives = 999;
    run(world, BALANCE.levelTypes.chaos.first + BALANCE.levelTypes.chaos.every * 3 + 0.5);
    expect(seen.length).toBe(4);
    for (let i = 1; i < seen.length; i++) expect(seen[i]).not.toBe(seen[i - 1]);
  });

  it('size rules are taken back when the next one starts', () => {
    const { world } = make({ type: 'chaos' });
    const e = world.spawnEnemy('dumpling', { angle: 3, instant: true });
    const stats = (f: typeof e) => [f.scale, f.radius, f.mass, f.power];
    const hero = stats(world.player);
    const foe = stats(e);
    setRule(world, 'giantHero');
    expect(world.player.scale).toBeGreaterThan(hero[0]);
    setRule(world, 'tinyFoes');
    expect(e.scale).toBeLessThan(foe[0]);
    const late = world.spawnEnemy('dumpling', { angle: 2, instant: true });
    expect(late.scale).toBeCloseTo(e.scale);
    setRule(world, 'lowGravity');
    stats(world.player).forEach((v, i) => expect(v).toBeCloseTo(hero[i]));
    for (const f of [e, late]) stats(f).forEach((v, i) => expect(v).toBeCloseTo(foe[i]));
  });

  it('turns everyone, newcomers included, into bananas in place', () => {
    const { world } = make({ type: 'chaos' });
    const e = world.spawnEnemy({ kind: 'plug', giant: true }, { angle: 3, instant: true });
    e.wetness = 40;
    const x = e.x;
    setRule(world, 'bananas');
    expect([e.kind, e.wetness, e.x, e.giant]).toEqual(['banana', 40, x, true]);
    expect(world.spawnEnemy('sock').kind).toBe('banana');
    expect(world.player.kind).toBe('player');
  });

  it('gravity up: the same hit throws higher', () => {
    const peak = (rule: ChaosRule | null) => {
      const { world } = make({ type: 'chaos' });
      if (rule) setRule(world, rule);
      const p = world.player;
      p.vy = 5;
      let top = 0;
      for (let i = 0; i < 60; i++) {
        world.step(STEP, NO_INPUT);
        top = Math.max(top, p.hop);
      }
      return top;
    };
    expect(peak('lowGravity')).toBeGreaterThan(peak(null) * 2);
  });
});
