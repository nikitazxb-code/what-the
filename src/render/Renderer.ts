import * as THREE from 'three';
import { RING, edgeSide, newFrame, ringFrame, ringPos, surfaceSlope, surfaceY } from '../arena/ring';
import { CAMERA } from '../config/camera';
import { BALANCE } from '../config/balance';
import { STAGES } from '../entities/player/stages';
import type { World } from '../core/World';
import type { Fighter } from '../entities/fighter';
import { wrapAngle } from '../combat/combat';
import { t } from '../i18n';
import { Particles } from '../fx/Particles';
import {
  buildBanana,
  buildCrumb,
  buildDumpling,
  buildMatch,
  buildPaperHero,
  buildPeel,
  buildPaperPlane,
  buildPickle,
  buildRoach,
  buildRubber,
  buildSock,
  type CharParts,
} from './characters';
import { buildDuck, buildToilet, type ToiletView } from './toilet';
import { outlined, toon } from './materials';

const BUILDERS: Record<Fighter['kind'], () => CharParts> = {
  player: () => buildPaperHero(),
  banana: buildBanana,
  match: buildMatch,
  dumpling: buildDumpling,
  crumb: buildCrumb,
  sock: buildSock,
  pickle: buildPickle,
  rubber: buildRubber,
  roach: buildRoach,
};

interface DuckView {
  duck: THREE.Group;
  marker: THREE.Mesh;
}

const DISCO = [0xff5fd2, 0x5fe0ff, 0xffe14d, 0x7dff9b, 0xff8a1f];

interface CharView extends CharParts {
  shadow: THREE.Mesh;
  label: HTMLDivElement | null;
  labelText: string;
  squash: number;
  /** Smoothed visual heading (rotation.y). */
  yaw: number;
  lean: number;
  roll: number;
  /** Walk cycle phase (advances with distance travelled) and its blend weight. */
  phase: number;
  stride: number;
  prevFwd: number;
  accel: number;
  lastY: number;
  /** Estimated vertical speed and the lowest one during the current airtime. */
  vy: number;
  minVy: number;
  wasAir: boolean;
}

const UP = new THREE.Vector3(0, 1, 0);
const ELEVATION = (CAMERA.elevationDeg * Math.PI) / 180;
const CAM_DIST = 80;

