import { describe, expect, it } from 'vitest';
import { STAGES, addXp, levelXp, stageForLevel, stageHas, xpToNext } from '../src/entities/player/stages';
import { migrate, newSave } from '../src/platform/save';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { World } from '../src/core/World';
import { getLevel } from '../src/levels/levels';

describe('hero stages', () => {
  it('follow the design doc levels', () => {
    expect(stageForLevel(1).n).toBe(1);
    expect(stageForLevel(2).n).toBe(1);
    expect(stageForLevel(3).n).toBe(2);
    expect(stageForLevel(14).n).toBe(4);
    expect(stageForLevel(15).n).toBe(5);
    expect(stageForLevel(999).n).toBe(STAGES.length);
    // Every evolution looks different.
    expect(new Set(STAGES.map((s) => s.model)).size).toBe(STAGES.length);
  });

  it('open skills in order: dash, shove, plane', () => {
    expect(stageHas(1, 'dash')).toBe(false);
    expect(stageHas(2, 'dash')).toBe(true);
    expect(stageHas(2, 'shove')).toBe(false);
    expect(stageHas(3, 'shove')).toBe(true);
    expect(stageHas(4, 'plane')).toBe(false);
    expect(stageHas(5, 'plane')).toBe(true);
  });

  it('a stage-1 hero only jabs: no dash, no plane, no shove', () => {
    const w = new World(getLevel(1), new EventBus<GameEvents>(), { rng: () => 0.5, noEvents: true, stage: 1 });
    const p = w.player;
    const STEP = 1 / 60;
    w.step(STEP, { mx: 0, mz: 0, attack: false, dash: true, ability: true });
    expect(p.dashT).toBe(0);
    expect(w.planes.length).toBe(0);
    const combos: number[] = [];
    for (let i = 0; i < 90; i++) {
      const before = p.attackT;
      w.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
      if (p.attackT > before) combos.push(p.combo);
    }
    expect(combos.slice(0, 4)).toEqual([0, 1, 0, 1]);
  });

  it('a bigger stage is a bigger, heavier hero', () => {
    const bus = new EventBus<GameEvents>();
    const small = new World(getLevel(1), bus, { noEvents: true, stage: 1 }).player;
    const big = new World(getLevel(1), bus, { noEvents: true, stage: 5 }).player;
    expect(big.scale).toBeGreaterThan(small.scale);
    expect(big.mass).toBeGreaterThan(small.mass);
    expect(big.radius).toBeGreaterThan(small.radius);
  });
});

describe('hero XP', () => {
  it('levels up and carries the rest over', () => {
    const r = addXp(1, 0, xpToNext(1) + xpToNext(2) + 7);
    expect(r).toEqual({ level: 3, xp: 7 });
  });
  it('a win is worth more than a loss', () => {
    expect(levelXp(5, 1, true, 3)).toBeGreaterThan(levelXp(5, 1, false, 3));
  });
  it('the first three levels are about enough for the dash (stage 2)', () => {
    const lvl1 = levelXp(8, 2, true, 1);
    const lvl2 = levelXp(10, 3, true, 2);
    const lvl3 = levelXp(12, 3, true, 3);
    expect(addXp(1, 0, lvl1 + lvl2).level).toBeLessThan(3);
    expect(addXp(1, 0, lvl1 + lvl2 + lvl3).level).toBeGreaterThanOrEqual(3);
  });
});

describe('save migrations', () => {
  it('migrates a v1 save: hero level starts at the highest level reached', () => {
    const v1 = { saveVersion: 1, coins: 50, level: 7, maxLevel: 8, stats: {}, stars: { 1: 3 } };
    const s = migrate(v1);
    expect(s.saveVersion).toBe(4);
    expect(s.heroLevel).toBe(8);
    expect(s.xp).toBe(0);
    expect(s.coins).toBe(50);
  });
  it('migrates a v2 save: progress stays, ad limits start clean', () => {
    const { adUps: _a, heroUpAt: _h, ...rest } = newSave();
    const s = migrate({ ...rest, saveVersion: 2, coins: 9, heroLevel: 4, level: 6, maxLevel: 6 });
    expect(s).toMatchObject({ saveVersion: 4, coins: 9, heroLevel: 4, level: 6, adUps: {}, heroUpAt: 0 });
  });
  it('keeps hero progress', () => {
    const s = { ...newSave(), heroLevel: 4, xp: 33 };
    expect(migrate(JSON.parse(JSON.stringify(s)))).toMatchObject({ heroLevel: 4, xp: 33 });
  });
});
