import type { AdAdapter } from '../ads/AdService';
import { PlaygamaAdAdapter } from '../ads/adapters/playgama';
import type { LevelEvent, PlatformSDK } from './PlatformSDK';

const KEY = 'save';

/** The part of the Playgama Bridge we use (window.bridge, loaded from index.html before the game). */
export interface Bridge {
  initialize(): Promise<unknown>;
  EVENT_NAME: Record<'INTERSTITIAL_STATE_CHANGED' | 'REWARDED_STATE_CHANGED' | 'AUDIO_STATE_CHANGED' | 'PAUSE_STATE_CHANGED', string>;
  platform: {
    language: string;
    isAudioEnabled: boolean;
    isPaused: boolean;
    sendMessage(message: string, options?: Record<string, unknown>): Promise<unknown>;
    on(event: string, cb: (state: boolean) => void): void;
  };
  storage: {
    get(key: string): Promise<unknown>;
    set(key: string, value: string): Promise<void>;
  };
  advertisement: {
    isInterstitialSupported: boolean;
    isRewardedSupported: boolean;
    showInterstitial(placement?: string): void;
    showRewarded(placement?: string): void;
    on(event: string, cb: (state: string) => void): void;
    off(event: string, cb: (state: string) => void): void;
  };
}

/** Playgama Bridge: one SDK for many game sites. Create it with init(). */
export class PlaygamaPlatform implements PlatformSDK {
  readonly escPauses = false;

  constructor(private readonly bridge: Bridge) {}

  /** Nothing of the Bridge may be used before this is done. */
  static async init(bridge: Bridge): Promise<PlaygamaPlatform> {
    await bridge.initialize();
    return new PlaygamaPlatform(bridge);
  }

  get language(): string {
    return this.bridge.platform.language;
  }

  async load(): Promise<unknown> {
    try {
      return await this.bridge.storage.get(KEY);
    } catch {
      return null;
    }
  }

  save(json: string): void {
    this.bridge.storage.set(KEY, json).catch(() => undefined);
  }

  gameReady(): void {
    this.send('game_ready');
  }

  levelEvent(e: LevelEvent, level: number): void {
    this.send(e, { level: String(level) });
  }

  onAudio(cb: (enabled: boolean) => void): void {
    cb(this.bridge.platform.isAudioEnabled);
    this.bridge.platform.on(this.bridge.EVENT_NAME.AUDIO_STATE_CHANGED, cb);
  }

  onPause(cb: (paused: boolean) => void): void {
    cb(this.bridge.platform.isPaused);
    this.bridge.platform.on(this.bridge.EVENT_NAME.PAUSE_STATE_CHANGED, cb);
  }

  createAds(): AdAdapter {
    return new PlaygamaAdAdapter(this.bridge);
  }

  private send(message: string, options?: Record<string, unknown>): void {
    this.bridge.platform.sendMessage(message, options).catch(() => undefined);
  }
}
