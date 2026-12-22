import { BALANCE } from '../config/balance';
import type { World } from '../core/World';
import { hasSpeakers } from '../entities/bosses/speakers';
import { t } from '../i18n';
import { icon, rich } from './icons';
import { stageHas } from '../entities/player/stages';

export class Hud {
  private wave: HTMLElement;
  private enemies: HTMLElement;
  private coins: HTMLElement;
  private lives: HTMLElement;
  private wet: HTMLElement;
  private combo: HTMLElement;
  private ability: HTMLElement;
  private plug: HTMLElement;
  private boss: HTMLElement;
  private bossFill: HTMLElement;
  private abilityCd = -1;
  private bossIcon: HTMLElement;
  private bossLocked = false;
  private ultCharge = -1;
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
        <div class="hud-wet"><div class="wet-val">0%</div><div class="wet-label">${icon('drop')}</div><div class="hud-lives"></div></div>
      </div>
      <div class="hud-combo"></div>
      <div class="hud-plug"></div>
      <div class="hud-boss"><span class="boss-icon">${icon('toilet')}</span><div class="boss-track"><div class="boss-fill"></div></div></div>
      <div class="hud-ult">${rich(t('btn.ult'))}<span class="key">${t('key.space')}</span></div>
      <div class="hud-ability">${rich(t('btn.ability'))}<span class="key">L</span></div>`;
    this.wave = root.querySelector('.hud-wave')!;
    this.enemies = root.querySelector('.hud-enemies')!;
    this.coins = root.querySelector('.coin-val')!;
    this.lives = root.querySelector('.hud-lives')!;
    this.wet = root.querySelector('.wet-val')!;
    this.combo = root.querySelector('.hud-combo')!;
    this.ability = root.querySelector('.hud-ability')!;
    this.plug = root.querySelector('.hud-plug')!;
    this.boss = root.querySelector('.hud-boss')!;
    this.bossFill = root.querySelector('.boss-fill')!;
    this.bossIcon = root.querySelector('.boss-icon')!;
    const pause = root.querySelector<HTMLButtonElement>('.pause-btn')!;
    pause.addEventListener('click', () => {
      // Drop focus, or Space (the ultimate) would press the button again.
      pause.blur();
      onPause();
    });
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
    // Ultimate charge, shared with the touch button the same way.
    const ult = w.ultT > 0 ? 0 : Math.round(w.ultCharge * 100) / 100;
    if (ult !== this.ultCharge) {
      this.ultCharge = ult;
      const app = this.root.parentElement;
      app?.style.setProperty('--ult', String(ult));
      app?.classList.toggle('ult-ready', ult >= 1);
    }
    // Boss stability bar (no words): full = steady, empty and flashing = shove it into the bowl.
    const b = w.boss;
    this.boss.style.display = b && !b.flushed ? '' : 'none';
    if (b) {
      this.bossFill.style.width = `${Math.max(0, (b.stability / b.maxStability) * 100).toFixed(1)}%`;
      this.boss.classList.toggle('wobble', b.phase === 'wobble');
      // Speakers up: the bar is locked, break them first.
      const locked = hasSpeakers(w);
      this.boss.classList.toggle('locked', locked);
      if (locked !== this.bossLocked) this.bossIcon.innerHTML = icon(locked ? 'speaker' : 'toilet');
      this.bossLocked = locked;
    }
    const pct = Math.round(w.player.wetness);
    const comboOn = w.combo > 1 && w.time - w.lastFlushTime < BALANCE.reward.comboWindow;
    const plugS = Math.ceil(w.plugT);
    const key = `${w.level.id}|${w.waveIndex}|${w.enemiesLeft}|${w.coins}|${w.lives}|${pct}|${comboOn ? w.combo : 0}|${plugS}|${Math.ceil(w.surviveT)}|${w.chaosRule}`;
    if (key === this.last) return;
    this.last = key;
    const king = w.level.type === 'king';
    this.wave.innerHTML = rich(king ? t('hud.timer', { n: Math.ceil(w.surviveT) }) : t('hud.wave', { n: Math.max(1, w.waveIndex + 1), total: w.totalWaves }));
    // Only-flushes level: the whirlpool icon says where they have to go.
    this.enemies.innerHTML = king ? '' : rich(t(w.level.type === 'flushOnly' ? 'hud.toFlush' : 'hud.enemies', { n: w.enemiesLeft }) + (w.chaosRule ? ` ${t(`chaosIcon.${w.chaosRule}`)}` : ''));
    this.coins.textContent = String(this.bank + w.coins);
    this.wet.textContent = `${pct}%`;
    this.wet.style.color = `hsl(${Math.max(0, 50 - pct * 0.5)}, 95%, 55%)`;
    this.lives.innerHTML = Array.from({ length: BALANCE.player.lives }, (_, i) => `<span class="life ${i < w.lives ? '' : 'lost'}"></span>`).join('');
    // Plugged drain: the plug icon and the seconds left, no words.
    this.plug.innerHTML = plugS > 0 ? `${icon('plugged')} ${plugS}` : '';
    this.combo.textContent = comboOn ? t('hud.combo', { n: w.combo }) : '';
  }
}
