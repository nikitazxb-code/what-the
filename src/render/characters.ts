import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { StageDef } from '../entities/player/stages';
import { outlined, outlinedScaled, toon } from './materials';
import { buildDuck } from './toilet';

export interface CharParts {
  group: THREE.Group;
  body: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  /** Gloves: counter-scaled while the arm stretches. */
  handL: THREE.Object3D;
  handR: THREE.Object3D;
  /** Boss only: the head on its springy neck and the singing mouth. */
  head?: THREE.Object3D;
  mouth?: THREE.Object3D;
  /** Loudspeaker only: cones that thump on the beat. */
  cones?: THREE.Object3D[];
  /** Boss v2+: the lens material that glows while the laser charges. */
  lens?: THREE.MeshToonMaterial;
  /** Materials that flash on hit. */
  flashMats: THREE.MeshToonMaterial[];
  bodyY: number;
  labelY: number;
}

const BLACK = 0x1d1424;

function eye(x: number, y: number, z: number, size: number, angry = false): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const white = outlined(new THREE.SphereGeometry(size, 16, 12), toon(0xffffff), 0.012);
  white.scale.z = 0.7;
  g.add(white);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(size * 0.5, 12, 10), new THREE.MeshBasicMaterial({ color: BLACK }));
  pupil.position.set(angry ? -Math.sign(x) * size * 0.15 : 0, -size * 0.1, size * 0.55);
  g.add(pupil);
  const shine = new THREE.Mesh(new THREE.SphereGeometry(size * 0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  shine.position.set(size * 0.18, size * 0.15, size * 0.85);
  g.add(shine);
  return g;
}

function mouth(y: number, z: number, smile: boolean, w = 0.07): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.TorusGeometry(w, 0.018, 6, 14, Math.PI), new THREE.MeshBasicMaterial({ color: BLACK }));
  m.position.set(0, y, z);
  if (smile) m.rotation.z = Math.PI;
  return m;
}

function limb(length: number, end: THREE.Object3D): THREE.Group {
  const pivot = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, length, 6), new THREE.MeshBasicMaterial({ color: BLACK }));
  stick.position.y = -length / 2;
  pivot.add(stick);
  end.position.y = -length;
  pivot.add(end);
  return pivot;
}

/** The end pieces of two limbs. */
function hands(armL: THREE.Group, armR: THREE.Group): Pick<CharParts, 'handL' | 'handR'> {
  return { handL: armL.children[1], handR: armR.children[1] };
}

function glove(): THREE.Mesh {
  return outlined(new THREE.SphereGeometry(0.055, 10, 8), toon(0xffffff), 0.012);
}

function shoe(color: number): THREE.Mesh {
  const s = outlined(new THREE.SphereGeometry(0.06, 10, 8), toon(color), 0.012);
  s.scale.set(1, 0.6, 1.6);
  s.position.z = 0.03;
  return s;
}

export type PaperModel = StageDef['model'];

const PAPER_DEPTH = 0.16;
const PAPER_FRONT = PAPER_DEPTH / 2 + 0.02;

/** Zig-zag edge from (x0, y) to (x1, y): the torn side of a sheet. */
function tornEdge(shape: THREE.Shape, x0: number, x1: number, y: number, dir: 1 | -1, seed: number): void {
  const teeth = 8;
  for (let i = 1; i < teeth; i++) {
    const x = x0 + ((x1 - x0) * i) / teeth;
    const k = (i + seed) % 3;
    shape.lineTo(x, y + dir * ((i % 2 ? -0.07 : 0.02) + (k === 0 ? -0.03 : 0)));
  }
  shape.lineTo(x1, y);
}

/** One thick sheet, centred on its own origin, with perforation dots on the straight (non-torn) edges. */
function paperSheet(mat: THREE.Material, w: number, h: number, tornTop: boolean, tornBottom: boolean, seed = 0): THREE.Group {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -h / 2);
  if (tornBottom) tornEdge(shape, -w / 2, w / 2, -h / 2, -1, seed + 1);
  else shape.lineTo(w / 2, -h / 2);
  shape.lineTo(w / 2, h / 2);
  if (tornTop) tornEdge(shape, w / 2, -w / 2, h / 2, 1, seed);
  else shape.lineTo(-w / 2, h / 2);
  shape.lineTo(-w / 2, -h / 2);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: PAPER_DEPTH, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 });
  geo.translate(0, 0, -PAPER_DEPTH / 2);
  const g = new THREE.Group();
  g.add(outlinedScaled(geo, mat, [1 + 0.04 / w, 1 + 0.04 / h, 1.3]));
  // Perforation dots along straight edges, front and back.
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xc8c0ac });
  const n = Math.max(3, Math.round(w / 0.09));
  for (const [on, y] of [
    [!tornBottom, -h / 2 + 0.06],
    [!tornTop, h / 2 - 0.06],
  ] as const) {
    if (!on) continue;
    for (let i = 0; i < n; i++) {
      for (const z of [PAPER_FRONT, -PAPER_FRONT]) {
        const d = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.01), dotMat);
        d.position.set(-w / 2 + (w * (i + 0.5)) / n, y, z);
        g.add(d);
      }
    }
  }
  // Embossed quilting dots.
  const embossMat = new THREE.MeshBasicMaterial({ color: 0xeae4d4 });
  for (const [x, y] of [
    [-0.32, -0.2],
    [0.32, -0.2],
    [0, -0.3],
    [-0.35, 0.28],
    [0.35, 0.28],
  ]) {
    const d = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), embossMat);
    d.position.set(x * w, y * h, PAPER_FRONT - 0.003);
    g.add(d);
  }
  return g;
}

/** round: radius of the roll the face sits on (0: a flat sheet). */
function paperFace(parent: THREE.Object3D, y: number, size = 1, round = 0): void {
  const zAt = (x: number) => (round ? Math.sqrt(round * round - x * x) + 0.005 : PAPER_FRONT);
  const z = zAt(0);
  parent.add(eye(-0.11 * size, y + 0.06 * size, zAt(0.11 * size) + 0.01, 0.095 * size));
  parent.add(eye(0.11 * size, y + 0.06 * size, zAt(0.11 * size) + 0.01, 0.095 * size));
  parent.add(mouth(y - 0.08 * size, z, true, 0.06 * size));
  const cheekMat = new THREE.MeshBasicMaterial({ color: 0xff9db0 });
  for (const x of [-0.19, 0.19]) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.035 * size, 10), cheekMat);
    c.position.set(x * size, y - 0.06 * size, round ? zAt(x * size) + 0.004 : z - 0.003);
    if (round) c.rotation.y = Math.asin((x * size) / round);
    parent.add(c);
  }
}

/** A long strip seen from the side as a wave: flat behind the face, rippling below. z: shift of the layer. */
function wavyStrip(mat: THREE.Material, w: number, h: number, thick: number, z = 0): THREE.Mesh {
  const at = (y: number) => {
    const below = Math.max(0, h * 0.14 - y);
    return z + 0.11 * Math.min(1, below * 4) * Math.sin(below * 11);
  };
  const shape = new THREE.Shape();
  const n = 28;
  for (let i = 0; i <= n; i++) {
    const y = h / 2 - (h * i) / n;
    if (i) shape.lineTo(-at(y) - thick / 2, y);
    else shape.moveTo(-at(y) - thick / 2, y);
  }
  for (let i = n; i >= 0; i--) {
    const y = h / 2 - (h * i) / n;
    shape.lineTo(-at(y) + thick / 2, y);
  }
  // Drawn in (-z, y), pushed out along the width.
  const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1 });
  geo.translate(0, 0, -w / 2);
  geo.rotateY(Math.PI / 2);
  return outlined(geo, mat, 0.02);
}

