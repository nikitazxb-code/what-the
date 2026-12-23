import { describe, expect, it } from 'vitest';
import { RING, ringPos } from '../src/arena/ring';
import { BOSS, BOSSES, bossDef, bossId } from '../src/config/bosses';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { BEAT, isGuarded, isHidden, setBossPhase, type BossPhase } from '../src/entities/bosses/shkibidon';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';

const version = (look: string) => BOSSES.findIndex((b) => b.look === look) + 1;

function fight(v: number) {
  const bus = new EventBus<GameEvents>();
  // Level 1 numbers, whatever the version: only the moves are tested here.
  const w = new World({ id: 1, flushGoal: 1, boss: v, waves: [{ enemies: [], interval: 1 }] }, bus, { rng: () => 0.5, noEvents: true, stage: 6 });
  const seen: string[] = [];
  for (const n of ['bossStage', 'bossSlam', 'soundWave', 'hatch', 'bossHaunt', 'bossBoo', 'spitLand', 'twinFlush', 'bossFlush', 'bossWobble'] as const) bus.on(n, () => seen.push(n));
  const run = (s: number) => {
    for (let i = 0; i < s * 60; i++) w.step(1 / 60, NO_INPUT);
  };
  run(3);
  const b = w.bosses[0];
  b.minionT = 999;
  /** Start a move with the hero `away` units along the rim from the boss. */
  const start = (phase: BossPhase, away: number) => {
    const to = ringPos(b.f.rt + away / RING.A, 0);
    w.player.x = w.player.px = to.x;
    w.player.z = w.player.pz = to.z;
    w.player.wetness = 0;
    w.step(1 / 60, NO_INPUT);
    b.spitsLeft = 3;
    b.hops = 1;
    setBossPhase(b, phase);
  };
  return { w, b, p: w.player, seen, run, start };
}

describe('who comes when', () => {
  it('ten different bosses, then familiar faces with new moves', () => {
    expect(new Set(BOSSES.map((b) => b.look)).size).toBe(10);
    expect(bossDef(10).look).toBe('emperor');
    for (let v = 11; v < 40; v++) {
      const d = bossDef(v);
      expect(bossId(v)).toBeGreaterThan(3);
      expect(bossDef(v)).toEqual(d);
      for (const s of d.stages) {
        expect(s.length).toBeGreaterThan(2);
        expect(new Set(s).size).toBe(s.length);
        if (d.twins) expect(s).not.toContain('laser');
      }
    }
  });
  it('everyone has a name', () => {
    for (let i = 2; i <= 10; i++) for (const d of [ru, en] as Record<string, unknown>[]) expect(d[`boss.name${i}`]).toBeTruthy();
  });
});

describe('every fight goes on and can be won', () => {
  it.each(Array.from({ length: 16 }, (_, i) => i + 1))('version %i', (v) => {
    const { w, run, seen } = fight(v);
    w.player.invuln = 1e6;
    // Two rounds of every attack: he stays on the rim and never gets stuck in one of them.
    const phases = new Set<string>();
    for (let i = 0; i < 40; i++) {
      run(1);
      for (const b of w.bosses) {
        phases.add(b.phase);
        expect(b.f.state).toBe('active');
        expect(Number.isFinite(b.f.x + b.f.z + b.f.hop)).toBe(true);
      }
    }
    expect(phases.size).toBeGreaterThan(2);
    for (let i = 0; i < 4000 && w.state === 'playing'; i++) {
      for (const b of w.bosses) {
        if (b.f.state !== 'active') continue;
        w.fighters.filter((f) => f.kind === 'speaker').forEach((s) => w.hit(w.player, s, 1, 1, { x: 1, z: 0 }));
        w.hit(w.player, b.f, 20, 6, { x: -b.f.rnx, z: -b.f.rnz });
      }
      w.step(1 / 60, NO_INPUT);
    }
    expect(w.state).toBe('won');
    expect(seen).toContain('bossFlush');
    expect(seen.filter((s) => s === 'bossStage')).toHaveLength(bossDef(v).stages.length - 1);
  });
});

