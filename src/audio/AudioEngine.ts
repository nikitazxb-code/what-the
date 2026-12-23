/** The one AudioContext of the game. Music and effects each get a volume bus. */
export class AudioEngine {
  ctx: AudioContext | null = null;
  private muted = false;
  private readonly onReady: ((ctx: AudioContext) => void)[] = [];

  /** Must be called from a user gesture; later calls only wake a sleeping context up. */
  init(): void {
    if (!this.ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      for (const cb of this.onReady) cb(this.ctx);
    }
    this.apply();
  }

  /** Runs once the context exists. */
  ready(cb: (ctx: AudioContext) => void): void {
    if (this.ctx) cb(this.ctx);
    else this.onReady.push(cb);
  }

  /** Freezes everything, music position included. */
  setMuted(m: boolean): void {
    this.muted = m;
    this.apply();
  }

  private apply(): void {
    const c = this.ctx;
    if (!c) return;
    (this.muted ? c.suspend() : c.resume()).catch(() => undefined);
  }
}

/** Fetch now, decode when there is a context. Resolves to null if the sound can't be had: the game goes on silently. */
export async function loadBuffer(engine: AudioEngine, url: string): Promise<AudioBuffer | null> {
  try {
    const data = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      return r.arrayBuffer();
    });
    const ctx = await new Promise<AudioContext>((res) => engine.ready(res));
    return await ctx.decodeAudioData(await data);
  } catch (e) {
    console.warn('sound', e);
    return null;
  }
}