/** A standing roll: rounded rims, a cardboard core, winding lines on top and a loose torn end behind. */
function paperRoll(mat: THREE.Material, r: number, h: number, tail = true): THREE.Group {
  const g = new THREE.Group();
  const core = r * 0.34;
  const e = 0.05;
  const profile = [
    [0.001, -h / 2],
    [r - e, -h / 2],
    [r - e * 0.3, -h / 2 + e * 0.3],
    [r, -h / 2 + e],
    [r, h / 2 - e],
    [r - e * 0.3, h / 2 - e * 0.3],
    [r - e, h / 2],
    [core, h / 2],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(outlined(new THREE.LatheGeometry(profile, 28), mat, 0.024));
  const hole = new THREE.Mesh(new THREE.CircleGeometry(core, 20), new THREE.MeshBasicMaterial({ color: 0x5a3d28 }));
  hole.rotation.x = -Math.PI / 2;
  hole.position.y = h / 2 + 0.004;
  g.add(hole);
  const ring = outlined(new THREE.TorusGeometry(core, 0.028, 8, 24), toon(0xc99a6b), 0.012);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = h / 2 + 0.01;
  g.add(ring);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xd8d0bd });
  for (const k of [0.55, 0.75]) {
    const l = new THREE.Mesh(new THREE.TorusGeometry(r * k, 0.007, 4, 28), lineMat);
    l.rotation.x = Math.PI / 2;
    l.position.y = h / 2 + 0.002;
    g.add(l);
  }
  if (!tail) return g;
  const loose = paperSheet(mat, r * 1.25, h * 0.75, false, true, 1);
  loose.scale.z = 0.35;
  loose.position.set(0, -h * 0.12, -r - 0.05);
  loose.rotation.x = 0.28;
  g.add(loose);
  return g;
}

/** A coloured paper band around a roll. */
function rollBand(r: number, h: number, y: number, color: number): THREE.Mesh {
  const m = outlined(new THREE.CylinderGeometry(r + 0.012, r + 0.012, h, 28, 1, true), toon(color, { side: THREE.DoubleSide }), 0.01);
  m.position.y = y;
  return m;
}

/** A bow: two loops and a knot. */
function bow(color: number, size: number): THREE.Group {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    const loop = outlined(new THREE.SphereGeometry(0.1 * size, 12, 10), toon(color), 0.014);
    loop.scale.set(1.25, 0.8, 0.55);
    loop.position.x = s * 0.12 * size;
    loop.rotation.z = s * 0.35;
    g.add(loop);
  }
  g.add(outlined(new THREE.SphereGeometry(0.055 * size, 10, 8), toon(color), 0.014));
  return g;
}

/** The Emperor's crown, cut out of a gilded cardboard tube. */
function tubeCrown(r: number): THREE.Group {
  const g = new THREE.Group();
  const gold = toon(0xffc21a, { side: THREE.DoubleSide });
  g.add(outlined(new THREE.CylinderGeometry(r, r * 0.92, 0.14, 24, 1, true), gold, 0.014));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spike = outlined(new THREE.ConeGeometry(r * 0.36, 0.2, 4), gold, 0.014);
    spike.position.set(Math.sin(a) * r, 0.15, Math.cos(a) * r);
    g.add(spike);
    const gem = outlined(new THREE.SphereGeometry(0.035, 8, 6), toon(i % 2 ? 0x19c8e8 : 0xff3d6e), 0.01);
    gem.position.set(Math.sin(a) * (r + 0.01), 0, Math.cos(a) * (r + 0.01));
    g.add(gem);
  }
  return g;
}

/**
 * The hero at an evolution stage (ТЗ 3.1): from a torn scrap to the Roll Emperor.
 * Big eyes, tiny legs, white gloves.
 */
export function buildPaperHero(model: PaperModel = 'piece'): CharParts {
  const group = new THREE.Group();
  const body = new THREE.Group();
  const legH = 0.2;
  const paperMat = toon(0xfbf8ef);
  let w: number;
  let h: number;
  switch (model) {
    case 'scrap': {
      // A small corner torn off on two sides.
      w = 0.46;
      h = 0.48;
      const s = paperSheet(paperMat, w, h, true, false, 2);
      s.rotation.z = 0.06;
      body.add(s);
      paperFace(body, 0, 0.9);
      break;
    }
    case 'piece':
      w = 0.56;
      h = 0.66;
      body.add(paperSheet(paperMat, w, h, true, false));
      paperFace(body, 0);
      break;
    case 'sheet':
      // A whole neat sheet: perforation top and bottom.
      w = 0.62;
      h = 0.8;
      body.add(paperSheet(paperMat, w, h, false, false));
      paperFace(body, 0.04, 1.05);
      break;
    case 'twoSheets': {
      // Two sheets side by side, still attached, each with its own face, bent into a slight V.
      const sw = 0.46;
      w = sw * 2;
      h = 0.74;
      for (const side of [-1, 1]) {
        const half = new THREE.Group();
        half.add(paperSheet(paperMat, sw, h, side < 0, side > 0, side > 0 ? 1 : 0));
        paperFace(half, 0.02, 0.85);
        half.position.x = side * sw * 0.5;
        half.rotation.y = -side * 0.18;
        half.position.z = 0.02;
        body.add(half);
      }
      break;
    }
    case 'threeSheets': {
      // A strip of three, perforated between them; the face lives on the top one.
      w = 0.58;
      const sh = 0.42;
      h = sh * 3;
      for (let i = 0; i < 3; i++) {
        const s = paperSheet(paperMat, w, sh, i === 2, false, i);
        s.position.y = (i - 1) * sh;
        s.rotation.z = (i - 1) * 0.03;
        body.add(s);
      }
      paperFace(body, sh, 1);
      break;
    }
    case 'ribbon': {
      w = 0.46;
      h = 1.34;
      body.add(wavyStrip(paperMat, w, h, PAPER_DEPTH));
      paperFace(body, h / 2 - 0.27, 1);
      break;
    }
    case 'premiumRibbon': {
      // Three plies, three colours, and a bow: premium.
      w = 0.5;
      h = 1.36;
      const ply = 0.075;
      body.add(wavyStrip(toon(0x9fe3ff), w, h, ply, -ply - 0.01));
      body.add(wavyStrip(toon(0xffb3d1), w, h, ply, -0.005));
      body.add(wavyStrip(paperMat, w, h, ply, ply));
      const face = new THREE.Group();
      face.position.z = ply * 1.5 - PAPER_DEPTH / 2;
      paperFace(face, h / 2 - 0.29, 1.05);
      body.add(face);
      const b = bow(0xff5fa2, 1.15);
      b.position.set(0.13, h / 2 + 0.05, 0.05);
      b.rotation.z = -0.25;
      body.add(b);
      break;
    }
    case 'halfRoll':
      w = 0.72;
      h = 0.56;
      body.add(paperRoll(paperMat, w / 2, h));
      paperFace(body, 0, 1.15, w / 2);
      break;
    case 'roll':
      w = 0.78;
      h = 0.86;
      body.add(paperRoll(paperMat, w / 2, h));
      body.add(rollBand(w / 2, 0.1, -h * 0.3, 0x7fd8ff));
      paperFace(body, 0.12, 1.25, w / 2);
      break;
    case 'megaRoll':
      // Family size: wide, two bands.
      w = 1.02;
      h = 0.92;
      body.add(paperRoll(paperMat, w / 2, h));
      body.add(rollBand(w / 2, 0.2, -h * 0.28, 0xff5b6e));
      body.add(rollBand(w / 2 + 0.004, 0.05, -h * 0.28, 0xffe14d));
      paperFace(body, 0.16, 1.45, w / 2);
      break;
    case 'emperor': {
      w = 0.96;
      h = 0.98;
      // No loose end: it would poke through the cape.
      body.add(paperRoll(paperMat, w / 2, h, false));
      body.add(rollBand(w / 2, 0.09, -h * 0.36, 0xffc21a));
      paperFace(body, 0.1, 1.4, w / 2);
      const crown = tubeCrown(0.26);
      crown.position.y = h / 2 + 0.09;
      body.add(crown);
      // The cape: hangs from the top rim and flares out behind.
      const cape = outlined(new THREE.CylinderGeometry(w / 2 + 0.03, w / 2 + 0.2, h * 0.92, 20, 1, true, Math.PI * 0.62, Math.PI * 0.76), toon(0xd6263f, { side: THREE.DoubleSide }), 0.016);
      cape.position.y = -0.02;
      body.add(cape);
      const fur = outlined(new THREE.TorusGeometry(w / 2 + 0.03, 0.055, 8, 20, Math.PI * 0.8), toon(0xffffff), 0.014);
      fur.rotation.x = Math.PI / 2;
      fur.rotation.z = Math.PI * 1.1;
      fur.position.y = h * 0.42;
      body.add(fur);
      break;
    }
  }

  const bodyY = legH + h / 2;
  body.position.y = bodyY;
  group.add(body);

  // Arms come out of the sides at "chest" height (for tall strips: the top sheet).
  const tall = model === 'threeSheets' || model === 'ribbon' || model === 'premiumRibbon';
  const armY = tall ? bodyY + h * 0.2 : bodyY - 0.02;
  const armL = limb(0.24, glove());
  armL.position.set(-w / 2 - 0.01, armY, 0);
  armL.rotation.z = -0.35;
  const armR = limb(0.24, glove());
  armR.position.set(w / 2 + 0.01, armY, 0);
  armR.rotation.z = 0.35;
  group.add(armL, armR);

  const legL = limb(legH, shoe(0xff4d5e));
  legL.position.set(-0.11, legH, 0);
  const legR = limb(legH, shoe(0xff4d5e));
  legR.position.set(0.11, legH, 0);
  group.add(legL, legR);

  return { group, body, armL, armR, legL, legR, ...hands(armL, armR), flashMats: [paperMat], bodyY, labelY: bodyY + h / 2 + (model === 'emperor' ? 0.55 : 0.25) };
}

