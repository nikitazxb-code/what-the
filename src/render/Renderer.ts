import * as THREE from 'three';
import { RING, edgeSide, surfaceSlope, surfaceY } from '../arena/ring';
import { CAMERA } from '../config/camera';
import type { World } from '../core/World';
import type { Fighter } from '../entities/fighter';
import { wrapAngle } from '../combat/combat';
import { t } from '../i18n';
import { Particles } from '../fx/Particles';
import { buildBanana, buildCrumb, buildDumpling, buildMatch, buildPaperScrap, buildPeel, type CharParts } from './characters';

const BUILDERS: Record<Fighter['kind'], () => CharParts> = {
  player: buildPaperScrap,
  banana: buildBanana,
  match: buildMatch,
  dumpling: buildDumpling,
  crumb: buildCrumb,
};
import { buildToilet, type ToiletView } from './toilet';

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
  private readonly look = new THREE.Vector3();
  /** Camera azimuth around the bowl: atan2(z, x) of its position. Follows the player. */
  private camAz = Math.PI / 4;
  /** Azimuth the controls are relative to: the player's own position on the rim. */
  private ctrlAz = Math.PI / 4;
  private lastWorld: World | null = null;
  private readonly nrm = new THREE.Vector3();
  private readonly qTmp = new THREE.Quaternion();
  private readonly shadowGeo = new THREE.CircleGeometry(1, 20);
  private readonly shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false });
  private readonly tmp = new THREE.Vector3();
  private shake = 0;
  private time = 0;

  constructor(canvas: HTMLCanvasElement, private readonly labels: HTMLElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.scene.background = new THREE.Color(0xbfe9ff);

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x9ab8d0, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(6, 14, 9);
    this.scene.add(sun);

    this.placeCamera(0);

    this.toilet = buildToilet(this.scene, t('lid.sign'));
    this.particles = new Particles(this.scene);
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
    const pr = Math.hypot(p.x, p.z);
    const known = pr > RING.R * 0.5;
    if (known) this.ctrlAz = Math.atan2(p.z, p.x);
    if (world !== this.lastWorld) {
      this.lastWorld = world;
      this.camAz = this.ctrlAz;
    } else if (known && dt > 0) {
      this.camAz = wrapAngle(this.camAz + wrapAngle(this.ctrlAz - this.camAz) * (1 - Math.exp(-CAMERA.follow * dt)));
    }
  }

  private placeCamera(shake: number): void {
    const cx = Math.cos(this.camAz);
    const cz = Math.sin(this.camAz);
    const k = RING.R * CAMERA.lookShift;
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

  squash(id: number): void {
    const v = this.views.get(id);
    if (v) v.squash = 1;
  }

  sync(world: World, alpha: number, dt: number): void {
    this.time += dt;
    this.followPlayer(world, dt);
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
        m.position.set(p.x, surfaceY(Math.hypot(p.x, p.z)) + 0.02, p.z);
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

    this.toilet.update(dt, this.time, this.camAz);
    this.particles.update(dt);
  }

  render(): void {
    this.gl.render(this.scene, this.camera);
  }

  private createView(f: Fighter): CharView {
    const parts = BUILDERS[f.kind]();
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
    const r = Math.hypot(x, z);
    const onRim = (active || f.state === 'spawning') && edgeSide(r) === null;
    const groundY = onRim ? surfaceY(r) : y;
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
    let yawT = Math.PI / 2 - f.facing;
    if (f.kind === 'player') {
      // The hero is a flat sheet: keep it turned to the camera, only leaning toward its heading.
      const camYaw = Math.PI / 2 - this.camAz;
      const rel = wrapAngle(yawT - camYaw);
      yawT = camYaw + Math.max(-0.75, Math.min(0.75, Math.abs(rel) > Math.PI / 2 ? Math.sign(rel) * (Math.PI - Math.abs(rel)) : rel));
    }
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

    let pitch = v.lean;
    if (f.state === 'down') pitch = -Math.PI / 2;
    g.rotation.set(pitch, v.yaw, v.roll, 'YXZ');
    if (onRim && active && r > 1e-4) {
      // Stand perpendicular-ish to the curved porcelain.
      const sl = surfaceSlope(r) * 0.75;
      this.nrm.set((-sl * x) / r, 1, (-sl * z) / r).normalize();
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

    if (f.attackT > 0) {
      const k = f.attackT / 0.18;
      v.armR.rotation.x = -2.6 * k;
      v.armR.rotation.z = 0.35 + 1.2 * (1 - k);
      v.body.rotation.y = -0.5 * k;
    }
    if (f.windupT > 0) {
      v.body.rotation.x = -0.35 + Math.sin(t * 60) * 0.05;
      v.armR.rotation.x = 2.4;
      v.armL.rotation.x = 2.0;
    }
    if (f.dashT > 0) {
      v.body.rotation.x = 0.4;
      v.armL.rotation.x = v.armR.rotation.x = 1.4;
    }
    if (f.stun > 0 && active) {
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
    g.scale.set(sx * cs, sy * cs, sx * cs);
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

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}
