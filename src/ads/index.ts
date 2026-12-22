import { AD_CONFIG, type AdPlatform } from '../config/adConfig';
import { AdService, type AdHooks } from './AdService';
import { DevAdAdapter } from './adapters/dev';

/** Ads for this build. Real SDK adapters plug in here. */
export function createAds(root: HTMLElement, hooks: AdHooks): AdService {
  const platform: AdPlatform = import.meta.env.DEV ? 'dev' : 'none';
  const adapter = import.meta.env.DEV ? new DevAdAdapter(root) : null;
  return new AdService(adapter, AD_CONFIG[platform], hooks);
}
