import * as THREE from 'three';
import type { Outfit } from '../config/skins';
import { buildPaperHero, type PaperModel } from './characters';

/** Little pictures of the hero for the menus. Drawn on the game's own canvas between two frames, then copied. */
export class Portraits {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  private readonly cache = new Map<string, string>();
  private readonly paper = new THREE.Color();

  constructor(private readonly gl: THREE.WebGLRenderer) {
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x9ab8d0, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(2, 5, 6);
    this.scene.add(sun);
  }

  /** PNG data URL. back: the colour behind the hero (the canvas has no transparency). close: only the head. */
  take(model: PaperModel, outfit: Outfit, back: number, close = false): string {
    const key = [model, outfit.hat, outfit.face, outfit.print, back, close].join();
    const old = this.cache.get(key);
    if (old) return old;
    const url = this.draw(model, outfit, back, close);
    this.cache.set(key, url);
    return url;
  }

  private draw(model: PaperModel, outfit: Outfit, back: number, close: boolean): string {
    const gl = this.gl;
    const hero = buildPaperHero(model, outfit);
    hero.group.rotation.y = -0.35;
    hero.armR.rotation.z = 2.3;
    this.scene.add(hero.group);
    this.scene.background = this.paper.set(back);

    const box = new THREE.Box3().setFromObject(hero.group);
    const c = box.getCenter(new THREE.Vector3());
    const s = box.getSize(new THREE.Vector3());
    let half = Math.max(s.x, s.y) / 2 + 0.06;
    if (close) {
      half = Math.min(half, 0.62);
      c.y = box.max.y - half + 0.03;
    }
    this.camera.left = this.camera.bottom = -half;
    this.camera.right = this.camera.top = half;
    this.camera.position.set(c.x, c.y + 0.9, c.z + 6);
    this.camera.lookAt(c);
    this.camera.updateProjectionMatrix();

    const size = gl.getSize(new THREE.Vector2());
    const css = Math.floor(Math.min(200, size.x, size.y));
    const px = Math.floor(css * gl.getPixelRatio());
    gl.setViewport(0, 0, css, css);
    gl.setScissor(0, 0, css, css);
    gl.setScissorTest(true);
    gl.render(this.scene, this.camera);
    gl.setScissorTest(false);
    gl.setViewport(0, 0, size.x, size.y);

    const out = document.createElement('canvas');
    out.width = out.height = 200;
    out.getContext('2d')!.drawImage(gl.domElement, 0, gl.domElement.height - px, px, px, 0, 0, 200, 200);

    hero.group.removeFromParent();
    hero.group.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      (o.geometry as THREE.BufferGeometry).dispose();
    });
    return out.toDataURL();
  }
}
