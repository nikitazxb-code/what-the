import themeUrl from '../../assets/music/theme.mp3?url';
import { loadBuffer, type AudioEngine } from './AudioEngine';
import { LOOP, loopPosition } from './loop';

const VOLUME = 0.45;
const FADE = 0.4;

/** The theme: starts once, then goes round and round without a gap. Boss fights bring their own song. */
export class Music {
  private buffer: AudioBuffer | null = null;
  private gain: GainNode | null = null;
  private src: AudioBufferSourceNode | null = null;
  private wanted = false;
  /** Seconds played in all, and when the current stretch began. */
  private played = 0;
  private since = 0;

  constructor(private readonly engine: AudioEngine) {
    void loadBuffer(engine, themeUrl).then((b) => {
      this.buffer = b;
      this.start();
    });
  }

  /** Goes on from where it stopped; does nothing if it is already playing. */
  play(): void {
    this.wanted = true;
    this.start();
  }

  stop(): void {
    this.wanted = false;
    const c = this.engine.ctx;
    if (!c || !this.src || !this.gain) return;
    this.played += c.currentTime - this.since;
    this.gain.gain.setTargetAtTime(0, c.currentTime, FADE / 4);
    this.src.stop(c.currentTime + FADE);
    this.src = null;
  }

  private start(): void {
    const c = this.engine.ctx;
    if (!c || !this.buffer || !this.wanted || this.src) return;
    this.gain = c.createGain();
    this.gain.gain.setValueAtTime(0, c.currentTime);
    this.gain.gain.linearRampToValueAtTime(VOLUME, c.currentTime + (this.played ? FADE : 0.02));
    this.gain.connect(c.destination);
    const s = c.createBufferSource();
    s.buffer = this.buffer;
    s.loop = true;
    s.loopStart = LOOP.start;
    s.loopEnd = LOOP.end;
    s.connect(this.gain);
    s.start(0, loopPosition(this.played));
    this.src = s;
    this.since = c.currentTime;
  }
}
