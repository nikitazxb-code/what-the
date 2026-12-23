import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { ringPos } from '../src/arena/ring';
import { distance } from '../src/combat/combat';
import { ELITE, ELITES, eliteFits, newElite, randomElite, type EliteKind } from '../src/config/elites';
import { ENEMIES } from '../src/config/enemies';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import { isFaded } from '../src/entities/enemies/elites';
import type { EnemyKind } from '../src/entities/fighter';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';
import { setRule } from '../src/levels/chaos';
import { getLevel } from '../src/levels/levels';
import * as chars from '../src/render/characters';
import { dressModel } from '../src/render/eliteLook';
import { RigPool } from '../src/render/rigs';

const KINDS = Object.keys(ELITES) as EliteKind[];

function make(elite: EliteKind | undefined, angle: number, kind: EnemyKind = 'dumpling') {
  const bus = new EventBus<GameEvents>();
  const w = new World(getLevel(1), bus, { rng: () => 0.5, noEvents: true, stage: 1 });
  const e = w.spawnEnemy({ kind, elite }, { angle, instant: true });
  const seen: string[] = [];
  for (const n of ['hit', 'foil', 'ghost', 'fuse', 'eliteBlast', 'double', 'hug', 'windup', 'knockout', 'flush'] as const) bus.on(n, () => seen.push(n));
  const run = (s: number) => {
    for (let i = 0; i < s * 60; i++) w.step(1 / 60, NO_INPUT);
  };
  return { w, e, p: w.player, seen, run };
}

describe('elites join level by level', () => {
  it('nobody before their level; the debut leads every wave', () => {
    for (let n = 1; n <= 70; n++) {
      const all = getLevel(n).waves.flatMap((w) => w.enemies);
      for (const s of all) {
        if (!s.elite) continue;
        expect(ELITES[s.elite].from).toBeLessThanOrEqual(n);
        expect(eliteFits(s.elite, s.kind)).toBe(true);
        expect(s.giant).toBeFalsy();
      }
      const twist = newElite(n);
      if (twist) for (const w of getLevel(n).waves) expect(w.enemies[0].elite).toBe(twist);
    }
  });
  it('King of the Rim starts with the debut', () => {
    const w = new World(getLevel(ELITES.skates.from), new EventBus<GameEvents>(), { rng: () => 0.5, noEvents: true });
    expect(w.level.type).toBe('king');
    w.step(1 / 60, NO_INPUT);
    expect(w.fighters[1].elite).toBe('skates');
  });
  it('every debut has a level with waves, a text and no other newcomer', () => {
    for (const k of KINDS) {
      const l = getLevel(ELITES[k].from);
      expect(l.waves.length > 1 || l.first?.elite === k).toBe(true);
      expect(l.boss).toBeUndefined();
      expect(Object.values(ENEMIES).some((d) => d.from === ELITES[k].from)).toBe(false);
      for (const d of [ru, en] as Record<string, unknown>[]) expect(d[`elite.${k}`]).toBeTruthy();
    }
  });
  it('most enemies stay ordinary', () => {
    let n = 0;
    for (let i = 0; i < 4000; i++) if (randomElite(Math.random, 90, 'banana')) n++;
    expect(n / 4000).toBeGreaterThan(0.15);
    expect(n / 4000).toBeLessThan(0.32);
  });
});

