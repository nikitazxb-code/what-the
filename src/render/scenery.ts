import * as THREE from 'three';
import { RING } from '../arena/ring';
import type { ArenaDef, FloorKind, PropKind } from '../config/arenas';
import { canvasTexture, outlined, toon } from './materials';

/** Floors and decorations around the toilet. Everything here is baked into the still mesh of the arena. */

type Draw = (c: CanvasRenderingContext2D, s: number, f: ArenaDef['floor']) => void;

/** Same little RNG for every build, so an arena always looks the same. */
function dice(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return a / 2147483647;
  };
}

const DRAW: Record<FloorKind, { size: number; draw: Draw }> = {
  checker: {
    size: 2.5,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      c.fillStyle = f.b;
      c.fillRect(0, 0, s / 2, s / 2);
      c.fillRect(s / 2, s / 2, s / 2, s / 2);
      c.strokeStyle = f.line;
      c.lineWidth = s / 43;
      c.strokeRect(0, 0, s, s);
      c.beginPath();
      c.moveTo(s / 2, 0);
      c.lineTo(s / 2, s);
      c.moveTo(0, s / 2);
      c.lineTo(s, s / 2);
      c.stroke();
    },
  },
  grass: {
    size: 9,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      c.fillStyle = f.b;
      c.fillRect(0, 0, s / 2, s);
      const r = dice(7);
      c.strokeStyle = f.line;
      c.lineWidth = s / 100;
      for (let i = 0; i < 26; i++) {
        const x = s * (0.05 + r() * 0.9);
        const y = s * (0.08 + r() * 0.88);
        c.beginPath();
        c.moveTo(x - s * 0.02, y - s * 0.035);
        c.lineTo(x, y);
        c.lineTo(x + s * 0.02, y - s * 0.035);
        c.stroke();
      }
    },
  },
  sand: {
    size: 10,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      c.lineWidth = s / 28;
      for (let i = 0; i < 6; i++) {
        c.strokeStyle = i % 2 ? f.b : f.line;
        c.beginPath();
        for (let x = 0; x <= s; x += s / 32) c.lineTo(x, (s * (i + 0.5)) / 6 + Math.sin((x / s) * Math.PI * 4 + i) * s * 0.025);
        c.stroke();
      }
    },
  },
  stars: {
    size: 34,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      const r = dice(11);
      for (let i = 0; i < 5; i++) {
        const x = s * (0.25 + r() * 0.5);
        const y = s * (0.25 + r() * 0.5);
        const g = c.createRadialGradient(x, y, 0, x, y, s * 0.24);
        g.addColorStop(0, f.line);
        g.addColorStop(1, 'rgba(59,31,122,0)');
        c.fillStyle = g;
        c.fillRect(0, 0, s, s);
      }
      for (let i = 0; i < 90; i++) {
        c.fillStyle = i % 7 === 0 ? '#ffe98a' : f.b;
        c.beginPath();
        c.arc(s * (0.01 + r() * 0.98), s * (0.01 + r() * 0.98), s * (0.0012 + r() * 0.0032), 0, 7);
        c.fill();
      }
    },
  },
  grid: {
    size: 2.5,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      c.fillStyle = f.b;
      c.fillRect(s * 0.15, s * 0.15, s * 0.7, s * 0.7);
      c.strokeStyle = f.line;
      c.lineWidth = s / 14;
      c.strokeRect(0, 0, s, s);
    },
  },
  waffle: {
    size: 3,
    draw: (c, s, f) => {
      c.fillStyle = f.b;
      c.fillRect(0, 0, s, s);
      c.fillStyle = f.line;
      c.fillRect(s * 0.14, s * 0.14, s * 0.72, s * 0.72);
      c.fillStyle = f.a;
      c.fillRect(s * 0.22, s * 0.22, s * 0.64, s * 0.64);
    },
  },
  lava: {
    size: 11,
    draw: (c, s, f) => {
      c.fillStyle = f.a;
      c.fillRect(0, 0, s, s);
      const r = dice(5);
      c.fillStyle = f.b;
      for (let i = 0; i < 14; i++) {
        c.beginPath();
        c.arc(s * (0.1 + r() * 0.8), s * (0.1 + r() * 0.8), s * (0.03 + r() * 0.05), 0, 7);
        c.fill();
      }
      // Cracks that meet at the tile borders.
      const cracks = [[0, 0.3, 0.22, 0.42], [0.22, 0.42, 0.45, 0.3], [0.45, 0.3, 0.7, 0.45], [0.7, 0.45, 1, 0.3], [0.45, 0.3, 0.6, 0], [0.6, 1, 0.52, 0.78], [0.52, 0.78, 0.7, 0.45], [0.52, 0.78, 0.25, 0.7], [0.25, 0.7, 0.22, 0.42]];
      for (const [w, col] of [[0.035, f.line], [0.012, '#ffd23f']] as const) {
        c.strokeStyle = col;
        c.lineWidth = s * w;
        c.lineCap = 'round';
        for (const [x0, y0, x1, y1] of cracks) {
          c.beginPath();
          c.moveTo(x0 * s, y0 * s);
          c.lineTo(x1 * s, y1 * s);
          c.stroke();
        }
      }
    },
  },
};

