import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { BOSSES } from '../src/config/bosses';
import { QUALITY } from '../src/config/quality';
import { Quality } from '../src/core/Quality';
import { STAGES } from '../src/entities/player/stages';
import * as chars from '../src/render/characters';
import { RigPool, jointsOf } from '../src/render/rigs';

const ALL: Record<string, () => chars.CharParts> = {
  banana: chars.buildBanana,
  match: chars.buildMatch,
  dumpling: chars.buildDumpling,
  crumb: chars.buildCrumb,
  sock: chars.buildSock,
  pickle: chars.buildPickle,
  rubber: chars.buildRubber,
  roach: chars.buildRoach,
  qtip: chars.buildQtip,
  plug: chars.buildPlug,
  toaster: chars.buildToaster,
  soap: chars.buildSoap,
  vacuum: chars.buildVacuum,
  jelly: chars.buildJelly,
  ninja: chars.buildNinja,
  cactus: chars.buildCactus,
  microwave: chars.buildMicrowave,
  melon: chars.buildMelon,
  melonHalf: chars.buildMelonHalf,
  speaker: chars.buildSpeaker,
  duckling: chars.buildDuckling,
  potty: chars.buildPotty,
  twin2: () => chars.buildShkibidon('twins', 1),
};
for (const b of BOSSES) ALL[`boss-${b.look}`] = () => chars.buildShkibidon(b.look);
for (const s of STAGES) ALL[s.model] = () => chars.buildPaperHero(s.model);

function meshes(o: THREE.Object3D): THREE.Mesh[] {
  const list: THREE.Mesh[] = [];
  o.traverse((c) => {
    if (c instanceof THREE.Mesh) list.push(c);
  });
  return list;
}

/** Bounds of the visible (non-outline) model in the world. */
function bounds(o: THREE.Object3D): THREE.Box3 {
  o.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  for (const m of meshes(o)) {
    if ((m.material as THREE.Material).side === THREE.BackSide) continue;
    const idx = m.geometry.index;
    const used = idx ? new Set(idx.array) : null;
    for (let i = 0; i < m.geometry.attributes.position.count; i++) {
      if (used && !used.has(i)) continue;
      m.getVertexPosition(i, v);
      box.expandByPoint(v.applyMatrix4(m.matrixWorld));
    }
  }
  return box;
}

/** The same silly pose for the original and the baked model. */
function pose(joints: THREE.Object3D[]): void {
  joints.forEach((j, i) => {
    j.rotation.x += 0.2 + i * 0.13;
    j.rotation.z -= i * 0.09;
    j.scale.y *= 1 + i * 0.05;
  });
}

describe('baked characters', () => {
  for (const [name, build] of Object.entries(ALL)) {
    it(`${name}: one mesh that moves like the original`, () => {
      const src = build();
      const rig = new RigPool().take(name, build);
      expect(meshes(rig.group).length).toBeLessThanOrEqual(src.lens ? 3 : 1);
      pose(jointsOf(src));
      pose(jointsOf({ ...rig, flashMats: [] }));
      const a = bounds(src.group);
      const b = bounds(rig.group);
      // The baked box includes the outline, a few hundredths thick.
      expect(a.min.distanceTo(b.min)).toBeLessThan(0.16);
      expect(a.max.distanceTo(b.max)).toBeLessThan(0.16);
    });
  }

  it('reuses the figure of a fighter who left', () => {
    const pool = new RigPool();
    const a = pool.take('match', chars.buildMatch);
    const b = pool.take('match', chars.buildMatch);
    expect(b.group).not.toBe(a.group);
    expect(b.material).not.toBe(a.material);
    expect(meshes(b.group)[0].geometry).toBe(meshes(a.group)[0].geometry);
    pool.give('match', a);
    expect(pool.take('match', chars.buildMatch).group).toBe(a.group);
  });
});

describe('automatic quality', () => {
  /** fpsAt: how fast the device is at a given scale. */
  function play(q: Quality, seconds: number, fpsAt: (scale: number) => number): void {
    for (let t = 0; t < seconds; ) {
      const dt = 1 / fpsAt(q.scale);
      q.frame(dt);
      t += dt;
    }
  }

  it('leaves a fast device alone', () => {
    const q = new Quality();
    play(q, 60, () => 60);
    expect(q.scale).toBe(1);
  });

  it('stays sharp on a screen capped at 30', () => {
    const q = new Quality();
    q.restart();
    play(q, 60, () => 29);
    expect(q.scale).toBe(1);
  });

  it('stops at the first scale that is fast enough', () => {
    const q = new Quality();
    play(q, 60, (s) => (s < 0.7 ? 40 : 20));
    expect(q.scale).toBe(QUALITY.scales[2]);
  });

  it('keeps the lowest scale when it helps', () => {
    const q = new Quality();
    play(q, 60, (s) => 12 / s);
    expect(q.scale).toBe(QUALITY.scales[QUALITY.scales.length - 1]);
  });

  it('goes back to a sharp picture when fewer pixels do not help', () => {
    const q = new Quality();
    play(q, 60, () => 20);
    expect(q.scale).toBe(1);
  });
});