/** Taper a tube's rings so it gets thin at both ends. */
function taperTube(geo: THREE.TubeGeometry, path: THREE.Curve<THREE.Vector3>, tubular: number, radial: number): void {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    const c = path.getPointAt(t);
    const s = Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * t)), 0.55);
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, k).sub(c).multiplyScalar(s).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
}

/** Banana Valery: angry, bent, on tiny legs. */
export function buildBanana(): CharParts {
  const group = new THREE.Group();
  const body = new THREE.Group();
  const legH = 0.2;

  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.1, 0.0, 0),
    new THREE.Vector3(-0.05, 0.32, 0),
    new THREE.Vector3(-0.04, 0.68, 0),
    new THREE.Vector3(0.1, 0.98, 0),
    new THREE.Vector3(0.24, 1.12, 0),
  ]);
  const tubular = 24;
  const radial = 12;
  const geo = new THREE.TubeGeometry(path, tubular, 0.21, radial, false);
  taperTube(geo, path, tubular, radial);
  const yellow = toon(0xffd93b);
  body.add(outlined(geo, yellow, 0.025));

  const brown = toon(0x5a3a1a);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), brown);
  tip.position.copy(path.getPointAt(0));
  body.add(tip);
  const stem = outlined(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 8), brown, 0.015);
  const end = path.getPointAt(1);
  stem.position.set(end.x + 0.04, end.y + 0.03, 0);
  stem.rotation.z = -0.8;
  body.add(stem);
  const spotMat = new THREE.MeshBasicMaterial({ color: 0x8a6420 });
  for (const [x, y] of [
    [0.08, 0.35],
    [-0.12, 0.82],
    [0.12, 0.6],
  ]) {
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), spotMat);
    s.position.set(x, y, 0.17);
    body.add(s);
  }

  body.add(eye(-0.08, 0.66, 0.13, 0.08, true));
  body.add(eye(0.08, 0.66, 0.13, 0.08, true));
  const browMat = new THREE.MeshBasicMaterial({ color: BLACK });
  for (const x of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.028, 0.03), browMat);
    b.position.set(x * 0.08, 0.77, 0.19);
    b.rotation.z = x * 0.45;
    body.add(b);
  }
  body.add(mouth(0.47, 0.18, false, 0.05));

  const bodyY = legH;
  body.position.y = bodyY;
  group.add(body);

  const armL = limb(0.26, glove());
  armL.position.set(-0.2, bodyY + 0.5, 0);
  armL.rotation.z = -0.4;
  const armR = limb(0.26, glove());
  armR.position.set(0.18, bodyY + 0.5, 0);
  armR.rotation.z = 0.4;
  group.add(armL, armR);

  const legL = limb(legH, shoe(0x3a7bff));
  legL.position.set(-0.1, legH + 0.02, 0);
  const legR = limb(legH, shoe(0x3a7bff));
  legR.position.set(0.12, legH + 0.02, 0);
  group.add(legL, legR);

  return { group, body, armL, armR, legL, legR, ...hands(armL, armR), flashMats: [yellow], bodyY, labelY: 1.6 };
}

/** Folded paper plane, nose along +z. Shared geometry: build as many as you like. */
let planeGeo: THREE.BufferGeometry | null = null;
let planeEdges: THREE.EdgesGeometry | null = null;
const planeMat = toon(0xfbf8ef);
planeMat.side = THREE.DoubleSide;
const planeLineMat = new THREE.LineBasicMaterial({ color: 0x1d1424 });
export function buildPaperPlane(): THREE.Group {
  if (!planeGeo) {
    const nose = [0, 0, 0.36];
    const tail = [0, 0, -0.24];
    const wl = [-0.3, 0.05, -0.26];
    const wr = [0.3, 0.05, -0.26];
    const keel = [0, -0.09, -0.2];
    planeGeo = new THREE.BufferGeometry();
    planeGeo.setAttribute('position', new THREE.Float32BufferAttribute([...nose, ...tail, ...wl, ...nose, ...wr, ...tail, ...nose, ...tail, ...keel], 3));
    planeGeo.computeVertexNormals();
    planeEdges = new THREE.EdgesGeometry(planeGeo);
  }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(planeGeo, planeMat));
  g.add(new THREE.LineSegments(planeEdges!, planeLineMat));
  return g;
}

export function buildPeel(): THREE.Group {
  const g = new THREE.Group();
  const mat = toon(0xffd93b);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    const petal = outlined(new THREE.SphereGeometry(1, 10, 8), mat, 0.02);
    petal.scale.set(0.08, 0.025, 0.24);
    petal.position.set(Math.sin(a) * 0.16, 0.02, Math.cos(a) * 0.16);
    petal.rotation.y = a;
    g.add(petal);
  }
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), toon(0xe8c23a));
  c.scale.y = 0.6;
  g.add(c);
  return g;
}

/** Attach arms and legs around a body group. */
function rig(
  body: THREE.Group,
  o: { bodyY: number; armY: number; armX: number; armLen?: number; legX: number; legH: number; shoe: number; flashMats: THREE.MeshToonMaterial[]; labelY: number },
): CharParts {
  const group = new THREE.Group();
  body.position.y = o.bodyY;
  group.add(body);
  const armLen = o.armLen ?? 0.24;
  const armL = limb(armLen, glove());
  armL.position.set(-o.armX, o.armY, 0);
  armL.rotation.z = -0.35;
  const armR = limb(armLen, glove());
  armR.position.set(o.armX, o.armY, 0);
  armR.rotation.z = 0.35;
  const legL = limb(o.legH, shoe(o.shoe));
  legL.position.set(-o.legX, o.legH, 0);
  const legR = limb(o.legH, shoe(o.shoe));
  legR.position.set(o.legX, o.legH, 0);
  group.add(armL, armR, legL, legR);
  return { group, body, armL, armR, legL, legR, ...hands(armL, armR), flashMats: o.flashMats, bodyY: o.bodyY, labelY: o.labelY };
}