/** Floor plane of w × d, centred on (x, 0). */
export function buildFloor(def: ArenaDef, w: number, d: number, x: number): THREE.Mesh {
  const { size, draw } = DRAW[def.floor.kind];
  const tex = canvasTexture(def.floor.kind === 'checker' || def.floor.kind === 'grid' ? 128 : 512, (c, s) => draw(c, s, def.floor));
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(w / size, d / size);
  // Stars shine by themselves; everything else is lit.
  const mat = def.floor.kind === 'stars' ? new THREE.MeshBasicMaterial({ map: tex }) : toon(0xffffff, { map: tex });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(x, RING.floorY, 0);
  return floor;
}

// ---------- decorations: each stands on y = 0 ----------

const glow = (color: number) => new THREE.MeshBasicMaterial({ color });
type Vec = [number, number, number];

function put(g: THREE.Group, m: THREE.Mesh, p: Vec, s?: Vec, r?: Vec): THREE.Mesh {
  m.position.set(...p);
  if (s) m.scale.set(...s);
  if (r) m.rotation.set(...r);
  g.add(m);
  return m;
}
const ball = (r: number, mat: THREE.Material, o = 0.04) => outlined(r > 0.9 ? new THREE.SphereGeometry(r, 18, 12) : new THREE.SphereGeometry(r, 10, 7), mat, o);
const rod = (r0: number, r1: number, h: number, mat: THREE.Material, o = 0.04, n = 12) => outlined(new THREE.CylinderGeometry(r0, r1, h, n), mat, o);

function column(): THREE.Group {
  const g = new THREE.Group();
  const gold = toon(0xffc62e);
  put(g, rod(0.9, 0.9, 5.4, toon(0xfff6e8)), [0, 3.2, 0]);
  put(g, rod(1.3, 1.5, 0.7, gold), [0, 0.35, 0]);
  put(g, rod(1.5, 1.1, 0.8, gold), [0, 6.1, 0]);
  put(g, ball(0.8, toon(0xff3d6e)), [0, 7.2, 0]);
  return g;
}

function treasure(): THREE.Group {
  const g = new THREE.Group();
  const gold = toon(0xffd23f);
  put(g, ball(1.6, gold), [0, 0, 0], [1.3, 0.55, 1.1]);
  for (let i = 0; i < 7; i++) put(g, rod(0.32, 0.32, 0.1, gold, 0.03), [Math.cos(i * 2.4) * (0.6 + i * 0.22), 0.75 - i * 0.09, Math.sin(i * 2.4) * (0.6 + i * 0.22)], undefined, [i, 0, i * 0.7]);
  put(g, outlined(new THREE.OctahedronGeometry(0.45), toon(0x19c8e8), 0.04), [0.3, 1.2, 0.2]);
  put(g, outlined(new THREE.OctahedronGeometry(0.35), toon(0xff3d6e), 0.04), [-0.8, 0.85, 0.6]);
  return g;
}

