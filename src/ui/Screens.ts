import { STAT_IDS, isMaxed, statCost, statValueText, type StatId } from '../progression/stats';
import type { SaveData } from '../platform/save';
import type { World } from '../core/World';
import { levelType } from '../levels/levelTypes';
import { t } from '../i18n';
import { icon, rich, type IconName } from './icons';
import { xpToNext, type StageSkill } from '../entities/player/stages';

const STAT_ICON: Record<StatId, IconName> = {
  strength: 'arm',
  agility: 'run',
  absorbency: 'sponge',
  softness: 'weight',
  plies: 'target',
  length: 'roll',
};

/** A rewarded-ad button. Absent: the ad is not on offer right now. */
export interface AdOffer {
  mul?: number;
  onAd: () => void;
}

export interface SoundToggle {
  on: () => boolean;
  toggle: () => void;
}

export interface ResultInfo {
  won: boolean;
  world: World;
  levelNumber: number;
  stars: number;
  levelReward: number;
  totalCoins: number;
  /** Extra coins already paid for a watched ad. */
  bonus: number;
  /** "Coins xN" for an ad. */
  ad: AdOffer | null;
  /** Redrawn in place: skip the entrance animation. */
  still?: boolean;
  hero: { xpGained: number; levelBefore: number; level: number; xp: number; xpNext: number };
}

/** Hero level and an XP bar (menu and results). */
function heroBar(level: number, xp: number, next: number, gained = 0): string {
  const pct = Math.min(100, Math.round((xp / next) * 100));
  return `<div class="hero-bar">
    <div class="hero-head"><b>${rich(t('hero.level', { n: level }))}</b>${gained ? `<span class="hero-gain">+${gained}</span>` : ''}</div>
    <div class="xp-track"><div class="xp-fill" style="width:${pct}%"></div></div>
  </div>`;
}

/** Full-screen overlays: menu, pause, results, upgrades. */
export class Screens {
  constructor(private readonly root: HTMLElement) {}

  /** While an ad is on, menu buttons must not react (keyboard included). */
  setInert(on: boolean): void {
    this.root.inert = on;
  }

  /** Short message over any screen. */
  toast(text: string): void {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    el.addEventListener('animationend', () => el.remove());
    this.root.parentElement?.append(el);
  }

  hide(): void {
    this.root.innerHTML = '';
    this.root.classList.remove('open');
  }

  menu(save: SaveData, onPlay: () => void, onShop: () => void, heroUp: AdOffer | null, sound: SoundToggle): void {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    this.show(
      `<div class="panel menu">
        <div class="logo">${t('title')}</div>
        <div class="logo-scrap"></div>
        <div class="menu-row"><span class="chip">${levelIcon(save.level)}${t('menu.level', { n: save.level })}</span>${coinChip(save.coins)}</div>
        ${heroBar(save.heroLevel, save.xp, xpToNext(save.heroLevel))}
        ${heroUp ? `<button class="ad-btn" data-act="heroUp">${adLabel(t('ad.heroUp'))}</button>` : ''}
        <button class="big-btn" data-act="play">${t('play')}</button>
        <button class="mid-btn" data-act="shop">${t('shop')}</button>
        ${coarse ? '' : `<div class="hint">${rich(t('controls.pc'))}</div>`}
      </div>`,
      { play: onPlay, shop: onShop, heroUp: () => heroUp?.onAd() },
    );
    this.addSoundButton(sound);
  }

  /** Out of lives: come back for an ad, or end the level. */
  revive(onAd: () => void, onNo: () => void): void {
    this.show(
      `<div class="panel lose"><div class="title">${t('revive.title')}</div>
       <div class="logo-scrap"></div>
       <button class="ad-btn" data-act="ad">${adLabel(t('ad.revive'))}</button>
       <button class="mid-btn" data-act="no">${t('ad.no')}</button></div>`,
      { ad: onAd, no: onNo },
    );
  }

  pause(onResume: () => void, onMenu: () => void, sound: SoundToggle): void {
    this.show(
      `<div class="panel"><div class="title">${t('pause')}</div>
       <button class="big-btn" data-act="resume">${t('resume')}</button>
       <button class="mid-btn" data-act="menu">${t('menu')}</button></div>`,
      { resume: onResume, menu: onMenu },
    );
    this.addSoundButton(sound);
  }

  results(r: ResultInfo, onMain: () => void, onShop: () => void): void {
    const w = r.world;
    const tile = (icon: string, v: string | number) => `<div class="tile"><span class="tile-icon">${icon}</span><b>${v}</b></div>`;
    const stars = [1, 2, 3].map((i) => `<span class="star ${i <= r.stars ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.25}s">${icon('star')}</span>`).join('');
    this.show(
      `<div class="panel ${r.won ? 'win' : 'lose'}${r.still ? ' no-anim' : ''}">
        <div class="title">${t(r.won ? 'win.title' : 'lose.title')}</div>
        ${r.won ? `<div class="stars">${stars}</div>` : ''}
        <div class="tiles">${tile(icon('fist'), w.knockouts)}${tile(icon('flush'), w.flushes)}${tile(icon('fire'), `x${w.bestCombo}`)}</div>
        <div class="gain-coins">+${w.coins + r.levelReward + r.bonus} <span class="coin-icon"></span></div>
        ${r.ad ? `<button class="ad-btn" data-act="ad">${adLabel(`${t('ad.coins', { n: r.ad.mul ?? 2 })} <span class="coin-icon small"></span>`)}</button>` : ''}
        ${r.hero.level > r.hero.levelBefore ? `<div class="hero-up">${rich(t('hero.levelUp', { n: r.hero.level }))}</div>` : ''}
        ${heroBar(r.hero.level, r.hero.xp, r.hero.xpNext, r.hero.xpGained)}
        <div class="btn-row">
          <button class="mid-btn" data-act="shop">${icon('arm')} ${coinChip(r.totalCoins)}</button>
          <button class="big-btn" data-act="main">${icon(r.won ? 'play' : 'retry')} ${t(r.won ? 'next' : 'again')}</button>
        </div>
      </div>`,
      { main: onMain, shop: onShop, ad: () => r.ad?.onAd() },
    );
  }

