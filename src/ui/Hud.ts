import { BALANCE } from '../config/balance';
import type { World } from '../core/World';
import { t } from '../i18n';
import { stageHas } from '../entities/player/stages';

export class Hud {
  private wave: HTMLElement;
  private enemies: HTMLElement;
  private coins: HTMLElement;
  private lives: HTMLElement;
  private wet: HTMLElement;
  private combo: HTMLElement;
  private ability: HTMLElement;
  private abilityCd = -1;
  private last = '';
  /** Coins already in the bank before this level. */
  bank = 0;

  constructor(private readonly root: HTMLElement, onPause: () => void) {
    root.innerHTML = `
      <div class="hud-top">
        <div class="hud-left"><div class="hud-wave"></div><div class="hud-enemies"></div></div>
        <button class="pause-btn" aria-label="pause">II</button>
        <div class="hud-coins"><span class="coin-icon"></span><span class="coin-val">0</span></div>
      </div>
      <div class="hud-bottom">
        <div class="hud-wet"><div class="wet-val">0%</div><div class="wet-label">${t('hud.wetness')}</div><div class="hud-lives"></div></div>
      </div>
      <div class="hud-combo"></div>
      <div class="hud-ability">${t('btn.ability')}<span class="key">L</span></div>`;
    this.wave = root.querySelector('.hud-wave')!;
    this.enemies = root.querySelector('.hud-enemies')!;
    this.coins = root.querySelector('.coin-val')!;
    this.lives = root.querySelector('.hud-lives')!;
    this.wet = root.querySelector('.wet-val')!;
    this.combo = root.querySelector('.hud-combo')!;
    this.ability = root.querySelector('.hud-ability')!;
    root.querySelector('.pause-btn')!.addEventListener('click', onPause);
  }

  setVisible(v: boolean): void {
    this.root.style.display = v ? 'block' : 'none';
    this.last = '';
  }

  bumpCoins(): void {
    const el = this.coins.parentElement!;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  update(w: World): void {
    const hasPlane = stageHas(w.player.stage, 'plane');
    this.ability.style.display = hasPlane ? '' : 'none';
    // Ability cooldown shade, shared with the touch button through a CSS variable on #app.
    const cd = Math.round((w.player.abilityCd / (BALANCE.plane.cooldown * w.player.cdMul)) * 60) / 60;
    if (cd !== this.abilityCd) {
      if (cd === 0 && this.abilityCd > 0) {
        this.ability.classList.remove('ready');
        void this.ability.offsetWidth;
        this.ability.classList.add('ready');
      }
      this.abilityCd = cd;
      this.root.parentElement?.style.setProperty('--ability-cd', String(cd));
    }
    const pct = Math.round(w.player.wetness);
    const comboOn = w.combo > 1 && w.time - w.lastFlushTime < BALANCE.reward.comboWindow;
    const key = `${w.level.id}|${w.waveIndex}|${w.enemiesLeft}|${w.coins}|${w.lives}|${pct}|${comboOn ? w.combo : 0}`;
    if (key === this.last) return;
    this.last = key;
    this.wave.textContent = `${t('hud.level', { n: w.level.id })} · ${t('hud.wave', { n: Math.max(1, w.waveIndex + 1), total: w.totalWaves })}`;
    this.enemies.textContent = t('hud.enemies', { n: w.enemiesLeft });
    this.coins.textContent = String(this.bank + w.coins);
    this.wet.textContent = `${pct}%`;
    this.wet.style.color = `hsl(${Math.max(0, 50 - pct * 0.5)}, 95%, 55%)`;
    this.lives.innerHTML = Array.from({ length: BALANCE.player.lives }, (_, i) => `<span class="life ${i < w.lives ? '' : 'lost'}"></span>`).join('');
    this.combo.textContent = comboOn ? t('hud.combo', { n: w.combo }) : '';
  }
}
