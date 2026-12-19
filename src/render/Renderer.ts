import * as THREE from 'three';
import { edgeSide, surfaceY } from '../arena/ring';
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
}

const AZIMUTH = Math.PI / 4;
const ELEVATION = (35.264 * Math.PI) / 180;
/** Characters are drawn bigger than their physics size for readability. */
const CHAR_SCALE = 1.4;

export class GameRenderer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
  readonly particles: Particles;
  readonly toilet: ToiletView;
  private readonly gl: THREE.WebGLRenderer;
  private readonly views = new Map<number, CharView>();
  private readonly peelViews = new Map<number, THREE.Object3D>();
  private readonly target = new THREE.Vector3(0, -0.4, 0);
  private readonly camBase = new THREE.Vector3();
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

    const d = 80;
    this.camBase.set(
      this.target.x + Math.cos(ELEVATION) * Math.sin(AZIMUTH) * d,
      this.target.y + Math.sin(ELEVATION) * d,
      this.target.z + Math.cos(ELEVATION) * Math.cos(AZIMUTH) * d,
    );
    this.camera.position.copy(this.camBase);
    this.camera.lookAt(this.target);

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
    // Landscape: fit the rim + tank; portrait: fit the rim width with a small margin.
    const viewH = Math.max(14.5, (aspect < 1 ? 15.4 : 18) / aspect);
    this.camera.top = viewH / 2;
    this.camera.bottom = -viewH / 2;
    this.camera.left = (-viewH * aspect) / 2;
    this.camera.right = (viewH * aspect) / 2;
    this.camera.updateProjectionMatrix();
  }

  /** Screen axes projected onto the ground, for camera-relative controls. */
  groundBasis(): { right: { x: number; z: number }; fwd: { x: number; z: number } } {
    const fx = this.target.x - this.camBase.x;
    const fz = this.target.z - this.camBase.z;
    const l = Math.hypot(fx, fz);
    const fwd = { x: fx / l, z: fz / l };
    return { fwd, right: { x: -fwd.z, z: fwd.x } };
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

    this.toilet.update(dt, this.time);
    this.particles.update(dt);

    this.shake = Math.max(0, this.shake - dt * 2.5);
    const s = this.shake * this.shake;
    this.camera.position.set(
      this.camBase.x + (Math.random() - 0.5) * s,
      this.camBase.y + (Math.random() - 0.5) * s,
      this.camBase.z + (Math.random() - 0.5) * s,
    );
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
    return { ...parts, shadow, label, labelText: '', squash: 0 };
  }

  private updateView(v: CharView, f: Fighter, alpha: number, dt: number): void {
    const x = f.px + (f.x - f.px) * alpha;
    const y = f.py + (f.y - f.py) * alpha;
    const z = f.pz + (f.z - f.pz) * alpha;
    const g = v.group;
    g.position.set(x, y, z);
    let yaw = Math.PI / 2 - f.facing;
    if (f.kind === 'player') {
      // The hero is a flat sheet: keep it turned to the camera, only leaning toward its heading.
      const rel = wrapAngle(yaw - AZIMUTH);
      yaw = AZIMUTH + Math.max(-0.75, Math.min(0.75, Math.abs(rel) > Math.PI / 2 ? Math.sign(rel) * (Math.PI - Math.abs(rel)) : rel));
    }
    g.rotation.set(0, yaw, 0);
    g.visible = !(f.invuln > 0 && f.state === 'active' && Math.floor(this.time * 14) % 2 === 1);

    const t = this.time;
    const moving = f.state === 'active' && Math.hypot(f.mx, f.mz) > 0.1;
    const ph = t * 15;
    v.legL.rotation.x = moving ? Math.sin(ph) * 0.8 : 0;
    v.legR.rotation.x = moving ? -Math.sin(ph) * 0.8 : 0;
    v.body.position.y = v.bodyY + (moving ? Math.abs(Math.sin(ph)) * 0.06 : Math.sin(t * 3 + f.id) * 0.015);
    v.body.rotation.set(0, 0, 0);
    v.armL.rotation.x = moving ? -Math.sin(ph) * 0.6 : Math.sin(t * 2 + f.id) * 0.1;
    v.armR.rotation.x = moving ? Math.sin(ph) * 0.6 : -Math.sin(t * 2 + f.id) * 0.1;
    v.armL.rotation.z = -0.35;
    v.armR.rotation.z = 0.35;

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
    if (f.stun > 0 && f.state === 'active') {
      v.body.rotation.z = Math.sin(t * 30) * 0.25;
    }
    if (f.state === 'falling' || f.state === 'spawning') {
      v.armL.rotation.z = -2.5 + Math.sin(t * 25) * 0.4;
      v.armR.rotation.z = 2.5 - Math.sin(t * 25) * 0.4;
      v.legL.rotation.x = Math.sin(t * 30) * 0.9;
      v.legR.rotation.x = -Math.sin(t * 30) * 0.9;
      if (f.state === 'falling') v.body.rotation.x = t * 9;
    }

    v.squash = Math.max(0, v.squash - dt * 5);
    let sx = 1 + 0.25 * v.squash;
    let sy = 1 - 0.35 * v.squash;
    if (f.state === 'sinking') {
      const k = Math.max(0.05, 1 - f.stateT * 0.65);
      sx *= k;
      sy *= k;
    }
    const cs = CHAR_SCALE * f.scale;
    g.scale.set(sx * cs, sy * cs, sx * cs);
    if (f.state === 'down') {
      g.rotation.x = -Math.PI / 2;
      g.position.y = y + 0.08;
    }

    const flash = f.hitFlash > 0 ? 0.6 : 0;
    const burning = f.ai.panicT > 0;
    for (const m of v.flashMats) {
      if (burning) m.emissive.setRGB(0.5 + Math.sin(t * 40) * 0.2, 0.15, 0);
      else m.emissive.setRGB(flash, flash * 0.2, flash * 0.2);
    }
    if (burning && f.state === 'active') {
      // Flames on the match head.
      const hy = y + 1.25 * CHAR_SCALE * f.scale;
      this.particles.burst(x, hy, z, 1, Math.random() < 0.5 ? 0xff7a1a : 0xffd23f, { speed: 0.6, up: 2.5, size: 0.09, life: 0.35, grav: -2 });
      v.armL.rotation.z = -2.6 + Math.sin(t * 30) * 0.5;
      v.armR.rotation.z = 2.6 - Math.sin(t * 30) * 0.5;
    }

    const r = Math.hypot(x, z);
    const onRim = (f.state === 'active' || f.state === 'spawning') && edgeSide(r) === null;
    v.shadow.visible = onRim;
    if (onRim) {
      const h = Math.max(0, y - surfaceY(r));
      const s = (f.radius + 0.12) * Math.max(0.4, 1 - h * 0.15);
      v.shadow.position.set(x, surfaceY(r) + 0.02, z);
      v.shadow.scale.setScalar(s);
    }

    if (v.label) {
      const show = f.state === 'active' || f.state === 'spawning';
      v.label.style.display = show ? 'block' : 'none';
      if (show) {
        const p = this.worldToScreen(x, y + v.labelY * CHAR_SCALE * f.scale, z);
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