function brows(body: THREE.Group, y: number, z: number, dx: number, w = 0.11): void {
  const mat = new THREE.MeshBasicMaterial({ color: BLACK });
  for (const x of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.026, 0.03), mat);
    b.position.set(x * dx, y, z);
    b.rotation.z = x * 0.45;
    body.add(b);
  }
}

/** Match Seryozha: a wooden stick with a red head that sometimes catches fire. */
export function buildMatch(): CharParts {
  const body = new THREE.Group();
  const wood = toon(0xf0cf8a);
  body.add(outlined(new THREE.CylinderGeometry(0.075, 0.075, 0.95, 10), wood, 0.02));
  body.children[0].position.y = 0.475;
  const headMat = toon(0xe8333f);
  const head = outlined(new THREE.SphereGeometry(0.14, 14, 10), headMat, 0.02);
  head.scale.set(1, 1.35, 1);
  head.position.y = 1.0;
  body.add(head);
  body.add(eye(-0.07, 0.68, 0.07, 0.065, true));
  body.add(eye(0.07, 0.68, 0.07, 0.065, true));
  brows(body, 0.77, 0.11, 0.07, 0.08);
  body.add(mouth(0.52, 0.08, false, 0.035));
  return rig(body, { bodyY: 0.18, armY: 0.6, armX: 0.09, armLen: 0.22, legX: 0.05, legH: 0.18, shoe: 0x2f2f2f, flashMats: [wood, headMat], labelY: 1.55 });
}

/** Angry Dumpling: a fat pleated pelmen with tiny legs. */
export function buildDumpling(): CharParts {
  const body = new THREE.Group();
  const dough = toon(0xf6ecd4);
  const blob = outlined(new THREE.SphereGeometry(0.45, 20, 14), dough, 0.025);
  blob.scale.set(1.05, 0.7, 0.85);
  blob.position.y = 0.32;
  body.add(blob);
  for (let i = -3; i <= 3; i++) {
    const pleat = outlined(new THREE.SphereGeometry(0.09, 10, 8), dough, 0.015);
    pleat.scale.set(0.8, 1.2, 0.5);
    pleat.position.set(i * 0.1, 0.62 - Math.abs(i) * 0.03, 0);
    pleat.rotation.z = -i * 0.15;
    body.add(pleat);
  }
  body.add(eye(-0.13, 0.38, 0.33, 0.085, true));
  body.add(eye(0.13, 0.38, 0.33, 0.085, true));
  brows(body, 0.5, 0.37, 0.13, 0.13);
  body.add(mouth(0.2, 0.36, false, 0.07));
  return rig(body, { bodyY: 0.15, armY: 0.45, armX: 0.46, legX: 0.16, legH: 0.15, shoe: 0x6b4a2a, flashMats: [dough], labelY: 1.15 });
}

/** Cookie Crumb: small, lumpy, furious. */
export function buildCrumb(): CharParts {
  const body = new THREE.Group();
  const cookie = toon(0xd69a4a);
  const lump = outlined(new THREE.IcosahedronGeometry(0.24, 0), cookie, 0.02);
  lump.scale.set(1.1, 0.9, 1);
  lump.position.y = 0.22;
  body.add(lump);
  const chipMat = new THREE.MeshBasicMaterial({ color: 0x4a2a12 });
  for (const [x, y, z] of [
    [-0.14, 0.34, 0.14],
    [0.17, 0.12, 0.13],
    [0.05, 0.4, -0.12],
    [-0.18, 0.1, -0.08],
  ]) {
    const chip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), chipMat);
    chip.position.set(x, y, z);
    body.add(chip);
  }
  body.add(eye(-0.08, 0.27, 0.19, 0.075, true));
  body.add(eye(0.08, 0.27, 0.19, 0.075, true));
  brows(body, 0.37, 0.23, 0.08, 0.09);
  body.add(mouth(0.12, 0.22, false, 0.04));
  return rig(body, { bodyY: 0.14, armY: 0.36, armX: 0.24, armLen: 0.18, legX: 0.08, legH: 0.14, shoe: 0x8a3ad6, flashMats: [cookie], labelY: 0.85 });
}

/** Lonely Sock: a striped sock standing on its heel, looking for its pair. */
export function buildSock(): CharParts {
  const body = new THREE.Group();
  const knit = toon(0xf4f1ea);
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.95, 0),
    new THREE.Vector3(0, 0.45, 0),
    new THREE.Vector3(0, 0.16, 0.02),
    new THREE.Vector3(0, 0.1, 0.22),
    new THREE.Vector3(0, 0.1, 0.36),
  ]);
  const geo = new THREE.TubeGeometry(path, 24, 0.17, 12, false);
  body.add(outlined(geo, knit, 0.02));
  const cuff = outlined(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 14, 1, true), toon(0xe8333f), 0.02);
  cuff.position.y = 0.9;
  body.add(cuff);
  const stripeMat = toon(0x3a7bff);
  for (const y of [0.62, 0.74]) {
    const s = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.025, 6, 20), stripeMat);
    s.rotation.x = Math.PI / 2;
    s.position.y = y;
    body.add(s);
  }
  const heel = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), toon(0xe8333f));
  heel.position.set(0, 0.12, -0.07);
  body.add(heel);
  body.add(eye(-0.07, 0.5, 0.15, 0.07, true));
  body.add(eye(0.07, 0.5, 0.15, 0.07, true));
  brows(body, 0.6, 0.18, 0.07, 0.08);
  body.add(mouth(0.36, 0.17, false, 0.04));
  return rig(body, { bodyY: 0.1, armY: 0.6, armX: 0.19, armLen: 0.2, legX: 0.08, legH: 0.1, shoe: 0xe8333f, flashMats: [knit], labelY: 1.35 });
}

/** Pickle in a Hat: just stands there. Suspicious. */
export function buildPickle(): CharParts {
  const body = new THREE.Group();
  const green = toon(0x5fae3a);
  const capsule = outlined(new THREE.CapsuleGeometry(0.2, 0.5, 6, 14), green, 0.02);
  capsule.position.y = 0.45;
  body.add(capsule);
  const wart = toon(0x7fcf4f);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.1;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), wart);
    b.position.set(Math.cos(a) * 0.2, 0.25 + (i % 5) * 0.11, Math.sin(a) * 0.2);
    body.add(b);
  }
  const hatMat = toon(0x2a2433);
  const brim = outlined(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 18), hatMat, 0.015);
  brim.position.y = 0.88;
  body.add(brim);
  const crown = outlined(new THREE.CylinderGeometry(0.15, 0.17, 0.3, 16), hatMat, 0.015);
  crown.position.y = 1.03;
  body.add(crown);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.06, 16), toon(0xe8333f));
  band.position.y = 0.93;
  body.add(band);
  // Half-closed, suspicious eyes.
  for (const x of [-0.08, 0.08]) {
    body.add(eye(x, 0.62, 0.15, 0.065, false));
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 0.08), green);
    lid.position.set(x, 0.665, 0.2);
    body.add(lid);
  }
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.02), new THREE.MeshBasicMaterial({ color: BLACK }));
  m.position.set(0.02, 0.47, 0.2);
  m.rotation.z = 0.15;
  body.add(m);
  return rig(body, { bodyY: 0.12, armY: 0.5, armX: 0.21, armLen: 0.18, legX: 0.08, legH: 0.12, shoe: 0x2a2433, flashMats: [green], labelY: 1.45 });
}

