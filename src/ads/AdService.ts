import type { AdConfig } from '../config/adConfig';

export type RewardedPlacement = 'levelReward' | 'revive' | 'statUp' | 'heroUp' | 'chest' | 'daily';
export type InterstitialPlacement = 'nextLevel' | 'toMenu';
/** Only 'rewarded' pays out. */
export type RewardedResult = 'rewarded' | 'skipped' | 'failed';

/** One ad SDK. Promises settle when the ad is closed (or could not be shown). */
export interface AdAdapter {
  readonly rewardedSupported: boolean;
  showRewarded(placement: RewardedPlacement): Promise<RewardedResult>;
  /** Resolves to true if an ad was really shown. */
  showInterstitial(placement: InterstitialPlacement): Promise<boolean>;
}

export interface AdHooks {
  /** Pause the game and mute the sound. */
  onStart(): void;
  onEnd(): void;
}

/** The only way to show ads. Knows the limits; the adapter knows the SDK. */
export class AdService {
  private busy = false;
  private lastAdAt: number;
  private levelsSinceAd = 0;

  constructor(
    private readonly adapter: AdAdapter | null,
    readonly config: AdConfig,
    private readonly hooks: AdHooks,
    private readonly now: () => number = () => performance.now() / 1000,
  ) {
    this.lastAdAt = this.now();
  }

  /** False: hide every ad button. */
  get available(): boolean {
    return this.config.enabled && !!this.adapter?.rewardedSupported;
  }

  levelFinished(): void {
    this.levelsSinceAd++;
  }

  /** Call only from a button that says it plays an ad. */
  async rewarded(placement: RewardedPlacement): Promise<RewardedResult> {
    const a = this.adapter;
    if (!a || !this.available || this.busy) return 'failed';
    const r = await this.run<RewardedResult>(() => a.showRewarded(placement), 'failed');
    // A watched ad also postpones the next interstitial.
    if (r === 'rewarded') this.adShown();
    return r;
  }

  /** Call in natural pauses only; shows nothing unless the limits allow it. Never throws. */
  async interstitial(placement: InterstitialPlacement): Promise<void> {
    const a = this.adapter;
    const L = this.config.interstitial;
    if (!a || !this.config.enabled || this.busy) return;
    if (this.levelsSinceAd < L.everyLevels || this.now() - this.lastAdAt < L.cooldown) return;
    if (await this.run(() => a.showInterstitial(placement), false)) this.adShown();
  }

  private adShown(): void {
    this.lastAdAt = this.now();
    this.levelsSinceAd = 0;
  }

  private async run<T>(show: () => Promise<T>, onError: T): Promise<T> {
    this.busy = true;
    this.hooks.onStart();
    try {
      return await show();
    } catch {
      return onError;
    } finally {
      this.busy = false;
      this.hooks.onEnd();
    }
  }
}
