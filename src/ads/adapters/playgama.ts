import type { Bridge } from '../../platform/playgama';
import type { AdAdapter, InterstitialPlacement, RewardedPlacement, RewardedResult } from '../AdService';

/** Give up if the ad has not opened by then. */
const LOAD_TIMEOUT = 15_000;
/** Some sites report "closed" before "rewarded": wait this long for the reward. */
const REWARD_GRACE = 700;

/** Turns the Bridge's ad state events into promises. */
export class PlaygamaAdAdapter implements AdAdapter {
  constructor(private readonly bridge: Bridge) {}

  get rewardedSupported(): boolean {
    return this.bridge.advertisement.isRewardedSupported;
  }

  showRewarded(placement: RewardedPlacement): Promise<RewardedResult> {
    const ads = this.bridge.advertisement;
    let earned = false;
    let closed = false;
    return this.watch<RewardedResult>(
      this.bridge.EVENT_NAME.REWARDED_STATE_CHANGED,
      () => ads.showRewarded(placement),
      'failed',
      (state, finish) => {
        if (state === 'rewarded') {
          earned = true;
          if (closed) finish('rewarded');
        } else if (state === 'closed') {
          closed = true;
          if (earned) finish('rewarded');
          else setTimeout(() => finish('skipped'), REWARD_GRACE);
        } else if (state === 'failed') finish(earned ? 'rewarded' : 'failed');
      },
    );
  }

  showInterstitial(placement: InterstitialPlacement): Promise<boolean> {
    const ads = this.bridge.advertisement;
    if (!ads.isInterstitialSupported) return Promise.resolve(false);
    return this.watch<boolean>(
      this.bridge.EVENT_NAME.INTERSTITIAL_STATE_CHANGED,
      () => ads.showInterstitial(placement),
      false,
      (state, finish) => {
        if (state === 'closed') finish(true);
        else if (state === 'failed') finish(false);
      },
    );
  }

  private watch<T>(event: string, show: () => void, onTimeout: T, onState: (state: string, finish: (r: T) => void) => void): Promise<T> {
    const ads = this.bridge.advertisement;
    return new Promise<T>((resolve, reject) => {
      const stop = () => {
        clearTimeout(timer);
        ads.off(event, listen);
      };
      const finish = (r: T) => {
        stop();
        resolve(r);
      };
      const listen = (state: string) => {
        if (state !== 'loading') clearTimeout(timer);
        onState(state, finish);
      };
      const timer = setTimeout(() => finish(onTimeout), LOAD_TIMEOUT);
      ads.on(event, listen);
      try {
        show();
      } catch (e) {
        stop();
        reject(e);
      }
    });
  }
}
