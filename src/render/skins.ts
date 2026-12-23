import * as THREE from 'three';
import type { FaceId, HatId, PrintId } from '../config/skins';
import { outlined, toon } from './materials';

/** The hero's wardrobe: hats, glasses, moustaches and prints, made to fit any of the eleven paper bodies. */

/** A place to dress: every body has one, the twins have two. */
export interface Head {
  parent: THREE.Object3D;
  /** Middle of the face, and how big it is (1 = the face of a single piece). */
  y: number;
  size: number;
  /** Where hats sit, and their radius. */
  top: number;
  hat: number;
  /** Surface of the paper at this x. */
  front: (x: number) => number;
}

const BLACK = 0x1d1424;
const flat = (color: number) => new THREE.MeshBasicMaterial({ color });

// ---------- hats (drawn for a radius of 0.2) ----------

export function buildHat(id: HatId, at: Head): THREE.Group {
  const g = HATS[id]();
  g.scale.setScalar(at.hat / 0.2);
  g.position.y = at.top;
  g.rotation.z = id === 'crown' || id === 'viking' ? 0 : -0.12;
  return g;
}

function dome(r: number, color: number, h = 1): THREE.Mesh {
  const m = outlined(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(color, { side: THREE.DoubleSide }), 0.014);
  m.scale.y = h;
  return m;
}

const HATS: Record<HatId, () => THREE.Group> = {
  bucket() {
    const g = new THREE.Group();
    // Upside down, of course.
    const pail = outlined(new THREE.CylinderGeometry(0.16, 0.23, 0.3, 20), toon(0x4fb3ff), 0.014);
    pail.position.y = 0.12;
    g.add(pail);
    const rim = outlined(new THREE.TorusGeometry(0.23, 0.025, 8, 24), toon(0x2f86d6), 0.012);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.02;
    g.add(rim);
    const handle = outlined(new THREE.TorusGeometry(0.22, 0.014, 6, 20, Math.PI), toon(0xd7dfe8), 0.01);
    handle.rotation.x = 1.1;
    handle.position.y = 0.0;
    g.add(handle);
    return g;
  },
  pot() {
    const g = new THREE.Group();
    const pan = outlined(new THREE.CylinderGeometry(0.22, 0.22, 0.22, 22), toon(0xff5b4a), 0.014);
    pan.position.y = 0.09;
    g.add(pan);
    const rim = outlined(new THREE.TorusGeometry(0.22, 0.022, 8, 24), toon(0xd7dfe8), 0.012);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.02;
    g.add(rim);
    const handle = outlined(new THREE.CapsuleGeometry(0.032, 0.24, 4, 10), toon(0x3a3444), 0.012);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0.37, 0.05, 0);
    g.add(handle);
    for (const [x, z] of [
      [-0.09, 0.2],
      [0.09, 0.2],
    ]) {
      const dot = outlined(new THREE.SphereGeometry(0.035, 10, 8), toon(0xffffff), 0.008);
      dot.scale.z = 0.35;
      dot.position.set(x, 0.1, z);
      g.add(dot);
    }
    return g;
  },
  skullcap() {
    const g = new THREE.Group();
    const cap = outlined(new THREE.CylinderGeometry(0.17, 0.2, 0.15, 24), toon(0x1f7a5a), 0.014);
    cap.position.y = 0.05;
    g.add(cap);
    const top = dome(0.17, 0x1f7a5a, 0.35);
    top.position.y = 0.125;
    g.add(top);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const petal = outlined(new THREE.SphereGeometry(0.035, 8, 6), toon(i % 2 ? 0xffd23f : 0xffffff), 0.008);
      petal.scale.set(0.7, 1.3, 0.7);
      petal.position.set(Math.sin(a) * 0.185, 0.05, Math.cos(a) * 0.185);
      g.add(petal);
    }
    const button = outlined(new THREE.SphereGeometry(0.03, 8, 6), toon(0xffd23f), 0.008);
    button.position.y = 0.19;
    g.add(button);
    return g;
  },
  viking() {
    const g = new THREE.Group();
    g.add(dome(0.21, 0xb9c4d2, 0.95));
    const band = outlined(new THREE.TorusGeometry(0.21, 0.032, 8, 24), toon(0xffc21a), 0.012);
    band.rotation.x = Math.PI / 2;
    g.add(band);
    for (const s of [-1, 1]) {
      const path = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * 0.18, 0.08, 0), new THREE.Vector3(s * 0.4, 0.08, 0), new THREE.Vector3(s * 0.4, 0.34, 0));
      const n = 9;
      for (let i = 0; i < n; i++) {
        // A horn out of shrinking beads: reads better from afar than a thin cone.
        const bead = outlined(new THREE.SphereGeometry(0.075 * (1 - i * 0.085), 10, 8), toon(i >= n - 3 ? 0xe8d3a8 : 0xfff3d6), 0.01);
        bead.position.copy(path.getPoint(i / (n - 1)));
        g.add(bead);
      }
    }
    return g;
  },
  crown() {
    const g = new THREE.Group();
    const gold = toon(0xffc21a, { side: THREE.DoubleSide });
    const ring = outlined(new THREE.CylinderGeometry(0.2, 0.18, 0.12, 24, 1, true), gold, 0.014);
    ring.position.y = 0.05;
    g.add(ring);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spike = outlined(new THREE.ConeGeometry(0.07, 0.17, 4), gold, 0.012);
      spike.position.set(Math.sin(a) * 0.19, 0.17, Math.cos(a) * 0.19);
      g.add(spike);
      const gem = outlined(new THREE.SphereGeometry(0.03, 8, 6), toon(i % 2 ? 0x19c8e8 : 0xff3d6e), 0.008);
      gem.position.set(Math.sin(a) * 0.2, 0.05, Math.cos(a) * 0.2);
      g.add(gem);
    }
    return g;
  },
};

