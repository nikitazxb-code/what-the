import { describe, expect, it } from 'vitest';
import { ARENAS, LEVELS_PER_ARENA, arenaFor, isNewArena } from '../src/config/arenas';
import { EventBus } from '../src/core/EventBus';
import type { GameEvents } from '../src/core/events';
import { NO_INPUT, World } from '../src/core/World';
import en from '../src/i18n/en.json';
import { getLevel } from '../src/levels/levels';
import { bake } from '../src/render/bake';
import { buildProps } from '../src/render/scenery';

describe('arenas', () => {
  it('change every ten levels and start over after the last one', () => {
    expect(arenaFor(1).id).toBe('classic');
    expect(arenaFor(LEVELS_PER_ARENA)).toBe(arenaFor(1));
    expect(arenaFor(LEVELS_PER_ARENA + 1).id).toBe('gold');
    expect(arenaFor(LEVELS_PER_ARENA * ARENAS.length + 1)).toBe(arenaFor(1));
  });

  it('announce themselves on their first level, but not on level 1', () => {
    expect([1, 10, 11, 12, 21].filter(isNewArena)).toEqual([11, 21]);
    for (const a of ARENAS) expect(en).toHaveProperty([`arena.${a.id}`]);
  });

  it('decorations melt into one mesh and stay clear of the rim and the tank', () => {
    for (const a of ARENAS) {
      const props = buildProps(a.props);
      expect(bake(props).kept).toHaveLength(0);
      for (const p of props.children) {
        expect(Math.hypot(p.position.x / 13.5, p.position.z / 11)).toBeGreaterThan(1);
        expect(p.position.x < -9 && Math.abs(p.position.z) < 9).toBe(false);
      }
    }
  });

  it('in space everyone stays in the air longer', () => {
    const airtime = (level: number): number => {
      const w = new World(getLevel(level), new EventBus<GameEvents>(), { rng: () => 0.5, noEvents: true });
      w.player.vy = 5;
      let n = 0;
      do {
        w.step(1 / 60, NO_INPUT);
        n++;
      } while (w.player.hop > 0 && n < 600);
      return n;
    };
    expect(airtime(21)).toBeGreaterThan(airtime(1) * 1.5);
  });
});
