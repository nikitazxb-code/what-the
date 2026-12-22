import { STAT_IDS, isMaxed, statCost, statValueText, type StatId } from '../progression/stats';
import type { SaveData } from '../platform/save';
import type { World } from '../core/World';
import { levelType } from '../levels/levelTypes';
import { t } from '../i18n';
import { xpToNext, type StageSkill } from '../entities/player/stages';

const STAT_ICON: Record<StatId, string> = {
  strength: '💪',
  agility: '👟',
  absorbency: '🧽',
  softness: '☁️',
  plies: '📜',
  length: '🧻',
};

export interface ResultInfo {
  won: boolean;
  world: World;
  levelNumber: number;
  stars: number;
  levelReward: number;
  totalCoins: number;
  hero: { xpGained: number; levelBefore: number; level: number; xp: number; xpNext: number };
}

/** Hero level and an XP bar (menu and results). */
function heroBar(level: number, xp: number, next: number, gained = 0): string {
  const pct = Math.min(100, Math.round((xp / next) * 100));
  return `<div class="hero-bar">
    <div class="hero-head"><b>${t('hero.level', { n: level })}</b>${gained ? `<span class="hero-gain">+${gained}</span>` : ''}</div>
    <div class="xp-track"><div class="xp-fill" style="width:${pct}%"></div></div>
  </div>`;
}

/** Full-screen overlays: menu, pause, results, upgrades. */
export class Screens {
  constructor(private readonly root: HTMLElement) {}

  hide(): void {
    this.root.innerHTML = '';
    this.root.classList.remove('open');
  }

  menu(save: SaveData, onPlay: () => void, onShop: () => void): void {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    this.show(
      `<div class="panel menu">
        <div class="logo">${t('title')}</div>
        <div class="logo-scrap"></div>
        <div class="menu-row"><span class="chip">${levelIcon(save.level)}${t('menu.level', { n: save.level })}</span>${coinChip(save.coins)}</div>
        ${heroBar(save.heroLevel, save.xp, xpToNext(save.heroLevel))}
        <button class="big-btn" data-act="play">${t('play')}</button>
        <button class="mid-btn" data-act="shop">${t('shop')}</button>
        ${coarse ? '' : `<div class="hint">${t('controls.pc')}</div>`}
      </div>`,
      { play: onPlay, shop: onShop },
    );
  }

  pause(onResume: () => void, onMenu: () => void): void {
    this.show(
      `<div class="panel"><div class="title">${t('pause')}</div>
       <button class="big-btn" data-act="resume">${t('resume')}</button>
       <button class="mid-btn" data-act="menu">${t('menu')}</button></div>`,
      { resume: onResume, menu: onMenu },
    );
  }

  results(r: ResultInfo, onMain: () => void, onShop: () => void): void {
    const w = r.world;
    const tile = (icon: string, v: string | number) => `<div class="tile"><span class="tile-icon">${icon}</span><b>${v}</b></div>`;
    const stars = [1, 2, 3].map((i) => `<span class="star ${i <= r.stars ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.25}s">★</span>`).join('');
    this.show(
      `<div class="panel ${r.won ? 'win' : 'lose'}">
        <div class="title">${t(r.won ? 'win.title' : 'lose.title')}</div>
        ${r.won ? `<div class="stars">${stars}</div>` : ''}
        <div class="tiles">${tile('👊', w.knockouts)}${tile('🌀', w.flushes)}${tile('🔥', `x${w.bestCombo}`)}</div>
        <div class="gain-coins">+${w.coins + r.levelReward} <span class="coin-icon"></span></div>
        ${r.hero.level > r.hero.levelBefore ? `<div class="hero-up">${t('hero.levelUp', { n: r.hero.level })}</div>` : ''}
        ${heroBar(r.hero.level, r.hero.xp, r.hero.xpNext, r.hero.xpGained)}
        <div class="btn-row">
          <button class="mid-btn" data-act="shop">💪 ${coinChip(r.totalCoins)}</button>
          <button class="big-btn" data-act="main">${r.won ? '▶' : '↻'} ${t(r.won ? 'next' : 'again')}</button>
        </div>
      </div>`,
      { main: onMain, shop: onShop },
    );
  }

  /** "You evolved into…" card shown before the results when the hero reaches a new stage. */
  evolution(stage: number, opened: StageSkill[], onOk: () => void): void {
    const list = opened.length
      ? `<div class="evo-unlocks">${opened.map((k) => `<div class="evo-skill">${t(`skill.${k}`)}</div>`).join('')}</div>`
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

  /** Upgrade screen. onBuy returns true if bought; the screen redraws itself. */
  shop(save: SaveData, onBuy: (id: StatId) => boolean, onPlay: () => void, onBack: () => void): void {
    const cards = STAT_IDS.map((id) => {
      const lvl = save.stats[id];
      const maxed = isMaxed(lvl);
      const cost = statCost(lvl);
      const can = !maxed && save.coins >= cost;
      return `<div class="card">
        <div class="card-icon">${STAT_ICON[id]}</div>
        <div class="card-body">
          <div class="card-name">${t(`stat.${id}`)} <span class="card-lvl">${t('shop.lvl', { n: lvl })}</span></div>
          <div class="card-val">${statValueText(id, lvl)}${maxed ? '' : ` → <b>${statValueText(id, lvl + 1)}</b>`}</div>
        </div>
        <button class="buy-btn" data-buy="${id}" ${can ? '' : 'disabled'}>${maxed ? t('shop.max') : `<span class="coin-icon small"></span>${cost}`}</button>
      </div>`;
    }).join('');
    this.show(
      `<div class="panel shop">
        <div class="shop-head"><div class="title">${t('shop.title')}</div>${coinChip(save.coins)}</div>
        <div class="cards">${cards}</div>
        <div class="btn-row">
          <button class="mid-btn" data-act="back">${t('back')}</button>
          <button class="big-btn" data-act="play">${t('play')} ▶ ${levelIcon(save.level)}${save.level}</button>
        </div>
      </div>`,
      { play: onPlay, back: onBack },
    );
    this.root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.buy as StatId;
        if (onBuy(id)) {
          const scroll = this.root.querySelector('.cards')?.scrollTop ?? 0;
          this.shop(save, onBuy, onPlay, onBack);
          const cards = this.root.querySelector('.cards');
          if (cards) cards.scrollTop = scroll;
          this.root.querySelector('.panel')?.classList.add('no-anim');
          this.root.querySelector(`[data-buy="${id}"]`)?.closest('.card')?.classList.add('bought');
        }
      });
    });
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
  if (n % 5 === 0) return '🚽 ';
  const type = levelType(n);
  return type ? `${t(`typeIcon.${type}`)} ` : '';
}

function coinChip(n: number): string {
  return `<span class="coin-chip"><span class="coin-icon small"></span>${n}</span>`;
}
