import * as THREE from 'three';

interface P {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  max: number;
  size: number;
  grav: number;
  rot: number;
}

export interface BurstOpts {
  speed?: number;
  up?: number;
  size?: number;
  life?: number;
  grav?: number;
}

/** One InstancedMesh for every particle in the game. */
export class Particles {
  private readonly mesh: THREE.InstancedMesh;
  private readonly items: P[] = [];
  private next = 0;
  private readonly dummy = new THREE.Object3D();
  private readonly color = new THREE.Color();

  constructor(scene: THREE.Scene, private readonly count = 500) {
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial(), count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < count; i++) {
      this.items.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, grav: 0, rot: 0 });
      this.mesh.setColorAt(i, this.color.set(0xffffff));
    }
    scene.add(this.mesh);
  }

  burst(x: number, y: number, z: number, n: number, color: THREE.ColorRepresentation, o: BurstOpts = {}): void {
    const speed = o.speed ?? 4;
    const up = o.up ?? 3;
    for (let k = 0; k < n; k++) {
      const i = this.next;
      this.next = (this.next + 1) % this.count;
      const p = this.items[i];
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      p.x = x;
      p.y = y;
      p.z = z;
      p.vx = Math.cos(a) * s;
      p.vz = Math.sin(a) * s;
      p.vy = up * (0.5 + Math.random());
      p.max = p.life = (o.life ?? 0.6) * (0.7 + Math.random() * 0.6);
      p.size = (o.size ?? 0.08) * (0.6 + Math.random() * 0.8);
      p.grav = o.grav ?? 20;
      p.rot = Math.random() * 6;
      this.mesh.setColorAt(i, this.color.set(color));
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  /** One speck that flies straight from here to there in `life` seconds. */
  stream(x: number, y: number, z: number, tx: number, ty: number, tz: number, life: number, color: THREE.ColorRepresentation, size: number): void {
    const p = this.items[this.next];
    this.mesh.setColorAt(this.next, this.color.set(color));
    this.next = (this.next + 1) % this.count;
    Object.assign(p, { x, y, z, vx: (tx - x) / life, vy: (ty - y) / life, vz: (tz - z) / life, life, max: life, size, grav: 0, rot: 0 });
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt: number): void {
    for (let i = 0; i < this.count; i++) {
      const p = this.items[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vy -= p.grav * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.rot += dt * 8;
      }
      const s = p.life > 0 ? p.size * Math.min(1, (p.life / p.max) * 2) : 0;
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.rot, p.rot * 0.7, 0);
      this.dummy.scale.setScalar(s);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