describe('their moves', () => {
  it('Mama hatches potties, but not without end', () => {
    const { w, seen, run, start } = fight(version('mama'));
    for (let i = 0; i < 4; i++) {
      start('babies', 6);
      run(BEAT * 5);
    }
    expect(seen).toContain('hatch');
    expect(w.fighters.filter((f) => f.kind === 'potty').length).toBeLessThanOrEqual(BOSS.babies.max);
  });
  it('Giant lands where the hero stood: stay and get hit, walk away and be safe', () => {
    const stay = fight(version('giant'));
    stay.start('slam', 5);
    stay.run(2.2);
    expect(stay.seen).toContain('bossSlam');
    expect(stay.p.wetness).toBeGreaterThan(0);
    const go = fight(version('giant'));
    go.start('slam', 5);
    go.run(0.7);
    const to = ringPos(go.b.aimT + 2, 0);
    go.p.x = go.p.px = to.x;
    go.p.z = go.p.pz = to.z;
    go.run(1.5);
    expect(go.seen).toContain('bossSlam');
    expect(go.p.wetness).toBe(0);
  });
  it('Opera: untouchable and slowing while singing, open after', () => {
    const { w, b, p, run, start } = fight(version('opera'));
    start('aria', 8);
    run(BEAT * 2);
    const full = b.stability;
    w.hit(p, b.f, 20, 5, { x: 1, z: 0 });
    expect(b.stability).toBe(full);
    for (let i = 0; i < 30; i++) w.step(1 / 60, { ...NO_INPUT, mx: 1 });
    expect(Math.hypot(p.mx, p.mz)).toBeLessThan(p.speed * 0.7);
    run(BEAT * 7);
    expect(b.phase).toBe('rest');
    w.hit(p, b.f, 20, 5, { x: 1, z: 0 });
    expect(b.stability).toBeLessThan(full - 20);
  });
  it('Cyber is out of reach in the air and comes back down', () => {
    const { w, b, seen, run, start } = fight(version('cyber'));
    start('air', 6);
    run(BEAT * 4);
    expect(b.f.hop).toBeGreaterThan(2);
    expect(isGuarded(w, b)).toBe(true);
    run(BEAT * 6);
    expect(b.f.hop).toBe(0);
    expect(seen).toContain('spitLand');
    expect(seen).toContain('bossSlam');
    expect(isGuarded(w, b)).toBe(false);
  });
  it('Ghost hides while walking and says BOO next to the hero', () => {
    const { b, p, seen, run, start } = fight(version('ghost'));
    setBossPhase(b, 'chase');
    b.beat = 1;
    expect(isHidden(b)).toBe(false);
    b.phaseBeats = 1;
    expect(isHidden(b)).toBe(true);
    start('haunt', 9);
    run(0.1);
    expect(isHidden(b)).toBe(false);
    expect(Math.hypot(b.f.x - p.x, b.f.z - p.z)).toBeLessThan(BOSS.haunt.radius);
    run(BEAT * 3);
    expect(seen).toContain('bossBoo');
    expect(p.wetness).toBeGreaterThan(0);
  });
  it('twins: one flushed is not a win, the other gets angry and whole again', () => {
    const { w, seen, run } = fight(version('twins'));
    expect(w.bosses).toHaveLength(2);
    const [a, b] = w.bosses;
    b.stability = 5;
    for (let i = 0; i < 600 && !a.flushed; i++) {
      w.hit(w.player, a.f, 20, 6, { x: -a.f.rnx, z: -a.f.rnz });
      w.step(1 / 60, NO_INPUT);
    }
    expect(seen).toContain('twinFlush');
    expect(w.state).toBe('playing');
    expect(b.angry).toBe(true);
    expect(b.stability).toBe(b.maxStability);
    expect(w.boss).toBe(b);
    run(1);
    expect(w.fighters).toContain(b.f);
  });
  it('disco brings everybody down', () => {
    const { w, b, run, start } = fight(version('cyber'));
    start('air', 6);
    run(BEAT * 4);
    w.startEvent('dance');
    run(1);
    expect(b.f.hop).toBe(0);
    expect(b.phase).toBe('chase');
  });
});
