import { AD_CONFIG, type AdPlatform } from '../config/adConfig';
import type { PlatformSDK } from '../platform/PlatformSDK';
import { AdService, type AdHooks } from './AdService';

/** Ads for this build. */
export function createAds(root: HTMLElement, sdk: PlatformSDK, hooks: AdHooks): AdService {
  const platform: AdPlatform = import.meta.env.MODE === 'playgama' ? 'playgama' : import.meta.env.DEV ? 'dev' : 'none';
  return new AdService(sdk.createAds(root), AD_CONFIG[platform], hooks);
}
