import type { AdAdapter } from '../ads/AdService';
import { DevAdAdapter } from '../ads/adapters/dev';
import type { PlatformSDK } from './PlatformSDK';

const KEY = 'roll-of-fury-save';

/** Plain web page: browser storage and language; fake ads in development only. */
export class WebPlatform implements PlatformSDK {
  readonly escPauses = true;

  get language(): string {
    return navigator.language || 'en';
  }

  async load(): Promise<unknown> {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  }

  save(json: string): void {
    try {
      localStorage.setItem(KEY, json);
    } catch {
      // Storage may be blocked (private mode, iframe policies): the game still works for this session.
    }
  }

  gameReady(): void {}
  levelEvent(): void {}
  onAudio(): void {}
  onPause(): void {}

  createAds(root: HTMLElement): AdAdapter | null {
    return import.meta.env.DEV ? new DevAdAdapter(root) : null;
  }
}