/** Money Rubber Band: a springy loop with a face. */
export function buildRubber(): CharParts {
  const body = new THREE.Group();
  const rubber = toon(0xff6fa8);
  const loop = outlined(new THREE.TorusGeometry(0.3, 0.075, 10, 28), rubber, 0.02);
  loop.scale.set(1, 1.15, 1);
  loop.position.y = 0.4;
  body.add(loop);
  // Face sits inside the loop, on a little bar.
  const face = new THREE.Group();
  face.position.set(0, 0.42, 0.02);
  face.add(eye(-0.08, 0.04, 0.04, 0.075, true));
  face.add(eye(0.08, 0.04, 0.04, 0.075, true));
  const m = mouth(-0.1, 0.05, true, 0.05);
  face.add(m);
  body.add(face);
  brows(body, 0.55, 0.1, 0.08, 0.09);
  return rig(body, { bodyY: 0.14, armY: 0.5, armX: 0.36, armLen: 0.2, legX: 0.1, legH: 0.14, shoe: 0xffffff, flashMats: [rubber], labelY: 1.25 });
}

/** Cockroach in a Suit: brown, antennae, jacket and a red tie. */
export function buildRoach(): CharParts {
  const body = new THREE.Group();
  const shell = toon(0x7a4a26);
  const torso = outlined(new THREE.SphereGeometry(0.26, 16, 12), shell, 0.02);
  torso.scale.set(0.95, 1.35, 0.8);
  torso.position.y = 0.42;
  body.add(torso);
  const jacket = toon(0x2f3f6b);
  const coat = outlined(new THREE.CylinderGeometry(0.24, 0.27, 0.4, 14, 1, true, Math.PI * 0.62, Math.PI * 1.76), jacket, 0.015);
  coat.position.y = 0.33;
  body.add(coat);
  const tie = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 4), toon(0xe8333f));
  tie.rotation.x = Math.PI;
  tie.position.set(0, 0.38, 0.22);
  body.add(tie);
  const head = outlined(new THREE.SphereGeometry(0.17, 14, 10), shell, 0.02);
  head.position.y = 0.82;
  body.add(head);
  for (const x of [-1, 1]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 5), new THREE.MeshBasicMaterial({ color: BLACK }));
    ant.position.set(x * 0.1, 1.1, -0.02);
    ant.rotation.z = -x * 0.5;
    body.add(ant);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), new THREE.MeshBasicMaterial({ color: BLACK }));
    tip.position.set(x * 0.21, 1.3, -0.02);
    body.add(tip);
  }
  body.add(eye(-0.07, 0.86, 0.12, 0.065, false));
  body.add(eye(0.07, 0.86, 0.12, 0.065, false));
  body.add(mouth(0.74, 0.15, true, 0.04));
  return rig(body, { bodyY: 0.14, armY: 0.6, armX: 0.27, armLen: 0.22, legX: 0.09, legH: 0.14, shoe: 0x1d1424, flashMats: [shell], labelY: 1.6 });
}

/** Q-Tip: an upright cotton swab with a face, skewered by a second swab that pokes front and back. */
export function buildQtip(): CharParts {
  const body = new THREE.Group();
  const stickMat = toon(0xf2f6ff);
  const cotton = toon(0xffffff);
  const stick = outlined(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), stickMat, 0.015);
  stick.position.y = 0.38;
  body.add(stick);
  const head = outlined(new THREE.SphereGeometry(0.2, 14, 10), cotton, 0.02);
  head.scale.set(1, 1.3, 1);
  head.position.y = 0.88;
  body.add(head);
  body.add(eye(-0.07, 0.92, 0.16, 0.06, true));
  body.add(eye(0.07, 0.92, 0.16, 0.06, true));
  brows(body, 1.0, 0.18, 0.07, 0.08);
  body.add(mouth(0.8, 0.18, false, 0.035));
  // The poking swab, sticking out both ways.
  const spear = new THREE.Group();
  const shaft = outlined(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 8), toon(0x7fd8ff), 0.015);
  shaft.rotation.x = Math.PI / 2;
  spear.add(shaft);
  for (const z of [-0.68, 0.68]) {
    const tip = outlined(new THREE.SphereGeometry(0.1, 12, 8), cotton, 0.015);
    tip.scale.set(1, 1, 1.4);
    tip.position.z = z;
    spear.add(tip);
  }
  spear.position.y = 0.5;
  body.add(spear);
  return rig(body, { bodyY: 0.16, armY: 0.52, armX: 0.1, armLen: 0.2, legX: 0.06, legH: 0.16, shoe: 0x3fa8ff, flashMats: [stickMat, cotton], labelY: 1.5 });
}

/** Bath Plug: a fat rubber stopper with a chain and ring on top. Grumpy. */
export function buildPlug(): CharParts {
  const body = new THREE.Group();
  const rubber = toon(0x3a3f55);
  const plug = outlined(new THREE.CylinderGeometry(0.4, 0.3, 0.55, 18), rubber, 0.025);
  plug.position.y = 0.3;
  body.add(plug);
  const metal = toon(0xd8dee8);
  const cap = outlined(new THREE.CylinderGeometry(0.42, 0.42, 0.07, 18), metal, 0.015);
  cap.position.y = 0.6;
  body.add(cap);
  const ring = outlined(new THREE.TorusGeometry(0.12, 0.035, 8, 16), metal, 0.012);
  ring.position.y = 0.82;
  body.add(ring);
  for (let i = 0; i < 3; i++) {
    const link = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 6, 10), metal);
    link.position.set(0, 0.66 + i * 0.06, 0);
    link.rotation.y = i % 2 ? Math.PI / 2 : 0;
    body.add(link);
  }
  body.add(eye(-0.12, 0.4, 0.33, 0.08, true));
  body.add(eye(0.12, 0.4, 0.33, 0.08, true));
  brows(body, 0.5, 0.37, 0.12, 0.12);
  body.add(mouth(0.22, 0.33, false, 0.07));
  return rig(body, { bodyY: 0.14, armY: 0.4, armX: 0.42, legX: 0.15, legH: 0.14, shoe: 0xffd23f, flashMats: [rubber], labelY: 1.25 });
}

/** One slice of toast, standing: crust and crumb. */
function toastSlice(size = 1): THREE.Group {
  const g = new THREE.Group();
  g.add(outlined(new RoundedBoxGeometry(0.42 * size, 0.42 * size, 0.1 * size, 2, 0.05 * size), toon(0xb8702f), 0.018));
  for (const s of [-1, 1]) {
    const crumb = new THREE.Mesh(new RoundedBoxGeometry(0.33 * size, 0.33 * size, 0.02, 1, 0.01), toon(0xf6cf86));
    crumb.position.z = s * 0.05 * size;
    g.add(crumb);
  }
  return g;
}

/** Toast in flight. */
export function buildToast(): THREE.Group {
  return toastSlice(1.7);
}

