import * as THREE from 'three';
import { gradientMap } from './materials';

/**
 * Baking: a model made of dozens of small meshes becomes one mesh with one material, so it costs one draw call.
 * Colours go into vertex colours; the black outline hulls are baked in as inside-out copies.
 * Moving parts ("joints") are kept as skin bones: every vertex follows exactly one of them.
 */

/** Per-vertex flags: x = unlit (flat colour, no shading), y = lights up with the material's emissive colour. */
const FLAGS = 'bakeFlags';

export interface KeptMesh {
  mesh: THREE.Mesh;
  joint: number;
  matrix: THREE.Matrix4;
}

export interface Baked {
  geometry: THREE.BufferGeometry;
  /** Index count without the outlines (they come last): lower the draw range to it to hide them. */
  solidCount: number;
  totalCount: number;
  /** Meshes left as they are: textured, see-through or marked with userData.keep. */
  kept: KeptMesh[];
}

/** The shared look of every baked model. One per model whose emissive or opacity changes on its own. */
export function bakedMaterial(): THREE.MeshToonMaterial {
  const m = new THREE.MeshToonMaterial({ color: 0xffffff, vertexColors: true, gradientMap: gradientMap() });
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec2 ${FLAGS};\nvarying vec2 vBakeFlags;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvBakeFlags = ${FLAGS};`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vBakeFlags;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vBakeFlags.y;')
      .replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, diffuseColor.rgb, vBakeFlags.x);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'baked';
  return m;
}

function bakeable(m: THREE.Mesh): boolean {
  const mat = m.material as THREE.Material & { map?: THREE.Texture | null };
  if (m.userData.keep || mat.transparent || mat.map) return false;
  return mat instanceof THREE.MeshToonMaterial || mat instanceof THREE.MeshBasicMaterial;
}

/**
 * root: a model that is not in the scene yet (its own transform is ignored).
 * joints: its moving parts; joint 0 must be the root. Vertices are stored in the space of their joint.
 */
export function bake(root: THREE.Object3D, joints: THREE.Object3D[] = [root], flash: THREE.Material[] = []): Baked {
  root.updateMatrixWorld(true);
  const jointIndex = new Map(joints.map((j, i) => [j, i]));
  const inverse = joints.map((j) => j.matrixWorld.clone().invert());

  const position: number[] = [];
  const normal: number[] = [];
  const color: number[] = [];
  const flags: number[] = [];
  const skinIndex: number[] = [];
  const solid: number[] = [];
  const outline: number[] = [];
  const kept: KeptMesh[] = [];
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const nm = new THREE.Matrix3();

  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    let at: THREE.Object3D = o;
    while (!jointIndex.has(at)) at = at.parent!;
    const joint = jointIndex.get(at)!;
    const matrix = inverse[joint].clone().multiply(o.matrixWorld);
    if (!bakeable(o)) {
      kept.push({ mesh: o, joint, matrix });
      return;
    }
    const mat = o.material as THREE.MeshToonMaterial | THREE.MeshBasicMaterial;
    const geo = o.geometry as THREE.BufferGeometry;
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const idx = geo.index;
    const count = idx ? idx.count : pos.count;
    const grow = (mat.userData.outline as number | undefined) ?? 0;
    const unlit = mat instanceof THREE.MeshBasicMaterial ? 1 : 0;
    const glow = flash.includes(mat) ? 1 : 0;
    const mirrored = matrix.determinant() < 0;
    nm.getNormalMatrix(matrix);

    const side = (inside: boolean): void => {
      const base = position.length / 3;
      for (let i = 0; i < pos.count; i++) {
        n.fromBufferAttribute(nor, i);
        p.fromBufferAttribute(pos, i);
        if (grow) p.addScaledVector(n.normalize(), grow);
        p.applyMatrix4(matrix);
        n.applyMatrix3(nm).normalize();
        if (inside) n.negate();
        position.push(p.x, p.y, p.z);
        normal.push(n.x, n.y, n.z);
        color.push(mat.color.r, mat.color.g, mat.color.b);
        flags.push(unlit, glow);
        skinIndex.push(joint, 0, 0, 0);
      }
      const out = mat.side === THREE.BackSide ? outline : solid;
      const swap = inside !== mirrored;
      for (let i = 0; i < count; i += 3) {
        const a = base + (idx ? idx.getX(i) : i);
        const b = base + (idx ? idx.getX(i + 1) : i + 1);
        const c = base + (idx ? idx.getX(i + 2) : i + 2);
        if (swap) out.push(a, c, b);
        else out.push(a, b, c);
      }
    };
    if (mat.side !== THREE.BackSide) side(false);
    if (mat.side !== THREE.FrontSide) side(true);
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.setAttribute(FLAGS, new THREE.Uint8BufferAttribute(flags, 2));
  if (joints.length > 1) {
    const weight = new Uint8Array(skinIndex.length);
    for (let i = 0; i < weight.length; i += 4) weight[i] = 255;
    geometry.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(skinIndex, 4));
    geometry.setAttribute('skinWeight', new THREE.Uint8BufferAttribute(weight, 4, true));
  }
  geometry.setIndex(solid.concat(outline));
  return { geometry, solidCount: solid.length, totalCount: solid.length + outline.length, kept };
}

/** Throw away the geometries and materials of a model that has been baked. */
export function disposeSource(root: THREE.Object3D, kept: KeptMesh[] = []): void {
  const keep = new Set<THREE.Object3D>(kept.map((k) => k.mesh));
  root.traverse((o) => {
    if (o instanceof THREE.Mesh && !keep.has(o)) (o.geometry as THREE.BufferGeometry).dispose();
  });
}

/** One plain mesh out of a model without moving parts. */
export function bakeStill(root: THREE.Object3D, material: THREE.Material = stillMaterial()): THREE.Mesh {
  const b = bake(root);
  disposeSource(root, b.kept);
  const mesh = new THREE.Mesh(b.geometry, material);
  mesh.userData.solidCount = b.solidCount;
  mesh.userData.totalCount = b.totalCount;
  return mesh;
}

let still: THREE.MeshToonMaterial | null = null;
/** Common material for everything that never flashes or fades. */
export function stillMaterial(): THREE.MeshToonMaterial {
  return (still ??= bakedMaterial());
}
