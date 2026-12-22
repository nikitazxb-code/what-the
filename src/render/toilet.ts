import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BOWL_A, BOWL_B, RING, bowlScale } from '../arena/ring';
import { bakeStill, bakedMaterial, stillMaterial } from './bake';
import type { ArenaDef } from '../config/arenas';
import { buildFloor, buildProps } from './scenery';
import { canvasTexture, outlineMaterial, outlined, toon } from './materials';

export interface ToiletView {
  /** camAngle: camera azimuth, atan2(z, x) of its position; used to fade the tank when it blocks the view. */
  update(dt: number, time: number, camAngle: number): void;
  /** Spin the water hard for a moment. */
  flush(strength?: number): void;
  /** 0..1: soapy rim tint. */
  setSoap(k: number): void;
  /** 0..1 disco strength and the current party colour: the rim and the water glow with it. */
  setDisco(k: number, color: THREE.Color): void;
  /** Off the scene and out of the video memory. */
  dispose(): void;
}

/** The tank stands at the back (-x), its back against the wall. */
const BACK_ANGLE = Math.PI;
/** Outer half-extents of the rim. */
const OUT_A = RING.A + RING.tube;
/** x of the back wall (the tank's back touches it). */
export const WALL_X = -(OUT_A + 7);
/** Half-size of the bathroom (front and side walls). */
const ROOM = 28;