function planet(color: number, r: number, ring: number | null): THREE.Group {
  const g = new THREE.Group();
  put(g, ball(r, toon(color)), [0, r, 0]);
  if (ring !== null) put(g, outlined(new THREE.TorusGeometry(r * 1.6, r * 0.16, 6, 32), toon(ring), 0.04), [0, r, 0], [1, 1, 0.4], [Math.PI / 2 - 0.4, 0.3, 0]);
  else for (const [x, z, s] of [[0.5, 0.5, 0.3], [-0.4, 0.6, 0.2], [0.1, 0.2, 0.25]]) put(g, new THREE.Mesh(new THREE.SphereGeometry(r * s, 10, 8), toon(0xc9c2e6)), [x * r, r + Math.sqrt(Math.max(0, 1 - x * x - z * z)) * r * 0.86, z * r], [1, 0.5, 1]);
  return g;
}

function rocket(): THREE.Group {
  const g = new THREE.Group();
  const red = toon(0xff4d5e);
  put(g, rod(0.7, 0.8, 2.6, toon(0xffffff)), [0, 2.2, 0]);
  put(g, outlined(new THREE.ConeGeometry(0.72, 1.4, 14), red, 0.04), [0, 4.2, 0]);
  put(g, ball(0.36, toon(0x5fe0ff)), [0, 2.7, 0.62], [1, 1, 0.5]);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    put(g, outlined(new THREE.ConeGeometry(0.42, 1.5, 4), red, 0.04), [Math.sin(a) * 0.9, 1.1, Math.cos(a) * 0.9]);
  }
  put(g, new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.3, 10), glow(0xffb23f)), [0, 0.35, 0], undefined, [Math.PI, 0, 0]);
  g.rotation.z = -0.35;
  return g;
}

function star(): THREE.Group {
  const g = new THREE.Group();
  put(g, outlined(new THREE.OctahedronGeometry(0.6), glow(0xffe14d), 0.05), [0, 1, 0], [0.7, 1.4, 0.7]);
  put(g, outlined(new THREE.OctahedronGeometry(0.6), glow(0xffe14d), 0.05), [0, 1, 0], [1.4, 0.7, 0.7]);
  return g;
}

function sunflower(): THREE.Group {
  const g = new THREE.Group();
  const green = toon(0x3f9a35);
  put(g, rod(0.1, 0.14, 3.6, green, 0.03, 8), [0, 1.8, 0]);
  for (const s of [-1, 1]) put(g, ball(0.5, green), [s * 0.5, 1.2 + s * 0.3, 0], [1.1, 0.25, 0.6], [0, 0, s * 0.5]);
  const head = new THREE.Group();
  const petal = toon(0xffd23f);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    put(head, ball(0.34, petal, 0.03), [Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0], [1.2, 0.65, 0.35], [0, 0, a]);
  }
  put(head, ball(0.6, toon(0x6b4226), 0.03), [0, 0, 0.05], [1, 1, 0.45]);
  head.position.set(0, 3.8, 0.1);
  head.rotation.x = -0.6;
  g.add(head);
  return g;
}

function chicken(): THREE.Group {
  const g = new THREE.Group();
  const white = toon(0xffffff);
  const red = toon(0xff4d5e);
  put(g, ball(0.7, white), [0, 0.95, 0], [0.9, 0.85, 1.15]);
  put(g, ball(0.4, white), [0, 1.75, 0.6]);
  put(g, ball(0.45, white), [0, 1.35, -0.75], [0.5, 1, 0.6], [-0.5, 0, 0]);
  for (const z of [0.45, 0.65, 0.85]) put(g, ball(0.14, red, 0.03), [0, 2.16, z]);
  put(g, outlined(new THREE.ConeGeometry(0.13, 0.4, 8), toon(0xffa51f), 0.03), [0, 1.72, 1.1], undefined, [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) {
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), glow(0x1d1424)), [s * 0.2, 1.85, 0.93]);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 6), toon(0xffa51f)), [s * 0.25, 0.25, 0]);
    put(g, ball(0.35, white), [s * 0.62, 1, -0.05], [0.35, 0.7, 1]);
  }
  return g;
}

