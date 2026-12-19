import * as THREE from 'three';
import { RING, bowlRadius } from '../arena/ring';
import { canvasTexture, outlineMaterial, outlined, toon } from './materials';

export interface ToiletView {
  update(dt: number, time: number): void;
  /** Spin the water hard for a moment. */
  flush(strength?: number): void;
}

/** Direction from the centre to the tank (away from the camera). */
const BACK = new THREE.Vector2(-Math.SQRT1_2, -Math.SQRT1_2);

export function buildToilet(scene: THREE.Scene, lidSign: string): ToiletView {
  const porcelain = toon(0xffffff);
  const shade = toon(0xf1f5fb, { side: THREE.DoubleSide });

  // Rim: flattened torus, top at y = 0.
  const rimGeo = new THREE.TorusGeometry(RING.R, RING.tube, 28, 140);
  rimGeo.rotateX(Math.PI / 2);
  rimGeo.scale(1, RING.flatten, 1);
  const rim = new THREE.Mesh(rimGeo, porcelain);
  rim.add(new THREE.Mesh(rimGeo, outlineMaterial(0.05)));
  rim.position.y = -RING.flatten * RING.tube;
  scene.add(rim);

  // Inner bowl.
  const bowlPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const y = -0.45 + (RING.waterY - 0.9 + 0.45) * (i / 24);
    bowlPts.push(new THREE.Vector2(bowlRadius(y), y));
  }
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 96), shade);
  scene.add(bowl);

  // Outer body + pedestal.
  const outerPts = [
    [RING.R + RING.tube * 0.85, -0.5],
    [RING.R + RING.tube * 0.6, -1.6],
    [RING.R * 0.9, -2.8],
    [4.4, -4.0],
    [3.4, -5.4],
    [3.1, -7.0],
    [3.4, -8.4],
    [3.9, RING.floorY],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const outerGeo = new THREE.LatheGeometry(new THREE.SplineCurve(outerPts).getPoints(40), 96);
  const outer = new THREE.Mesh(outerGeo, toon(0xffffff, { side: THREE.DoubleSide }));
  scene.add(outer);

  // Water with a swirl texture.
  const waterTex = canvasTexture(256, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    g.addColorStop(0, '#1fa3c4');
    g.addColorStop(0.6, '#45d4e6');
    g.addColorStop(1, '#8af0f5');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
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
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(bowlRadius(RING.waterY) + 0.05, 64),
    new THREE.MeshToonMaterial({ map: waterTex, gradientMap: undefined, transparent: true, opacity: 0.93 }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = RING.waterY;
  scene.add(water);

  // Rubber duck floating in the bowl.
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
  scene.add(duck);

  // Tank, lid and flush button behind the rim.
  const back = new THREE.Group();
  back.position.set(BACK.x * 8.9, 0, BACK.y * 8.9);
  back.rotation.y = Math.PI / 4;
  scene.add(back);
  const tankGeo = new THREE.BoxGeometry(6, 5.5, 2.4, 1, 1, 1);
  const tank = new THREE.Mesh(tankGeo, porcelain);
  tank.position.y = 0.2;
  back.add(tank);
  const tankEdges = new THREE.LineSegments(new THREE.EdgesGeometry(tankGeo), new THREE.LineBasicMaterial({ color: 0x1d1424 }));
  tank.add(tankEdges);
  const tankLid = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 2.8), toon(0xf4f7fb));
  tankLid.position.y = 3.15;
  back.add(tankLid);
  const button = outlined(new THREE.CylinderGeometry(0.45, 0.45, 0.25, 24), toon(0xc9d3e0), 0.03);
  button.position.set(1.4, 3.45, 0);
  back.add(button);

  const lidGeo = new THREE.CylinderGeometry(1, 1, 0.3, 48);
  lidGeo.rotateX(Math.PI / 2);
  const lid = outlined(lidGeo, porcelain, 0.04);
  lid.scale.set(3.0, 3.5, 1);
  lid.position.set(0, 2.2, 1.6);
  lid.rotation.x = -0.12;
  back.add(lid);

  // Absurd sign stuck to the lid.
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
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
  sign.position.set(0, 1.7, 1.97);
  sign.rotation.x = -0.12;
  back.add(sign);

  // Bathroom: tiled floor, two walls, fluffy mat.
  const floorTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = '#9fd8e8';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#e9f8fc';
    ctx.fillRect(0, 0, s / 2, s / 2);
    ctx.fillRect(s / 2, s / 2, s / 2, s / 2);
    ctx.strokeStyle = '#6fb5c9';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, s, s);
    ctx.beginPath();
    ctx.moveTo(s / 2, 0);
    ctx.lineTo(s / 2, s);
    ctx.moveTo(0, s / 2);
    ctx.lineTo(s, s / 2);
    ctx.stroke();
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(30, 30);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), toon(0xffffff, { map: floorTex }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = RING.floorY;
  scene.add(floor);

  const wallTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = '#c7f0dc';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#94d3b6';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, s, s);
  });
  wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
  wallTex.repeat.set(20, 10);
  const wallMat = toon(0xffffff, { map: wallTex });
  const wallA = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), wallMat);
  wallA.position.set(0, RING.floorY + 20, -13);
  scene.add(wallA);
  const wallB = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), wallMat);
  wallB.rotation.y = Math.PI / 2;
  wallB.position.set(-13, RING.floorY + 20, 0);
  scene.add(wallB);

  const matGeo = new THREE.TorusGeometry(5.2, 0.9, 10, 48);
  matGeo.rotateX(Math.PI / 2);
  matGeo.scale(1, 0.25, 1);
  const bathMat = new THREE.Mesh(matGeo, toon(0xff9ec4));
  bathMat.position.y = RING.floorY + 0.1;
  scene.add(bathMat);

  let spin = 0.4;
  let swirlBoost = 0;
  return {
    update(dt, time) {
      swirlBoost = Math.max(0, swirlBoost - dt * 1.2);
      spin = 0.4 + swirlBoost * 9;
      water.rotation.z += spin * dt;
      water.position.y = RING.waterY + Math.sin(time * 2) * 0.03 - swirlBoost * 0.15;
      const a = time * 0.25;
      duck.position.set(Math.cos(a) * 1.9, RING.waterY + 0.15 + Math.sin(time * 2.4) * 0.05, Math.sin(a) * 1.9);
      duck.rotation.y = -a - Math.PI / 2 + swirlBoost * time * 6;
      duck.rotation.z = Math.sin(time * 1.7) * 0.08;
    },
    flush(strength = 1) {
      swirlBoost = Math.min(1.5, swirlBoost + strength);
    },
  };
}