export class GameRenderer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
  readonly particles: Particles;
  readonly toilet: ToiletView;
  private readonly gl: THREE.WebGLRenderer;
  private readonly views = new Map<number, CharView>();
  private readonly peelViews = new Map<number, THREE.Object3D>();
  private readonly planeViews = new Map<number, THREE.Object3D>();
  /** Spare plane meshes, reused instead of rebuilt. */
  private readonly planePool: THREE.Object3D[] = [];
  private readonly look = new THREE.Vector3();
  /** Camera azimuth around the bowl: atan2(z, x) of its position. Follows the player. */
  private camAz = Math.PI / 4;
  /** Azimuth the controls are relative to: the player's own position on the rim. */
  private ctrlAz = Math.PI / 4;
  private lastWorld: World | null = null;
  private readonly nrm = new THREE.Vector3();
  private readonly qTmp = new THREE.Quaternion();
  private readonly frame = newFrame();
  private readonly duckViews = new Map<number, DuckView>();
  private readonly markerGeo = new THREE.RingGeometry(0.75, 1, 28);
  private readonly markerMat = new THREE.MeshBasicMaterial({ color: 0xff3d6e, transparent: true, opacity: 0.8, depthWrite: false });
  private readonly brush: THREE.Group;
  private brushK = 0;
  private readonly disco: THREE.Group;
  private discoK = 0;
  private soapK = 0;
  private readonly hemi: THREE.HemisphereLight;
  private readonly discoColor = new THREE.Color();
  private punch = 0;
  private dancing = false;
  private zoomNow = 1;
  private readonly shadowGeo = new THREE.CircleGeometry(1, 20);
  private readonly shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false });
  private readonly tmp = new THREE.Vector3();
  private shake = 0;
  private time = 0;

  constructor(canvas: HTMLCanvasElement, private readonly labels: HTMLElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.scene.background = new THREE.Color(0xbfe9ff);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x9ab8d0, 1.4);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(6, 14, 9);
    this.scene.add(sun);

    this.placeCamera(0);

    this.toilet = buildToilet(this.scene, t('lid.sign'));
    this.particles = new Particles(this.scene);
    this.brush = buildBrush();
    this.brush.visible = false;
    this.scene.add(this.brush);
    this.disco = buildDiscoBall();
    this.disco.visible = false;
    this.scene.add(this.disco);
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.gl.setSize(w, h);
    const aspect = w / h;
    // Landscape: fixed height; narrow screens: fit the rim's width instead.
    const viewH = Math.max(CAMERA.viewHeightLandscape, CAMERA.viewWidthPortrait / aspect);
    this.camera.top = viewH / 2;
    this.camera.bottom = -viewH / 2;
    this.camera.left = (-viewH * aspect) / 2;
    this.camera.right = (viewH * aspect) / 2;
    this.camera.updateProjectionMatrix();
  }

  /**
   * Control axes on the ground: "up" points from the player to the bowl's centre, "right" runs along the rim.
   * Taken from the player's own angle rather than the lagging camera, so holding a direction follows the rim.
   */
  groundBasis(): { right: { x: number; z: number }; fwd: { x: number; z: number }; angle: number } {
    const fwd = { x: -Math.cos(this.ctrlAz), z: -Math.sin(this.ctrlAz) };
    return { fwd, right: { x: -fwd.z, z: fwd.x }, angle: this.ctrlAz };
  }

  /** Swing the camera around the bowl after the player, always looking at the centre. */
  private followPlayer(world: World, dt: number): void {
    const p = world.player;
    const fr = ringFrame(p.x, p.z, this.frame);
    const known = Math.abs(fr.d) < RING.tube * 3;
    const want = Math.atan2(p.z, p.x);
    // Controls follow the rim normal under the player; the camera looks from behind the player at the centre.
    if (known) this.ctrlAz = Math.atan2(fr.nz, fr.nx);
    if (world !== this.lastWorld) {
      this.lastWorld = world;
      this.camAz = want;
    } else if (known && dt > 0) {
      this.camAz = wrapAngle(this.camAz + wrapAngle(want - this.camAz) * (1 - Math.exp(-CAMERA.follow * dt)));
    }
    this.punch = Math.max(0, this.punch - dt * 0.9);
    const zoom = 1 + this.punch;
    if (Math.abs(zoom - this.zoomNow) > 1e-4) {
      this.zoomNow = zoom;
      this.camera.zoom = zoom;
      this.camera.updateProjectionMatrix();
    }
  }

  private placeCamera(shake: number): void {
    const cx = Math.cos(this.camAz);
    const cz = Math.sin(this.camAz);
    const k = RING.B * CAMERA.lookShift;
    const jx = (Math.random() - 0.5) * shake;
    const jy = (Math.random() - 0.5) * shake;
    const jz = (Math.random() - 0.5) * shake;
    this.look.set(cx * k + jx, -0.4 + jy, cz * k + jz);
    this.camera.position.set(
      this.look.x + cx * Math.cos(ELEVATION) * CAM_DIST,
      this.look.y + Math.sin(ELEVATION) * CAM_DIST,
      this.look.z + cz * Math.cos(ELEVATION) * CAM_DIST,
    );
    this.camera.lookAt(this.look);
    this.camera.updateMatrixWorld();
  }

  worldToScreen(x: number, y: number, z: number): { x: number; y: number } {
    this.tmp.set(x, y, z).project(this.camera);
    return { x: ((this.tmp.x + 1) / 2) * window.innerWidth, y: ((1 - this.tmp.y) / 2) * window.innerHeight };
  }

  addShake(amount: number): void {
    this.shake = Math.min(0.6, this.shake + amount);
  }

  /** Quick zoom-in kick (flushes, big hits). */
  addPunch(amount: number): void {
    this.punch = Math.min(0.25, this.punch + amount);
  }

  private syncPlanes(world: World, alpha: number): void {
    for (const [id, m] of this.planeViews) {
      if (world.planes.some((p) => p.id === id)) continue;
      m.visible = false;
      this.planePool.push(m);
      this.planeViews.delete(id);
    }
    for (const p of world.planes) {
      let m = this.planeViews.get(p.id);
      if (!m) {
        m = this.planePool.pop() ?? buildPaperPlane();
        if (!m.parent) this.scene.add(m);
        m.visible = true;
        m.scale.setScalar(CAMERA.charScale * 1.1);
        this.planeViews.set(p.id, m);
      }
      const x = p.px + (p.x - p.px) * alpha;
      const z = p.pz + (p.z - p.pz) * alpha;
      // Slight bob and a wobbly bank, like a real throw.
      m.position.set(x, p.y + Math.sin(p.age * 14) * 0.06, z);
      m.rotation.set(-0.08, Math.atan2(p.dx, p.dz), Math.sin(p.age * 9) * 0.35, 'YXZ');
      if (Math.random() < 0.5) this.particles.burst(x - p.dx * 0.3, p.y, z - p.dz * 0.3, 1, 0xffffff, { speed: 0.2, up: 0.2, size: 0.05, life: 0.25, grav: 0 });
    }
  }

  /** Air swoosh in front of a swinging fighter: an arc of puffs, wider for a shove. */
  swoosh(f: Fighter, wide: boolean): void {
    const n = wide ? 9 : 6;
    const r = f.radius + (wide ? 0.75 : 0.6);
    const spread = wide ? 1.4 : 1.0;
    const y = f.y + 0.55 * CAMERA.charScale * f.scale;
    for (let i = 0; i < n; i++) {
      const a = f.facing + (i / (n - 1) - 0.5) * spread;
      this.particles.burst(f.x + Math.cos(a) * r, y, f.z + Math.sin(a) * r, 1, 0xffffff, {
        speed: 1.2,
        up: 0.6,
        size: wide ? 0.11 : 0.08,
        life: 0.22,
        grav: 0,
      });
    }
  }

  squash(id: number): void {
    const v = this.views.get(id);
    if (v) v.squash = 1;
  }

  sync(world: World, alpha: number, dt: number): void {
    this.time += dt;
    this.followPlayer(world, dt);
    this.dancing = world.event?.kind === 'dance';
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.placeCamera(this.shake * this.shake);
    const seen = new Set<number>();
    for (const f of world.fighters) {
      if (f.state === 'gone') continue;
      seen.add(f.id);
      let v = this.views.get(f.id);
      if (!v) {
        v = this.createView(f);
        this.views.set(f.id, v);
      }
      this.updateView(v, f, alpha, dt);
    }
    for (const [id, v] of this.views) {
      if (seen.has(id)) continue;
      this.scene.remove(v.group, v.shadow);
      v.label?.remove();
      this.views.delete(id);
    }

    const seenPeels = new Set<number>();
    for (const p of world.peels) {
      seenPeels.add(p.id);
      let m = this.peelViews.get(p.id);
      if (!m) {
        m = buildPeel();
        m.position.set(p.x, surfaceY(ringFrame(p.x, p.z, this.frame).d) + 0.02, p.z);
        m.rotation.y = Math.random() * 6;
        this.scene.add(m);
        this.peelViews.set(p.id, m);
      }
      const scaleIn = Math.min(1, p.age * 6);
      m.scale.setScalar(scaleIn);
      m.visible = p.age < 8 || Math.floor(this.time * 10) % 2 === 0;
    }
    for (const [id, m] of this.peelViews) {
      if (seenPeels.has(id)) continue;
      this.scene.remove(m);
      this.peelViews.delete(id);
    }

    this.syncPlanes(world, alpha);
    this.syncDucks(world);
    this.syncHazards(world, dt);
    this.toilet.update(dt, this.time, this.camAz);
    this.particles.update(dt);
  }

  private syncDucks(world: World): void {
    const seen = new Set<number>();
    for (const d of world.ducks) {
      seen.add(d.id);
      let v = this.duckViews.get(d.id);
      if (!v) {
        const duck = buildDuck();
        duck.scale.setScalar(1.6);
        duck.rotation.y = Math.random() * 6;
        const marker = new THREE.Mesh(this.markerGeo, this.markerMat);
        marker.rotation.x = -Math.PI / 2;
        const gy = surfaceY(ringFrame(d.x, d.z, this.frame).d);
        marker.position.set(d.x, gy + 0.04, d.z);
        this.scene.add(duck, marker);
        v = { duck, marker };
        this.duckViews.set(d.id, v);
      }
      v.duck.position.set(d.x, d.y, d.z);
      v.duck.rotation.z = Math.sin(this.time * 9 + d.id) * 0.4;
      const pulse = 1 + Math.sin(this.time * 18) * 0.12;
      const grow = d.warn > 0 ? 0.6 : 1 + Math.min(1, -d.vy / 25) * 0.4;
      v.marker.scale.setScalar(BALANCE_DUCK_R * grow * pulse);
    }
    for (const [id, v] of this.duckViews) {
      if (seen.has(id)) continue;
      this.scene.remove(v.duck, v.marker);
      this.duckViews.delete(id);
    }
  }

  private syncHazards(world: World, dt: number): void {
    const ease = 1 - Math.exp(-6 * dt);
    const ev = world.event?.kind;

    // Giant toilet brush sweeping the rim.
    const b = world.brush;
    this.brushK += ((b ? 1 : 0) - this.brushK) * ease;
    this.brush.visible = this.brushK > 0.02;
    if (b) this.brush.userData.t = b.t;
    if (this.brush.visible) {
      const tb = this.brush.userData.t as number;
      const p = ringPos(tb, 0);
      const fr = ringFrame(p.x, p.z, this.frame);
      this.brush.position.set(p.x, 0, p.z);
      // Head across the walkway, handle leaning outward.
      this.brush.rotation.set(0, Math.atan2(-fr.nz, fr.nx), 0);
      const head = this.brush.children[0];
      head.rotation.x += dt * 14 * (b ? b.dir : 1);
      this.brush.scale.setScalar(this.brushK);
    }

    // Disco party.
    this.discoK += ((ev === 'dance' ? 1 : 0) - this.discoK) * ease;
    this.disco.visible = this.discoK > 0.02;
    if (this.disco.visible) {
      this.disco.position.y = 14 - this.discoK * 5;
      this.disco.rotation.y += dt * 2;
      this.disco.scale.setScalar(this.discoK);
      const c = DISCO[Math.floor(this.time * 4) % DISCO.length];
      this.discoColor.set(c);
      this.hemi.color.set(0xffffff).lerp(this.discoColor, 0.55 * this.discoK);
      if (Math.random() < dt * 30) {
        const a = Math.random() * Math.PI * 2;
        const q = ringPos(a, (Math.random() - 0.5) * 3);
        this.particles.burst(q.x, 6, q.z, 2, DISCO[Math.floor(Math.random() * DISCO.length)], { speed: 1.5, up: 1, size: 0.1, life: 1.2, grav: 4 });
      }
    } else {
      this.hemi.color.set(0xffffff);
    }

    // Soapy rim: tint + bubbles.
    this.soapK += ((ev === 'soap' ? 1 : 0) - this.soapK) * ease;
    this.toilet.setSoap(this.soapK);
    if (this.soapK > 0.3 && Math.random() < dt * 25) {
      const a = Math.random() * Math.PI * 2;
      const q = ringPos(a, (Math.random() - 0.5) * 3.6);
      this.particles.burst(q.x, 0.2, q.z, 1, 0xe8f8ff, { speed: 0.3, up: 1.6, size: 0.16, life: 1.4, grav: -0.5 });
    }
  }

  render(): void {
    this.gl.render(this.scene, this.camera);
  }

  private createView(f: Fighter): CharView {
    const parts = f.kind === 'player' ? buildPaperHero(STAGES[Math.max(1, Math.min(STAGES.length, f.stage)) - 1].model) : BUILDERS[f.kind]();
    this.scene.add(parts.group);
    const shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    this.scene.add(shadow);
    let label: HTMLDivElement | null = null;
    if (f.kind !== 'player') {
      label = document.createElement('div');
      label.className = 'label';
      this.labels.appendChild(label);
    }
    return {
      ...parts,
      shadow,
      label,
      labelText: '',
      squash: 0,
      yaw: Math.PI / 2 - f.facing,
      lean: 0,
      roll: 0,
      phase: Math.random() * 6,
      stride: 0,
      prevFwd: 0,
      accel: 0,
      lastY: f.y,
      vy: 0,
      minVy: 0,
      wasAir: false,
    };
  }

  private updateView(v: CharView, f: Fighter, alpha: number, dt: number): void {
    const x = f.px + (f.x - f.px) * alpha;
    const y = f.py + (f.y - f.py) * alpha;
    const z = f.pz + (f.z - f.pz) * alpha;
    const g = v.group;
    g.position.set(x, y, z);
    g.visible = !(f.invuln > 0 && f.state === 'active' && Math.floor(this.time * 14) % 2 === 1);
    const t = this.time;
    const live = dt > 0;
    const ease = (rate: number) => (live ? 1 - Math.exp(-rate * dt) : 0);

    // ---- motion state (velocities, airtime) ----
    const active = f.state === 'active';
    const velX = active ? f.mx + f.vx : 0;
    const velZ = active ? f.mz + f.vz : 0;
    const speed = Math.hypot(velX, velZ);
    const fr = ringFrame(x, z, this.frame);
    const onRim = (active || f.state === 'spawning') && edgeSide(fr.d) === null;
    const groundY = onRim ? surfaceY(fr.d) : y;
    const airH = onRim ? y - groundY : 0;
    if (live) {
      const vyNow = (y - v.lastY) / dt;
      v.vy += (vyNow - v.vy) * ease(25);
    }
    v.lastY = y;
    const airborne = f.state === 'falling' || f.state === 'spawning' || (active && airH > 0.04);
    if (airborne) v.minVy = Math.min(v.minVy, v.vy);
    else if (v.wasAir) {
      // Touch-down: squash by impact speed.
      v.squash = Math.max(v.squash, Math.min(1, 0.25 - v.minVy * 0.06));
      v.minVy = 0;
    }
    v.wasAir = airborne;

    // ---- orientation: smooth turn, lean into acceleration, bank in turns, follow the rim's curve ----
    // Everyone, the hero included, turns fully toward where they're heading.
    const yawT = Math.PI / 2 - f.facing;
    const dYaw = wrapAngle(yawT - v.yaw) * (f.state === 'sinking' ? 1 : ease(14));
    v.yaw = wrapAngle(v.yaw + dYaw);
    const yawRate = live ? dYaw / dt : 0;

    const fx = Math.cos(f.facing);
    const fz = Math.sin(f.facing);
    const fwdSpeed = velX * fx + velZ * fz;
    if (live) {
      const acc = (fwdSpeed - v.prevFwd) / dt;
      v.accel += (acc - v.accel) * ease(10);
    }
    v.prevFwd = fwdSpeed;
    // Sideways slide (knockback / slope) tilts the body away from the push.
    const sideSpeed = active ? f.vx * -fz + f.vz * fx : 0;
    const leanT = active ? clamp(fwdSpeed * 0.05 + v.accel * 0.012, -0.45, 0.42) : 0;
    const rollT = active ? clamp(-yawRate * speed * 0.035 - sideSpeed * 0.05, -0.4, 0.4) : 0;
    v.lean += (leanT - v.lean) * ease(9);
    v.roll += (rollT - v.roll) * ease(9);

    // Attack progress 0..1 (wind-up ~0..0.3, strike ~0.3..0.6, recover after).
    const atk = f.attackT > 0 ? 1 - f.attackT / f.attackDur : -1;
    const strike = atk < 0 ? 0 : atk < 0.3 ? -atk / 0.3 * 0.35 : atk < 0.6 ? (atk - 0.3) / 0.3 : 1 - (atk - 0.6) / 0.4;
    const shove = f.kind === 'player' && f.combo === 2;
    let pitch = v.lean + Math.max(0, strike) * (shove ? 0.35 : 0.15);
    // Dash: dive forward like a charging rugby player (an attack during the dash takes over the arms).
    const dashK = f.dashT > 0 && active ? Math.min(1, f.dashT / BALANCE.dash.duration) : 0;
    pitch += dashK * 0.55;
    // Hit recoil: snap the top of the body along the push, then settle back.
    let roll = v.roll;
    let hurt = 0;
    if (f.hurtT > 0 && active) {
      const k = f.hurtT / f.hurtDur;
      hurt = 1 - k < 0.15 ? (1 - k) / 0.15 : k / 0.85;
      const pushFwd = f.hurtX * fx + f.hurtZ * fz;
      const pushSide = f.hurtX * fz - f.hurtZ * fx;
      pitch += pushFwd * 0.7 * hurt;
      roll -= pushSide * 0.6 * hurt;
    }
    if (f.state === 'down') pitch = -Math.PI / 2;
    g.rotation.set(pitch, v.yaw, roll, 'YXZ');
    if (onRim && active) {
      // Stand perpendicular-ish to the curved porcelain.
      const sl = surfaceSlope(fr.d) * 0.75;
      this.nrm.set(-sl * fr.nx, 1, -sl * fr.nz).normalize();
      this.qTmp.setFromUnitVectors(UP, this.nrm);
      g.quaternion.premultiply(this.qTmp);
    }

    // ---- limbs: stride driven by distance travelled, so speed changes look natural ----
    const moving = active && speed > 0.3;
    v.phase += speed * dt * 3.4;
    const amp = Math.min(1, speed / 3);
    v.stride += ((moving ? amp : 0) - v.stride) * ease(10);
    const ph = v.phase;
    const st = v.stride;
    v.legL.rotation.x = Math.sin(ph) * 0.85 * st;
    v.legR.rotation.x = -Math.sin(ph) * 0.85 * st;
    v.body.position.y = v.bodyY + Math.abs(Math.sin(ph)) * 0.07 * st + Math.sin(t * 3 + f.id) * 0.015 * (1 - st);
    v.body.rotation.set(0, Math.sin(ph) * 0.12 * st, 0);
    // Arms lag behind the body a little (secondary motion).
    const sway = clamp(-v.accel * 0.04, -0.5, 0.5);
    v.armL.rotation.x = -Math.sin(ph) * 0.65 * st + Math.sin(t * 2 + f.id) * 0.1 * (1 - st) + sway;
    v.armR.rotation.x = Math.sin(ph) * 0.65 * st - Math.sin(t * 2 + f.id) * 0.1 * (1 - st) + sway;
    v.armL.rotation.z = -0.35 - Math.abs(v.roll) * 0.6;
    v.armR.rotation.z = 0.35 + Math.abs(v.roll) * 0.6;

    v.armL.scale.y = v.armR.scale.y = 1;
    if (atk >= 0) {
      // strike < 0: pull back; strike > 0: punch out (arm stretches cartoonishly), then recover.
      const out = Math.max(0, strike);
      const back = Math.max(0, -strike) / 0.35;
      if (shove) {
        // Two-handed shove: both palms forward, body thrown into it.
        for (const [arm, side] of [[v.armL, -1], [v.armR, 1]] as const) {
          arm.rotation.x = 0.6 * back - 1.55 * out;
          arm.rotation.z = side * (0.35 - 0.3 * out);
          arm.scale.y = 1 + 1.3 * out;
        }
        v.body.rotation.y = 0;
        v.body.position.y -= 0.04 * back;
      } else {
        // Alternating jabs: right on even swings, left on odd.
        const left = f.kind === 'player' && f.combo % 2 === 1;
        const arm = left ? v.armL : v.armR;
        const side = left ? -1 : 1;
        arm.rotation.x = 0.8 * back - 1.6 * out;
        arm.rotation.z = side * (0.35 - 0.55 * out);
        arm.scale.y = 1 + 1.6 * out;
        v.body.rotation.y = side * (0.35 * back - 0.45 * out);
      }
    }
    // Keep the glove round while the arm stretches.
    v.armL.children[1].scale.y = 1 / v.armL.scale.y;
    v.armR.children[1].scale.y = 1 / v.armR.scale.y;
    if (f.throwT > 0) {
      // Overhand throw with the right arm: from up-and-back to forward-down.
      const k = 1 - f.throwT / BALANCE.plane.throwDuration;
      const s = k < 0.35 ? k / 0.35 : 1;
      v.armR.rotation.x = 2.5 - 3.8 * s * s;
      v.armR.rotation.z = 0.2;
      v.body.rotation.y = 0.4 - 0.8 * s;
    }
    if (hurt > 0) {
      // Arms fly up, legs kick: "ouch!".
      v.armL.rotation.z = -0.35 - 1.6 * hurt;
      v.armR.rotation.z = 0.35 + 1.6 * hurt;
      v.armL.rotation.x = v.armR.rotation.x = -0.4 * hurt;
      v.legL.rotation.x = 0.5 * hurt;
      v.legR.rotation.x = -0.3 * hurt;
    }
    if (f.windupT > 0) {
      v.body.rotation.x = -0.35 + Math.sin(t * 60) * 0.05;
      v.armR.rotation.x = 2.4;
      v.armL.rotation.x = 2.0;
    }
    if (dashK > 0 && atk < 0) {
      v.armL.rotation.x = v.armR.rotation.x = 1.3 * dashK + 0.3;
      v.armL.rotation.z = -0.35 - 0.7 * dashK;
      v.armR.rotation.z = 0.35 + 0.7 * dashK;
      v.legL.rotation.x = 0.9 * dashK;
      v.legR.rotation.x = 0.4 * dashK;
      v.body.rotation.y = 0;
    }
    if (dashK > 0 && live && Math.random() < dt * 70) {
      // Speed puffs left behind at the feet.
      this.particles.burst(x - fx * 0.3, y + 0.15, z - fz * 0.3, 1, 0xffffff, { speed: 0.6, up: 0.8, size: 0.1, life: 0.3, grav: 0 });
    }
    if (this.dancing && active && f.kind !== 'player') {
      // Party! Arms up, hips going.
      const beat = t * 9 + f.id;
      v.body.position.y = v.bodyY + Math.abs(Math.sin(beat)) * 0.18;
      v.body.rotation.set(0, Math.sin(beat * 0.5) * 0.6, Math.sin(beat) * 0.25);
      v.armL.rotation.set(Math.sin(beat) * 0.3, 0, -2.6 + Math.sin(beat) * 0.4);
      v.armR.rotation.set(-Math.sin(beat) * 0.3, 0, 2.6 - Math.cos(beat) * 0.4);
      v.legL.rotation.x = Math.max(0, Math.sin(beat)) * 0.7;
      v.legR.rotation.x = Math.max(0, -Math.sin(beat)) * 0.7;
    } else if (f.stun > 0 && active) {
      v.body.rotation.z = Math.sin(t * 30) * 0.25;
    }
    if (airborne && !active) {
      v.armL.rotation.z = -2.5 + Math.sin(t * 25) * 0.4;
      v.armR.rotation.z = 2.5 - Math.sin(t * 25) * 0.4;
      v.legL.rotation.x = Math.sin(t * 30) * 0.9;
      v.legR.rotation.x = -Math.sin(t * 30) * 0.9;
      if (f.state === 'falling') v.body.rotation.x = t * 9;
    } else if (airborne) {
      // Hopped by a hit or a peel: flail.
      v.armL.rotation.z = -1.6 + Math.sin(t * 25) * 0.3;
      v.armR.rotation.z = 1.6 - Math.sin(t * 25) * 0.3;
    }

    // ---- squash & stretch ----
    v.squash = Math.max(0, v.squash - dt * 5);
    const stretch = airborne ? clamp(Math.abs(v.vy) * 0.022, 0, 0.28) : 0;
    let sx = (1 + 0.28 * v.squash) * (1 - stretch * 0.45);
    let sy = (1 - 0.38 * v.squash) * (1 + stretch);
    if (f.state === 'sinking') {
      const k = Math.max(0.05, 1 - f.stateT * 0.65);
      sx *= k;
      sy *= k;
    }
    const cs = CAMERA.charScale * f.scale;
    // Dash stretches the body along its heading (local z).
    g.scale.set(sx * cs, sy * (1 - 0.1 * dashK) * cs, sx * (1 + 0.3 * dashK) * cs);
    if (f.state === 'down') g.position.y = y + 0.08;

    const flash = f.hitFlash > 0 ? 0.6 : 0;
    const burning = f.ai.panicT > 0;
    for (const m of v.flashMats) {
      if (burning) m.emissive.setRGB(0.5 + Math.sin(t * 40) * 0.2, 0.15, 0);
      else m.emissive.setRGB(flash, flash * 0.2, flash * 0.2);
    }
    if (burning && active) {
      // Flames on the match head.
      const hy = y + 1.25 * cs;
      this.particles.burst(x, hy, z, 1, Math.random() < 0.5 ? 0xff7a1a : 0xffd23f, { speed: 0.6, up: 2.5, size: 0.09, life: 0.35, grav: -2 });
      v.armL.rotation.z = -2.6 + Math.sin(t * 30) * 0.5;
      v.armR.rotation.z = 2.6 - Math.sin(t * 30) * 0.5;
    }

    v.shadow.visible = onRim;
    if (onRim) {
      const s = (f.radius + 0.12) * Math.max(0.4, 1 - Math.max(0, airH) * 0.15);
      v.shadow.position.set(x, groundY + 0.02, z);
      v.shadow.scale.setScalar(s);
    }

    if (v.label) {
      const show = active || f.state === 'spawning';
      v.label.style.display = show ? 'block' : 'none';
      if (show) {
        const p = this.worldToScreen(x, y + v.labelY * cs, z);
        v.label.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
        const pct = Math.round(f.wetness);
        const text = `${f.name}|${pct}`;
        if (text !== v.labelText) {
          v.labelText = text;
          const hue = Math.max(0, 50 - pct * 0.5);
          v.label.innerHTML = `<span class="name"></span><span class="pct" style="color:hsl(${hue},95%,55%)">${pct}%</span>`;
          (v.label.firstChild as HTMLElement).textContent = f.name;
        }
      }
    }
  }
}

