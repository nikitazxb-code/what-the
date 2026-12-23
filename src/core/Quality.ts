import { QUALITY } from '../config/quality';

/**
 * Watches the frame rate during play and lowers the resolution step by step while it is too slow.
 * If that does not help (the processor is the slow part), it goes back to the sharp picture for good.
 */
export class Quality {
  private level = 0;
  private time = 0;
  private frames = 0;
  private startFps = 0;
  private locked = false;
  /** The first window after a change or a level start is full of loading hiccups. */
  private skip = true;

  get scale(): number {
    return QUALITY.scales[this.level];
  }

  /** A new level: do not judge by its loading time. */
  restart(): void {
    this.time = this.frames = 0;
    this.skip = true;
  }

  /** dt: real time since the last frame. Returns true when the scale has changed. */
  frame(dt: number): boolean {
    // A hidden tab or a full stop says nothing about speed.
    if (this.locked || dt > 0.5) return false;
    this.time += dt;
    this.frames++;
    if (this.time < QUALITY.window) return false;
    const fps = this.frames / this.time;
    const skip = this.skip;
    this.time = this.frames = 0;
    this.skip = false;
    if (skip) return false;
    const last = this.level === QUALITY.scales.length - 1;
    if (last) {
      this.locked = true;
      if (fps >= this.startFps * QUALITY.minGain) return false;
      this.level = 0;
      return true;
    }
    if (fps >= QUALITY.minFps) return false;
    if (this.level === 0) this.startFps = fps;
    this.level++;
    this.skip = true;
    return true;
  }
}