function hay(): THREE.Group {
  const g = new THREE.Group();
  const straw = toon(0xf0c04a);
  put(g, rod(1.3, 1.3, 2.2, straw, 0.05, 20), [0, 1.3, 0], undefined, [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) for (const r of [0.45, 0.9]) put(g, new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 5, 20), toon(0xc98f2a)), [s * 1.12, 1.3, 0], undefined, [0, Math.PI / 2, 0]);
  return g;
}

function coral(color: number): THREE.Group {
  const g = new THREE.Group();
  const m = toon(color);
  for (const [x, h, a] of [[0, 3.2, 0], [-0.5, 2.3, 0.5], [0.5, 2.5, -0.45], [0.15, 1.6, -0.9], [-0.2, 1.5, 0.95]]) {
    put(g, rod(0.16, 0.28, h, m, 0.04, 8), [x - (Math.sin(a) * h) / 2, (Math.cos(a) * h) / 2, x * 0.4], undefined, [0, 0, a]);
    put(g, ball(0.3, m), [x - Math.sin(a) * h, Math.cos(a) * h, x * 0.4]);
  }
  return g;
}

function seaweed(): THREE.Group {
  const g = new THREE.Group();
  const m = toon(0x2fae62);
  for (const [x, z, n] of [[0, 0, 6], [0.8, 0.3, 4], [-0.7, 0.4, 5]]) {
    for (let i = 0; i < n; i++) put(g, ball(0.38, m), [x + Math.sin(i * 1.4 + x) * 0.3, 0.45 + i * 0.72, z], [0.7, 1.2, 0.35], [0, 0, Math.cos(i * 1.4 + x) * -0.4]);
  }
  return g;
}

function starfish(): THREE.Group {
  const g = new THREE.Group();
  const m = toon(0xff8a5f);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    put(g, ball(0.5, m), [Math.sin(a) * 0.65, 0.2, Math.cos(a) * 0.65], [0.55, 0.4, 1.35], [0, a, 0]);
  }
  for (const s of [-1, 1]) put(g, new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), glow(0x1d1424)), [s * 0.17, 0.42, 0.25]);
  return g;
}

function fish(color: number): THREE.Group {
  const g = new THREE.Group();
  const m = toon(color);
  put(g, ball(0.8, m), [0, 3, 0], [0.5, 0.8, 1.2]);
  put(g, outlined(new THREE.ConeGeometry(0.6, 0.9, 4), m, 0.04), [0, 3, -1.25], [0.4, 1, 1], [Math.PI / 2, 0, 0]);
  put(g, new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.12, 6, 20), toon(0xffffff)), [0, 3, 0.05], [0.55, 0.95, 1]);
  for (const s of [-1, 1]) {
    put(g, ball(0.2, toon(0xffffff), 0.03), [s * 0.3, 3.2, 0.6]);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), glow(0x1d1424)), [s * 0.43, 3.22, 0.68]);
  }
  return g;
}

function neonSign(color: number, h: number): THREE.Group {
  const g = new THREE.Group();
  put(g, rod(0.9, 1.1, 0.5, toon(0x2a2060), 0.04, 6), [0, 0.25, 0]);
  put(g, outlined(new THREE.CapsuleGeometry(0.28, h, 4, 10), glow(color), 0.06), [0, h / 2 + 0.7, 0]);
  return g;
}

function neonCube(color: number): THREE.Group {
  const g = new THREE.Group();
  put(g, outlined(new THREE.BoxGeometry(1.9, 1.9, 1.9), toon(0x2a2060), 0.05), [0, 1, 0]);
  const m = glow(color);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const [c, s] = [Math.round(Math.cos(a)), Math.round(Math.sin(a))];
    const [c2, s2] = [c - s, s + c];
    put(g, new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.05, 0.16), m), [c2 * 0.95, 1, s2 * 0.95]);
    for (const y of [0.05, 1.95]) put(g, new THREE.Mesh(new THREE.BoxGeometry(s ? 2.05 : 0.16, 0.16, s ? 0.16 : 2.05), m), [c * 0.95, y, s * 0.95]);
  }
  return g;
}