const BALANCE_DUCK_R = 1.7;

/** Giant toilet brush: a spinning bristle head (child 0) on a long handle leaning outward. */
function buildBrush(): THREE.Group {
  const g = new THREE.Group();
  const head = new THREE.Group();
  head.position.y = 0.9;
  const core = outlined(new THREE.CylinderGeometry(0.35, 0.35, 3.6, 12), toon(0x2f7fd6), 0.03);
  core.rotation.z = Math.PI / 2;
  head.add(core);
  const bristle = new THREE.ConeGeometry(0.16, 0.95, 5);
  const bMat = toon(0x5fe0ff);
  for (let i = 0; i < 9; i++) {
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + i * 0.4;
      const c = new THREE.Mesh(bristle, bMat);
      c.position.set(-1.6 + i * 0.4, Math.cos(a) * 0.65, Math.sin(a) * 0.65);
      c.rotation.x = a - Math.PI / 2;
      head.add(c);
    }
  }
  g.add(head);
  const handle = outlined(new THREE.CylinderGeometry(0.2, 0.2, 9, 10), toon(0xff6fa8), 0.03);
  handle.position.set(2.4, 5, 0);
  handle.rotation.z = -0.55;
  g.add(handle);
  const knob = outlined(new THREE.SphereGeometry(0.45, 12, 10), toon(0xff6fa8), 0.03);
  knob.position.set(4.9, 8.8, 0);
  g.add(knob);
  return g;
}

function buildDiscoBall(): THREE.Group {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshPhongMaterial({ color: 0xdfe8f5, flatShading: true, shininess: 120, specular: 0xffffff }));
  g.add(ball);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 20, 4), new THREE.MeshBasicMaterial({ color: 0x1d1424 }));
  string.position.y = 11;
  g.add(string);
  return g;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}