// ---------- faces (drawn for a face of size 1: eyes at x = +-0.11, y = 0.06) ----------

export function buildFace(id: FaceId, at: Head): THREE.Group {
  const g = FACES[id]();
  g.scale.setScalar(at.size);
  const eyes = at.front(0.11 * at.size) + 0.085 * at.size;
  g.position.set(0, at.y, id === 'mustache' ? at.front(0) + 0.035 * at.size : eyes);
  return g;
}

function bridge(color: number): THREE.Mesh {
  const b = outlined(new THREE.CapsuleGeometry(0.016, 0.05, 4, 8), toon(color), 0.008);
  b.rotation.z = Math.PI / 2;
  b.position.set(0, 0.07, 0);
  return b;
}

function heartShape(s: number): THREE.Shape {
  const h = new THREE.Shape();
  h.moveTo(0, -s);
  h.bezierCurveTo(-s * 0.5, -s * 0.5, -s * 1.1, -s * 0.1, -s * 1.1, s * 0.4);
  h.bezierCurveTo(-s * 1.1, s, -s * 0.25, s * 1.1, 0, s * 0.5);
  h.bezierCurveTo(s * 0.25, s * 1.1, s * 1.1, s, s * 1.1, s * 0.4);
  h.bezierCurveTo(s * 1.1, -s * 0.1, s * 0.5, -s * 0.5, 0, -s);
  return h;
}

function plate(shape: THREE.Shape, color: number, depth = 0.03): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 8 });
  geo.translate(0, 0, -depth / 2);
  return outlined(geo, toon(color), 0.012);
}

const FACES: Record<FaceId, () => THREE.Group> = {
  mustache() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) {
      const path = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.07, 0.005, 0.01), new THREE.Vector3(s * 0.14, -0.035, 0), new THREE.Vector3(s * 0.21, 0.035, -0.01)]);
      const n = 7;
      for (let i = 0; i < n; i++) {
        const bead = outlined(new THREE.SphereGeometry(0.048 * (1 - (i / n) * 0.7), 10, 8), toon(0x6b3a1e), 0.007);
        bead.scale.z = 0.7;
        bead.position.copy(path.getPoint(i / (n - 1)));
        g.add(bead);
      }
    }
    g.position.y = -0.02;
    const wrap = new THREE.Group();
    wrap.add(g);
    return wrap;
  },
  shades() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) {
      const l = new THREE.Shape();
      l.moveTo(s * 0.02, 0.13);
      l.lineTo(s * 0.23, 0.13);
      l.quadraticCurveTo(s * 0.23, -0.02, s * 0.13, -0.025);
      l.quadraticCurveTo(s * 0.03, -0.02, s * 0.02, 0.13);
      g.add(plate(l, 0x2a2236));
      for (const [x, w] of [
        [0.075, 0.022],
        [0.115, 0.01],
      ]) {
        const glint = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), flat(0xffffff));
        glint.position.set(s * 0.02 + x, 0.06, 0.026);
        glint.rotation.z = -0.5;
        g.add(glint);
      }
    }
    g.add(bridge(BLACK));
    return g;
  },
  nerd() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) {
      const ring = outlined(new THREE.TorusGeometry(0.115, 0.022, 8, 24), toon(0xff5b6e), 0.01);
      ring.position.set(s * 0.125, 0.06, 0);
      g.add(ring);
    }
    // Mended with tape.
    const tape = outlined(new THREE.BoxGeometry(0.05, 0.055, 0.05), toon(0xffffff), 0.008);
    tape.position.y = 0.07;
    g.add(tape);
    return g;
  },
  hearts() {
    const g = new THREE.Group();
    for (const s of [-1, 1]) {
      const h = plate(heartShape(0.105), 0xff3d7f);
      h.position.set(s * 0.12, 0.06, 0);
      g.add(h);
      const glint = new THREE.Mesh(new THREE.CircleGeometry(0.018, 10), flat(0xffffff));
      glint.position.set(s * 0.12 - 0.05, 0.1, 0.026);
      g.add(glint);
    }
    g.add(bridge(0xff3d7f));
    return g;
  },
};

