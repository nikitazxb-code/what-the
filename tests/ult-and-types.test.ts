import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/config/balance';
import { BOSS } from '../src/config/bosses';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World, type SimInput } from '../src/core/World';
import { attackOrder } from '../src/entities/bosses/shkibidon';
import { hasSpeakers, placeSpeakers } from '../src/entities/bosses/speakers';
import { getLevel, type LevelDef } from '../src/levels/levels';
import { levelType } from '../src/levels/levelTypes';
import { ENEMIES } from '../src/config/enemies';
import type { EnemyKind } from '../src/entities/fighter';

const STEP = 1 / 60;
const ULT: SimInput = { ...NO_INPUT, ult: true };

function make(def: Partial<LevelDef> = {}) {
  const bus = new EventBus<GameEvents>();
  const world = new World({ id: 1, flushGoal: 1, waves: [{ enemies: [], interval: 999 }], ...def }, bus, { rng: () => 0.5, noEvents: true, stage: 6 });
  return { bus, world };
}
const run = (w: World, s: number) => {
  for (let i = 0; i < s * 60; i++) w.step(STEP, NO_INPUT);
};

describe('ultimate', () => {
  it('does nothing until charged', () => {
    const { world } = make();
    world.step(STEP, ULT);
    expect(world.ultT).toBe(0);
  });

  it('charges from flushes and reports when ready', () => {
    const { bus, world } = make();
    let ready = 0;
    bus.on('ultReady', () => ready++);
    const need = Math.ceil(1 / BALANCE.ult.perFlush);
    for (let i = 0; i < need; i++) {
      expect(ready).toBe(0);
      const e = world.spawnEnemy('pickle', { angle: Math.PI, instant: true });
      world.step(STEP, NO_INPUT);
      e.vx = -e.rnx * 20;
      e.vz = -e.rnz * 20;
      run(world, 3);
    }
    expect(world.flushes).toBe(need);
    expect(ready).toBe(1);
    expect(world.ultCharge).toBe(1);
  });

  it.each(Object.keys(ENEMIES) as EnemyKind[])('drains a %s from the outer edge, even a giant, but not the hero', (kind) => {
    const { world } = make();
    world.ultCharge = 1;
    for (const giant of [false, true]) {
      const e = world.spawnEnemy({ kind, giant }, { angle: giant ? 2 : 4, instant: true });
      const k = BALANCE.ult.pull * 0.05;
      e.x += Math.cos(giant ? 2 : 4) * k;
      e.z += Math.sin(giant ? 2 : 4) * k;
    }
    world.step(STEP, ULT);
    run(world, 4);
    expect(world.flushes).toBe(2);
    expect(world.lives).toBe(BALANCE.player.lives);
    expect(world.player.state).toBe('active');
    // Drained enemies neither charge the next one nor plug the drain.
    expect(world.ultCharge).toBe(0);
    expect(world.plugT).toBe(0);
  });
});

describe('level types', () => {
  it('alternate with plain levels and never replace a boss', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(levelType)).toEqual([undefined, 'soapDay', undefined, 'king', undefined, undefined, 'night', undefined, 'flushOnly', undefined]);
  });

  it('only-flushes levels never spawn plugs', () => {
    for (let n = 9; n < 200; n += 10) {
      if (levelType(n) !== 'flushOnly') continue;
      for (const w of getLevel(n).waves) for (const e of w.enemies) expect(ENEMIES[e.kind].plugs).toBeFalsy();
    }
  });

  it('only flushes: an enemy knocked to the floor climbs back and pays nothing', () => {
    const { bus, world } = make({ type: 'flushOnly' });
    let back = 0;
    bus.on('climbBack', () => back++);
    const e = world.spawnEnemy('pickle', { angle: 2, instant: true });
    world.step(STEP, NO_INPUT);
    e.vx = e.rnx * 20;
    e.vz = e.rnz * 20;
    run(world, 3.5);
    expect(back).toBe(1);
    expect(e.state).toBe('active');
    expect(e.wetness).toBe(BALANCE.levelTypes.flushOnly.climbWetness);
    expect(world.knockouts).toBe(0);
    expect(world.coins).toBe(0);
  });

  it('king of the rim: enemies keep coming, surviving the clock wins', () => {
    const { bus, world } = make({ type: 'king', waves: [] });
    let win = 0;
    bus.on('win', () => win++);
    world.lives = 999;
    run(world, 10);
    expect(world.aliveEnemies()).toBeGreaterThan(2);
    expect(world.state).toBe('playing');
    run(world, BALANCE.levelTypes.king.duration - 5);
    expect(world.state).toBe('won');
    expect(win).toBe(1);
  });
});

describe('DJ Shkibidon (v3)', () => {
  function dj() {
    const m = make({ id: 15, boss: 3 });
    run(m.world, 3);
    return { ...m, boss: m.world.boss! };
  }

  it('sets up speakers as its first attack', () => {
    expect(attackOrder(3)[0]).toBe('speakers');
    expect(attackOrder(2)).not.toContain('speakers');
    const { world } = dj();
    run(world, 3);
    expect(world.fighters.filter((f) => f.kind === 'speaker').length).toBe(BOSS.speakers.count);
  });

  it('speakers protect its stability until broken', () => {
    const { world, boss } = dj();
    placeSpeakers(world, boss);
    run(world, 1.2);
    const before = boss.stability;
    world.hit(world.player, boss.f, 10, 5, { x: 1, z: 0 });
    expect(boss.stability).toBe(before);
    for (const s of world.fighters.filter((f) => f.kind === 'speaker')) {
      for (let i = 0; i < BOSS.speakers.hp; i++) world.hit(world.player, s, 10, 5, { x: 1, z: 0 });
    }
    expect(hasSpeakers(world)).toBe(false);
    world.hit(world.player, boss.f, 10, 5, { x: 1, z: 0 });
    expect(boss.stability).toBeLessThan(before);
  });

  it('sound waves soak whoever stands close, and only them', () => {
    const { bus, world, boss } = dj();
    placeSpeakers(world, boss);
    run(world, 1);
    const s = world.fighters.find((f) => f.kind === 'speaker')!;
    const near = world.spawnEnemy('pickle', { angle: 0, instant: true });
    const far = world.spawnEnemy('pickle', { angle: s.rt + Math.PI, instant: true });
    near.x = s.x + s.rnx * 0.9;
    near.z = s.z + s.rnz * 0.9;
    let waves = 0;
    bus.on('soundWave', () => waves++);
    for (let i = 0; i < 60 * 5 && waves === 0; i++) {
      near.invuln = far.invuln = 0;
      world.step(STEP, NO_INPUT);
    }
    expect(waves).toBeGreaterThan(0);
    expect(near.wetness).toBeGreaterThan(0);
    expect(far.wetness).toBe(0);
  });

  it('the ultimate smashes speakers and dents its stability', () => {
    const { world, boss } = dj();
    placeSpeakers(world, boss);
    run(world, 1);
    world.ultCharge = 1;
    const before = boss.stability;
    world.step(STEP, ULT);
    expect(hasSpeakers(world)).toBe(false);
    expect(boss.stability).toBeLessThanOrEqual(before - BALANCE.ult.bossDmg + 1);
    expect(boss.f.state).toBe('active');
  });
});
