export type MuteReason = 'user' | 'pause' | 'ad' | 'platform' | 'platformPause';

/** Sound is on only while nobody asks for silence, so one reason ending never overrides another. */
export class MuteState {
  private readonly reasons = new Set<MuteReason>();

  constructor(private readonly apply: (muted: boolean) => void) {}

  set(reason: MuteReason, on: boolean): void {
    const was = this.muted;
    if (on) this.reasons.add(reason);
    else this.reasons.delete(reason);
    if (this.muted !== was) this.apply(this.muted);
  }

  get muted(): boolean {
    return this.reasons.size > 0;
  }
}
