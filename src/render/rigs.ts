import * as THREE from 'three';
import { bake, bakedMaterial, disposeSource, type Baked } from './bake';
import type { CharParts } from './characters';

/** A ready-to-pose character: the joints to move, and the one material that flashes on hit. */
export interface Rig extends Omit<CharParts, 'flashMats'> {
  material: THREE.MeshToonMaterial;
}

interface Template {
  parts: CharParts;
  baked: Baked;
  joints: THREE.Object3D[];
  parent: number[];
}

/** Every moving part of a character, the root first. */
export function jointsOf(p: CharParts): THREE.Object3D[] {
  const list: THREE.Object3D[] = [p.group, p.body, p.armL, p.armR, p.legL, p.legR, p.handL, p.handR];
  if (p.head) list.push(p.head);
  if (p.mouth) list.push(p.mouth);
  if (p.cones) list.push(...p.cones);
  return list;
}

function makeTemplate(parts: CharParts): Template {
  const joints = jointsOf(parts);
  const baked = bake(parts.group, joints, parts.flashMats);
  disposeSource(parts.group, baked.kept);
  const parent = joints.map((j) => {
    let o = j.parent;
    while (o && !joints.includes(o)) o = o.parent;
    return o ? joints.indexOf(o) : -1;
  });
  return { parts, baked, joints, parent };
}

function instantiate(t: Template): Rig {
  const bones = t.joints.map((j) => {
    const b = new THREE.Bone();
    b.position.copy(j.position);
    b.quaternion.copy(j.quaternion);
    b.scale.copy(j.scale);
    return b;
  });
  bones.forEach((b, i) => {
    if (i) bones[t.parent[i]].add(b);
  });
  const material = bakedMaterial();
  const skin = new THREE.SkinnedMesh(t.baked.geometry, material);
  // The camera always sees the whole arena.
  skin.frustumCulled = false;
  // Vertices live in the space of their joint, so nothing has to be undone: identity inverses.
  skin.bind(new THREE.Skeleton(bones, bones.map(() => new THREE.Matrix4())), new THREE.Matrix4());
  bones[0].add(skin);
  for (const k of t.baked.kept) {
    const m = k.mesh.clone(false);
    k.matrix.decompose(m.position, m.quaternion, m.scale);
    bones[k.joint].add(m);
  }
  const of = <T extends THREE.Object3D | undefined>(j: T): T => (j ? bones[t.joints.indexOf(j)] : undefined) as unknown as T;
  const p = t.parts;
  return {
    group: of(p.group),
    body: of(p.body),
    armL: of(p.armL),
    armR: of(p.armR),
    legL: of(p.legL),
    legR: of(p.legR),
    handL: of(p.handL),
    handR: of(p.handR),
    head: of(p.head),
    mouth: of(p.mouth),
    cones: p.cones?.map((c) => of(c)),
    lens: p.lens,
    bodyY: p.bodyY,
    labelY: p.labelY,
    material,
  };
}

/** Bakes each kind of character once and reuses the figures of those who left. */
export class RigPool {
  private readonly templates = new Map<string, Template>();
  private readonly spare = new Map<string, Rig[]>();

  take(key: string, build: () => CharParts): Rig {
    const old = this.spare.get(key)?.pop();
    if (old) return old;
    let t = this.templates.get(key);
    if (!t) this.templates.set(key, (t = makeTemplate(build())));
    return instantiate(t);
  }

  give(key: string, rig: Rig): void {
    rig.group.removeFromParent();
    const list = this.spare.get(key);
    if (list) list.push(rig);
    else this.spare.set(key, [rig]);
  }
}