/** Rounded block between the given bounds (bevelled extrusion). */
function roundedBlock(x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, r: number): THREE.BufferGeometry {
  const w = x1 - x0;
  const d = z1 - z0;
  const shape = new THREE.Shape();
  const rr = Math.min(r, w / 2 - 0.01, d / 2 - 0.01);
  shape.moveTo(rr, 0);
  shape.lineTo(w - rr, 0);
  shape.quadraticCurveTo(w, 0, w, rr);
  shape.lineTo(w, d - rr);
  shape.quadraticCurveTo(w, d, w - rr, d);
  shape.lineTo(rr, d);
  shape.quadraticCurveTo(0, d, 0, d - rr);
  shape.lineTo(0, rr);
  shape.quadraticCurveTo(0, 0, rr, 0);
  const bevel = Math.min(0.35, (y1 - y0) / 3);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0 - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3, curveSegments: 6 });
  // Shape XY → world XZ, extrusion → world +Y.
  geo.rotateX(Math.PI / 2);
  geo.translate(x0, y1 - bevel, z0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * The rim: an oval porcelain tube swept along the centre-line ellipse, flattened, with small lips
 * along both edges of the walkway. Indexed with wrap-around so normals come out smooth.
 */
function buildRimGeometry(): THREE.BufferGeometry {
  const segs = 120;
  const { A, B, tube, flatten, halfWidth, lipHeight } = RING;
  // Cross-section: fine sampling over the top (lips), coarse underneath.
  const prof: [number, number][] = [];
  const top = 84;
  for (let k = 0; k < top; k++) {
    const phi = (k / top) * Math.PI;
    const u = tube * Math.cos(phi);
    const sn = Math.sin(phi);
    let v = flatten * tube * sn - flatten * tube;
    const lip = Math.exp(-Math.pow((Math.abs(u) - (halfWidth + 0.14)) / 0.12, 2));
    v += lipHeight * lip * Math.min(1, sn * 3);
    prof.push([u, v]);
  }
  const bottom = 24;
  for (let k = 0; k < bottom; k++) {
    const phi = Math.PI + (k / bottom) * Math.PI;
    prof.push([tube * Math.cos(phi), flatten * tube * Math.sin(phi) * 1.6 - flatten * tube]);
  }
  const n = prof.length;
  const pos = new Float32Array(segs * n * 3);
  let o = 0;
  for (let i = 0; i < segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    const cx = Math.cos(t) * A;
    const cz = Math.sin(t) * B;
    let nx = Math.cos(t) / A;
    let nz = Math.sin(t) / B;
    const l = Math.hypot(nx, nz);
    nx /= l;
    nz /= l;
    for (const [u, v] of prof) {
      pos[o++] = cx + nx * u;
      pos[o++] = v;
      pos[o++] = cz + nz * u;
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < segs; i++) {
    const i1 = (i + 1) % segs;
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % n;
      const a = i * n + j;
      const b = i1 * n + j;
      const c = i1 * n + j1;
      const d = i * n + j1;
      idx.push(a, d, b, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export function buildToilet(parent: THREE.Scene, lidSign: string, def: ArenaDef): ToiletView {
  const scene = new THREE.Group();
  parent.add(scene);
  const porcelain = toon(def.body);
  const rimMat = toon(def.rim);
  const shade = toon(def.bowl, { side: THREE.DoubleSide });
  const chrome = toon(def.metal);

  // Everything that never moves or changes colour ends up in one mesh.
  const still = new THREE.Group();

  // ---- rim ----
  const rimGeo = buildRimGeometry();
  const rim = new THREE.Mesh(rimGeo, rimMat);
  scene.add(rim);
  still.add(new THREE.Mesh(rimGeo.clone(), outlineMaterial(0.05)));

  // Lips along both edges of the walkway: small rounded bumpers that keep you from walking off.
  const lipMat = def.lipGlow ? new THREE.MeshBasicMaterial({ color: def.lip }) : toon(def.lip);
  for (const side of [-1, 1]) {
    const pts: THREE.Vector3[] = [];
    const d = side * (RING.halfWidth + 0.14);
    for (let i = 0; i < 160; i++) {
      const t = (i / 160) * Math.PI * 2;
      let nx = Math.cos(t) / RING.A;
      let nz = Math.sin(t) / RING.B;
      const l = Math.hypot(nx, nz);
      nx /= l;
      nz /= l;
      const y = RING.flatten * (Math.sqrt(RING.tube * RING.tube - d * d) - RING.tube);
      pts.push(new THREE.Vector3(Math.cos(t) * RING.A + nx * d, y + 0.06, Math.sin(t) * RING.B + nz * d));
    }
    const lipGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, 0.15, 8, true);
    still.add(outlined(lipGeo, lipMat, 0.025));
  }

  // ---- inner bowl: unit-radius lathe stretched to the oval ----
  const bowlPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 28; i++) {
    const y = -0.45 + (RING.waterY - 1.2 + 0.45) * (i / 28);
    bowlPts.push(new THREE.Vector2(bowlScale(y), y));
  }
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 96), shade);
  bowl.scale.set(BOWL_A, 1, BOWL_B);
  still.add(bowl);

  // ---- outer body and pedestal ----
  const OA = RING.A + RING.tube * 0.85;
  const OB = RING.B + RING.tube * 0.85;
  const outerPts = [
    [1.0, -0.5],
    [0.96, -1.5],
    [0.86, -2.8],
    [0.66, -4.0],
    [0.5, -5.4],
    [0.44, -7.0],
    [0.47, -8.4],
    [0.53, RING.floorY],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const outerGeo = new THREE.LatheGeometry(new THREE.SplineCurve(outerPts).getPoints(40), 96);
  const outer = new THREE.Mesh(outerGeo, toon(def.body, { side: THREE.DoubleSide }));
  outer.scale.set(OA, 1, OB);
  still.add(outer);

  // ---- rear: the bowl's back part runs to the wall and carries the tank ----
  const deckX0 = -(RING.A + RING.tube * 0.55);
  const tankX0 = WALL_X + 3.2;
  const deck = new THREE.Mesh(roundedBlock(tankX0 - 0.2, deckX0, -4.2, 4.2, -2.4, -0.35, 1.2), porcelain);
  deck.add(new THREE.Mesh(deck.geometry, outlineMaterial(0.04)));
  still.add(deck);
  const foot = new THREE.Mesh(roundedBlock(tankX0 - 0.2, deckX0 - 1.6, -2.8, 2.8, RING.floorY, -2.3, 1.0), porcelain);
  foot.add(new THREE.Mesh(foot.geometry, outlineMaterial(0.04)));
  still.add(foot);
  // Seat hinges.
  for (const z of [-2.6, 2.6]) {
    const hinge = outlined(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16), chrome, 0.03);
    hinge.rotation.x = Math.PI / 2;
    hinge.position.set(deckX0 - 0.7, -0.15, z);
    still.add(hinge);
  }

  // Everything that can block the view when the camera swings behind the toilet fades together.
  const back = new THREE.Group();
  const posters = new THREE.Group();
  scene.add(posters);

  const tank = new THREE.Mesh(roundedBlock(WALL_X, tankX0, -5.6, 5.6, -0.4, 6.6, 0.8), porcelain);
  tank.add(new THREE.Mesh(tank.geometry, outlineMaterial(0.04)));
  back.add(tank);
  const tankLid = new THREE.Mesh(roundedBlock(WALL_X + 0.05, tankX0 + 0.35, -5.95, 5.95, 6.5, 7.15, 0.5), toon(new THREE.Color(def.body).lerp(new THREE.Color(0xffffff), 0.25)));
  tankLid.add(new THREE.Mesh(tankLid.geometry, outlineMaterial(0.04)));
  back.add(tankLid);
  const button = outlined(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 24), chrome, 0.03);
  button.position.set((WALL_X + tankX0) / 2, 7.25, 2.4);
  back.add(button);

  // Raised lid leaning against the tank, with the absurd sign on it.
  const lidGeo = new THREE.CylinderGeometry(1, 1, 0.35, 48);
  lidGeo.rotateZ(Math.PI / 2);
  const lid = outlined(lidGeo, porcelain, 0.04);
  lid.scale.set(1, 5.4, 4.6);
  lid.position.set(tankX0 + 0.45, 4.6, 0);
  lid.rotation.z = 0.12;
  back.add(lid);
  const signTex = canvasTexture(512, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.save();
    ctx.translate(s / 2, s / 2);
    ctx.rotate(-0.06);
    ctx.fillStyle = '#ffe14d';
    ctx.strokeStyle = '#1d1424';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.roundRect(-230, -110, 460, 220, 30);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1d1424';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = lidSign.split('\n');
    const size = lines.length > 2 ? 48 : 58;
    ctx.font = `900 ${size}px Trebuchet MS, Arial, sans-serif`;
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.1, 420));
    ctx.restore();
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
  sign.rotation.set(0, Math.PI / 2, 0);
  sign.rotateX(-0.12);
  sign.position.set(tankX0 + 0.68, 4.9, 0);
  posters.add(sign);

  // Things on the wall: only where there is one.
  const onWall = new THREE.Group();
  if (def.walls) back.add(onWall);

  // Water pipe from the tank into the wall, with a valve.
  const pipeX = WALL_X + 1.4;
  const pipeZ = -4.3;
  const pipe = outlined(new THREE.CylinderGeometry(0.22, 0.22, 5.6, 12), chrome, 0.02);
  pipe.position.set(pipeX, -3.2, pipeZ);
  onWall.add(pipe);
  const joint = outlined(new THREE.SphereGeometry(0.34, 12, 10), chrome, 0.02);
  joint.position.set(pipeX, -6.0, pipeZ);
  onWall.add(joint);
  const pipe2 = outlined(new THREE.CylinderGeometry(0.22, 0.22, pipeX - WALL_X, 12), chrome, 0.02);
  pipe2.rotation.z = Math.PI / 2;
  pipe2.position.set((pipeX + WALL_X) / 2, -6.0, pipeZ);
  onWall.add(pipe2);
  const valve = outlined(new THREE.CylinderGeometry(0.5, 0.5, 0.25, 16), toon(0xe85d5d), 0.02);
  valve.rotation.x = Math.PI / 2;
  valve.position.set(WALL_X + 0.75, -6.0, pipeZ);
  onWall.add(valve);

  // Toilet roll holder on the wall: the hero's home.
  const holder = new THREE.Group();
  holder.position.set(WALL_X + 0.1, 1.5, 9);
  const bar = outlined(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 10), chrome, 0.02);
  bar.rotation.x = Math.PI / 2;
  bar.position.x = 0.9;
  holder.add(bar);
  for (const z of [-1.1, 1.1]) {
    const arm = outlined(new THREE.BoxGeometry(1, 0.25, 0.25), chrome, 0.02);
    arm.position.set(0.45, 0, z);
    holder.add(arm);
  }
  const roll = outlined(new THREE.CylinderGeometry(0.85, 0.85, 1.9, 24), toon(0xffffff), 0.03);
  roll.rotation.x = Math.PI / 2;
  roll.position.x = 0.9;
  holder.add(roll);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), toon(0xffffff, { side: THREE.DoubleSide }));
  sheet.rotation.y = Math.PI / 2;
  sheet.position.set(1.74, -1.1, 0);
  holder.add(sheet);
  onWall.add(holder);

  // A framed picture of a duck. Of course.
  const picTex = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#8ad8ff';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#45d4e6';
    ctx.fillRect(0, s * 0.68, s, s * 0.32);
    ctx.fillStyle = '#ffe14d';
    ctx.beginPath();
    ctx.ellipse(s * 0.48, s * 0.62, s * 0.24, s * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.66, s * 0.42, s * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff8a1f';
    ctx.beginPath();
    ctx.moveTo(s * 0.76, s * 0.42);
    ctx.lineTo(s * 0.9, s * 0.45);
    ctx.lineTo(s * 0.76, s * 0.48);
    ctx.fill();
    ctx.fillStyle = '#1d1424';
    ctx.beginPath();
    ctx.arc(s * 0.69, s * 0.39, s * 0.02, 0, Math.PI * 2);
    ctx.fill();
  });
  const frame = outlined(new THREE.BoxGeometry(0.3, 5.4, 6.6), toon(0xc98a4b), 0.03);
  frame.position.set(WALL_X + 0.15, 10, -9);
  onWall.add(frame);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.6), new THREE.MeshBasicMaterial({ map: picTex }));
  pic.rotation.y = Math.PI / 2;
  pic.position.set(WALL_X + 0.32, 10, -9);
  if (def.walls) posters.add(pic);

  // ---- water: a stretched disc; the swirl turns in the texture so the oval stays put ----
  const waterTex = canvasTexture(256, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    g.addColorStop(0, def.water.deep);
    g.addColorStop(0.6, def.water.mid);
    g.addColorStop(1, def.water.edge);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = def.water.swirl;
    ctx.lineWidth = 5;
    for (let arm = 0; arm < 4; arm++) {
      ctx.beginPath();
      for (let t = 0; t < 1; t += 0.01) {
        const a = arm * (Math.PI / 2) + t * Math.PI * 2.2;
        const r = 8 + t * (s / 2 - 12);
        const x = s / 2 + Math.cos(a) * r;
        const y = s / 2 + Math.sin(a) * r;
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  waterTex.center.set(0.5, 0.5);
  const ws = bowlScale(RING.waterY) + 0.01;
  const waterMat = new THREE.MeshToonMaterial({ map: waterTex, transparent: true, opacity: 0.93 });
  const water = new THREE.Mesh(new THREE.CircleGeometry(1, 64), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.scale.set(BOWL_A * ws, BOWL_B * ws, 1);
  water.position.y = RING.waterY;
  scene.add(water);

  // Rubber duck floating in the bowl.
  const duck = bakeStill(buildDuck());
  duck.scale.setScalar(1.4);
  scene.add(duck);

  // ---- bathroom: tiled floor, walls facing inward (the one between camera and toilet is culled) ----
  const roomX0 = WALL_X;
  const roomX1 = ROOM;
  const roomW = roomX1 - roomX0;
  if (def.walls) {
    scene.add(buildFloor(def, roomW, ROOM * 2, (roomX0 + roomX1) / 2));
    buildWalls(def.walls);
  } else scene.add(buildFloor(def, ROOM * 5, ROOM * 5, 0));
  still.add(buildProps(def.props));

  function buildWalls(look: NonNullable<ArenaDef['walls']>): void {
    const wallTex = canvasTexture(128, (ctx, s) => {
      ctx.fillStyle = look.a;
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = look.line;
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, s, s);
    });
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
    const H = 40;
    const walls: THREE.BufferGeometry[] = [];
    const addWall = (w: number, x: number, z: number, rotY: number) => {
      const g = new THREE.PlaneGeometry(w, H);
      // Repeat the tile through the UVs, so all walls share one texture and one mesh.
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 2.5, (uv.getY(i) * H) / 2.5);
      walls.push(g.rotateY(rotY).translate(x, RING.floorY + H / 2, z));
    };
    addWall(ROOM * 2, roomX0, 0, Math.PI / 2); // back wall, behind the tank
    addWall(ROOM * 2, roomX1, 0, -Math.PI / 2);
    addWall(roomW, (roomX0 + roomX1) / 2, -ROOM, 0);
    addWall(roomW, (roomX0 + roomX1) / 2, ROOM, Math.PI);
    scene.add(new THREE.Mesh(mergeGeometries(walls), toon(0xffffff, { map: wallTex })));
    // Skirting tiles along the back wall.
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.2, ROOM * 2), toon(look.skirt));
    skirt.position.set(roomX0 + 0.2, RING.floorY + 0.6, 0);
    still.add(skirt);
  }

  const matGeo = new THREE.TorusGeometry(1, 0.17, 10, 48);
  matGeo.rotateX(Math.PI / 2);
  matGeo.scale(1, 0.25, 1);
  const bathMat = new THREE.Mesh(matGeo, toon(def.mat ?? 0xffffff));
  bathMat.scale.set(OA * 0.62, 1, OB * 0.7);
  bathMat.position.set(2, RING.floorY + 0.1, 0);
  if (def.mat !== null) still.add(bathMat);

  // ---- tank fade ----
  scene.add(bakeStill(still));
  const backMat = bakedMaterial();
  const backMesh = bakeStill(back, backMat);
  scene.add(backMesh);
  const posterMats = [sign.material, pic.material];
  let tankAlpha = 1;

  const rimBase = new THREE.Color(def.rim);
  const rimSoap = new THREE.Color(0xc9f2ff);

  let spin = 0.4;
  let swirlBoost = 0;
  return {
    update(dt, time, camAngle) {
      // Camera behind the tank → fade it so the arena stays visible.
      const facing = Math.cos(camAngle - BACK_ANGLE);
      const want = facing > 0.5 ? 0.12 : facing > 0.1 ? 1 - ((facing - 0.1) / 0.4) * 0.88 : 1;
      tankAlpha += (want - tankAlpha) * (1 - Math.exp(-8 * dt));
      const solid = tankAlpha > 0.98;
      for (const m of [backMat, pic.material]) {
        if (m.transparent !== solid) continue;
        // Opaque while solid: transparent sorting would draw the lid wrong.
        m.transparent = !solid;
        m.depthWrite = solid;
        m.needsUpdate = true;
      }
      backMat.opacity = solid ? 1 : tankAlpha;
      for (const m of posterMats) m.opacity = backMat.opacity;
      // No outlines while see-through: they come last in the baked mesh.
      backMesh.geometry.setDrawRange(0, solid ? backMesh.userData.totalCount : backMesh.userData.solidCount);

      swirlBoost = Math.max(0, swirlBoost - dt * 1.2);
      spin = 0.4 + swirlBoost * 9;
      waterTex.rotation += spin * dt;
      water.position.y = RING.waterY + Math.sin(time * 2) * 0.03 - swirlBoost * 0.15;
      const a = time * 0.25;
      duck.position.set(Math.cos(a) * BOWL_A * ws * 0.55, RING.waterY + 0.15 + Math.sin(time * 2.4) * 0.05, Math.sin(a) * BOWL_B * ws * 0.55);
      duck.rotation.y = -a - Math.PI / 2 + swirlBoost * time * 6;
      duck.rotation.z = Math.sin(time * 1.7) * 0.08;
    },
    flush(strength = 1) {
      swirlBoost = Math.min(2, swirlBoost + strength);
    },
    setSoap(k) {
      rimMat.color.copy(rimBase).lerp(rimSoap, k);
    },
    setDisco(k, color) {
      rimMat.emissive.copy(color).multiplyScalar(0.3 * k);
      waterMat.emissive.copy(color).multiplyScalar(0.7 * k);
    },
    dispose() {
      scene.removeFromParent();
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshToonMaterial;
        if (m === stillMaterial()) return;
        m.map?.dispose();
        m.dispose();
      });
    },
  };
}

/** Rubber duck (also used for the duck rain). */
export function buildDuck(): THREE.Group {
  const duck = new THREE.Group();
  const duckBody = outlined(new THREE.SphereGeometry(0.45, 16, 12), toon(0xffe14d), 0.03);
  duckBody.scale.set(1.2, 0.8, 1);
  duck.add(duckBody);
  const duckHead = outlined(new THREE.SphereGeometry(0.28, 14, 10), toon(0xffe14d), 0.03);
  duckHead.position.set(0.35, 0.45, 0);
  duck.add(duckHead);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.25, 8), toon(0xff8a1f));
  beak.rotation.z = -Math.PI / 2;
  beak.position.set(0.66, 0.42, 0);
  duck.add(beak);
  for (const z of [-0.13, 0.13]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1d1424 }));
    e.position.set(0.52, 0.55, z);
    duck.add(e);
  }
  return duck;
}
