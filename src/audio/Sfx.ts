/** Synthesised sound effects: no audio files, nothing to download. */
export class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private muted = false;

  /** Must be called from a user gesture. */
  init(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate;
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.5;
    if (this.ctx) {
      if (m) void this.ctx.suspend();
      else void this.ctx.resume();
    }
  }

  private tone(type: OscillatorType, f0: number, f1: number, dur: number, gain: number, delay = 0): void {
    const c = this.ctx;
    if (!c || !this.master) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private noise(dur: number, type: BiquadFilterType, f0: number, f1: number, gain: number, q = 1, delay = 0): void {
    const c = this.ctx;
    if (!c || !this.master || !this.noiseBuf) return;
    const t = c.currentTime + delay;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.02);
  }

  /**
   * Shkibidon's own song, one step per beat: kick, off-beat hat, a bouncy bass and a nasal "voice" line
   * (square wave with a pitch scoop). Original tune, written for this game.
   */
  bossBeat(beat: number, beatLen: number): void {
    const voice = [0, 0, 7, 5, 3, 3, 5, null, 0, 0, 7, 10, 8, 7, 5, null, 3, 3, 5, 7, 5, 3, 0, null, -2, 0, 3, 0, -2, -5, 0, null];
    const bass = [0, 0, 5, 5, 3, 3, -2, -2];
    const i = beat % voice.length;
    this.tone('sine', 150, 45, 0.18, 0.9);
    this.noise(0.05, 'highpass', 7000, 9000, 0.25, 1, beatLen / 2);
    const b = bass[Math.floor(beat / 2) % bass.length];
    this.tone('triangle', 110 * 2 ** (b / 12), 110 * 2 ** (b / 12), beatLen * 0.45, 0.35);
    const n = voice[i];
    if (n !== null) {
      const f = 330 * 2 ** (n / 12);
      this.tone('square', f * 0.85, f, beatLen * 0.18, 0.11);
      this.tone('square', f, f * 0.97, beatLen * 0.55, 0.09, beatLen * 0.18);
      if (i % 8 === 6) this.tone('square', f * 1.5, f * 1.2, beatLen * 0.4, 0.08, beatLen * 0.5);
    }
  }
  /** Big wind-up honk before the ram. */
  bossHonk(): void {
    this.tone('sawtooth', 180, 90, 0.5, 0.35);
    this.tone('square', 240, 120, 0.5, 0.15);
  }
  /** Laser charging whine and the blast. */
  laserCharge(): void {
    this.tone('sawtooth', 200, 1400, 1.4, 0.08);
  }
  laserFire(): void {
    this.tone('square', 1200, 300, 0.9, 0.16);
    this.noise(0.9, 'bandpass', 3000, 800, 0.35, 3);
  }
  spit(): void {
    this.tone('sine', 300, 900, 0.15, 0.3);
    this.noise(0.12, 'bandpass', 1500, 600, 0.3, 2);
  }

  slap(): void {
    this.noise(0.09, 'bandpass', 2400, 900, 1.0, 1.3);
    this.tone('sine', 200, 60, 0.09, 0.5);
  }
  /** Tearing a sheet off, then the plane whistling away. */
  paperThrow(): void {
    this.noise(0.08, 'highpass', 3000, 5000, 0.5, 2);
    this.tone('sine', 900, 1800, 0.25, 0.12, 0.05);
  }
  /** Plane crumpling against something. */
  crumple(): void {
    this.noise(0.12, 'bandpass', 4000, 1500, 0.4, 3);
  }
  /** Two-handed shove landing: a fat "whump" under the slap. */
  shove(): void {
    this.tone('sine', 140, 40, 0.22, 0.8);
    this.noise(0.16, 'lowpass', 1800, 300, 0.7);
    this.tone('triangle', 520, 180, 0.12, 0.25, 0.02);
  }
  swing(): void {
    this.noise(0.12, 'highpass', 900, 3500, 0.18);
  }
  dash(): void {
    this.noise(0.22, 'bandpass', 500, 2800, 0.45, 2);
  }
  pop(): void {
    this.tone('sine', 280, 900, 0.12, 0.35);
  }
  splash(): void {
    this.noise(0.45, 'lowpass', 2000, 250, 0.8);
    this.tone('sine', 600, 140, 0.15, 0.2);
  }
  flush(combo: number): void {
    this.noise(1.3, 'lowpass', 2600, 140, 0.9, 4);
    for (let i = 0; i < 6; i++) this.tone('sine', 220 + Math.random() * 220, 80, 0.12, 0.25, 0.12 * i);
    // A tiny opera singer celebrates every flush. Higher combo — higher note.
    const base = 440 * Math.pow(2, Math.min(combo - 1, 4) / 6);
    this.tone('triangle', base, base * 1.02, 0.9, 0.12, 0.1);
    this.tone('sine', base * 2, base * 2.03, 0.9, 0.05, 0.1);
  }
  /** Ultimate: the handle clanks, then the whole bowl roars. */
  ult(): void {
    this.tone('square', 300, 120, 0.12, 0.3);
    this.noise(2.2, 'lowpass', 300, 3200, 1, 3, 0.08);
    this.tone('sawtooth', 60, 240, 1.8, 0.2, 0.08);
  }
  ultReady(): void {
    [523, 784, 1046, 1568].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.2, i * 0.07));
  }
  soundWave(): void {
    this.tone('sine', 150, 38, 0.35, 0.9);
    this.tone('sawtooth', 220, 60, 0.2, 0.12);
  }
  clank(): void {
    this.tone('square', 1250, 1180, 0.1, 0.09);
    this.tone('triangle', 1870, 1800, 0.16, 0.12);
  }
  crash(): void {
    this.noise(0.5, 'highpass', 2500, 700, 0.55, 1);
    this.tone('sawtooth', 700, 60, 0.45, 0.2);
  }
  boing(): void {
    this.tone('sine', 180, 760, 0.28, 0.45);
    this.tone('square', 300, 900, 0.18, 0.06);
  }
  whistle(): void {
    this.tone('sine', 1500, 240, 0.75, 0.22);
  }
  thud(): void {
    this.tone('sine', 130, 40, 0.22, 0.7);
    this.noise(0.1, 'lowpass', 500, 100, 0.4);
  }
  squeak(): void {
    this.tone('sine', 900, 1400, 0.1, 0.25);
  }
  plop(): void {
    this.tone('sine', 520, 170, 0.1, 0.3);
  }
  /** Evolution: rising arpeggio and a held chord. */
  fanfare(): void {
    [392, 523, 659, 784].forEach((f, i) => this.tone('square', f, f, 0.14, 0.12, i * 0.1));
    for (const f of [523, 659, 784, 1046]) this.tone('triangle', f, f, 0.9, 0.12, 0.45);
  }
  win(): void {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => this.tone('square', f, f, 0.15, 0.12, i * 0.11));
  }
  lose(): void {
    [392, 330, 262, 196].forEach((f, i) => this.tone('triangle', f, f * 0.96, 0.32, 0.25, i * 0.26));
  }
  crit(): void {
    this.tone('square', 900, 1800, 0.12, 0.12);
    this.noise(0.15, 'bandpass', 3000, 1200, 0.5, 2);
  }
  fire(): void {
    this.noise(0.6, 'bandpass', 900, 2400, 0.35, 0.8);
    this.tone('sawtooth', 700, 1100, 0.3, 0.06);
  }
  upgrade(): void {
    [660, 880, 1320].forEach((f, i) => this.tone('square', f, f * 1.01, 0.1, 0.12, i * 0.06));
  }
  /** Arena event fanfare. */
  event(): void {
    [392, 523, 659, 784].forEach((f, i) => this.tone('square', f, f, 0.1, 0.1, i * 0.07));
    this.tone('sawtooth', 220, 880, 0.4, 0.06, 0.25);
  }
  quack(): void {
    this.tone('sawtooth', 520, 300, 0.14, 0.18);
    this.noise(0.12, 'bandpass', 1200, 700, 0.3, 3);
  }
  stars(n: number): void {
    for (let i = 0; i < n; i++) this.tone('triangle', 880 * Math.pow(1.26, i), 880 * Math.pow(1.26, i), 0.25, 0.2, 0.25 + i * 0.25);
  }
}
