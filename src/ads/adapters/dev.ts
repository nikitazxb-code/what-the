import { t } from '../../i18n';
import { rich } from '../../ui/icons';
import type { AdAdapter } from '../AdService';

const SECONDS = 2;

/** Fake ads for local development: an overlay with a countdown; the X closes it early (no reward). */
export class DevAdAdapter implements AdAdapter {
  readonly rewardedSupported = true;

  constructor(private readonly root: HTMLElement) {}

  async showRewarded() {
    return (await this.play()) ? ('rewarded' as const) : ('skipped' as const);
  }

  async showInterstitial() {
    await this.play();
    return true;
  }

  /** Resolves to true if watched to the end. */
  private play(): Promise<boolean> {
    return new Promise((resolve) => {
      const el = document.createElement('div');
      el.className = 'dev-ad';
      el.innerHTML = `<button class="dev-ad-close" aria-label="close">X</button><div>${rich(t('ad.dev'))}</div><b>${SECONDS}</b>`;
      this.root.append(el);
      let left = SECONDS;
      const close = (watched: boolean) => {
        clearInterval(timer);
        el.remove();
        resolve(watched);
      };
      const timer = setInterval(() => {
        left--;
        el.querySelector('b')!.textContent = String(left);
        if (left <= 0) close(true);
      }, 1000);
      el.querySelector('button')!.addEventListener('click', () => close(false));
    });
  }
}