/** Toaster with Legs: chrome, two slices sticking out, a lever on the side. */
export function buildToaster(): CharParts {
  const body = new THREE.Group();
  const shell = toon(0xc9d6e6);
  const box = outlined(new RoundedBoxGeometry(0.9, 0.62, 0.52, 3, 0.14), shell, 0.022);
  box.position.y = 0.36;
  body.add(box);
  const base = outlined(new RoundedBoxGeometry(0.94, 0.12, 0.56, 2, 0.05), toon(0xff5b6e), 0.018);
  base.position.y = 0.08;
  body.add(base);
  for (const z of [-0.11, 0.11]) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.13), new THREE.MeshBasicMaterial({ color: BLACK }));
    slot.position.set(0, 0.672, z);
    body.add(slot);
    const t = toastSlice();
    t.position.set(z * 0.5, 0.76 + (z > 0 ? 0 : 0.08), z);
    t.rotation.z = z;
    body.add(t);
  }
  const lever = outlined(new RoundedBoxGeometry(0.1, 0.07, 0.16, 2, 0.03), toon(0x3a3f55), 0.014);
  lever.position.set(0.48, 0.52, 0);
  body.add(lever);
  body.add(eye(-0.15, 0.42, 0.25, 0.095, true), eye(0.15, 0.42, 0.25, 0.095, true));
  brows(body, 0.55, 0.29, 0.15, 0.14);
  body.add(mouth(0.22, 0.27, false, 0.07));
  return rig(body, { bodyY: 0.18, armY: 0.45, armX: 0.47, legX: 0.2, legH: 0.18, shoe: 0xff5b6e, flashMats: [shell], labelY: 1.45 });
}

/** Slippery Soap: a pink bar in foam. */
export function buildSoap(): CharParts {
  const body = new THREE.Group();
  const pink = toon(0xff9ad5);
  const bar = outlined(new RoundedBoxGeometry(0.72, 0.5, 0.36, 4, 0.17), pink, 0.022);
  bar.position.y = 0.32;
  body.add(bar);
  const foam = toon(0xf2fbff);
  for (const [x, y, z, r] of [[-0.2, 0.6, 0.02, 0.13], [0.02, 0.66, -0.02, 0.17], [0.22, 0.59, 0.03, 0.12], [0.32, 0.5, -0.05, 0.08], [-0.34, 0.48, -0.03, 0.09], [0.1, 0.84, 0, 0.07]]) {
    const b = outlined(new THREE.SphereGeometry(r, 10, 8), foam, 0.014);
    b.position.set(x, y, z);
    body.add(b);
  }
  body.add(eye(-0.12, 0.36, 0.17, 0.08, false), eye(0.12, 0.36, 0.17, 0.08, false));
  body.add(mouth(0.22, 0.19, true, 0.06));
  return rig(body, { bodyY: 0.12, armY: 0.4, armX: 0.37, armLen: 0.2, legX: 0.14, legH: 0.14, shoe: 0x5fe0ff, flashMats: [pink], labelY: 1.3 });
}

/** Robot Vacuum: a dark disc with a red bumper; the mouth is the nozzle. */
export function buildVacuum(): CharParts {
  const body = new THREE.Group();
  const shell = toon(0x4a5068);
  const disc = outlined(new THREE.CylinderGeometry(0.52, 0.56, 0.3, 24), shell, 0.025);
  disc.position.y = 0.2;
  body.add(disc);
  const lid = outlined(new THREE.CylinderGeometry(0.4, 0.46, 0.08, 24), toon(0x7d86a8), 0.018);
  lid.position.y = 0.38;
  body.add(lid);
  const bumper = outlined(new THREE.TorusGeometry(0.55, 0.06, 8, 20, Math.PI), toon(0xff5b6e), 0.016);
  bumper.rotation.x = Math.PI / 2;
  bumper.position.y = 0.12;
  body.add(bumper);
  // Eyes on a turret, so they are seen from above.
  const turret = outlined(new THREE.SphereGeometry(0.24, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(0x9fe3ff), 0.018);
  turret.position.y = 0.41;
  body.add(turret);
  body.add(eye(-0.1, 0.56, 0.17, 0.085, true), eye(0.1, 0.56, 0.17, 0.085, true));
  brows(body, 0.67, 0.2, 0.1, 0.11);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshBasicMaterial({ color: BLACK }));
  hole.position.set(0, 0.24, 0.55);
  body.add(hole);
  const ring = outlined(new THREE.TorusGeometry(0.14, 0.035, 8, 18), toon(0xffe14d), 0.012);
  ring.position.copy(hole.position);
  body.add(ring);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2bff6a }));
  led.position.set(0, 0.68, -0.04);
  body.add(led);
  return rig(body, { bodyY: 0.12, armY: 0.32, armX: 0.55, armLen: 0.18, legX: 0.22, legH: 0.12, shoe: 0x2a2433, flashMats: [shell], labelY: 1.2 });
}

/** Jelly Vasya: a wobbling green dome on a plate, with a cherry. */
export function buildJelly(): CharParts {
  const body = new THREE.Group();
  const jelly = toon(0x5fe08a, { emissive: 0x000000 });
  const profile = [[0.001, 0.72], [0.2, 0.7], [0.32, 0.6], [0.37, 0.45], [0.41, 0.25], [0.47, 0.1], [0.46, 0.03], [0.001, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)).reverse();
  const geo = new THREE.LatheGeometry(profile, 32);
  // Flutes, like out of a mould.
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const k = 1 + 0.07 * Math.cos(Math.atan2(z, x) * 8) * Math.min(1, (0.72 - y) * 3);
    pos.setXYZ(i, x * k, y, z * k);
  }
  geo.computeVertexNormals();
  body.add(outlined(geo, jelly, 0.022));
  const shine = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  shine.scale.set(1.5, 0.8, 0.5);
  shine.position.set(-0.17, 0.63, 0.17);
  shine.rotation.z = 0.5;
  body.add(shine);
  const cherry = outlined(new THREE.SphereGeometry(0.1, 12, 8), toon(0xff3d5a), 0.016);
  cherry.position.y = 0.79;
  body.add(cherry);
  body.add(eye(-0.13, 0.42, 0.33, 0.09, false), eye(0.13, 0.42, 0.33, 0.09, false));
  body.add(mouth(0.27, 0.46, true, 0.08));
  const plate = outlined(new THREE.CylinderGeometry(0.54, 0.4, 0.07, 24), toon(0xffffff), 0.016);
  body.add(plate);
  return rig(body, { bodyY: 0.17, armY: 0.42, armX: 0.44, legX: 0.15, legH: 0.16, shoe: 0xff5fa2, flashMats: [jelly], labelY: 1.35 });
}

/** Sausage Ninja: black band with loose ends, a skewer on the back. */
export function buildNinja(): CharParts {
  const body = new THREE.Group();
  const skin = toon(0xd9603f);
  const sausage = outlined(new THREE.CapsuleGeometry(0.19, 0.6, 6, 16), skin, 0.02);
  sausage.position.y = 0.5;
  body.add(sausage);
  for (const y of [0.98, 0.02]) {
    const knot = outlined(new THREE.SphereGeometry(0.055, 8, 6), toon(0xb04a30), 0.012);
    knot.position.y = y;
    body.add(knot);
  }
  for (const y of [0.24, 0.33]) {
    const grill = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.014, 5, 18, Math.PI * 0.8), toon(0x7a2f1c));
    grill.position.y = y;
    grill.rotation.set(Math.PI / 2, 0, -0.95 * Math.PI + Math.PI * 1.05);
    body.add(grill);
  }
  const cloth = toon(0x2a2433);
  const band = outlined(new THREE.CylinderGeometry(0.215, 0.215, 0.2, 18), cloth, 0.014);
  band.position.y = 0.68;
  body.add(band);
  for (const s of [-1, 1]) {
    const end = outlined(new THREE.BoxGeometry(0.08, 0.3, 0.025), cloth, 0.012);
    end.position.set(s * 0.07, 0.58, -0.27);
    end.rotation.set(0.6, 0, s * 0.35);
    body.add(end);
  }
  body.add(eye(-0.08, 0.69, 0.17, 0.068, true), eye(0.08, 0.69, 0.17, 0.068, true));
  const skewer = outlined(new THREE.CylinderGeometry(0.02, 0.02, 1.05, 6), toon(0xd8dee8), 0.012);
  skewer.position.set(0, 0.6, -0.23);
  skewer.rotation.z = 0.7;
  body.add(skewer);
  const hilt = outlined(new THREE.SphereGeometry(0.055, 8, 6), toon(0xffe14d), 0.012);
  hilt.position.set(-0.35, 1.0, -0.23);
  body.add(hilt);
  return rig(body, { bodyY: 0.16, armY: 0.6, armX: 0.2, armLen: 0.22, legX: 0.08, legH: 0.18, shoe: 0x2a2433, flashMats: [skin], labelY: 1.5 });
}