function candle(color: number): THREE.Group {
  const g = new THREE.Group();
  put(g, rod(0.4, 0.4, 3.4, toon(0xffffff)), [0, 1.7, 0]);
  for (let i = 0; i < 4; i++) put(g, new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.09, 6, 18), toon(color)), [0, 0.5 + i * 0.8, 0], undefined, [Math.PI / 2 + 0.35, 0, 0]);
  put(g, outlined(new THREE.SphereGeometry(0.3, 12, 8), glow(0xffb23f), 0.04), [0, 4, 0], [0.8, 1.6, 0.8]);
  put(g, new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), glow(0xffff9a)), [0, 3.95, 0.16], [0.8, 1.5, 0.8]);
  return g;
}

function donut(color: number): THREE.Group {
  const g = new THREE.Group();
  put(g, outlined(new THREE.TorusGeometry(1.1, 0.55, 12, 26), toon(0xe0a050), 0.05), [0, 0.55, 0], undefined, [Math.PI / 2, 0, 0]);
  put(g, new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.54, 12, 26), toon(color)), [0, 0.68, 0], [1, 1, 0.9], [Math.PI / 2, 0, 0]);
  const c = [0xffffff, 0xffe14d, 0x5fe0ff];
  for (let i = 0; i < 14; i++) {
    const a = i * 0.449;
    const r = 1.1 + Math.sin(i * 5) * 0.28;
    put(g, new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.16, 3, 6), toon(c[i % 3])), [Math.cos(a) * r, 1.15, Math.sin(a) * r], undefined, [Math.PI / 2, 0, i * 1.3]);
  }
  return g;
}

function lollipop(a: number, b: number): THREE.Group {
  const g = new THREE.Group();
  put(g, rod(0.1, 0.1, 3, toon(0xffffff), 0.03, 8), [0, 1.5, 0]);
  put(g, rod(1.05, 1.05, 0.4, toon(a), 0.05, 26), [0, 3.7, 0], undefined, [Math.PI / 2 - 0.5, 0, 0]);
  const swirl = new THREE.Group();
  swirl.position.set(0, 3.7, 0);
  swirl.rotation.x = Math.PI / 2 - 0.5;
  for (const r of [0.3, 0.7]) put(swirl, new THREE.Mesh(new THREE.TorusGeometry(r, 0.1, 6, 24), toon(b)), [0, 0.2, 0], undefined, [Math.PI / 2, 0, 0]);
  g.add(swirl);
  return g;
}

function cherry(): THREE.Group {
  const g = new THREE.Group();
  put(g, ball(0.9, toon(0xffffff)), [0, 0.2, 0], [1.5, 0.5, 1.5]);
  put(g, ball(0.8, toon(0xe8213f)), [0, 1.2, 0]);
  put(g, rod(0.05, 0.05, 1.3, toon(0x4a7a2a), 0.03, 6), [0.2, 2.5, 0], undefined, [0, 0, -0.3]);
  return g;
}

function volcano(h: number): THREE.Group {
  const g = new THREE.Group();
  put(g, rod(h * 0.22, h * 0.75, h, toon(0x6b4a55), 0.06, 12), [0, h / 2, 0]);
  put(g, new THREE.Mesh(new THREE.CylinderGeometry(h * 0.19, h * 0.19, 0.1, 14), glow(0xffd23f)), [0, h, 0]);
  const lava = glow(0xff6a1a);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + 0.4;
    const len = h * (0.3 + (i % 3) * 0.12);
    const slope = Math.atan2(h * 0.53, h);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(h * 0.05, len, 4, 8), lava);
    const down = len / 2;
    const r = h * 0.22 + Math.sin(slope) * down;
    const arm = new THREE.Group();
    arm.rotation.y = a;
    put(arm, m, [r, h - Math.cos(slope) * down, 0], undefined, [0, 0, slope]);
    g.add(arm);
  }
  return g;
}

