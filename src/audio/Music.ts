import themeUrl from '../../assets/music/theme.mp3?url';

/**
 * Background music: one looping track, streamed (not decoded up front), so it doesn't weigh on the
 * initial load. Starts on the first user gesture (autoplay rules); muted together with the sound effects.
 */
export class Music {
  private el: HTMLAudioElement | null = null;
  private muted = false;
  private wanted = false;

  /** Call from a user gesture. */
  play(): void {
    this.wanted = true;
    if (!this.el) {
      this.el = new Audio(themeUrl);
      this.el.loop = true;
      this.el.preload = 'auto';
      this.el.volume = 0.45;
    }
    if (!this.muted) void this.el.play().catch(() => undefined);
  }

  /** Stop the theme (boss fights bring their own song); play() brings it back. */
  stop(): void {
    this.wanted = false;
    this.el?.pause();
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (!this.el) return;
    if (m) this.el.pause();
    else if (this.wanted) void this.el.play().catch(() => undefined);
  }
}
