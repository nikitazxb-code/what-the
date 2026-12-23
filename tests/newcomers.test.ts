import { describe, expect, it } from 'vitest';
import { distance } from '../src/combat/combat';
import { BALANCE } from '../src/config/balance';
import { ENEMIES } from '../src/config/enemies';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import type { EnemyKind } from '../src/entities/fighter';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';
import { getLevel, newcomer, randomKind } from '../src/levels/levels';

const KINDS = Object.keys(ENEMIES) as EnemyKind[];
const NEW = KINDS.filter((k) => ENEMIES[k].from);

function make(kind: EnemyKind, angle: number) {
  const bus = new EventBus<GameEvents>();
  const w = new World(getLevel(1), bus, { rng: () => 0.5, noEvents: true, stage: 1 });
  const e = w.spawnEnemy(kind, { angle, instant: true });
  e.abilityCd = 0;
  const seen: string[] = [];
  for (const n of ['spit', 'spitLand', 'suck', 'jelly', 'teleport', 'prick', 'blast', 'split'] as const) bus.on(n, () => seen.push(n));
  const run = (s: number) => {
    for (let i = 0; i < s * 60; i++) w.step(1 / 60, NO_INPUT);
  };
  return { w, e, p: w.player, seen, run };
}

describe('newcomers join level by level', () => {
  it('nobody shows up before their level, and the debut really happens', () => {
    for (let n = 1; n <= 60; n++) {
      const kinds = getLevel(n).waves.flatMap((w) => w.enemies.map((e) => e.kind));
      for (const k of kinds) expect(ENEMIES[k].from ?? 1).toBeLessThanOrEqual(n);
      const fresh = newcomer(n);
      if (fresh) expect(getLevel(n).waves[0].enemies[0].kind).toBe(fresh);
    }
    for (let i = 0; i < 200; i++) expect(ENEMIES[randomKind(Math.random, 10)].from).toBeUndefined();
  });
  it('halves never come on their own, and every debut has its text', () => {
    for (let i = 0; i < 500; i++) expect(randomKind(Math.random, 60)).not.toBe('melonHalf');
    for (const k of NEW) for (const dict of [ru, en] as Record<string, unknown>[]) expect(dict[`debut.${k}`]).toBeTruthy();
  });
});

describe('newcomers and their tricks', () => {
  it('toaster lobs toast from afar', () => {
    const { seen, run, p } = make('toaster', 0.7);
    run(1.5);
    expect(seen).toContain('spitLand');
    expect(p.wetness).toBeGreaterThan(0);
  });
  it('vacuum pulls the hero closer along the rim, not over the edge', () => {
    const { w, e, p, seen, run } = make('vacuum', 0.6);
    const d = distance(e, p);
    run(0.6);
    expect(seen).toContain('suck');
    expect(distance(e, p)).toBeLessThan(d - 0.5);
    expect(w.lives).toBe(BALANCE.player.lives);
    expect(p.state).toBe('active');
  });
  it('jelly gives part of the hit back, but not to a plane thrown from afar', () => {
    const near = make('jelly', 0.15);
    near.w.hit(near.p, near.e, 10, 7, { x: 0, z: 1 });
    expect(near.p.vz).toBeLessThan(-0.5);
    const far = make('jelly', 1.5);
    far.w.hit(far.p, far.e, 10, 7, { x: 0, z: 1 });
    expect(far.p.vz).toBeCloseTo(0);
  });
  it('soap flies wherever it likes', () => {
    const { w, e, p } = make('soap', 0.15);
    w.hit(p, e, 10, 7, { x: 0, z: 1 });
    // rng 0.5 = half a turn: along -x, whatever the push was.
    expect(e.vx).toBeLessThan(-1);
    expect(Math.abs(e.vz)).toBeLessThan(0.01);
  });
  it('ninja appears next to the hero, on the rim', () => {
    const { e, p, seen, run } = make('ninja', 0.8);
    run(0.05);
    expect(seen).toContain('teleport');
    expect(distance(e, p)).toBeLessThan(2);
    expect(e.state).toBe('active');
  });
  it('cactus hugs', () => {
    const { p, seen, run } = make('cactus', 0.25);
    run(2);
    expect(seen).toContain('prick');
    expect(p.wetness).toBeGreaterThan(0);
  });
  it('microwave counts down even while it is being punched, then hits friends too', () => {
    const { w, e, seen, run } = make('microwave', 0.2);
    const friend = w.spawnEnemy('pickle', { angle: 0.4, instant: true });
    run(0.05);
    expect(e.ai.actT).toBeGreaterThan(0);
    e.stun = 0.5;
    run(BALANCE.blast.countdown);
    expect(seen).toContain('blast');
    expect(friend.wetness).toBeGreaterThan(0);
    expect(e.wetness).toBe(0);
  });
  it('watermelon falls apart into two halves once', () => {
    const { w, e, p, seen } = make('melon', 0.3);
    const before = w.aliveEnemies();
    w.hit(p, e, BALANCE.split.wetness, 1, { x: 0, z: 1 });
    expect(w.aliveEnemies()).toBe(before + 1);
    w.step(1 / 60, NO_INPUT);
    expect(w.fighters.filter((f) => f.kind === 'melonHalf')).toHaveLength(2);
    expect(w.fighters).not.toContain(e);
    expect(seen.filter((s) => s === 'split')).toHaveLength(1);
  });
});
