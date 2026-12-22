import { t } from '../i18n';
import { rich } from '../ui/icons';

export interface FrameInput {
  /** Screen-space stick: x right, y up, length 0..1. */
  x: number;
  y: number;
  attack: boolean;
  dash: boolean;
  ability: boolean;
  ult: boolean;
}

/** Keyboard + mouse + touch (floating stick on the left, buttons on the right). */
export class Input {
  private keys = new Set<string>();
  private attackPressed = false;
  /** Holding an attack key / button keeps swinging as soon as the cooldown allows. */
  private mouseHeld = false;
  private touchHeld = false;
  private dashPressed = false;
  private abilityPressed = false;
  private ultPressed = false;
  private joy = { x: 0, y: 0 };
  private joyPointer: number | null = null;
  private joyOrigin = { x: 0, y: 0 };
  private touchUi: HTMLElement;
  private base: HTMLDivElement;
  private knob: HTMLDivElement;

  constructor(canvas: HTMLCanvasElement, touchRoot: HTMLElement) {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'KeyJ') this.attackPressed = true;
      if (e.code === 'KeyK' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.dashPressed = true;
      if (e.code === 'KeyL') this.abilityPressed = true;
      if (e.code === 'Space') this.ultPressed = true;
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.mouseHeld = this.touchHeld = false;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseHeld = false;
    });
    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) this.attackPressed = this.mouseHeld = true;
      if (e.button === 2) this.abilityPressed = true;
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.touchUi = touchRoot;
    touchRoot.innerHTML = `
      <div class="joy-zone"></div>
      <div class="joy-base"><div class="joy-knob"></div></div>
      <button class="tbtn tbtn-dash">${t('btn.dash')}</button>
      <button class="tbtn tbtn-ability">${rich(t('btn.ability'))}</button>
      <button class="tbtn tbtn-ult">${rich(t('btn.ult'))}</button>
      <button class="tbtn tbtn-attack">${t('btn.attack')}</button>`;
    this.base = touchRoot.querySelector('.joy-base')!;
    this.knob = touchRoot.querySelector('.joy-knob')!;
    const zone = touchRoot.querySelector<HTMLDivElement>('.joy-zone')!;
    const press = (sel: string, fn: () => void, release?: () => void) => {
      const b = touchRoot.querySelector<HTMLButtonElement>(sel)!;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('down');
        navigator.vibrate?.(12);
        fn();
      });
      const up = () => {
        b.classList.remove('down');
        release?.();
      };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointerleave', up);
      b.addEventListener('pointercancel', up);
    };
    press(
      '.tbtn-attack',
      () => (this.attackPressed = this.touchHeld = true),
      () => (this.touchHeld = false),
    );
    press('.tbtn-dash', () => (this.dashPressed = true));
    press('.tbtn-ability', () => (this.abilityPressed = true));
    press('.tbtn-ult', () => (this.ultPressed = true));

    zone.addEventListener('pointerdown', (e) => {
      if (this.joyPointer !== null) return;
      this.joyPointer = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      this.joyOrigin = { x: e.clientX, y: e.clientY };
      this.base.style.display = 'block';
      this.base.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      this.moveKnob(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.joyPointer) this.moveKnob(e.clientX, e.clientY);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointer) return;
      this.joyPointer = null;
      this.joy = { x: 0, y: 0 };
      this.base.style.display = 'none';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    this.setTouchVisible(coarse);
    window.addEventListener('touchstart', () => this.setTouchVisible(true), { once: true, passive: true });
  }

  /** Hide buttons for skills the hero's stage hasn't opened yet. */
  setSkills(dash: boolean, ability: boolean): void {
    this.touchUi.querySelector<HTMLElement>('.tbtn-dash')!.style.display = dash ? '' : 'none';
    this.touchUi.querySelector<HTMLElement>('.tbtn-ability')!.style.display = ability ? '' : 'none';
  }

  setEnabled(on: boolean): void {
    this.touchUi.style.visibility = on ? 'visible' : 'hidden';
    // Presses made on menus must not fire when play resumes.
    this.attackPressed = this.dashPressed = this.abilityPressed = this.ultPressed = false;
    if (!on) {
      this.mouseHeld = this.touchHeld = false;
      this.joy = { x: 0, y: 0 };
      this.joyPointer = null;
      this.base.style.display = 'none';
    }
  }

  private setTouchVisible(v: boolean): void {
    this.touchUi.classList.toggle('active', v);
  }

  private moveKnob(cx: number, cy: number): void {
    const max = 50;
    let dx = cx - this.joyOrigin.x;
    let dy = cy - this.joyOrigin.y;
    const l = Math.hypot(dx, dy);
    if (l > max) {
      dx = (dx / l) * max;
      dy = (dy / l) * max;
    }
    this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const dead = 6;
    this.joy = l < dead ? { x: 0, y: 0 } : { x: dx / max, y: -dy / max };
  }

  /** Read this frame's input; one-shot presses are consumed. */
  read(): FrameInput {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    if (x === 0 && y === 0) {
      x = this.joy.x;
      y = this.joy.y;
    }
    const held = this.mouseHeld || this.touchHeld || k.has('KeyJ');
    const out = { x, y, attack: this.attackPressed || held, dash: this.dashPressed, ability: this.abilityPressed, ult: this.ultPressed };
    this.attackPressed = false;
    this.dashPressed = false;
    this.abilityPressed = false;
    this.ultPressed = false;
    return out;
  }
}
