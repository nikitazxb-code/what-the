import type { PlatformSDK } from './PlatformSDK';
import { PlaygamaPlatform, type Bridge } from './playgama';
import { WebPlatform } from './web';

/** The platform this build was made for (vite --mode playgama). */
export async function createPlatform(): Promise<PlatformSDK> {
  if (import.meta.env.MODE === 'playgama') {
    const bridge = (window as unknown as { bridge?: Bridge }).bridge;
    try {
      if (bridge) return await PlaygamaPlatform.init(bridge);
    } catch (e) {
      // Better a game without the SDK than a blank page.
      console.error(e);
    }
  }
  return new WebPlatform();
}
