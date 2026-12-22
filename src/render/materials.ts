import * as THREE from 'three';

let gradient: THREE.DataTexture | null = null;

/** 3-step ramp for cartoon shading. */
export function gradientMap(): THREE.DataTexture {
  if (gradient) return gradient;
  const data = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  gradient = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.needsUpdate = true;
  return gradient;
}

export function toon(color: THREE.ColorRepresentation, extra: THREE.MeshToonMaterialParameters = {}): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ color, gradientMap: gradientMap(), ...extra });
}

const outlineCache = new Map<string, THREE.MeshBasicMaterial>();

/** Back-face hull pushed out along normals: works for smooth meshes (spheres, tubes, tori). */
export function outlineMaterial(thickness = 0.03, color = 0x1d1424): THREE.MeshBasicMaterial {
  const key = `${thickness}:${color}`;
  const cached = outlineCache.get(key);
  if (cached) return cached;
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.userData.outline = thickness;
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>\ntransformed += normalize(normal) * ${thickness.toFixed(4)};`,
    );
  };
  m.customProgramCacheKey = () => `outline-${thickness}`;
  outlineCache.set(key, m);
  return m;
}

/** Mesh plus a normal-offset outline sharing its geometry. */
export function outlined(geo: THREE.BufferGeometry, mat: THREE.Material, thickness = 0.03): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.add(new THREE.Mesh(geo, outlineMaterial(thickness)));
  return mesh;
}

/** Outline by scaling a black copy: for flat / hard-edged meshes. Geometry must be centred. */
export function outlinedScaled(geo: THREE.BufferGeometry, mat: THREE.Material, scale: [number, number, number]): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, mat);
  const hull = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x1d1424, side: THREE.BackSide }));
  hull.scale.set(...scale);
  mesh.add(hull);
  return mesh;
}

export function canvasTexture(size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
