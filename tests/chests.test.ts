import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/config/balance';
import { ALL_SKINS, SKINS, SLOTS, slotOf } from '../src/config/skins';
import { STAGES } from '../src/entities/player/stages';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';
import { migrate, newSave } from '../src/platform/save';
import { chestWait, missingSkins, openChest, plungersFor, toggleSkin } from '../src/progression/chests';
import { buildPaperHero } from '../src/render/characters';
import { RigPool } from '../src/render/rigs';

const C = BALANCE.chests;
const NOW = 1_800_000_000_000;

describe('plain chest', () => {
  it('is ready at once, then every few hours; a clock set back does not lock it', () => {
    const s = newSave();
    expect(chestWait(s, NOW)).toBe(0);
    const loot = openChest(s, 'plain', NOW, () => 0.99)!;
    expect(loot).toMatchObject({ plungers: 0 });
    expect(loot.skin).toBeUndefined();
    expect(s.coins).toBe(loot.coins);
    expect(loot.coins).toBeGreaterThan(0);
    expect(chestWait(s, NOW)).toBe(C.plain.every);
    expect(chestWait(s, NOW + 1000)).toBe(C.plain.every - 1);
    expect(chestWait(s, NOW + C.plain.every * 1000)).toBe(0);
    expect(chestWait(s, NOW - 1000)).toBe(0);
  });
  it('sometimes has a plunger and a skin', () => {
    const s = newSave();
    const loot = openChest(s, 'plain', NOW, () => 0)!;
    expect(loot.plungers).toBe(1);
    expect(s.plungers).toBe(1);
    expect(s.skins).toEqual([loot.skin]);
  });
});

describe('golden chest', () => {
  it('needs plungers', () => {
    const s = { ...newSave(), plungers: C.golden.cost - 1 };
    expect(openChest(s, 'golden', NOW)).toBeNull();
    expect(s.plungers).toBe(C.golden.cost - 1);
  });
  it('has a new skin every time until all are found, then coins', () => {
    const s = { ...newSave(), plungers: C.golden.cost * (ALL_SKINS.length + 1) };
    for (let i = 0; i < ALL_SKINS.length; i++) expect(openChest(s, 'golden', NOW)!.skin).toBeTruthy();
    expect(new Set(s.skins).size).toBe(ALL_SKINS.length);
    expect(missingSkins(s)).toEqual([]);
    const last = openChest(s, 'golden', NOW)!;
    expect(last.skin).toBeUndefined();
    expect(last.coins).toBeGreaterThan(0);
    expect(s.plungers).toBe(0);
    expect(openChest(s, 'plain', NOW, () => 0)!.skin).toBeUndefined();
  });
  it('plungers come from bosses and the first three stars', () => {
    expect(plungersFor(4, 2, 0)).toBe(0);
    expect(plungersFor(4, 3, 2)).toBe(C.perThreeStars);
    expect(plungersFor(4, 3, 3)).toBe(0);
    expect(plungersFor(5, 1, 0)).toBe(C.perBoss);
    // Two bosses are always enough for one golden chest: no ads needed.
    expect(C.perBoss * 2).toBeGreaterThanOrEqual(C.golden.cost);
  });
});

describe('outfit', () => {
  it('one thing per slot, only what is owned; a second tap takes it off', () => {
    const s = { ...newSave(), skins: ['bucket', 'crown', 'pizza'] as ReturnType<typeof newSave>['skins'] };
    expect(toggleSkin(s, 'viking')).toBe(false);
    toggleSkin(s, 'bucket');
    toggleSkin(s, 'pizza');
    toggleSkin(s, 'crown');
    expect(s.outfit).toEqual({ hat: 'crown', print: 'pizza' });
    toggleSkin(s, 'crown');
    expect(s.outfit).toEqual({ print: 'pizza' });
  });
  it('fresh saves do not share their lists', () => {
    const a = newSave();
    a.skins.push('bucket');
    toggleSkin(a, 'bucket');
    expect(newSave()).toMatchObject({ skins: [], outfit: {} });
  });
  it('save keeps it and drops nonsense; old players are paid for beaten bosses', () => {
    const s = migrate({ ...newSave(), skins: ['bucket', 'bucket', 'nope', 'pizza'], outfit: { hat: 'bucket', face: 'shades', print: 'bucket' }, plungers: 3, chestAt: 77 });
    expect(s).toMatchObject({ saveVersion: 4, skins: ['bucket', 'pizza'], outfit: { hat: 'bucket' }, plungers: 3, chestAt: 77 });
    expect(Object.keys(s.outfit)).toEqual(['hat']);
    const { plungers: _p, skins: _s, outfit: _o, chestAt: _c, ...v3 } = newSave();
    expect(migrate({ ...v3, saveVersion: 3, level: 12, maxLevel: 12, coins: 7 })).toMatchObject({ plungers: 2 * C.perBoss, skins: [], outfit: {}, chestAt: 0, coins: 7 });
  });
  it('everything has a slot and a name', () => {
    for (const id of ALL_SKINS) {
      expect(SLOTS).toContain(slotOf(id));
      for (const d of [ru, en] as Record<string, unknown>[]) expect(d[`skin.${id}`]).toBeTruthy();
    }
  });
});

describe('looks', () => {
  const size = (o: THREE.Object3D) => new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());
  for (const { model } of STAGES) {
    it(`${model}: every skin fits and stays one mesh`, () => {
      const bare = size(buildPaperHero(model).group);
      for (let i = 0; i < 5; i++) {
        const outfit = { hat: SKINS.hat[i], face: SKINS.face[i % 4], print: SKINS.print[i % 4] };
        const src = buildPaperHero(model, outfit);
        const s = size(src.group);
        // A hat is worn, not a building: a bit higher, hardly wider.
        expect(s.y).toBeLessThan(bare.y + 0.62);
        expect(s.x).toBeLessThan(bare.x + 0.65);
        const rig = new RigPool().take(model, () => src);
        let n = 0;
        let tris = 0;
        rig.group.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          n++;
          tris += o.geometry.index!.count / 3;
        });
        expect(n).toBe(1);
        expect(tris).toBeLessThan(60000);
      }
    });
  }
  it('prints leave marks on both sides, but not on the face', () => {
    for (const { model } of STAGES) {
      const count = (print?: (typeof SKINS.print)[number]) => {
        let front = 0;
        let back = 0;
        const { group, body } = buildPaperHero(model, { print });
        group.updateMatrixWorld(true);
        const add = (o: THREE.Object3D) => {
          const m = o as THREE.Mesh;
          if (!(m.geometry instanceof THREE.CircleGeometry || m.geometry instanceof THREE.PlaneGeometry)) return;
          const n = new THREE.Vector3(0, 0, 1).transformDirection(m.matrixWorld);
          if (n.z > 0.3) front++;
          if (n.z < -0.3) back++;
        };
        body.traverse(add);
        return { front, back };
      };
      const none = count();
      for (const p of SKINS.print) {
        const c = count(p);
        expect(c.back - none.back, `${model} ${p} back`).toBeGreaterThan(2);
        expect(c.front - none.front, `${model} ${p} front`).toBeGreaterThan(0);
      }
    }
  });
});