  /** "You evolved into…" card shown before the results when the hero reaches a new stage. */
  evolution(stage: number, opened: StageSkill[], onOk: () => void): void {
    const list = opened.length
      ? `<div class="evo-unlocks">${opened.map((k) => `<div class="evo-skill">${rich(t(`skill.${k}`))}</div>`).join('')}</div>`
      : '';
    this.show(
      `<div class="panel evo">
        <div class="evo-title">${t('evo.title')}</div>
        <div class="evo-name">${t(`stage.${stage}`)}!</div>
        <div class="logo-scrap evo-pic"></div>
        ${list}
        <button class="big-btn" data-act="ok">${t('evo.ok')}</button>
      </div>`,
      { ok: onOk },
    );
  }

  /**
   * Upgrade screen. onBuy returns true if bought; the screen redraws itself.
   * freeUp: a free upgrade for an ad, where canUse says so; onAd resolves to true if it was given.
   */
  shop(
    save: SaveData,
    onBuy: (id: StatId) => boolean,
    onPlay: () => void,
    onBack: () => void,
    freeUp: { canUse: (id: StatId) => boolean; onAd: (id: StatId) => Promise<boolean> },
  ): void {
    const cards = STAT_IDS.map((id) => {
      const lvl = save.stats[id];
      const maxed = isMaxed(lvl);
      const cost = statCost(lvl);
      const can = !maxed && save.coins >= cost;
      return `<div class="card">
        <div class="card-icon">${icon(STAT_ICON[id])}</div>
        <div class="card-body">
          <div class="card-name">${t(`stat.${id}`)} <span class="card-lvl">${t('shop.lvl', { n: lvl })}</span></div>
          <div class="card-val">${statValueText(id, lvl)}${maxed ? '' : ` → <b>${statValueText(id, lvl + 1)}</b>`}</div>
        </div>
        ${freeUp.canUse(id) ? `<button class="ad-btn small" data-ad="${id}" >${adLabel(t('ad.statUp'))}</button>` : ''}
        <button class="buy-btn" data-buy="${id}" ${can ? '' : 'disabled'}>${maxed ? t('shop.max') : `<span class="coin-icon small"></span>${cost}`}</button>
      </div>`;
    }).join('');
    this.show(
      `<div class="panel shop">
        <div class="shop-head"><div class="title">${t('shop.title')}</div>${coinChip(save.coins)}</div>
        <div class="cards">${cards}</div>
        <div class="btn-row">
          <button class="mid-btn" data-act="back">${t('back')}</button>
          <button class="big-btn" data-act="play">${t('play')} ${icon('play')} ${levelIcon(save.level)}${save.level}</button>
        </div>
      </div>`,
      { play: onPlay, back: onBack },
    );
    const redraw = (id: StatId) => {
      const scroll = this.root.querySelector('.cards')?.scrollTop ?? 0;
      this.shop(save, onBuy, onPlay, onBack, freeUp);
      const cards = this.root.querySelector('.cards');
      if (cards) cards.scrollTop = scroll;
      this.root.querySelector('.panel')?.classList.add('no-anim');
      this.root.querySelector(`[data-buy="${id}"]`)?.closest('.card')?.classList.add('bought');
    };
    this.root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((b) => {
      const id = b.dataset.buy as StatId;
      b.addEventListener('click', () => {
        if (onBuy(id)) redraw(id);
      });
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-ad]').forEach((b) => {
      const id = b.dataset.ad as StatId;
      b.addEventListener('click', async () => {
        if (await freeUp.onAd(id)) redraw(id);
      });
    });
  }

  private addSoundButton(sound: SoundToggle): void {
    const b = document.createElement('button');
    b.className = 'sound-btn';
    b.setAttribute('aria-label', t('sound'));
    // Drawn, not an emoji: looks the same everywhere.
    b.innerHTML = `<svg viewBox="0 0 24 24"><path class="body" d="M3 9h4l6-5v16l-6-5H3z"/><path class="waves" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="cross" d="M16 9l6 6M22 9l-6 6"/></svg>`;
    const draw = () => b.classList.toggle('off', !sound.on());
    b.addEventListener('click', () => {
      sound.toggle();
      draw();
    });
    draw();
    this.root.querySelector('.panel')?.append(b);
  }

  private show(html: string, actions: Record<string, () => void>): void {
    this.root.innerHTML = html;
    this.root.classList.add('open');
    this.root.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((b) => {
      b.addEventListener('click', () => actions[b.dataset.act!]?.());
    });
  }
}

/** Icon of a special or boss level, so you know what's coming. */
function levelIcon(n: number): string {
  if (n % 5 === 0) return `${icon('toilet')} `;
  const type = levelType(n);
  return type ? `${rich(t(`typeIcon.${type}`))} ` : '';
}

/** What an ad button gives, and in words that it plays an ad (a rule of the game sites). */
function adLabel(reward: string): string {
  return `${icon('tv')}<span>${rich(reward)}<small>${t('ad.tag')}</small></span>`;
}

function coinChip(n: number): string {
  return `<span class="coin-chip"><span class="coin-icon small"></span>${n}</span>`;
}
