import * as THREE from 'three';
import { outlined, outlinedScaled, toon } from './materials';

export interface CharParts {
  group: THREE.Group;
  body: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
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

function glove(): THREE.Mesh {
  return outlined(new THREE.SphereGeometry(0.055, 10, 8), toon(0xffffff), 0.012);
}

function shoe(color: number): THREE.Mesh {
  const s = outlined(new THREE.SphereGeometry(0.06, 10, 8), toon(color), 0.012);
  s.scale.set(1, 0.6, 1.6);
  s.position.z = 0.03;
  return s;
}

/** The hero: a torn scrap of toilet paper with big eyes and tiny legs. */
export function buildPaperScrap(): CharParts {
  const group = new THREE.Group();
  const body = new THREE.Group();
  const legH = 0.2;
  const w = 0.56;
  const h = 0.66;

  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(w / 2, h);
  const teeth = 8;
  for (let i = 1; i <= teeth; i++) {
    const x = w / 2 - (w * i) / teeth;
    const y = h + (i % 2 ? -0.07 : 0.02) + (i % 3 === 0 ? -0.03 : 0);
    shape.lineTo(x, y);
  }
  shape.lineTo(-w / 2, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 1,
  });
  geo.center();
  const paperMat = toon(0xfbf8ef);
  const sheet = outlinedScaled(geo, paperMat, [1.07, 1.06, 1.9]);
  body.add(sheet);

  // Perforation line
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xc8c0ac });
  for (let i = 0; i < 6; i++) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.01), dotMat);
    d.position.set(-w / 2 + 0.07 + i * 0.085, -h / 2 + 0.07, 0.05);
    body.add(d);
  }
  // Embossed quilting dots
  const embossMat = new THREE.MeshBasicMaterial({ color: 0xeae4d4 });
  for (const [x, y] of [
    [-0.18, -0.12],
    [0.18, -0.12],
    [0, -0.18],
    [-0.2, 0.2],
    [0.2, 0.2],
  ]) {
    const d = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), embossMat);
    d.position.set(x, y, 0.047);
    body.add(d);
  }

  body.add(eye(-0.11, 0.06, 0.06, 0.095));
  body.add(eye(0.11, 0.06, 0.06, 0.095));
  body.add(mouth(-0.08, 0.05, true, 0.06));
  const cheekMat = new THREE.MeshBasicMaterial({ color: 0xff9db0 });
  for (const x of [-0.19, 0.19]) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), cheekMat);
    c.position.set(x, -0.06, 0.047);
    body.add(c);
  }

  const bodyY = legH + h / 2;
  body.position.y = bodyY;
  group.add(body);

  const armL = limb(0.24, glove());
  armL.position.set(-w / 2 - 0.01, bodyY - 0.02, 0);
  armL.rotation.z = -0.35;
  const armR = limb(0.24, glove());
  armR.position.set(w / 2 + 0.01, bodyY - 0.02, 0);
  armR.rotation.z = 0.35;
  group.add(armL, armR);

  const legL = limb(legH, shoe(0xff4d5e));
  legL.position.set(-0.11, legH, 0);
  const legR = limb(legH, shoe(0xff4d5e));
  legR.position.set(0.11, legH, 0);
  group.add(legL, legR);

  return { group, body, armL, armR, legL, legR, flashMats: [paperMat], bodyY, labelY: 1.25 };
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

  return { group, body, armL, armR, legL, legR, flashMats: [yellow], bodyY, labelY: 1.6 };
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
  return { group, body, armL, armR, legL, legR, flashMats: o.flashMats, bodyY: o.bodyY, labelY: o.labelY };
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
