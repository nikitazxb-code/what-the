import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/config/balance';
import { FEATS } from '../src/config/feats';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';
import { migrate, newSave } from '../src/platform/save';
import { anyFeatReady, bestFeat, countFeat, featList, featSteps, featValue, takeFeat } from '../src/progression/feats';

const flush = FEATS.find((f) => f.id === 'flush')!;

describe('achievements', () => {
  it('each has growing goals and a name in both languages', () => {
    expect(new Set(FEATS.map((f) => f.id)).size).toBe(FEATS.length);
    for (const { id, goals } of FEATS) {
      expect(goals[0]).toBeGreaterThan(0);
      expect(goals[1]).toBeGreaterThan(goals[0]);
      expect(goals[2]).toBeGreaterThan(goals[1]);
      for (const d of [ru, en] as Record<string, unknown>[]) {
        expect(d[`feat.${id}`]).toBeTruthy();
        expect(d[`feat.${id}.what`]).toBeTruthy();
      }
    }
    expect(BALANCE.feats.rewards).toHaveLength(3);
  });
  it('nothing to take in a new game', () => {
    expect(anyFeatReady(newSave())).toBe(false);
    for (const f of FEATS) expect(takeFeat(newSave(), f.id)).toBeNull();
  });
  it('pays every step once, in order', () => {
    const s = newSave();
    countFeat(s, 'flush', flush.goals[1]);
    expect(featSteps(s, flush)).toBe(2);
    expect(featList(s)[0]).toMatchObject({ ready: true, taken: 0, goal: flush.goals[0] });
    expect(takeFeat(s, 'flush')!.plungers).toBe(BALANCE.feats.rewards[0].plungers);
    expect(takeFeat(s, 'flush')!.plungers).toBe(BALANCE.feats.rewards[1].plungers);
    expect(takeFeat(s, 'flush')).toBeNull();
    expect(anyFeatReady(s)).toBe(false);
    expect(s.coins).toBeGreaterThan(0);
    countFeat(s, 'flush', flush.goals[2]);
    expect(takeFeat(s, 'flush')).toBeTruthy();
    expect(takeFeat(s, 'flush')).toBeNull();
    expect(featList(s).at(-1)!.def.id).toBe('flush');
  });
  it('best counters keep the best; levels, stars and skins come from the save', () => {
    const s = { ...newSave(), maxLevel: 12, stars: { 1: 3, 2: 2 }, skins: ['bucket' as const] };
    bestFeat(s, 'combo', 4);
    bestFeat(s, 'combo', 2);
    expect(featValue(s, 'combo')).toBe(4);
    expect(featValue(s, 'level')).toBe(12);
    expect(featValue(s, 'stars')).toBe(5);
    expect(featValue(s, 'skins')).toBe(1);
  });
  it('old saves know their bosses; new ones survive a reload, nonsense does not', () => {
    const { feats: _f, featsTaken: _t, ...v5 } = newSave();
    expect(migrate({ ...v5, saveVersion: 5, maxLevel: 12 })).toMatchObject({ saveVersion: 6, feats: { boss: 2 }, featsTaken: {} });
    const s = { ...newSave(), maxLevel: 12, feats: { flush: 40 }, featsTaken: { flush: 1 } };
    expect(migrate(JSON.parse(JSON.stringify(s)))).toMatchObject({ feats: { flush: 40 }, featsTaken: { flush: 1 } });
    expect(migrate({ ...s, feats: { flush: 'x', hack: 5 }, featsTaken: { flush: 99 } })).toMatchObject({ feats: { flush: 0 }, featsTaken: { flush: 3 } });
  });
});
