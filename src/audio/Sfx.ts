import spriteUrl from '../../assets/sfx/sfx.mp3?url';
import sprite from '../../assets/sfx/sfx.json';
import { loadBuffer, type AudioEngine } from './AudioEngine';

type Clip = keyof typeof sprite.clips;

const VOLUME = 0.6;
/** The same sound twice within this time is one sound. */
const REPEAT_GAP = 0.04;

/** Sound effects: clips of one mp3 (made by scripts/make-sounds.py). */
export class Sfx {
  private buffer: AudioBuffer | null = null;
  private out: AudioNode | null = null;
  /** mp3 decoders may add silence in front: seconds every clip is late by. */
  private shift = 0;
  private readonly lastAt = new Map<Clip, number>();

  constructor(private readonly engine: AudioEngine) {
    engine.ready((c) => {
      const gain = c.createGain();
      gain.gain.value = VOLUME;
      // Ten slaps at once must not crackle.
      const limiter = c.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 8;
      gain.connect(limiter).connect(c.destination);
      this.out = gain;
    });
    void loadBuffer(engine, spriteUrl).then((b) => {
      this.buffer = b;
      if (b) this.shift = findMark(b) - sprite.mark;
    });
  }

  /** vary: random pitch change, so repeated sounds don't feel like a machine gun. */
  private play(name: Clip, { vary = 0, rate = 1, volume = 1, delay = 0 } = {}): void {
    const c = this.engine.ctx;
    // Asleep (muted): sounds started now would all burst out on waking.
    if (!c || c.state !== 'running' || !this.buffer || !this.out) return;
    const at = c.currentTime + delay;
    if (Math.abs(at - (this.lastAt.get(name) ?? -1)) < REPEAT_GAP) return;
    this.lastAt.set(name, at);
    const [start, length] = sprite.clips[name];
    const s = c.createBufferSource();
    s.buffer = this.buffer;
    s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * vary);
    let to = this.out;
    if (volume !== 1) {
      const g = c.createGain();
      g.gain.value = volume;
      g.connect(this.out);
      to = g;
    }
    s.connect(to);
    s.start(at, start + this.shift, length);
  }

  /** One clip per beat, so the song never drifts from the attacks. */
  bossBeat(beat: number): void {
    this.play(`beat${beat % 32}` as Clip);
  }
  slap(): void {
    this.play(`slap${1 + Math.floor(Math.random() * 3)}` as Clip, { vary: 0.08 });
  }
  /** A tiny opera singer celebrates every flush. Higher combo, higher note. */
  flush(combo: number): void {
    this.play(`flush${Math.max(1, Math.min(5, combo))}` as Clip);
  }
  stars(n: number): void {
    for (let i = 0; i < n; i++) this.play('star', { rate: 2 ** ((i * 4) / 12), delay: 0.25 + i * 0.25 });
  }
  bossHonk = () => this.play('bossHonk');
  laserCharge = () => this.play('laserCharge');
  laserFire = () => this.play('laserFire');
  spit = () => this.play('spit', { vary: 0.1 });
  paperThrow = () => this.play('paperThrow', { vary: 0.06 });
  crumple = () => this.play('crumple', { vary: 0.1 });
  shove = () => this.play('shove', { vary: 0.05 });
  swing = () => this.play('swing', { vary: 0.15 });
  dash = () => this.play('dash', { vary: 0.08 });
  pop = () => this.play('pop', { vary: 0.15 });
  splash = () => this.play('splash', { vary: 0.1 });
  ult = () => this.play('ult');
  ultReady = () => this.play('ultReady');
  soundWave = () => this.play('soundWave');
  clank = () => this.play('clank', { vary: 0.05 });
  crash = () => this.play('crash');
  boing = () => this.play('boing', { vary: 0.12 });
  whistle = () => this.play('whistle', { vary: 0.08 });
  thud = () => this.play('thud', { vary: 0.1 });
  squeak = () => this.play('squeak', { vary: 0.1 });
  plop = () => this.play('plop', { vary: 0.12 });
  fanfare = () => this.play('fanfare');
  win = () => this.play('win');
  lose = () => this.play('lose');
  crit = () => this.play('crit', { vary: 0.03 });
  fire = () => this.play('fire', { vary: 0.08 });
  upgrade = () => this.play('upgrade');
  event = () => this.play('event');
  quack = () => this.play('quack', { vary: 0.12 });
  click = () => this.play('click');
  toast = () => this.play('toast', { vary: 0.06 });
  crunch = () => this.play('crunch', { vary: 0.1 });
  suck = () => this.play('suck', { vary: 0.04 });
  jelly = () => this.play('jelly', { vary: 0.12 });
  poof = () => this.play('poof', { vary: 0.08 });
  prick = () => this.play('prick', { vary: 0.08 });
  countdown = () => this.play('countdown');
  boom = () => this.play('boom', { vary: 0.05 });
  rocket = () => this.play('rocket', { vary: 0.08 });
  slam = () => this.play('slam', { vary: 0.05 });
  aria = () => this.play('aria');
  boo = () => this.play('boo', { vary: 0.05 });
  baby = () => this.play('baby', { vary: 0.15 });
  stage = () => this.play('stage');
  foil = () => this.play('foil', { vary: 0.1 });
  foilTear = () => this.play('foilTear', { vary: 0.05 });
  ghost = () => this.play('ghost', { vary: 0.08 });
  fuse = () => this.play('fuse', { vary: 0.04 });
  kiss = () => this.play('kiss', { vary: 0.1 });
  chestShake = () => this.play('chestShake', { vary: 0.05 });
  chestOpen = () => this.play('chestOpen');
  splat = () => this.play('splat', { vary: 0.08 });
}

/** When the click at the very start of the file is really heard. */
function findMark(b: AudioBuffer): number {
  const d = b.getChannelData(0);
  const end = Math.min(d.length, b.sampleRate * 0.2);
  for (let i = 0; i < end; i++) if (Math.abs(d[i]) > 0.3) return i / b.sampleRate;
  return sprite.mark;
}
