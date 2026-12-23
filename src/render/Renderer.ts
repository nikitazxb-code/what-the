import * as THREE from 'three';
import { RING, edgeSide, newFrame, ringFrame, ringPos, surfaceSlope, surfaceY } from '../arena/ring';
import { CAMERA } from '../config/camera';
import { ARENAS, type ArenaDef } from '../config/arenas';
import { QUALITY } from '../config/quality';
import { BALANCE } from '../config/balance';
import { STAGES } from '../entities/player/stages';
import type { World } from '../core/World';
import { BOSS } from '../config/bosses';
import type { BossState } from '../entities/bosses/shkibidon';
import { BEAT, isHidden } from '../entities/bosses/shkibidon';
import { beatsToBlast, isLive } from '../entities/bosses/speakers';
import type { Fighter } from '../entities/fighter';
import { ELITE } from '../config/elites';
import { isFaded } from '../entities/enemies/elites';
import { wrapAngle } from '../combat/combat';
import { t } from '../i18n';
import type { Outfit } from '../config/skins';
import { Particles } from '../fx/Particles';
import { Trail } from '../fx/Trail';
import { Portraits } from './portrait';
import {
  buildBanana,
  buildCrumb,
  buildDuckling,
  buildDumpling,
  buildMatch,
  buildPaperHero,
  buildPeel,
  buildPaperPlane,
  buildPickle,
  buildRoach,
  buildQtip,
  buildPlug,
  buildPotty,
  buildRocket,
  buildShkibidon,
  buildSpeaker,
  buildRubber,
  buildSock,
  buildCactus,
  buildJelly,
  buildMelon,
  buildMelonHalf,
  buildMicrowave,
  buildNinja,
  buildSoap,
  buildToast,
  buildToaster,
  buildVacuum,
  type CharParts,
} from './characters';
import { bakeStill } from './bake';
import { dressModel } from './eliteLook';
import { RigPool, type Rig } from './rigs';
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
  qtip: buildQtip,
  plug: buildPlug,
  toaster: buildToaster,
  soap: buildSoap,
  vacuum: buildVacuum,
  jelly: buildJelly,
  ninja: buildNinja,
  cactus: buildCactus,
  microwave: buildMicrowave,
  melon: buildMelon,
  melonHalf: buildMelonHalf,
  boss: () => buildShkibidon(),
  potty: buildPotty,
  speaker: buildSpeaker,
  duckling: buildDuckling,
};

interface DuckView {
  duck: THREE.Mesh;
  marker: THREE.Mesh;
}

/** Disco palette: fully saturated, club-bright. */
const DISCO = [0xff0090, 0x00e5ff, 0xffe600, 0x2bff4a, 0xff5a00, 0x8c1aff];
const DISCO_SKY = 0x1a0633;

