import { describe, expect, it, vi } from 'vitest';
import { AdService, type AdAdapter } from '../src/ads/AdService';
import { AD_CONFIG } from '../src/config/adConfig';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { World } from '../src/core/World';
import { getLevel } from '../src/levels/levels';

const L = AD_CONFIG.dev.interstitial;

function setup(over: Partial<AdAdapter> = {}, config = AD_CONFIG.dev) {
  const log: string[] = [];
  let time = 0;
  const adapter = {
    rewardedSupported: over.rewardedSupported ?? true,
    showRewarded: vi.fn(over.showRewarded ?? (async () => 'rewarded' as const)),
    showInterstitial: vi.fn(over.showInterstitial ?? (async () => true)),
  };
  const ads = new AdService(adapter, config, { onStart: () => log.push('start'), onEnd: () => log.push('end') }, () => time);
  return { ads, adapter, log, wait: (s: number) => (time += s), levels: (n: number) => { for (let i = 0; i < n; i++) ads.levelFinished(); } };
}

describe('AdService rewarded', () => {
  it('pauses the game around the ad and passes the result on', async () => {
    const s = setup();
    expect(await s.ads.rewarded('levelReward')).toBe('rewarded');
    expect(s.log).toEqual(['start', 'end']);
    expect(await setup({ showRewarded: async () => 'skipped' }).ads.rewarded('revive')).toBe('skipped');
  });

  it('a crashing SDK gives no reward and still unpauses', async () => {
    const s = setup({ showRewarded: () => Promise.reject(new Error('sdk')) });
    expect(await s.ads.rewarded('statUp')).toBe('failed');
    expect(s.log).toEqual(['start', 'end']);
  });

  it('a second tap while an ad is on does not start (or pay) another', async () => {
    const s = setup();
    const [a, b] = await Promise.all([s.ads.rewarded('levelReward'), s.ads.rewarded('levelReward')]);
    expect([a, b]).toEqual(['rewarded', 'failed']);
    expect(s.adapter.showRewarded).toHaveBeenCalledTimes(1);
  });

  it('is off without an adapter and on platforms that forbid ads', async () => {
    const none = new AdService(null, AD_CONFIG.dev, { onStart() {}, onEnd() {} });
    expect(none.available).toBe(false);
    const yt = setup({}, AD_CONFIG.youtube);
    expect(yt.ads.available).toBe(false);
    expect(await yt.ads.rewarded('levelReward')).toBe('failed');
    expect(yt.adapter.showRewarded).not.toHaveBeenCalled();
  });
});

describe('AdService interstitial', () => {
  it('needs both the cooldown and enough finished levels', async () => {
    const s = setup();
    s.levels(L.everyLevels);
    await s.ads.interstitial('nextLevel');
    expect(s.adapter.showInterstitial).not.toHaveBeenCalled();
    s.wait(L.cooldown);
    await s.ads.interstitial('nextLevel');
    expect(s.adapter.showInterstitial).toHaveBeenCalledTimes(1);
    s.wait(L.cooldown);
    s.levels(L.everyLevels - 1);
    await s.ads.interstitial('nextLevel');
    expect(s.adapter.showInterstitial).toHaveBeenCalledTimes(1);
  });

  it('a watched rewarded ad postpones it', async () => {
    const s = setup();
    s.wait(L.cooldown);
    s.levels(L.everyLevels);
    await s.ads.rewarded('levelReward');
    await s.ads.interstitial('toMenu');
    expect(s.adapter.showInterstitial).not.toHaveBeenCalled();
  });

  it('a failed one does not use up the limit', async () => {
    const s = setup({ showInterstitial: async () => false });
    s.wait(L.cooldown);
    s.levels(L.everyLevels);
    await s.ads.interstitial('nextLevel');
    await s.ads.interstitial('nextLevel');
    expect(s.adapter.showInterstitial).toHaveBeenCalledTimes(2);
  });
});

describe('revive', () => {
  const STEP = 1 / 60;
  const idle = { mx: 0, mz: 0, attack: false, dash: false };
  const run = (w: World, until: () => boolean) => {
    for (let i = 0; i < 1200 && !until(); i++) w.step(STEP, idle);
    expect(until()).toBe(true);
  };
  function lostWorld() {
    const bus = new EventBus<GameEvents>();
    let loses = 0;
    bus.on('lose', () => loses++);
    const w = new World(getLevel(1), bus, { rng: () => 0.5, noEvents: true });
    w.lives = 1;
    const out = () => {
      const p = w.player;
      p.x *= 1.4;
      p.z *= 1.4;
      p.hop = 1;
    };
    run(w, () => w.player.state === 'active');
    return { w, out, loses: () => loses };
  }

  it('brings the hero back dry with one life, and the level can be lost again', () => {
    const { w, out, loses } = lostWorld();
    expect(w.canRevive).toBe(false);
    out();
    run(w, () => loses() === 1);
    expect(w.canRevive).toBe(true);
    w.revive();
    expect(w.lives).toBe(1);
    expect(w.canRevive).toBe(false);
    run(w, () => w.player.state === 'active');
    expect(w.state).toBe('playing');
    expect(w.player.wetness).toBe(0);
    expect(w.player.invuln).toBeGreaterThan(0);
    out();
    run(w, () => loses() === 2);
  });

  it('does nothing while playing', () => {
    const { w } = lostWorld();
    w.revive();
    expect(w.player.state).toBe('active');
  });
});