describe('what they do', () => {
  it('tiny flies farther, skates roll farther than the plain one', () => {
    const slide = (elite?: EliteKind) => {
      const { w, e, p } = make(elite, 1.5, 'pickle');
      w.hit(p, e, 5, 3, { x: e.rnz, z: -e.rnx });
      const x = e.x;
      const z = e.z;
      for (let i = 0; i < 30; i++) w.step(1 / 60, NO_INPUT);
      return Math.hypot(e.x - x, e.z - z);
    };
    const plain = slide();
    expect(slide('tiny')).toBeGreaterThan(plain);
    expect(slide('skates')).toBeGreaterThan(plain);
  });

  it('foil keeps it dry until torn, then it is an ordinary enemy that pays double', () => {
    const { w, e, p, seen } = make('foil', 1);
    for (let i = 0; i < ELITE.foil.hits; i++) {
      expect(e.elite).toBe('foil');
      w.hit(p, e, 10, 7, { x: 1, z: 0 });
      expect(e.wetness).toBe(0);
    }
    expect(e.elite).toBeNull();
    expect(seen).not.toContain('hit');
    w.hit(p, e, 10, 7, { x: 1, z: 0 });
    expect(e.wetness).toBeGreaterThan(0);
    e.x += e.rnx * 3;
    e.z += e.rnz * 3;
    e.vy = 3;
    w.step(1 / 60, NO_INPUT);
    expect(w.coins).toBe(8);
  });

  it('ghost: hits, planes and bodies pass through while it is see-through', () => {
    const { w, e, p, seen, run } = make('ghost', 2.5, 'pickle');
    w.hit(p, e, 1, 1, { x: 1, z: 0 });
    expect(e.wetness).toBeGreaterThan(0);
    run(ELITE.ghost.solid + 0.5);
    expect(isFaded(e)).toBe(true);
    const wet = e.wetness;
    w.hit(p, e, 10, 7, { x: 1, z: 0 });
    expect(e.wetness).toBe(wet);
    p.x = e.x + 0.1;
    p.z = e.z;
    const x = e.x;
    w.step(1 / 60, NO_INPUT);
    expect(e.x).toBeCloseTo(x, 2);
    run(ELITE.ghost.faded);
    expect(isFaded(e)).toBe(false);
    expect(seen.filter((s) => s === 'ghost').length).toBeGreaterThanOrEqual(2);
  });

  it('ghost never slaps with see-through hands', () => {
    const { w, e, p } = make('ghost', 0.3);
    p.invuln = 1e6;
    let starts = 0;
    w.bus.on('windup', ({ fighter }) => {
      starts++;
      expect(isFaded(fighter)).toBe(false);
    });
    for (let i = 0; i < 1200; i++) {
      w.step(1 / 60, NO_INPUT);
      if (e.windupT > 0) expect(isFaded(e)).toBe(false);
    }
    expect(starts).toBeGreaterThan(2);
  });

  it('bomb: a hit lights it, then it throws everyone around and leaves the rim itself', () => {
    const { w, e, p, seen, run } = make('bomb', 1.5, 'pickle');
    run(0.5);
    expect(seen).not.toContain('fuse');
    const friend = w.spawnEnemy('pickle', { angle: e.rt, instant: true });
    friend.x += 0.8 * -e.rnz;
    friend.z += 0.8 * e.rnx;
    w.hit(p, e, 1, 0.1, { x: 1, z: 0 });
    expect(seen).toContain('fuse');
    run(ELITE.bomb.fuse + 0.1);
    expect(seen).toContain('eliteBlast');
    expect(friend.wetness).toBeGreaterThan(0);
    run(1);
    expect(e.state).not.toBe('active');
    expect(w.knockouts).toBeGreaterThan(0);
  });

  it('double leaves two tiny copies, and they leave nobody', () => {
    const { w, e, seen, run } = make('double', 2);
    const off = (f: typeof e) => {
      f.x += f.rnx * 3;
      f.z += f.rnz * 3;
      f.vy = 3;
    };
    off(e);
    run(1);
    const copies = w.fighters.filter((f) => f.kind === e.kind && f.elite === 'tiny');
    expect(copies).toHaveLength(2);
    for (const c of copies) expect(c.state).toBe('active');
    copies.forEach(off);
    run(1);
    expect(seen.filter((s) => s === 'double')).toHaveLength(1);
    expect(w.fighters.filter((f) => f.elite === 'tiny' && f.state === 'active')).toHaveLength(0);
  });

  it('love clings, slows the hero and never hurts; a hit makes it let go', () => {
    const { w, e, p, seen, run } = make('love', 0.4, 'pickle');
    run(2);
    expect(seen).toContain('hug');
    expect(seen).not.toContain('windup');
    expect(p.wetness).toBe(0);
    expect(p.heldT).toBeGreaterThan(0);
    const walk = () => {
      const to = ringPos(p.rt + 0.5, 0);
      const l = Math.hypot(to.x - p.x, to.z - p.z);
      for (let i = 0; i < 15; i++) w.step(1 / 60, { ...NO_INPUT, mx: (to.x - p.x) / l, mz: (to.z - p.z) / l });
      return Math.hypot(p.mx, p.mz);
    };
    const held = walk();
    w.hit(p, e, 5, 8, { x: e.rnx, z: e.rnz });
    run(0.3);
    expect(p.heldT).toBe(0);
    expect(distance(e, p)).toBeGreaterThan(e.radius + p.radius);
    expect(held).toBeLessThan(p.speed * 0.75);
  });

  it('the banana rule changes the enemy but not its modifier', () => {
    const { w, e } = make('tiny', 2);
    setRule(w, 'bananas');
    expect(e.kind).toBe('banana');
    expect(e.elite).toBe('tiny');
    expect(e.mass).toBeCloseTo(ENEMIES.banana.mass * ELITES.tiny.mass!);
  });
});

describe('looks', () => {
  const BUILD: Partial<Record<EnemyKind, () => chars.CharParts>> = {
    banana: chars.buildBanana, match: chars.buildMatch, dumpling: chars.buildDumpling, crumb: chars.buildCrumb, sock: chars.buildSock,
    pickle: chars.buildPickle, rubber: chars.buildRubber, roach: chars.buildRoach, qtip: chars.buildQtip, plug: chars.buildPlug,
    toaster: chars.buildToaster, soap: chars.buildSoap, vacuum: chars.buildVacuum, jelly: chars.buildJelly, ninja: chars.buildNinja,
    cactus: chars.buildCactus, microwave: chars.buildMicrowave, melon: chars.buildMelon, melonHalf: chars.buildMelonHalf,
  };
  it.each(KINDS)('%s: still one mesh for every enemy', (elite) => {
    for (const [name, build] of Object.entries(BUILD)) {
      if (!eliteFits(elite, name as EnemyKind)) continue;
      const rig = new RigPool().take(name, () => dressModel(build(), elite, build));
      let n = 0;
      rig.group.traverse((o) => (n += o instanceof THREE.Mesh ? 1 : 0));
      expect(n, name).toBe(1);
    }
  });
});
