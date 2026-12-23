import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/config/balance';
import { ALL_SKINS } from '../src/config/skins';
import { migrate, newSave } from '../src/platform/save';
import { claimDaily, dailyGifts, dailyReady, dayNumber } from '../src/progression/daily';

describe('daily gifts', () => {
  it('the day changes at the local midnight', () => {
    const noon = Date.UTC(2026, 11, 23, 12);
    const d = dayNumber(noon, 0);
    expect(dayNumber(Date.UTC(2026, 11, 23, 23, 59), 0)).toBe(d);
    expect(dayNumber(Date.UTC(2026, 11, 24, 0, 0), 0)).toBe(d + 1);
    // Moscow (UTC+3, offset -180): midnight is 21:00 UTC.
    expect(dayNumber(Date.UTC(2026, 11, 23, 20, 59), -180)).toBe(d);
    expect(dayNumber(Date.UTC(2026, 11, 23, 21, 0), -180)).toBe(d + 1);
  });
  it('one a day; missed days burn nothing; a wrong clock does not lock it for long', () => {
    const s = newSave();
    expect(claimDaily(s, 100)).toBeTruthy();
    const coins = s.coins;
    expect(coins).toBeGreaterThan(0);
    expect(claimDaily(s, 100)).toBeNull();
    expect(claimDaily(s, 99)).toBeNull();
    expect(s).toMatchObject({ coins, dailyStep: 1, dailyDay: 100 });
    expect(dailyReady(s, 90)).toBe(true);
    expect(claimDaily(s, 130)).toMatchObject({ plungers: BALANCE.daily.gifts[1].plungers });
    expect(s.dailyStep).toBe(2);
  });
  it('a week ends with a new skin and starts over; what is shown is what is given', () => {
    const s = newSave();
    for (let day = 1; day <= 14; day++) {
      const g = dailyGifts(s)[s.dailyStep];
      const loot = claimDaily(s, day)!;
      expect(loot).toMatchObject({ coins: g.coins, plungers: g.plungers });
      expect(!!loot.skin).toBe(day % 7 === 0);
    }
    expect(new Set(s.skins).size).toBe(2);
    expect(s.dailyStep).toBe(0);
  });
  it('an ad doubles coins and plungers', () => {
    const s = newSave();
    const g = dailyGifts(s);
    expect(claimDaily(s, 1, 2)!.coins).toBe(g[0].coins * 2);
    expect(claimDaily(s, 2, 2)!.plungers).toBe(g[1].plungers * 2);
  });
  it('with every skin found day 7 is coins', () => {
    const s = { ...newSave(), skins: [...ALL_SKINS], dailyStep: 6 };
    expect(dailyGifts(s)[6]).toMatchObject({ skin: false });
    const loot = claimDaily(s, 1)!;
    expect(loot.skin).toBeUndefined();
    expect(loot.coins).toBeGreaterThan(0);
  });
  it('v4 saves start from the first gift; a broken step is repaired', () => {
    const { dailyDay: _d, dailyStep: _s, ...v4 } = newSave();
    expect(migrate({ ...v4, saveVersion: 4, plungers: 8 })).toMatchObject({ saveVersion: 6, dailyDay: 0, dailyStep: 0, plungers: 8 });
    expect(migrate({ ...newSave(), dailyDay: 50, dailyStep: 6 })).toMatchObject({ dailyDay: 50, dailyStep: 6 });
    expect(migrate({ ...newSave(), dailyStep: 99 }).dailyStep).toBeLessThan(7);
  });
});
