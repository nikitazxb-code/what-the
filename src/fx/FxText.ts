import { rich } from '../ui/icons';

/** Comic-style floating words and centre-screen banners (DOM). */
export class FxText {
  constructor(private readonly root: HTMLElement) {}

  pop(text: string, sx: number, sy: number, cls = ''): void {
    const el = document.createElement('div');
    el.className = `pop ${cls}`;
    el.innerHTML = rich(text);
    el.style.left = `${sx}px`;
    el.style.top = `${sy}px`;
    el.style.setProperty('--tilt', `${(Math.random() - 0.5) * 24}deg`);
    this.root.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  banner(text: string, cls = ''): void {
    this.root.querySelectorAll('.banner').forEach((b) => b.remove());
    const el = document.createElement('div');
    el.className = `banner ${cls}`;
    el.innerHTML = rich(text);
    this.root.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }

  clear(): void {
    this.root.innerHTML = '';
  }
}