/** Hugging Cactus: spikes, a flower and the kindest smile. */
export function buildCactus(): CharParts {
  const body = new THREE.Group();
  const green = toon(0x3fae5a);
  const trunk = outlined(new THREE.CapsuleGeometry(0.24, 0.5, 6, 16), green, 0.022);
  trunk.position.y = 0.5;
  body.add(trunk);
  for (const s of [-1, 1]) {
    const arm = outlined(new THREE.CapsuleGeometry(0.09, 0.16, 4, 10), green, 0.018);
    arm.position.set(s * 0.32, 0.66 + s * 0.06, -0.02);
    body.add(arm);
    const joint = outlined(new THREE.SphereGeometry(0.09, 10, 8), green, 0.018);
    joint.position.set(s * 0.26, 0.56 + s * 0.06, -0.02);
    body.add(joint);
  }
  const thorn = new THREE.ConeGeometry(0.018, 0.12, 4);
  const pale = new THREE.MeshBasicMaterial({ color: 0xfff6d8 });
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4;
    const y = 0.2 + (i / 26) * 0.62;
    // The face stays smooth.
    if (Math.sin(a) > 0.72 && y > 0.36) continue;
    const m = new THREE.Mesh(thorn, pale);
    const dir = new THREE.Vector3(Math.cos(a), 0.25, Math.sin(a)).normalize();
    m.position.set(Math.cos(a) * 0.27, y, Math.sin(a) * 0.27);
    m.quaternion.setFromUnitVectors(up, dir);
    body.add(m);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const petal = outlined(new THREE.SphereGeometry(0.075, 8, 6), toon(0xff7fc0), 0.012);
    petal.position.set(0.05 + Math.cos(a) * 0.08, 1.0, Math.sin(a) * 0.08);
    body.add(petal);
  }
  const heart = outlined(new THREE.SphereGeometry(0.055, 8, 6), toon(0xffe14d), 0.01);
  heart.position.set(0.05, 1.05, 0);
  body.add(heart);
  body.add(eye(-0.09, 0.62, 0.2, 0.08, false), eye(0.09, 0.62, 0.2, 0.08, false));
  body.add(mouth(0.48, 0.23, true, 0.07));
  return rig(body, { bodyY: 0.14, armY: 0.5, armX: 0.24, armLen: 0.3, legX: 0.1, legH: 0.16, shoe: 0xc9653a, flashMats: [green], labelY: 1.6 });
}

/** Doomsday Microwave: the face is behind the glass. Glows red while it counts down. */
export function buildMicrowave(): CharParts {
  const body = new THREE.Group();
  const shell = toon(0xf4f1e6);
  const box = outlined(new RoundedBoxGeometry(1.0, 0.66, 0.56, 2, 0.08), shell, 0.024);
  box.position.y = 0.36;
  body.add(box);
  const glass = new THREE.Mesh(new RoundedBoxGeometry(0.64, 0.46, 0.04, 2, 0.015), toon(0x2f3550));
  glass.position.set(-0.13, 0.36, 0.275);
  body.add(glass);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.46, 0.03), toon(0xb9c0cf));
  panel.position.set(0.35, 0.36, 0.275);
  body.add(panel);
  const clock = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.02), new THREE.MeshBasicMaterial({ color: 0x2bff6a }));
  clock.position.set(0.35, 0.51, 0.295);
  body.add(clock);
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), new THREE.MeshBasicMaterial({ color: i === 5 ? 0xff4d5e : BLACK }));
    b.position.set(0.315 + (i % 2) * 0.075, 0.38 - Math.floor(i / 2) * 0.09, 0.295);
    body.add(b);
  }
  body.add(eye(-0.25, 0.42, 0.29, 0.085, true), eye(-0.02, 0.42, 0.29, 0.085, true));
  const grin = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.09, 0.03, 1, 0.01), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  grin.position.set(-0.135, 0.24, 0.3);
  body.add(grin);
  for (let i = -1; i <= 1; i++) {
    const gap = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.09, 0.034), new THREE.MeshBasicMaterial({ color: BLACK }));
    gap.position.set(-0.135 + i * 0.075, 0.24, 0.3);
    body.add(gap);
  }
  return rig(body, { bodyY: 0.18, armY: 0.42, armX: 0.52, legX: 0.24, legH: 0.18, shoe: 0x3a3f55, flashMats: [shell], labelY: 1.35 });
}

/** Sumo Watermelon: stripes, a belt and a topknot. */
export function buildMelon(): CharParts {
  const body = new THREE.Group();
  const rind = toon(0x4fbf57);
  const ball = outlined(new THREE.SphereGeometry(0.52, 24, 16), rind, 0.025);
  ball.position.y = 0.5;
  body.add(ball);
  const dark = toon(0x1f7a3a);
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI;
    const s = new THREE.Mesh(new THREE.TorusGeometry(0.515, 0.03, 5, 30), dark);
    s.position.y = 0.5;
    s.rotation.y = a;
    body.add(s);
  }
  const belt = outlined(new THREE.CylinderGeometry(0.53, 0.47, 0.16, 24), toon(0xffffff), 0.018);
  belt.position.y = 0.26;
  body.add(belt);
  const flap = outlined(new RoundedBoxGeometry(0.2, 0.26, 0.05, 2, 0.02), toon(0xff4d5e), 0.016);
  flap.position.set(0, 0.17, 0.52);
  body.add(flap);
  const hair = toon(0x2a2433);
  const cap = outlined(new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), hair, 0.016);
  cap.position.y = 0.95;
  body.add(cap);
  const knot = outlined(new THREE.SphereGeometry(0.09, 10, 8), hair, 0.016);
  knot.position.set(0, 1.18, -0.03);
  body.add(knot);
  body.add(eye(-0.16, 0.66, 0.43, 0.1, true), eye(0.16, 0.66, 0.43, 0.1, true));
  brows(body, 0.79, 0.45, 0.16, 0.15);
  body.add(mouth(0.45, 0.53, false, 0.08));
  return rig(body, { bodyY: 0.14, armY: 0.6, armX: 0.52, armLen: 0.26, legX: 0.2, legH: 0.16, shoe: 0xf6cf9a, flashMats: [rind], labelY: 1.7 });
}

