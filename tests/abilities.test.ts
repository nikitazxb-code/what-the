import { describe, expect, it } from 'vitest';
import { ringPos } from '../src/arena/ring';
import { BOSS } from '../src/config/bosses';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { onBeam, setBossPhase } from '../src/entities/bosses/shkibidon';
import { bossDef } from '../src/config/bosses';
import { stageHas } from '../src/entities/player/stages';

const STEP = 1 / 60;
const quiet = (boss?: number) => ({ id: boss ? boss * 5 : 1, flushGoal: 1, boss, waves: [{ enemies: [], interval: 999 }] });

describe('whip (stage 6)', () => {
  it('opens at stage 6, and the 3rd hit lashes enemies behind the hero too', () => {
    expect(stageHas(5, 'whip')).toBe(false);
    expect(stageHas(6, 'whip')).toBe(true);
    const bus = new EventBus<GameEvents>();
    const w = new World(quiet(), bus, { rng: () => 0.5, noEvents: true, stage: 6 });
    const p = w.player;
    const behind = w.spawnEnemy('pickle', { angle: 0, instant: true });
    behind.x = p.x - Math.cos(p.facing) * 1.6;
    behind.z = p.z - Math.sin(p.facing) * 1.6;
    let whips = 0;
    bus.on('swing', (e) => {
      if (e.whip) whips++;
    });
    for (let i = 0; i < 90 && whips === 0; i++) w.step(STEP, { mx: 0, mz: 0, attack: true, dash: false });
    expect(whips).toBe(1);
    expect(behind.wetness).toBeGreaterThan(0);
  });
});

describe('softness aura (stage 7)', () => {
  it('swallows one hit, then regrows', () => {
    const bus = new EventBus<GameEvents>();
    const w = new World(quiet(), bus, { rng: () => 0.5, noEvents: true, stage: 7 });
    w.step(STEP, NO_INPUT);
    expect(w.shieldUp).toBe(true);
    w.hit(null, w.player, 20, 8, { x: 1, z: 0 });
    expect(w.player.wetness).toBe(0);
    expect(w.shieldUp).toBe(false);
    w.player.invuln = 0;
    w.hit(null, w.player, 20, 8, { x: 1, z: 0 });
    expect(w.player.wetness).toBeGreaterThan(0);
  });
  it('is not there before stage 7', () => {
    const w = new World(quiet(), new EventBus<GameEvents>(), { rng: () => 0.5, noEvents: true, stage: 6 });
    w.step(STEP, NO_INPUT);
    expect(w.shieldUp).toBe(false);
  });
});

describe('Shkibidon v2 laser', () => {
  it('only v2+ uses the laser', () => {
    expect(bossDef(1).stages[0]).not.toContain('laser');
    expect(bossDef(2).stages[0]).toContain('laser');
  });

  it('charges, then hits whoever stands on the beam', () => {
    const bus = new EventBus<GameEvents>();
    const w = new World(quiet(2), bus, { rng: () => 0.5, noEvents: true, stage: 6 });
    for (let i = 0; i < 180; i++) w.step(STEP, NO_INPUT);
    const b = w.boss!;
    const p = w.player;
    // Put the player a few steps along the rim and aim straight at them.
    const q = ringPos(b.f.rt + 0.5, 0);
    p.x = q.x;
    p.z = q.z;
    const l = Math.hypot(p.x - b.f.x, p.z - b.f.z);
    b.laserX = (p.x - b.f.x) / l;
    b.laserZ = (p.z - b.f.z) / l;
    b.laserOn = false;
    b.rammed.clear();
    setBossPhase(b, 'laser');
    expect(onBeam(b.f, b, p)).toBe(true);
    const fired: boolean[] = [];
    bus.on('bossLaser', (e) => fired.push(e.firing));
    // Hold still for the charge: no damage yet.
    for (let i = 0; i < (BOSS.laser.windupBeats - 1.2) * (60 / BOSS.bpm) * 60; i++) w.step(STEP, NO_INPUT);
    expect(p.wetness).toBe(0);
    for (let i = 0; i < 2.5 * (60 / BOSS.bpm) * 60; i++) w.step(STEP, NO_INPUT);
    expect(fired).toContain(true);
    expect(p.wetness).toBeGreaterThan(0);
  });
});
