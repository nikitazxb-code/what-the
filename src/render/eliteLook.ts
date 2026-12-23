import * as THREE from 'three';
import type { EliteKind } from '../config/elites';
import type { CharParts } from './characters';
import { outlined, toon } from './materials';

/** Dresses a freshly built enemy as an elite, before it is baked. The modifier has to be clear from afar. */
export function dressModel(p: CharParts, elite: EliteKind, build: () => CharParts): CharParts {
  // The top of the head in the space of the body.
  const box = new THREE.Box3().setFromObject(p.body);
  const top = box.max.y - p.body.position.y;
  const mid = (box.min.z + box.max.z) / 2 - p.body.position.z;
  switch (elite) {
    case 'tiny':
      p.body.add(propeller(top, mid));
      break;
    case 'skates':
      for (const leg of [p.legL, p.legR]) leg.add(skate(leg));
      break;
    case 'foil':
      recolor(p.group, 0xd3dde8, 0.82);
      p.body.add(foilHat(top, mid));
      break;
    case 'ghost':
      recolor(p.group, 0xb9e6ff, 0.6);
      break;
    case 'bomb':
      recolor(p.body, 0xff4a2e, 0.3);
      p.body.add(fuse(top, mid));
      break;
    case 'love':
      p.body.add(heartSprings(top, mid));
      break;
    case 'double': {
      // Its own little copy rides on its head.
      const mini = build();
      mini.group.scale.setScalar(0.5);
      mini.group.position.set(0, top - 0.04, mid);
      mini.legL.rotation.x = mini.legR.rotation.x = -1.3;
      p.flashMats.push(...mini.flashMats);
      p.body.add(mini.group);
      p.labelY += 0.5;
      break;
    }
  }
  if (elite !== 'double' && elite !== 'skates' && elite !== 'ghost') p.labelY += 0.3;
  return p;
}

/** Pull every colour of a model toward one; outlines and eyes stay. */
function recolor(root: THREE.Object3D, color: number, k: number): void {
  const to = new THREE.Color(color);
  const done = new Set<THREE.Material>();
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const m = o.material as THREE.MeshToonMaterial;
    if (done.has(m) || !(m instanceof THREE.MeshToonMaterial)) return;
    done.add(m);
    // White is eyes and gloves.
    if (m.color.r > 0.95 && m.color.g > 0.95 && m.color.b > 0.95) return;
    m.color.lerp(to, k);
  });
}

function propeller(top: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, top - 0.03, z);
  const cap = outlined(new THREE.SphereGeometry(0.17, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xff5b6e, { side: THREE.DoubleSide }), 0.014);
  g.add(cap);
  const pin = outlined(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 6), toon(0xffd23f), 0.01);
  pin.position.y = 0.21;
  g.add(pin);
  for (const s of [-1, 1]) {
    const blade = outlined(new THREE.SphereGeometry(0.1, 10, 6), toon(s < 0 ? 0x4fb3ff : 0xffd23f), 0.012);
    blade.scale.set(1.3, 0.22, 0.5);
    blade.position.set(s * 0.13, 0.28, 0);
    g.add(blade);
  }
  return g;
}

function skate(leg: THREE.Object3D): THREE.Group {
  const g = new THREE.Group();
  // The shoe is the last thing on the leg.
  const foot = leg.children[leg.children.length - 1];
  g.position.set(0, foot.position.y - 0.02, 0.03);
  const boot = outlined(new THREE.SphereGeometry(0.095, 12, 8), toon(0xff5fd2), 0.014);
  boot.scale.set(0.95, 0.75, 1.5);
  g.add(boot);
  for (const [x, z] of [
    [-0.05, -0.09],
    [0.05, -0.09],
    [-0.05, 0.1],
    [0.05, 0.1],
  ]) {
    const wheel = outlined(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 10), toon(0xffe14d), 0.012);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -0.06, z);
    g.add(wheel);
  }
  return g;
}

/** A crumpled pointed hat: they will never read its thoughts. */
function foilHat(top: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, top - 0.05, z);
  const shine = toon(0xeaf2fa, { side: THREE.DoubleSide });
  const cone = outlined(new THREE.ConeGeometry(0.2, 0.36, 7, 3), shine, 0.016);
  const pos = cone.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    // Same corner, same dent: the seams stay closed.
    const x = pos.getX(i);
    const y = pos.getY(i);
    const k = 1 + 0.22 * Math.sin(x * 37 + y * 51 + pos.getZ(i) * 43);
    pos.setX(i, x * k);
    pos.setZ(i, pos.getZ(i) * k);
  }
  cone.geometry.computeVertexNormals();
  cone.position.y = 0.17;
  cone.rotation.z = 0.16;
  g.add(cone);
  const brim = outlined(new THREE.TorusGeometry(0.2, 0.035, 6, 9), toon(0xb4c3d3), 0.014);
  brim.rotation.x = Math.PI / 2;
  g.add(brim);
  return g;
}

/** Height of the fuse's burning end above the head. */
function fuse(top: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, top - 0.02, z);
  const cap = outlined(new THREE.CylinderGeometry(0.085, 0.1, 0.09, 12), toon(0x4a4358), 0.014);
  cap.position.y = 0.03;
  g.add(cap);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(0.02, 0.18, 0), new THREE.Vector3(0.1, 0.26, 0), new THREE.Vector3(0.19, 0.25, 0)]);
  g.add(outlined(new THREE.TubeGeometry(curve, 10, 0.026, 6), toon(0xe8d3a8), 0.012));
  const ember = outlined(new THREE.SphereGeometry(0.05, 10, 8), toon(0xffb21a), 0.012);
  ember.position.set(0.2, 0.25, 0);
  g.add(ember);
  return g;
}

function heart(size: number): THREE.Mesh {
  const s = new THREE.Shape();
  s.moveTo(0, -1);
  s.bezierCurveTo(-0.5, -0.5, -1.05, -0.1, -1.05, 0.4);
  s.bezierCurveTo(-1.05, 1, -0.25, 1.1, 0, 0.5);
  s.bezierCurveTo(0.25, 1.1, 1.05, 1, 1.05, 0.4);
  s.bezierCurveTo(1.05, -0.1, 0.5, -0.5, 0, -1);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.45, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.12, bevelSegments: 2, curveSegments: 8 });
  geo.translate(0, 0, -0.22);
  geo.scale(size, size, size);
  return outlined(geo, toon(0xff3d7f), 0.016);
}

/** Two hearts on springs, like antennae. */
function heartSprings(top: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, top - 0.03, z);
  for (const s of [-1, 1]) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 6), new THREE.MeshBasicMaterial({ color: 0x1d1424 }));
    stick.position.set(s * 0.1, 0.11, 0);
    stick.rotation.z = -s * 0.4;
    g.add(stick);
    const h = heart(0.115);
    h.position.set(s * 0.17, 0.3, 0);
    h.rotation.z = -s * 0.25;
    g.add(h);
  }
  return g;
}