// ---------- prints ----------

/** Colour of the paper itself under a print. */
export const PRINT_PAPER: Record<PrintId, number> = { daisies: 0xa9defa, newspaper: 0xece7da, pizza: 0xffd561, camo: 0x9dbb6a };

/** Step between two marks of the pattern. */
const STEP: Record<PrintId, number> = { daisies: 0.19, newspaper: 0.085, pizza: 0.17, camo: 0.15 };

/** Marks lie flat on the paper wherever it is: they are found with rays from the front and from behind. */
export function addPrint(id: PrintId, body: THREE.Object3D, paper: THREE.Material, heads: Head[]): void {
  body.updateMatrixWorld(true);
  const sheets: THREE.Mesh[] = [];
  body.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === paper) sheets.push(o);
  });
  const box = new THREE.Box3();
  for (const s of sheets) box.expandByObject(s);
  const faces = heads.map((h) => ({ at: h.parent.localToWorld(new THREE.Vector3(0, h.y, h.front(0))), r: 0.25 * h.size }));
  const ray = new THREE.Raycaster();
  const dir = new THREE.Vector3();
  const from = new THREE.Vector3();
  const Z = new THREE.Vector3(0, 0, 1);
  const step = STEP[id];
  const rows = Math.max(1, Math.round((box.max.y - box.min.y) / step));
  const cols = Math.max(1, Math.round((box.max.x - box.min.x) / step));
  let n = 0;
  for (const side of [1, -1]) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++, n++) {
        // Every other row is shifted; text stays in columns.
        const shift = id === 'newspaper' ? 0 : (r % 2) * 0.5 - 0.25;
        const x = box.min.x + ((c + 0.5 + shift) / cols) * (box.max.x - box.min.x);
        const y = box.max.y - ((r + 0.5) / rows) * (box.max.y - box.min.y);
        ray.set(from.set(x, y, side * 3), dir.set(0, 0, -side));
        const hit = ray.intersectObjects(sheets, false)[0];
        if (!hit?.face) continue;
        const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
        // Too steep: the mark would stick out over the edge.
        if (normal.z * side < 0.5) continue;
        if (faces.some((f) => hit.point.distanceTo(f.at) < f.r)) continue;
        const m = mark(id, n, r);
        if (!m) continue;
        m.position.copy(hit.point).addScaledVector(normal, 0.012);
        m.quaternion.setFromUnitVectors(Z, normal);
        // setFromUnitVectors may roll the ones on the back upside down.
        if (side < 0) m.quaternion.setFromEuler(new THREE.Euler(0, Math.atan2(normal.x, normal.z), 0));
        body.add(m);
      }
    }
  }
}

function disc(r: number, color: number, z = 0, x = 0, y = 0, sides = 12): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, sides), flat(color));
  m.position.set(x, y, z);
  return m;
}

/** One mark: n = running number (varies the look), row = line from the top. */
function mark(id: PrintId, n: number, row: number): THREE.Group | null {
  const g = new THREE.Group();
  switch (id) {
    case 'daisies':
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + n;
        g.add(disc(0.026, 0xffffff, 0, Math.cos(a) * 0.034, Math.sin(a) * 0.034, 8));
      }
      g.add(disc(0.021, 0xffc21a, 0.003, 0, 0, 8));
      return g;
    case 'pizza':
      if (n % 3 === 2) {
        const leaf = disc(0.034, 0x3ea84f, 0, 0, 0, 8);
        leaf.scale.y = 0.5;
        leaf.rotation.z = n;
        g.add(leaf);
      } else {
        g.add(disc(0.052, 0xb52a1f), disc(0.043, 0xe2492f, 0.002), disc(0.009, 0xb52a1f, 0.004, 0.016, 0.012, 6), disc(0.009, 0xb52a1f, 0.004, -0.014, -0.012, 6));
      }
      return g;
    case 'camo': {
      const color = [0x5f7f3a, 0x46602c, 0xc9b67a][n % 3];
      for (let i = 0; i < 3; i++) g.add(disc(0.045 + ((n + i) % 3) * 0.008, color, i * 0.0005, Math.cos(n * 1.7 + i * 2.2) * 0.035, Math.sin(n * 2.3 + i * 2.2) * 0.028, 9));
      return g;
    }
    case 'newspaper': {
      // Two lines of small print, now and then a photo.
      if (n % 11 === 5) {
        g.add(rect(0.075, 0.06, 0x6d6a72));
        return g;
      }
      if (row === 0) {
        g.add(rect(0.08, 0.034, 0x2a2236));
        return g;
      }
      const line = (y: number) => {
        const m = rect(0.068, 0.012, 0x8d8893);
        m.position.y = y;
        g.add(m);
      };
      line(0.017);
      line(-0.017);
      return g;
    }
  }
}

function rect(w: number, h: number, color: number): THREE.Mesh {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), flat(color));
}