function rocks(): THREE.Group {
  const g = new THREE.Group();
  const m = toon(0x7a5f6b);
  for (const [x, z, r] of [[0, 0, 1.1], [1.3, 0.5, 0.65], [-0.9, 0.9, 0.5]]) put(g, outlined(new THREE.IcosahedronGeometry(r, 1), m, 0.05), [x, r * 0.6, z], [1, 0.8, 1], [r, x, 0]);
  return g;
}

function lavaPool(): THREE.Group {
  const g = new THREE.Group();
  put(g, rod(1.9, 2.1, 0.25, toon(0x3a2630), 0.04, 18), [0, 0.1, 0]);
  put(g, new THREE.Mesh(new THREE.CircleGeometry(1.7, 20), glow(0xff7a1a)), [0, 0.24, 0], undefined, [-Math.PI / 2, 0, 0]);
  put(g, new THREE.Mesh(new THREE.CircleGeometry(1.1, 18), glow(0xffd23f)), [0.2, 0.26, 0.1], undefined, [-Math.PI / 2, 0, 0]);
  for (const [x, z, r] of [[-0.8, 0.5, 0.3], [0.7, -0.4, 0.42], [0.3, 0.8, 0.22]]) put(g, ball(r, toon(0xffb23f), 0.03), [x, 0.3, z]);
  return g;
}

const SETS: Record<PropKind, (() => THREE.Group)[]> = {
  none: [],
  palace: [column, treasure],
  space: [() => planet(0xff8a5f, 2.4, 0xffe14d), star, () => planet(0xe6e2f5, 1.7, null), rocket, () => planet(0x5fe0c0, 1.5, null), star, () => planet(0x5f9bff, 1.9, 0xff9ad5)],
  village: [sunflower, chicken, sunflower, hay, sunflower, chicken],
  ocean: [() => coral(0xff5f8a), seaweed, () => fish(0xff9a1f), starfish, () => coral(0xffb23f), seaweed, () => fish(0x9b5fff)],
  neon: [() => neonSign(0x19f0ff, 4), () => neonCube(0xff2fb0), () => neonSign(0xb6ff5f, 2.5), () => neonCube(0x19f0ff), () => neonSign(0xff2fb0, 5)],
  cake: [() => candle(0xff5fa2), () => donut(0xff7fb5), () => lollipop(0x5fe0ff, 0xffffff), cherry, () => candle(0x5f9bff), () => donut(0x8a5a3c), () => lollipop(0xff5f7a, 0xffe14d)],
  volcano: [() => volcano(6), rocks, lavaPool, () => volcano(4), lavaPool, rocks],
};

/** Two loose rings of decorations around the toilet, clear of the tank behind it. */
export function buildProps(kind: PropKind): THREE.Group {
  const g = new THREE.Group();
  const set = SETS[kind];
  if (!set.length) return g;
  const r = dice(101);
  let n = 0;
  for (const [count, a, b] of [[12, 16.5, 14], [16, 23.5, 21.5]]) {
    for (let i = 0; i < count; i++) {
      const t = ((i + 0.5 + (r() - 0.5) * 0.4) / count) * Math.PI * 2;
      const k = 1 + (r() - 0.5) * 0.14;
      const x = Math.cos(t) * a * k;
      const z = Math.sin(t) * b * k;
      const turn = r();
      const size = 0.85 + r() * 0.35;
      // The tank and its foot; indoors also the wall behind.
      if (x < -9 && Math.abs(z) < 9) continue;
      const p = set[n++ % set.length]();
      const holder = new THREE.Group();
      holder.add(p);
      holder.position.set(x, RING.floorY, z);
      // Facing the bowl's outside, i.e. the camera when it is on that side, give or take.
      holder.rotation.y = Math.PI / 2 - t + (turn - 0.5) * 1.2;
      holder.scale.setScalar(size);
      g.add(holder);
    }
  }
  return g;
}
