import { BOSS } from '../../config/bosses';
import { ringPos } from '../../arena/ring';
import { dirTo, distance } from '../../combat/combat';
import { createFighter, setState, type Fighter } from '../fighter';
import type { World } from '../../core/World';
import type { BossState } from './shkibidon';

/** DJ Shkibidon's loudspeakers: props that shield the boss and blast sound waves on the beat. */

const S = BOSS.speakers;

export function hasSpeakers(w: World): boolean {
  return w.fighters.some((f) => f.kind === 'speaker' && f.state !== 'gone');
}

/** Drop the speakers from the sky on both sides of the boss. */
export function placeSpeakers(w: World, b: BossState): void {
  for (let i = 0; i < S.count; i++) {
    const side = i % 2 ? 1 : -1;
    const to = ringPos(b.f.rt + side * S.spread * (1 + Math.floor(i / 2)), side * S.offset);
    const f = createFighter('speaker', 'speaker');
    f.x = f.px = to.x;
    f.z = f.pz = to.z;
    f.y = f.py = 18;
    f.facing = Math.atan2(to.z, to.x);
    f.spawn = { style: 'drop', fx: to.x, fy: 18, fz: to.z, tx: to.x, tz: to.z, dur: 0.7 + i * 0.15, peak: 0 };
    setState(f, 'spawning');
    w.fighters.push(f);
    w.bus.emit('spawn', { fighter: f });
  }
}

/** Beats until the next blast: 0 on the blast beat itself. */
export function beatsToBlast(beat: number): number {
  return (S.everyBeats - (beat % S.everyBeats)) % S.everyBeats;
}

/** Called on every beat of the song: blast when it's time. */
export function updateSpeakers(w: World, b: BossState): void {
  if (beatsToBlast(b.beat) !== 0 || w.event?.kind === 'dance') return;
  for (const s of [...w.fighters]) {
    // A speaker that has just landed skips its first blast, so the warning circle is always seen.
    if (!isLive(s)) continue;
    w.bus.emit('soundWave', { x: s.x, y: s.y, z: s.z });
    for (const o of w.fighters) {
      if (o.state !== 'active' || o.kind === 'boss' || o.kind === 'speaker') continue;
      if (distance(s, o) > S.radius) continue;
      w.hit(null, o, S.dmg, S.kb, dirTo(s, o));
    }
  }
}

/** Landed long enough ago for its warning circle to have been shown. */
export function isLive(s: Fighter): boolean {
  return s.kind === 'speaker' && s.state === 'active' && s.stateT >= (S.warnBeats * 60) / BOSS.bpm;
}

export function hitSpeaker(w: World, attacker: Fighter | null, s: Fighter, dir: { x: number; z: number }): void {
  // The DJ's own laser and ram don't wreck the gear.
  if (attacker?.kind === 'boss') return;
  s.hp--;
  s.hitFlash = 0.15;
  s.hurtT = s.hurtDur = 0.25;
  s.hurtX = dir.x;
  s.hurtZ = dir.z;
  w.bus.emit('hit', { attacker, target: s, strength: 5, crit: false });
  if (s.hp <= 0) breakSpeaker(w, s);
}

export function breakSpeakers(w: World): void {
  for (const f of w.fighters) if (f.kind === 'speaker' && f.state !== 'gone') breakSpeaker(w, f);
}

function breakSpeaker(w: World, s: Fighter): void {
  setState(s, 'gone');
  const left = w.fighters.filter((f) => f.kind === 'speaker' && f.state !== 'gone').length;
  w.bus.emit('speakerBroken', { fighter: s, left });
}