/** Half of the watermelon: red inside out front, and very offended. */
export function buildMelonHalf(): CharParts {
  const body = new THREE.Group();
  const rind = toon(0x2f9a45);
  // Half a ball, its cut facing forward (+z).
  const shell = outlined(new THREE.SphereGeometry(0.38, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), rind, 0.022);
  shell.rotation.x = -Math.PI / 2;
  shell.position.set(0, 0.4, 0.05);
  body.add(shell);
  const white = outlined(new THREE.CylinderGeometry(0.38, 0.38, 0.03, 26), toon(0xe9ffd9), 0.018);
  white.rotation.x = Math.PI / 2;
  white.position.set(0, 0.4, 0.05);
  body.add(white);
  const flesh = toon(0xff4d5e);
  const red = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.04, 26), flesh);
  red.rotation.x = Math.PI / 2;
  red.position.set(0, 0.4, 0.06);
  body.add(red);
  for (let i = 0; i < 7; i++) {
    const a = -0.3 + (i / 7) * Math.PI * 2;
    const seed = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 5), new THREE.MeshBasicMaterial({ color: BLACK }));
    seed.scale.set(0.8, 1.3, 0.5);
    seed.position.set(Math.cos(a) * 0.26, 0.4 + Math.sin(a) * 0.26, 0.085);
    body.add(seed);
  }
  body.add(eye(-0.1, 0.46, 0.08, 0.08, true), eye(0.1, 0.46, 0.08, 0.08, true));
  brows(body, 0.57, 0.12, 0.1, 0.1);
  body.add(mouth(0.28, 0.09, false, 0.055));
  return rig(body, { bodyY: 0.14, armY: 0.5, armX: 0.38, armLen: 0.2, legX: 0.12, legH: 0.18, shoe: 0xf6cf9a, flashMats: [rind, flesh], labelY: 1.3 });
}

/**
 * Shkibidon (original parody design): a little runaway toilet on sneakers, with a big green
 * singing head popping out of the bowl, a single curl of hair and a plunger microphone.
 * .head and .mouth are animated by the renderer to the beat.
 */
/** DJ Shkibidon's loudspeaker: a boombox on legs. The cones thump on the beat. */
export function buildSpeaker(): CharParts {
  const body = new THREE.Group();
  const shell = toon(0x6a3fd6);
  const box = outlinedScaled(new THREE.BoxGeometry(0.8, 1.15, 0.6), shell, [1.07, 1.05, 1.09]);
  box.position.y = 0.6;
  body.add(box);
  const cones: THREE.Object3D[] = [];
  for (const [y, r] of [[0.38, 0.29], [0.88, 0.18]] as const) {
    const cone = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 22), toon(0xffe14d));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 22), new THREE.MeshBasicMaterial({ color: BLACK }));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 0.42, 12, 8), toon(0xff5fd2));
    cone.add(rim, disc, cap);
    cone.position.set(0, y, 0.32);
    cones.push(cone);
    body.add(cone);
  }
  const parts = rig(body, { bodyY: 0.16, armY: 0.65, armX: 0.44, armLen: 0.22, legX: 0.2, legH: 0.16, shoe: 0xffe14d, flashMats: [shell], labelY: 1.6 });
  parts.cones = cones;
  return parts;
}

/** Rubber duck to protect: the bath toy on two orange feet. */
export function buildDuckling(): CharParts {
  const body = new THREE.Group();
  const duck = buildDuck();
  // The toy looks along +x, characters look along +z.
  duck.rotation.y = -Math.PI / 2;
  duck.position.y = 0.36;
  body.add(duck);
  const skin = (duck.children[0] as THREE.Mesh).material as THREE.MeshToonMaterial;
  return rig(body, { bodyY: 0.1, armY: 0.5, armX: 0.46, armLen: 0.14, legX: 0.18, legH: 0.12, shoe: 0xff8a1f, flashMats: [skin], labelY: 1.35 });
}

export function buildShkibidon(version = 1): CharParts {
  const body = new THREE.Group();
  const porcelain = toon(0xffffff);
  const base = outlined(new THREE.CylinderGeometry(0.3, 0.38, 0.35, 18), porcelain, 0.025);
  base.position.y = 0.18;
  body.add(base);
  const bowl = outlined(new THREE.CylinderGeometry(0.72, 0.42, 0.5, 22), porcelain, 0.03);
  bowl.position.y = 0.6;
  body.add(bowl);
  const seatMat = toon(0x4fb3ff);
  const seat = outlined(new THREE.TorusGeometry(0.66, 0.08, 10, 26), seatMat, 0.02);
  seat.rotation.x = Math.PI / 2;
  seat.position.y = 0.87;
  body.add(seat);
  const tank = outlined(new THREE.BoxGeometry(1.0, 0.85, 0.34), porcelain, 0.03);
  tank.position.set(0, 1.2, -0.62);
  body.add(tank);
  const lid = outlined(new THREE.BoxGeometry(1.08, 0.1, 0.42), porcelain, 0.02);
  lid.position.set(0, 1.67, -0.62);
  body.add(lid);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.06), toon(0xc9d3df));
  handle.position.set(0.38, 1.45, -0.43);
  body.add(handle);

  // The head, rising out of the bowl on a springy neck.
  const head = new THREE.Group();
  head.position.y = 1.05;
  const skin = toon(0x8be04e);
  const skull = outlined(new THREE.SphereGeometry(0.48, 22, 16), skin, 0.03);
  skull.scale.set(1, 1.08, 0.95);
  skull.position.y = 0.38;
  head.add(skull);
  const curl = outlined(new THREE.TorusGeometry(0.1, 0.03, 8, 14, Math.PI * 1.6), toon(0x2f2a4a), 0.01);
  curl.position.set(0.05, 0.92, 0);
  head.add(curl);
  head.add(eye(-0.18, 0.55, 0.36, 0.14, false));
  head.add(eye(0.18, 0.55, 0.36, 0.14, false));
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.05), new THREE.MeshBasicMaterial({ color: BLACK }));
  brow.position.set(0, 0.74, 0.4);
  head.add(brow);
  // Singing mouth: a dark oval with a tongue, scaled open/closed on the beat.
  const mouthG = new THREE.Group();
  mouthG.position.set(0, 0.2, 0.42);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), new THREE.MeshBasicMaterial({ color: 0x3a0f2a }));
  mouthG.add(hole);
  const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.08, 14), new THREE.MeshBasicMaterial({ color: 0xff6f91 }));
  tongue.position.set(0, -0.07, 0.01);
  mouthG.add(tongue);
  mouthG.scale.set(1.3, 0.5, 1);
  head.add(mouthG);
  let lensMat: THREE.MeshToonMaterial | undefined;
  if (version >= 2) {
    // v2 "in Glasses": round shades whose lenses glow red while the laser charges.
    lensMat = new THREE.MeshToonMaterial({ color: 0x1d1424, emissive: 0x000000 });
    for (const x of [-0.18, 0.18]) {
      const lens = outlined(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), lensMat, 0.02);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(x, 0.55, 0.47);
      // Glows on its own.
      lens.userData.keep = true;
      head.add(lens);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: BLACK }));
    bridge.position.set(0, 0.58, 0.5);
    head.add(bridge);
  }
  if (version >= 3) {
    // v3 "the DJ": big headphones.
    const cupMat = toon(0xff5fd2);
    const band = outlined(new THREE.TorusGeometry(0.56, 0.055, 8, 24, Math.PI), toon(0x2f2a4a), 0.015);
    band.position.y = 0.45;
    head.add(band);
    for (const x of [-0.54, 0.54]) {
      const cup = outlined(new THREE.CylinderGeometry(0.2, 0.2, 0.15, 18), cupMat, 0.02);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(x, 0.42, 0);
      head.add(cup);
    }
  }
  body.add(head);

  // Plunger microphone in the right hand.
  const mic = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), toon(0xc98a3a));
  mic.add(stick);
  const cup = outlined(new THREE.SphereGeometry(0.13, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xe8333f), 0.015);
  cup.rotation.x = Math.PI;
  cup.position.y = 0.27;
  mic.add(cup);
  const parts = rig(body, { bodyY: 0.18, armY: 0.85, armX: 0.78, armLen: 0.3, legX: 0.2, legH: 0.18, shoe: 0x4fb3ff, flashMats: [porcelain, skin], labelY: 2.4 });
  mic.position.set(0, -0.3, 0.12);
  mic.rotation.x = -0.6;
  parts.armR.add(mic);
  parts.head = head;
  parts.mouth = mouthG;
  parts.lens = lensMat;
  return parts;
}
