import { STAT_IDS, isMaxed, statCost, statValueText, type StatId } from '../progression/stats';
import type { SaveData } from '../platform/save';
import type { World } from '../core/World';
import { t } from '../i18n';
import { STAGES, stageForLevel, xpToNext, type StageSkill } from '../entities/player/stages';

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

/** Hero level, stage name and an XP bar (menu and results). */
function heroBar(level: number, xp: number, next: number, gained = 0): string {
  const stage = stageForLevel(level);
  const nextStage = STAGES.find((s) => s.minLevel > level);
  const pct = Math.min(100, Math.round((xp / next) * 100));
  return `<div class="hero-bar">
    <div class="hero-head"><b>${t('hero.level', { n: level })}</b> · ${t(`stage.${stage.n}`)}${gained ? `<span class="hero-gain">+${gained} ${t('hero.xp')}</span>` : ''}</div>
    <div class="xp-track"><div class="xp-fill" style="width:${pct}%"></div></div>
    ${nextStage ? `<div class="hero-next">${t('hero.nextStage', { n: nextStage.minLevel })}</div>` : ''}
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
        <p>${t('subtitle')}</p>
        <div class="menu-row"><span class="chip">${t('menu.level', { n: save.level })}</span>${coinChip(save.coins)}</div>
        ${heroBar(save.heroLevel, save.xp, xpToNext(save.heroLevel))}
        <button class="big-btn" data-act="play">${t('play')}</button>
        <button class="mid-btn" data-act="shop">${t('shop')}</button>
        <div class="hint">${t(coarse ? 'controls.touch' : 'controls.pc')}</div>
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
    const row = (k: string, v: string | number) => `<div class="stat"><span>${t(k)}</span><b>${v}</b></div>`;
    const stars = [1, 2, 3].map((i) => `<span class="star ${i <= r.stars ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.25}s">★</span>`).join('');
    this.show(
      `<div class="panel ${r.won ? 'win' : 'lose'}">
        <div class="title">${t(r.won ? 'win.title' : 'lose.title')}</div>
        <div class="sub">${t('menu.level', { n: r.levelNumber })}</div>
        ${r.won ? `<div class="stars">${stars}</div><div class="stars-hint">${t('stars.hint', { n: w.level.flushGoal })}</div>` : ''}
        ${row('stats.knockouts', w.knockouts)}
        ${row('stats.flushes', w.flushes)}
        ${row('stats.combo', `x${w.bestCombo}`)}
        ${row('results.earned', `+${w.coins}`)}
        ${r.won ? row('results.reward', `+${r.levelReward}`) : ''}
        <div class="stat total"><span>${t('results.total')}</span>${coinChip(r.totalCoins)}</div>
        ${r.hero.level > r.hero.levelBefore ? `<div class="hero-up">${t('hero.levelUp', { n: r.hero.level })}</div>` : ''}
        ${heroBar(r.hero.level, r.hero.xp, r.hero.xpNext, r.hero.xpGained)}
        <div class="btn-row">
          <button class="mid-btn" data-act="shop">${t('shop')}</button>
          <button class="big-btn" data-act="main">${t(r.won ? 'next' : 'again')}</button>
        </div>
      </div>`,
      { main: onMain, shop: onShop },
    );
  }

  /** "You evolved into…" card shown before the results when the hero reaches a new stage. */
  evolution(stage: number, opened: StageSkill[], onOk: () => void): void {
    const list = opened.length
      ? `<div class="evo-unlocks"><div class="evo-unlocks-title">${t('evo.unlocks')}</div>${opened.map((k) => `<div class="evo-skill">✨ ${t(`skill.${k}`)}</div>`).join('')}</div>`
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
          <div class="card-desc">${t(`stat.${id}.desc`)}</div>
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
          <button class="big-btn" data-act="play">${t('play')} ▶ ${save.level}</button>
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

function coinChip(n: number): string {
  return `<span class="coin-chip"><span class="coin-icon small"></span>${n}</span>`;
}
