import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PlaygamaAdAdapter } from '../src/ads/adapters/playgama';
import { AdService } from '../src/ads/AdService';
import { MuteState } from '../src/audio/MuteState';
import { AD_CONFIG } from '../src/config/adConfig';
import { PlaygamaPlatform, type Bridge } from '../src/platform/playgama';
import { newSave, parseSave } from '../src/platform/save';

function fakeBridge() {
  const subs = new Map<string, Set<(s: never) => void>>();
  const on = (e: string, cb: (s: never) => void) => void (subs.get(e) ?? subs.set(e, new Set()).get(e)!).add(cb);
  const store: Record<string, string> = {};
  const bridge = {
    initialize: async () => undefined,
    EVENT_NAME: { INTERSTITIAL_STATE_CHANGED: 'i', REWARDED_STATE_CHANGED: 'r', AUDIO_STATE_CHANGED: 'a', PAUSE_STATE_CHANGED: 'p' },
    platform: { language: 'ru', isAudioEnabled: true as boolean, isPaused: false, sendMessage: vi.fn(async () => undefined), on },
    // The real one parses JSON by itself.
    storage: { get: async (k: string) => (k in store ? JSON.parse(store[k]) : null), set: async (k: string, v: string) => void (store[k] = v) },
    advertisement: {
      isInterstitialSupported: true as boolean,
      isRewardedSupported: true as boolean,
      showInterstitial: vi.fn(),
      showRewarded: vi.fn(),
      on,
      off: (e: string, cb: (s: never) => void) => void subs.get(e)?.delete(cb),
    },
  } satisfies Bridge;
  const emit = (e: string, ...states: unknown[]) => states.forEach((s) => [...(subs.get(e) ?? [])].forEach((cb) => cb(s as never)));
  return { bridge, emit, listeners: (e: string) => subs.get(e)?.size ?? 0 };
}

describe('Playgama ads', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  const rewarded = async (...states: string[]) => {
    const f = fakeBridge();
    const p = new PlaygamaAdAdapter(f.bridge).showRewarded('revive');
    expect(f.bridge.advertisement.showRewarded).toHaveBeenCalledWith('revive');
    f.emit('r', ...states);
    await vi.advanceTimersByTimeAsync(20_000);
    const r = await p;
    expect(f.listeners('r')).toBe(0);
    return r;
  };

  it('pays only for a watched ad, in whichever order the site reports it', async () => {
    expect(await rewarded('loading', 'opened', 'rewarded', 'closed')).toBe('rewarded');
    expect(await rewarded('loading', 'opened', 'closed', 'rewarded')).toBe('rewarded');
    expect(await rewarded('loading', 'opened', 'closed')).toBe('skipped');
    expect(await rewarded('loading', 'failed')).toBe('failed');
  });

  it('gives up on an ad that never opens', async () => {
    expect(await rewarded('loading')).toBe('failed');
  });

  it('keeps waiting while a long ad is open', async () => {
    const f = fakeBridge();
    let done = false;
    void new PlaygamaAdAdapter(f.bridge).showRewarded('statUp').then(() => (done = true));
    f.emit('r', 'loading', 'opened');
    await vi.advanceTimersByTimeAsync(60_000);
    expect(done).toBe(false);
    f.emit('r', 'rewarded', 'closed');
    await vi.advanceTimersByTimeAsync(0);
    expect(done).toBe(true);
  });

  it('interstitial: closed = shown, failed = not; not even asked where unsupported', async () => {
    const f = fakeBridge();
    const a = new PlaygamaAdAdapter(f.bridge);
    const shown = a.showInterstitial('nextLevel');
    f.emit('i', 'opened', 'closed');
    expect(await shown).toBe(true);
    const failed = a.showInterstitial('nextLevel');
    f.emit('i', 'failed');
    expect(await failed).toBe(false);
    f.bridge.advertisement.isInterstitialSupported = false;
    expect(await a.showInterstitial('toMenu')).toBe(false);
    expect(f.bridge.advertisement.showInterstitial).toHaveBeenCalledTimes(2);
  });

  it('hides rewarded buttons where the site has none, but still shows interstitials', async () => {
    const f = fakeBridge();
    f.bridge.advertisement.isRewardedSupported = false;
    const ads = new AdService(new PlaygamaAdAdapter(f.bridge), AD_CONFIG.playgama, { onStart() {}, onEnd() {} }, () => 0);
    expect(ads.available).toBe(false);
    ads.levelFinished();
    const p = ads.interstitial('nextLevel');
    expect(f.bridge.advertisement.showInterstitial).toHaveBeenCalled();
    f.emit('i', 'closed');
    await p;
  });
});

describe('Playgama platform', () => {
  it('keeps the save in the Bridge storage', async () => {
    const p = await PlaygamaPlatform.init(fakeBridge().bridge);
    expect(parseSave(await p.load())).toEqual(newSave());
    const s = { ...newSave(), coins: 77, muted: true };
    p.save(JSON.stringify(s));
    expect(parseSave(await p.load())).toEqual(s);
  });

  it('reports sound and pause: the state now, then changes', async () => {
    const f = fakeBridge();
    f.bridge.platform.isAudioEnabled = false;
    const p = await PlaygamaPlatform.init(f.bridge);
    const seen: unknown[] = [];
    p.onAudio((on) => seen.push(on));
    p.onPause((on) => seen.push(on));
    f.emit('a', true);
    f.emit('p', true);
    expect(seen).toEqual([false, false, true, true]);
  });
});

describe('save and sound', () => {
  it('reads text and parsed saves, survives broken ones', () => {
    expect(parseSave('{"saveVersion":3,"coins":5}').coins).toBe(5);
    expect(parseSave({ saveVersion: 3, coins: 5 }).coins).toBe(5);
    expect(parseSave('{oops')).toEqual(newSave());
  });

  it('an ad ending does not turn on the sound the player turned off', () => {
    const log: boolean[] = [];
    const m = new MuteState((on) => log.push(on));
    m.set('user', true);
    m.set('ad', true);
    m.set('ad', false);
    expect(m.muted).toBe(true);
    m.set('user', false);
    expect(log).toEqual([true, false]);
  });
});
