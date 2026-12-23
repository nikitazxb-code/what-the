import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { TrailId } from '../config/skins';

/** What the hero leaves behind while running (a skin): flat little pictures that face the camera. One draw call. */
const COUNT = 48;
const COLORS: Record<TrailId, number[]> = {
  bubbles: [0xbfefff, 0xffffff, 0xffc9ec],
  stars: [0xffd23f, 0xff8a1f, 0xffffff],
  notes: [0xff3d7f, 0x9b6bff, 0x19c8e8, 0x3ecf6a],
};
/** Specks per second at full speed, lifetime, size, how fast they float up. */
const LOOK: Record<TrailId, { rate: number; life: number; size: number; up: number }> = {
  bubbles: { rate: 13, life: 1.1, size: 0.17, up: 0.9 },
  stars: { rate: 16, life: 0.8, size: 0.19, up: 0.35 },
  notes: { rate: 9, life: 1.1, size: 0.26, up: 1 },
};

interface Speck {
  x: number;
  y: number;
  z: number;
  life: number;
  max: number;
  spin: number;
  size: number;
}

export class Trail {
  readonly mesh: THREE.InstancedMesh;
  private readonly geo: Record<TrailId, THREE.BufferGeometry> = { bubbles: new THREE.RingGeometry(0.6, 1, 18), stars: star(), notes: note() };
  private readonly items: Speck[] = Array.from({ length: COUNT }, () => ({ x: 0, y: 0, z: 0, life: 0, max: 1, spin: 0, size: 0 }));
  private readonly color = new THREE.Color();
  private readonly dummy = new THREE.Object3D();
  private kind: TrailId | null = null;
  private next = 0;
  private debt = 0;

  constructor(scene: THREE.Scene) {
    this.mesh = new THREE.InstancedMesh(this.geo.stars, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), COUNT);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    for (let i = 0; i < COUNT; i++) this.mesh.setColorAt(i, this.color.set(0xffffff));
    scene.add(this.mesh);
  }

  setKind(kind: TrailId | null): void {
    if (kind === this.kind) return;
    this.kind = kind;
    for (const s of this.items) s.life = 0;
    if (kind) this.mesh.geometry = this.geo[kind];
    this.mesh.visible = false;
  }

  /** pace: 0 (standing) .. 1 (running at full speed). */
  update(dt: number, camera: THREE.Camera, x: number, y: number, z: number, pace: number): void {
    const kind = this.kind;
    if (!kind) return;
    const L = LOOK[kind];
    this.debt = pace > 0.2 ? this.debt + dt * L.rate * pace : 0;
    while (this.debt >= 1) {
      this.debt--;
      const i = this.next;
      this.next = (i + 1) % COUNT;
      const life = L.life * (0.8 + Math.random() * 0.4);
      Object.assign(this.items[i], { x: x + (Math.random() - 0.5) * 0.5, y: y + 0.2 + Math.random() * 0.5, z: z + (Math.random() - 0.5) * 0.5, life, max: life, spin: (Math.random() - 0.5) * 0.7, size: L.size * (0.7 + Math.random() * 0.6) });
      this.mesh.setColorAt(i, this.color.set(COLORS[kind][Math.floor(Math.random() * COLORS[kind].length)]));
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
    let alive = false;
    const d = this.dummy;
    for (let i = 0; i < COUNT; i++) {
      const s = this.items[i];
      s.life = Math.max(0, s.life - dt);
      s.y += L.up * dt;
      if (s.life > 0) alive = true;
      const k = s.life / s.max;
      d.position.set(s.x, s.y, s.z);
      d.quaternion.copy(camera.quaternion);
      d.rotateZ(s.spin + (kind === 'stars' ? k * 4 : Math.sin(k * 9) * 0.2));
      d.scale.setScalar(s.size * Math.min(1, k * 2.5) * Math.min(1, (1 - k) * 8));
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.visible = alive;
  }
}

function star(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? 0.45 : 1;
    if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return new THREE.ShapeGeometry(s);
}

/** An eighth note: head, and a stem with a flag. */
function note(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(0.06, -0.6);
  s.lineTo(0.06, 1);
  s.lineTo(0.32, 1);
  s.lineTo(0.9, 0.55);
  s.lineTo(0.85, 0.1);
  s.lineTo(0.32, 0.5);
  s.lineTo(0.32, -0.6);
  const head = new THREE.CircleGeometry(0.5, 16).scale(1, 0.78, 1).translate(-0.17, -0.6, 0);
  return mergeGeometries([new THREE.ShapeGeometry(s), head]);
}