interface CharView extends Rig {
  /** What the model was built for: a fighter that turns into another kind gets a new one. */
  kind: Fighter['kind'];
  elite: Fighter['elite'];
  /** Which model this is, for the pool. */
  model: string;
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
const MAX_SHADOWS = 64;

export class GameRenderer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
  readonly particles: Particles;
  readonly portraits: Portraits;
  private readonly trail: Trail;
  private outfit: Outfit = {};
  toilet!: ToiletView;
  private arena!: ArenaDef;
  private readonly gl: THREE.WebGLRenderer;
  private readonly views = new Map<number, CharView>();
  private readonly rigs = new RigPool();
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
  private readonly duckMesh = bakeStill(buildDuck());
  private readonly peelMesh = bakeStill(buildPeel());
  private readonly duckViews = new Map<number, DuckView>();
  private readonly markerGeo = new THREE.RingGeometry(0.75, 1, 28);
  private bosses: readonly BossState[] = [];
  /** Softness aura bubble around the hero (stage 7). */
  private readonly bubble = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.MeshToonMaterial({ color: 0xff9ad5, emissive: 0x5a1640, transparent: true, opacity: 0.32, depthWrite: false }),
  );
  private bubbleK = 0;
  /** Boss laser: aim line on the floor while charging, a fat glowing beam while firing. */
  private readonly laserAim = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff2a4a, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  private readonly laserBeam = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff4d6d, transparent: true, opacity: 0.85 }),
  );
  private readonly spitViews = new Map<number, { blob: THREE.Mesh; marker: THREE.Mesh }>();
  private readonly spitGeo = new THREE.SphereGeometry(0.32, 14, 10);
  private readonly spitMat = new THREE.MeshToonMaterial({ color: 0x3fd0ff, emissive: 0x0a4a66 });
  private readonly toastMesh = bakeStill(buildToast());
  private readonly rocketMesh = bakeStill(buildRocket());
  private readonly toastMarkerMat = new THREE.MeshBasicMaterial({ color: 0xff8a1f, transparent: true, opacity: 0.85, depthWrite: false });
  /** Where a microwave is about to blow up. */
  private readonly blastViews: THREE.Mesh[] = [];
  private readonly blastMat = new THREE.MeshBasicMaterial({ color: 0xff3a1f, transparent: true, opacity: 0.8, depthWrite: false });
  private readonly spitMarkerMat = new THREE.MeshBasicMaterial({ color: 0x3fb0ff, transparent: true, opacity: 0.85, depthWrite: false });
  private readonly markerMat = new THREE.MeshBasicMaterial({ color: 0xff3d6e, transparent: true, opacity: 0.8, depthWrite: false });
  /** Speaker sound waves: a warning circle on the rim, then a ring that shoots outward. */
  private readonly waveMat = new THREE.MeshBasicMaterial({ color: 0xff2fb0, transparent: true, opacity: 0.8, depthWrite: false });
  private readonly waveViews: THREE.Mesh[] = [];
  /** Green ring under the duck to protect. */
  private readonly guardRing = new THREE.Mesh(this.markerGeo, new THREE.MeshBasicMaterial({ color: 0x2bff6a, transparent: true, opacity: 0.9, depthWrite: false }));
  private readonly brush: Brush;
  private brushT = 0;
  private brushK = 0;
  private readonly disco: THREE.Group;
  private discoK = 0;
  private soapK = 0;
  /** Giant bath plug sitting in the drain while it is plugged. */
  private readonly drainPlug: THREE.Mesh;
  private plugK = 0;
  private readonly hemi: THREE.HemisphereLight;
  private readonly discoColor = new THREE.Color();
  private readonly sun: THREE.DirectionalLight;
  /** Coloured party spotlights circling the rim; always in the scene (intensity 0) so shaders never recompile. */
  private readonly partyLights: THREE.PointLight[] = [];
  private readonly sky = new THREE.Color();
  private readonly tmpColor = new THREE.Color();
  private punch = 0;
  private bossZoom = 1;
  private dancing = false;
  private zoomNow = 1;
  private quality = 1;
  /** Blob shadows of everyone on the rim, drawn in one go. */
  private readonly shadows = new THREE.InstancedMesh(
    new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false }),
    MAX_SHADOWS,
  );
  private readonly shadowM = new THREE.Matrix4();
  private readonly tmp = new THREE.Vector3();
  private shake = 0;
  private time = 0;

  constructor(canvas: HTMLCanvasElement, private readonly labels: HTMLElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.scene.background = this.sky;

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x9ab8d0, 1.4);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(6, 14, 9);
    this.scene.add(sun);
    this.sun = sun;
    for (let i = 0; i < 3; i++) {
      const l = new THREE.PointLight(DISCO[i], 0, 14, 1.2);
      this.partyLights.push(l);
      this.scene.add(l);
    }

    this.placeCamera(0);

    this.setArena(ARENAS[0]);
    this.particles = new Particles(this.scene);
    this.trail = new Trail(this.scene);
    this.portraits = new Portraits(this.gl);
    this.brush = buildBrush();
    this.brush.root.visible = false;
    this.scene.add(this.brush.root);
    this.shadows.frustumCulled = false;
    this.shadows.count = 0;
    this.scene.add(this.shadows);
    this.drainPlug = bakeStill(buildPlug().group);
    this.drainPlug.visible = false;
    this.scene.add(this.drainPlug);
    this.disco = buildDiscoBall();
    this.disco.visible = false;
    this.scene.add(this.disco);
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  /** Rebuild the toilet and everything around it in another look. */
  setArena(def: ArenaDef): void {
    if (this.arena === def) return;
    this.toilet?.dispose();
    this.arena = def;
    this.toilet = buildToilet(this.scene, t('lid.sign'), def);
    this.sky.set(def.sky);
  }

  /** What the hero wears. */
  setOutfit(o: Outfit): void {
    this.outfit = { ...o };
    this.trail.setKind(o.trail ?? null);
    for (const [id, v] of this.views) {
      if (v.kind !== 'player') continue;
      this.dropView(v);
      this.views.delete(id);
    }
  }

  /** Colour of the drops when something falls into the bowl. */
  get splashColor(): number {
    return this.arena.splash;
  }

  /** Snow, bubbles, sparks: whatever floats around this arena. */
  private drift(dt: number): void {
    const D = this.arena.drift;
    if (!D || dt <= 0 || Math.random() > dt * D.rate) return;
    const a = Math.random() * Math.PI * 2;
    const r = 0.3 + Math.random() * 1.3;
    const y = D.grav < 0 ? RING.floorY + 2 + Math.random() * 6 : 3 + Math.random() * 4;
    const c = D.colors[Math.floor(Math.random() * D.colors.length)];
    this.particles.burst(Math.cos(a) * r * RING.A, y, Math.sin(a) * r * RING.B, 1, c, { speed: 0.6, up: 0.3, size: D.size, life: 3, grav: D.grav });
  }

  /** 0..1: share of the full resolution to draw at. */
  setQuality(scale: number): void {
    this.quality = scale;
    this.resize();
  }

  resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY.maxPixelRatio) * this.quality);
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
    this.bossZoom += (this.zoomForBosses(world) - this.bossZoom) * (1 - Math.exp(-CAMERA.boss.rate * dt));
    const zoom = this.bossZoom + this.punch;
    if (Math.abs(zoom - this.zoomNow) > 1e-4) {
      this.zoomNow = zoom;
      this.camera.zoom = zoom;
      this.camera.updateProjectionMatrix();
    }
  }

  /** How far to zoom out to see the bosses' hats (they are tall, and some fly). */
  private zoomForBosses(world: World): number {
    let zoom = 1;
    for (const b of world.bosses) {
      const f = b.f;
      if (f.state !== 'active' && f.state !== 'spawning') continue;
      const h = f.y + 0.4 + 2.9 * CAMERA.charScale * f.scale;
      const away = -(f.x * Math.cos(this.camAz) + f.z * Math.sin(this.camAz));
      const up = away * Math.sin(ELEVATION) + h * Math.cos(ELEVATION);
      if (up > 0) zoom = Math.min(zoom, (this.camera.top * CAMERA.boss.top) / up);
    }
    return Math.max(CAMERA.boss.minZoom, zoom);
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

  /** Screen pixels per world unit (orthographic, so the same everywhere). */
  pxPerUnit(): number {
    return window.innerHeight / (this.camera.top - this.camera.bottom);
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

  /** Unrolling whip: a ribbon of paper puffs spun all the way around the hero. */
  whipLash(f: Fighter, reach: number): void {
    const n = 44;
    const y = f.y + 0.5 * CAMERA.charScale * f.scale;
    for (let ring = 0; ring < 2; ring++) {
      for (let i = 0; i < n; i++) {
        const a = f.facing + (i / n) * Math.PI * 2;
        const r = f.radius + reach * (ring ? 0.55 : 0.95);
        this.particles.burst(f.x + Math.cos(a) * r, y + ring * 0.15, f.z + Math.sin(a) * r, 1, (i + ring) % 2 ? 0xffffff : 0xff4fb8, {
          speed: 1.5,
          up: 0.5,
          size: 0.2,
          life: 0.45,
          grav: 0,
        });
      }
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
    this.bosses = world.bosses;
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.placeCamera(this.shake * this.shake);
    this.shadows.count = 0;
    const seen = new Set<number>();
    for (const f of world.fighters) {
      if (f.state === 'gone') continue;
      seen.add(f.id);
      let v = this.views.get(f.id);
      if (v && (v.kind !== f.kind || v.elite !== f.elite)) {
        this.dropView(v);
        v = undefined;
      }
      if (!v) {
        v = this.createView(f);
        this.views.set(f.id, v);
      }
      this.updateView(v, f, alpha, dt);
    }
    for (const [id, v] of this.views) {
      if (seen.has(id)) continue;
      this.dropView(v);
      this.views.delete(id);
    }
    this.shadows.instanceMatrix.needsUpdate = true;

    const seenPeels = new Set<number>();
    for (const p of world.peels) {
      seenPeels.add(p.id);
      let m = this.peelViews.get(p.id);
      if (!m) {
        m = this.peelMesh.clone();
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
    this.syncBubble(world, dt);
    this.syncGuardRing(world, alpha);
    this.syncLaser(world);
    this.syncSpits(world);
    this.syncBlasts(world, dt);
    this.syncSpeakers(world);
    this.syncHazards(world, dt);
    this.toilet.update(dt, this.time, this.camAz);
    this.drift(dt);
    this.particles.update(dt);
    const p = world.player;
    const pace = p.state === 'active' ? Math.min(1, Math.hypot(p.mx + p.vx, p.mz + p.vz) / BALANCE.player.speed) : 0;
    this.trail.update(dt, this.camera, p.x, p.y, p.z, pace);
  }

  private syncLaser(world: World): void {
    if (!this.laserAim.parent) {
      this.laserAim.rotation.x = -Math.PI / 2;
      this.scene.add(this.laserAim, this.laserBeam);
    }
    const b = world.boss;
    const on = !!b && b.phase === 'laser' && b.f.state === 'active' && world.event?.kind !== 'dance';
    this.laserAim.visible = on && !b!.laserOn;
    this.laserBeam.visible = on && b!.laserOn;
    const lens = b ? (this.views.get(b.f.id)?.lens) : undefined;
    if (lens) lens.emissive.setRGB(on ? 0.6 + Math.sin(this.time * 30) * 0.4 : 0, 0, on ? 0.1 : 0);
    if (!on) return;
    const f = b!.f;
    const L = BOSS.laser;
    const ang = Math.atan2(b!.laserZ, b!.laserX);
    const cx = f.x + (b!.laserX * L.length) / 2;
    const cz = f.z + (b!.laserZ * L.length) / 2;
    if (!b!.laserOn) {
      // Blinking aim line, thin at first and widening as the shot gets closer.
      const k = Math.min(1, (b!.phaseBeats + b!.beatT / BEAT) / L.windupBeats);
      this.laserAim.position.set(cx, 0.06, cz);
      this.laserAim.rotation.z = -ang;
      this.laserAim.scale.set(L.length, L.width * (0.3 + 0.7 * k), 1);
      (this.laserAim.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.3 * Math.abs(Math.sin(this.time * (8 + k * 20)));
    } else {
      const y = f.y + 1.9 * CAMERA.charScale * f.scale;
      const pulse = 1 + Math.sin(this.time * 50) * 0.15;
      this.laserBeam.position.set(cx, y * 0.6, cz);
      this.laserBeam.rotation.set(0, -ang, 0);
      this.laserBeam.scale.set(L.length, L.width * 0.6 * pulse, L.width * pulse);
      if (Math.random() < 0.6) {
        const t = Math.random() * L.length;
        this.particles.burst(f.x + b!.laserX * t, y * 0.6, f.z + b!.laserZ * t, 1, Math.random() < 0.5 ? 0xff4d6d : 0xffe14d, { speed: 2, up: 2, size: 0.09, life: 0.3 });
      }
    }
  }

  private syncSpeakers(world: World): void {
    const b = world.boss;
    let n = 0;
    if (b && !b.flushed) {
      const S = BOSS.speakers;
      const k = b.beatT / BEAT;
      const left = beatsToBlast(b.beat);
      for (const f of world.fighters) {
        if (f.kind !== 'speaker' || f.state !== 'active') continue;
        const cones = this.views.get(f.id)?.cones;
        cones?.forEach((c) => c.scale.setScalar(1 + Math.max(0, 1 - k * 2) * 0.28));
        // Expanding ring right after a blast, pulsing circle for the last beats before the next one.
        const blast = left === 0 && isLive(f);
        const warn = left > 0 && left <= S.warnBeats;
        if (!blast && !warn) continue;
        const m = this.waveView(n++);
        m.position.set(f.x, blast ? 0.5 : 0.06, f.z);
        m.scale.setScalar(S.radius * (blast ? 0.25 + 0.9 * Math.min(1, k * 1.8) : 1 + Math.sin(this.time * 20) * 0.04));
        if (blast && k > 0.6) m.visible = false;
      }
    }
    // Circles of the bosses themselves: stay out, then the wave.
    for (const o of world.bosses) {
      if (o.flushed || o.f.state !== 'active') continue;
      if (o.warn) {
        const m = this.waveView(n++);
        m.position.set(o.warn.x, 0.07, o.warn.z);
        m.scale.setScalar(o.warn.r * Math.min(1, 0.4 + o.warn.t * 5) * (1 + Math.sin(this.time * 24) * 0.04));
      }
      if (o.wave) {
        const m = this.waveView(n++);
        m.position.set(o.wave.x, 0.5, o.wave.z);
        m.scale.setScalar(o.wave.r * (0.25 + 0.95 * Math.min(1, o.wave.t * 3.5)));
        if (o.wave.t > 0.32) m.visible = false;
      }
    }
    for (let i = n; i < this.waveViews.length; i++) this.waveViews[i].visible = false;
  }

  private waveView(i: number): THREE.Mesh {
    let m = this.waveViews[i];
    if (!m) {
      m = new THREE.Mesh(this.markerGeo, this.waveMat);
      m.rotation.x = -Math.PI / 2;
      this.scene.add(m);
      this.waveViews.push(m);
    }
    m.visible = true;
    return m;
  }

  /** Pulses calmly around the duck, turns red and fast as it gets soaked. */
  private syncGuardRing(world: World, alpha: number): void {
    const m = this.guardRing;
    if (!m.parent) {
      m.rotation.x = -Math.PI / 2;
      this.scene.add(m);
    }
    const f = world.duckling;
    m.visible = !!f && f.state === 'active';
    if (!f || !m.visible) return;
    const danger = clamp(f.wetness / 100, 0, 1);
    m.position.set(f.px + (f.x - f.px) * alpha, surfaceY(f.rd) + 0.05, f.pz + (f.z - f.pz) * alpha);
    m.scale.setScalar((f.radius + 0.5) * (1 + Math.sin(this.time * (5 + danger * 13)) * 0.08));
    (m.material as THREE.MeshBasicMaterial).color.setHSL(0.38 * (1 - danger), 1, 0.55);
  }

  private syncBubble(world: World, dt: number): void {
    if (!this.bubble.parent) this.scene.add(this.bubble);
    const p = world.player;
    const want = world.shieldUp && p.state !== 'gone' ? 1 : 0;
    // Pops instantly, grows back with a wobble.
    this.bubbleK = want ? Math.min(1, this.bubbleK + dt * 3) : 0;
    this.bubble.visible = this.bubbleK > 0.01 && p.state !== 'gone';
    if (!this.bubble.visible) return;
    const v = this.views.get(p.id);
    const g = v ? v.group.position : this.tmp.set(p.x, p.y, p.z);
    const r = (p.radius + 0.35) * (0.6 + 0.4 * this.bubbleK) * (1 + Math.sin(this.time * 6) * 0.04);
    this.bubble.position.set(g.x, g.y + r * 0.8, g.z);
    this.bubble.scale.set(r, r * 1.05, r);
  }

  private syncSpits(world: World): void {
    const seen = new Set<number>();
    for (const sp of world.spits) {
      seen.add(sp.id);
      let v = this.spitViews.get(sp.id);
      if (!v) {
        const toast = sp.kind !== 'water';
        const blob = sp.kind === 'toast' ? this.toastMesh.clone() : sp.kind === 'rocket' ? this.rocketMesh.clone() : new THREE.Mesh(this.spitGeo, this.spitMat);
        const marker = new THREE.Mesh(this.markerGeo, toast ? this.toastMarkerMat : this.spitMarkerMat);
        marker.rotation.x = -Math.PI / 2;
        const fr = ringFrame(sp.tx, sp.tz, this.frame);
        marker.position.set(sp.tx, (Math.abs(fr.d) <= RING.halfWidth + 0.3 ? surfaceY(fr.d) : RING.waterY) + 0.05, sp.tz);
        this.scene.add(blob, marker);
        v = { blob, marker };
        this.spitViews.set(sp.id, v);
      }
      v.blob.position.set(sp.x, sp.y, sp.z);
      if (sp.kind === 'toast') v.blob.rotation.set(this.time * 11 + sp.id, sp.id, 0);
      else if (sp.kind === 'rocket') {
        v.blob.quaternion.setFromUnitVectors(UP, this.nrm.set(sp.vx, sp.vy, sp.vz).normalize());
        this.particles.burst(sp.x, sp.y, sp.z, 1, Math.random() < 0.5 ? 0xff7a1a : 0xffd23f, { speed: 0.5, up: 0.5, size: 0.13, life: 0.3, grav: 0 });
      }
      else {
        const sq = 1 + Math.sin(this.time * 30 + sp.id) * 0.12;
        v.blob.scale.set(sq, 2 - sq, sq);
      }
      v.marker.scale.setScalar(LOB_RADIUS[sp.kind] * (1 + Math.sin(this.time * 16) * 0.1));
    }
    for (const [id, v] of this.spitViews) {
      if (seen.has(id)) continue;
      this.scene.remove(v.blob, v.marker);
      this.spitViews.delete(id);
    }
  }

  /** Newcomers' tricks: the microwave's danger circle, dust flying into the vacuum. */
  private syncBlasts(world: World, dt: number): void {
    let n = 0;
    for (const f of world.fighters) {
      if (f.state !== 'active' || (f.ai.actT <= 0 && f.ai.fuseT <= 0)) continue;
      const lit = f.ai.fuseT > 0;
      if (lit || f.kind === 'microwave') {
        let m = this.blastViews[n];
        if (!m) {
          m = new THREE.Mesh(this.markerGeo, this.blastMat);
          m.rotation.x = -Math.PI / 2;
          this.scene.add(m);
          this.blastViews.push(m);
        }
        n++;
        const k = lit ? 1 - f.ai.fuseT / ELITE.bomb.fuse : 1 - f.ai.actT / BALANCE.blast.countdown;
        m.visible = true;
        m.position.set(f.x, 0.08, f.z);
        m.scale.setScalar((lit ? ELITE.bomb.radius : BALANCE.blast.radius) * f.scale * (1 + Math.sin(this.time * (12 + k * 40)) * 0.05));
      } else if (f.kind === 'vacuum' && Math.random() < dt * 60) {
        const S = BALANCE.suck;
        const a = f.facing + (Math.random() - 0.5) * ((S.arcDeg * Math.PI) / 180);
        const r = f.radius + 0.4 + Math.random() * (S.range - 1);
        const y = f.y + 0.5;
        this.particles.stream(f.x + Math.cos(a) * r, y + (Math.random() - 0.3) * 0.6, f.z + Math.sin(a) * r, f.x, y, f.z, 0.35, 0xe6eeff, 0.09);
      }
    }
    for (let i = n; i < this.blastViews.length; i++) this.blastViews[i].visible = false;
  }

  private syncDucks(world: World): void {
    const seen = new Set<number>();
    for (const d of world.ducks) {
      seen.add(d.id);
      let v = this.duckViews.get(d.id);
      if (!v) {
        const duck = this.duckMesh.clone();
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
    const { root: brush, head } = this.brush;
    brush.visible = this.brushK > 0.02;
    if (b) this.brushT = b.t;
    if (brush.visible) {
      const p = ringPos(this.brushT, 0);
      const fr = ringFrame(p.x, p.z, this.frame);
      brush.position.set(p.x, 0, p.z);
      // Head across the walkway, handle leaning outward.
      brush.rotation.set(0, Math.atan2(-fr.nz, fr.nx), 0);
      head.rotation.x += dt * 14 * (b ? b.dir : 1);
      brush.scale.setScalar(this.brushK);
    }

    // Disco party: saturated colours flipping on the beat, dark club sky, spotlights, glowing rim.
    this.discoK += ((ev === 'dance' ? 1 : 0) - this.discoK) * ease;
    this.disco.visible = this.discoK > 0.02;
    const k = this.discoK;
    if (this.disco.visible) {
      this.disco.position.y = 14 - k * 5;
      this.disco.rotation.y += dt * 3;
      this.disco.scale.setScalar(k);
      const beat = Math.floor(this.time * 4.5);
      this.discoColor.set(DISCO[beat % DISCO.length]);
      // White light washes colours out: dim it and let the coloured light do the work.
      this.hemi.color.set(0xffffff).lerp(this.discoColor, k);
      this.hemi.groundColor.set(0x9ab8d0).lerp(this.tmpColor.set(DISCO[(beat + 2) % DISCO.length]), k);
      this.hemi.intensity = 1.4 + 0.4 * k;
      this.sun.color.set(0xffffff).lerp(this.tmpColor.set(DISCO[(beat + 3) % DISCO.length]), k);
      this.sun.intensity = 2.2 * (1 - 0.45 * k);
      this.gl.domElement.style.filter = `saturate(${(1 + 0.9 * k).toFixed(2)}) contrast(${(1 + 0.12 * k).toFixed(2)})`;
      // Sky goes dark purple with a flash of colour on every beat.
      const flash = 1 - (this.time * 4.5 - beat);
      this.sky.set(this.arena.sky).lerp(this.tmpColor.set(DISCO_SKY), k).lerp(this.discoColor, 0.35 * k * flash * flash);
      for (let i = 0; i < this.partyLights.length; i++) {
        const l = this.partyLights[i];
        const a = this.time * (1.4 + i * 0.3) + (i * Math.PI * 2) / this.partyLights.length;
        const q = ringPos(a, 0);
        l.position.set(q.x, 2.5, q.z);
        l.color.set(DISCO[(beat + i * 2) % DISCO.length]);
        l.intensity = 140 * k;
      }
      this.toilet.setDisco(k, this.discoColor);
      if (Math.random() < dt * 60) {
        const a = Math.random() * Math.PI * 2;
        const q = ringPos(a, (Math.random() - 0.5) * 3);
        this.particles.burst(q.x, 6, q.z, 3, DISCO[Math.floor(Math.random() * DISCO.length)], { speed: 2, up: 1.5, size: 0.13, life: 1.3, grav: 4 });
      }
    } else if (k !== 0) {
      this.discoK = 0;
      this.hemi.color.set(0xffffff);
      this.hemi.groundColor.set(0x9ab8d0);
      this.hemi.intensity = 1.4;
      this.sun.color.set(0xffffff);
      this.sun.intensity = 2.2;
      this.gl.domElement.style.filter = '';
      this.sky.set(this.arena.sky);
      for (const l of this.partyLights) l.intensity = 0;
      this.toilet.setDisco(0, this.discoColor);
    }

    // Plugged drain: a giant plug bobbing in the middle of the bowl.
    this.plugK += ((world.plugT > 0 ? 1 : 0) - this.plugK) * ease;
    this.drainPlug.visible = this.plugK > 0.02;
    if (this.drainPlug.visible) {
      this.drainPlug.position.set(0, RING.waterY - 0.3 + Math.sin(this.time * 3) * 0.08, 0);
      this.drainPlug.rotation.y += dt * 0.6;
      this.drainPlug.rotation.z = Math.sin(this.time * 2.2) * 0.12;
      this.drainPlug.scale.setScalar(2.4 * this.plugK);
    }

    // Soapy rim: tint + bubbles.
    if (world.ultT > 0 && dt > 0) {
      // The ultimate: spray torn off the rim, spinning into the bowl.
      for (let i = 0; i < 4; i++) {
        const a = Math.random() * Math.PI * 2;
        const q = ringPos(a, (Math.random() - 0.5) * 3.4);
        this.particles.burst(q.x, 0.25, q.z, 1, Math.random() < 0.6 ? this.arena.splash : 0xffffff, { speed: 1.5, up: 2.5, size: 0.17, life: 0.5 });
      }
      this.addShake(dt * 2.6);
    }
    this.soapK += ((ev === 'soap' || world.level.type === 'soapDay' ? 1 : 0) - this.soapK) * ease;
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

  private dropView(v: CharView): void {
    this.rigs.give(v.model, v);
    v.label?.remove();
  }

  private createView(f: Fighter): CharView {
    const b = this.bosses.find((o) => o.f === f);
    const look = b?.def.look ?? 'plain';
    const twin = b?.twin ?? 0;
    const paper = STAGES[Math.max(1, Math.min(STAGES.length, f.stage)) - 1].model;
    const [model, build] =
      f.kind === 'boss'
        ? [`boss-${look}${twin}`, () => buildShkibidon(look, twin)]
        : f.kind === 'player'
          ? [`player-${paper}-${this.outfit.hat}-${this.outfit.face}-${this.outfit.print}`, () => buildPaperHero(paper, this.outfit)]
          : f.elite
            ? this.eliteModel(f.kind, f.elite)
            : [f.kind, BUILDERS[f.kind]];
    const rig = this.rigs.take(model, build);
    if (f.elite === 'ghost') rig.material.transparent = true;
    this.scene.add(rig.group);
    let label: HTMLDivElement | null = null;
    if (f.kind !== 'player' && f.kind !== 'boss' && f.kind !== 'speaker') {
      label = document.createElement('div');
      label.className = 'label';
      this.labels.appendChild(label);
    }
    return {
      ...rig,
      kind: f.kind,
      elite: f.elite,
      model,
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

  private eliteModel(kind: Fighter['kind'], elite: NonNullable<Fighter['elite']>): [string, () => CharParts] {
    const build = BUILDERS[kind];
    return [`${kind}+${elite}`, () => dressModel(build(), elite, build)];
  }

  /** Elites: the bomb's sparks, the hearts of the one in love, the see-through ghost. */
  private animateElite(v: CharView, f: Fighter, x: number, y: number, z: number, dt: number): void {
    const cs = CAMERA.charScale * f.scale;
    if (f.elite === 'ghost') {
      const want = isFaded(f) ? 0.22 : 0.92;
      v.material.opacity += (want - v.material.opacity) * (1 - Math.exp(-dt * 14));
    } else if (f.elite === 'bomb' && f.ai.fuseT > 0) {
      const a = v.yaw;
      if (Math.random() < dt * 60) this.particles.burst(x + Math.cos(a) * 0.2 * cs, y + (v.labelY - 0.05) * cs, z - Math.sin(a) * 0.2 * cs, 1, Math.random() < 0.5 ? 0xffd23f : 0xff7a1a, { speed: 1.6, up: 2, size: 0.08, life: 0.3 });
    } else if (f.elite === 'love' && Math.random() < dt * (f.ai.hugging ? 14 : 3)) {
      this.particles.burst(x, y + v.labelY * cs * 0.9, z, 1, Math.random() < 0.5 ? 0xff3d7f : 0xff9ad5, { speed: 0.8, up: 1.8, size: 0.13, life: 0.7, grav: -1 });
    }
  }

  /** Shkibidon sings on the beat, shakes before a ram, reels when its stability is broken. */
  private animateBoss(v: CharView, b: BossState, t: number): void {
    const { head, mouth } = v;
    const k = b.beatT / BEAT;
    const open = Math.max(0, 1 - k * 2.2);
    if (mouth) mouth.scale.set(1.3 - open * 0.3, 0.45 + open * 1.1, 1);
    if (head && b.phase !== 'wobble') head.rotation.y = 0;
    if (head) {
      head.position.y = 1.05 + open * 0.12;
      head.rotation.z = Math.sin((b.beat + k) * Math.PI) * 0.18;
    }
    if (b.phase === 'aria') {
      // One endless note, arms wide.
      if (mouth) mouth.scale.set(1.1 + Math.sin(t * 34) * 0.08, 1.9 + Math.sin(t * 34) * 0.15, 1);
      if (head) {
        head.position.y = 1.2;
        head.rotation.z = Math.sin(t * 34) * 0.03;
      }
      v.body.position.x = 0;
      v.body.rotation.x = -0.22;
      v.armL.rotation.z = -1.7 + Math.sin(t * 5) * 0.15;
      v.armR.rotation.z = 1.7 - Math.sin(t * 5) * 0.15;
      if (Math.random() < 0.3) {
        const p = v.group.position;
        this.particles.burst(p.x, p.y + 2.6, p.z, 1, DISCO[Math.floor(Math.random() * DISCO.length)], { speed: 2, up: 2.5, size: 0.13, life: 0.8, grav: -1 });
      }
    } else if (b.phase === 'slam') {
      v.body.position.x = 0;
      const air = b.hopT >= 0;
      // Crouch low, then fly with the arms up.
      v.body.rotation.x = air ? -0.1 : 0.2;
      if (!air) v.group.scale.y *= 0.82 + Math.sin(t * 40) * 0.03;
      v.armL.rotation.z = air ? -2.6 : -0.9;
      v.armR.rotation.z = air ? 2.6 : 0.9;
    } else if (b.phase === 'air') {
      v.body.position.x = 0;
      v.body.rotation.x = 0.12;
      v.legL.rotation.x = v.legR.rotation.x = 0.5 + Math.sin(t * 9) * 0.15;
      const p = v.group.position;
      if (!b.warn) for (const c of [0xff7a1a, 0xffd23f]) this.particles.burst(p.x + (Math.random() - 0.5), p.y + 0.4, p.z + (Math.random() - 0.5), 1, c, { speed: 0.6, up: -5, size: 0.16, life: 0.3, grav: 0 });
    } else if (b.phase === 'haunt') {
      v.body.position.x = Math.sin(t * 50) * 0.05;
      v.body.rotation.x = -0.1;
      v.armL.rotation.z = -2.5;
      v.armR.rotation.z = 2.5;
    } else if (b.phase === 'rest') {
      // Puffed out: hit me.
      v.body.position.x = 0;
      v.body.rotation.x = 0.3 + Math.sin(t * 9) * 0.06;
      if (head) head.position.y = 0.98 + Math.sin(t * 9) * 0.05;
      if (Math.random() < 0.12) {
        const p = v.group.position;
        this.particles.burst(p.x, p.y + 2.4, p.z, 1, 0x8fe0ff, { speed: 1.5, up: 2, size: 0.1, life: 0.5 });
      }
    } else if (b.phase === 'babies') {
      v.body.position.x = Math.sin(t * 45) * 0.05;
      v.body.rotation.x = 0;
      if (head) head.position.y += 0.15 * open;
    } else if (b.phase === 'windup') {
      v.body.position.x = Math.sin(t * 60) * 0.06;
      v.body.rotation.x = -0.15;
    } else if (b.phase === 'ram') {
      v.body.position.x = 0;
      v.body.rotation.x = 0.25;
      v.legL.rotation.x = Math.sin(t * 40) * 1.1;
      v.legR.rotation.x = -Math.sin(t * 40) * 1.1;
    } else if (b.phase === 'wobble') {
      v.body.position.x = 0;
      v.body.rotation.x = 0;
      v.body.rotation.z = Math.sin(t * 7) * 0.35;
      if (head) head.rotation.y = t * 9;
      v.armL.rotation.z = -2.4 + Math.sin(t * 12) * 0.5;
      v.armR.rotation.z = 2.4 - Math.sin(t * 12) * 0.5;
      if (Math.random() < 0.25) {
        const a = t * 6;
        this.particles.burst(v.group.position.x + Math.cos(a) * 0.6, v.group.position.y + 2.6, v.group.position.z + Math.sin(a) * 0.6, 1, 0xffe14d, { speed: 0.3, up: 0.3, size: 0.12, life: 0.4, grav: 0 });
      }
    } else {
      v.body.position.x = 0;
      v.body.rotation.x = 0;
      if (head) head.rotation.y = 0;
      // Holds the plunger mic up while singing.
      v.armR.rotation.z = 2.2 + open * 0.3;
    }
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
    v.handL.scale.y = 1 / v.armL.scale.y;
    v.handR.scale.y = 1 / v.armR.scale.y;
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
    if ((f.kind === 'cactus' || f.elite === 'love') && active && hurt === 0) {
      // Come here!
      v.armL.rotation.x = v.armR.rotation.x = -1.35 + Math.sin(t * 6 + f.id) * 0.12;
      v.armL.rotation.z = -0.75;
      v.armR.rotation.z = 0.75;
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
    if (f.kind === 'jelly' && active) {
      // Never stands still, and shakes like mad after a hit.
      const k = 0.05 + 0.16 * Math.min(1, v.squash + hurt);
      const w = Math.sin(t * (9 + 16 * k) + f.id);
      v.body.scale.set(1 + w * k, 1 - w * k, 1 + w * k);
    } else if (f.kind === 'microwave' && f.ai.actT > 0 && active) v.body.rotation.z = Math.sin(t * 55) * 0.07;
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

    if (f.kind === 'boss' && active) {
      const boss = this.bosses.find((o) => o.f === f);
      if (boss) {
        this.animateBoss(v, boss, t);
        if (isHidden(boss)) g.visible = false;
      }
    }

    const flash = f.hitFlash > 0 ? 0.6 : 0;
    const burning = f.ai.panicT > 0;
    const party = this.discoK > 0.02 && f.kind !== 'player';
    const glow = v.material.emissive;
    if (burning) glow.setRGB(0.5 + Math.sin(t * 40) * 0.2, 0.15, 0);
    else if (f.ai.fuseT > 0 && active) glow.setRGB(0.5 + Math.sin(t * (14 + 26 * (1 - f.ai.fuseT / ELITE.bomb.fuse))) * 0.5, 0.06, 0);
    else if (f.kind === 'microwave' && f.ai.actT > 0 && active) glow.setRGB(0.55 + Math.sin(t * (14 + 26 * (1 - f.ai.actT / BALANCE.blast.countdown))) * 0.45, 0.05, 0);
    else if (party && flash === 0) glow.set(DISCO[(Math.floor(t * 4.5) + f.id) % DISCO.length]).multiplyScalar(0.45 * this.discoK);
    else glow.setRGB(flash, flash * 0.2, flash * 0.2);
    if (burning && active) {
      // Flames on the match head.
      const hy = y + 1.25 * cs;
      this.particles.burst(x, hy, z, 1, Math.random() < 0.5 ? 0xff7a1a : 0xffd23f, { speed: 0.6, up: 2.5, size: 0.09, life: 0.35, grav: -2 });
      v.armL.rotation.z = -2.6 + Math.sin(t * 30) * 0.5;
      v.armR.rotation.z = 2.6 - Math.sin(t * 30) * 0.5;
    }

    if (f.elite && active && live) this.animateElite(v, f, x, y, z, dt);

    if (onRim && this.shadows.count < MAX_SHADOWS) {
      const s = (f.radius + 0.12) * Math.max(0.4, 1 - Math.max(0, airH) * 0.15);
      this.shadowM.makeScale(s, 1, s).setPosition(x, groundY + 0.02, z);
      this.shadows.setMatrixAt(this.shadows.count++, this.shadowM);
    }

    if (v.label) {
      const show = active || f.state === 'spawning';
      v.label.style.display = show ? 'block' : 'none';
      if (show) {
        const p = this.worldToScreen(x, y + v.labelY * cs, z);
        v.label.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
        const pct = Math.round(f.wetness);
        // Only the soak percent: no names to read in the heat of the fight.
        const text = String(pct);
        if (text !== v.labelText) {
          v.labelText = text;
          const hue = Math.max(0, 50 - pct * 0.5);
          v.label.innerHTML = `<span class="pct" style="color:hsl(${hue},95%,55%)">${pct}%</span>`;
        }
      }
    }
  }
}

const BALANCE_DUCK_R = 1.7;
const LOB_RADIUS = { water: BOSS.spit.radius, toast: BALANCE.toast.radius, rocket: BOSS.rocket.radius };

interface Brush {
  root: THREE.Group;
  head: THREE.Mesh;
}

/** Giant toilet brush: a spinning bristle head on a long handle leaning outward. */
function buildBrush(): Brush {
  const g = new THREE.Group();
  const head = new THREE.Group();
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
  const handle = outlined(new THREE.CylinderGeometry(0.2, 0.2, 9, 10), toon(0xff6fa8), 0.03);
  handle.position.set(2.4, 5, 0);
  handle.rotation.z = -0.55;
  g.add(handle);
  const knob = outlined(new THREE.SphereGeometry(0.45, 12, 10), toon(0xff6fa8), 0.03);
  knob.position.set(4.9, 8.8, 0);
  g.add(knob);
  const root = new THREE.Group();
  const spinning = bakeStill(head);
  spinning.position.y = 0.9;
  root.add(spinning, bakeStill(g));
  return { root, head: spinning };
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
