import { STAT_IDS, isMaxed, statCost, statValueText, type StatId } from '../progression/stats';
import type { SaveData } from '../platform/save';
import { BALANCE } from '../config/balance';
import { SKINS, SLOTS, type SkinId } from '../config/skins';
import type { FeatId } from '../config/feats';
import type { FeatView } from '../progression/feats';
import type { DailyGift } from '../progression/daily';
import { canOpenGolden, type ChestKind, type Loot } from '../progression/chests';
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

export interface WardrobeInfo {
  save: SaveData;
  /** Seconds until the free chest (0 = ready). */
  wait: () => number;
  /** An ad opens it at once; asked again every second. */
  canAd: () => boolean;
  /** The hero as dressed now, and a sample of every skin. */
  hero: () => string;
  thumb: (id: SkinId) => string;
  onOpen: (kind: ChestKind) => void;
  onAd: () => void;
  onWear: (id: SkinId) => void;
  onBack: () => void;
}

export interface DailyInfo {
  gifts: DailyGift[];
  /** The next gift (0-6); ready: it can be taken now. */
  step: number;
  ready: boolean;
  onTake: () => void;
  /** "xN" for an ad. */
  ad: AdOffer | null;
  onBack: () => void;
}

export interface ResultInfo {
  won: boolean;
  world: World;
  levelNumber: number;
  stars: number;
  levelReward: number;
  totalCoins: number;
  /** Golden plungers earned. */
  plungers: number;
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
  /** Samples of the skins, drawn once. */
  private readonly thumbs = new Map<SkinId, string>();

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

  /** "Achievement!" at the top, out of the fight's way. Several at once go one under another. */
  featToast(id: FeatId, pic: IconName): void {
    const host = this.root.parentElement;
    const el = document.createElement('div');
    el.className = 'feat-toast';
    el.style.setProperty('--n', String(host?.querySelectorAll('.feat-toast').length ?? 0));
    el.innerHTML = `${icon(pic)}<span><small>${t('feats.new')}</small>${t(`feat.${id}`)}</span>`;
    el.addEventListener('animationend', () => el.remove());
    host?.append(el);
  }

  hide(): void {
    this.root.innerHTML = '';
    this.root.classList.remove('open');
  }

  /** ready: something can be opened (or taken) right now. */
  menu(save: SaveData, pic: string, onPlay: () => void, onShop: () => void, chests: { ready: boolean; onOpen: () => void }, daily: { ready: boolean; onOpen: () => void }, feats: { ready: boolean; onOpen: () => void }, heroUp: AdOffer | null, sound: SoundToggle): void {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    this.show(
      `<div class="panel menu">
        <div class="logo">${t('title')}</div>
        <img class="hero-pic" src="${pic}" alt="">
        <div class="menu-row"><span class="chip">${levelIcon(save.level)}${t('menu.level', { n: save.level })}</span>${coinChip(save.coins)}</div>
        ${heroBar(save.heroLevel, save.xp, xpToNext(save.heroLevel))}
        ${heroUp ? `<button class="ad-btn" data-act="heroUp">${adLabel(t('ad.heroUp'))}</button>` : ''}
        <button class="big-btn" data-act="play">${t('play')}</button>
        <div class="btn-row menu-btns">
          <button class="mid-btn" data-act="shop">${icon('arm')} ${t('shop')}</button>
          <button class="mid-btn chests${chests.ready ? ' ready' : ''}" data-act="chests">${icon('chest')} ${t('menu.chests')}</button>
        </div>
        <button class="gift-btn${daily.ready ? ' ready' : ''}" data-act="daily" aria-label="${t('daily.title')}">${icon('gift')}</button>
        <button class="gift-btn cup-btn${feats.ready ? ' ready' : ''}" data-act="feats" aria-label="${t('feats.title')}">${icon('cup')}</button>
        ${coarse ? '' : `<div class="hint">${rich(t('controls.pc'))}</div>`}
      </div>`,
      { play: onPlay, shop: onShop, chests: chests.onOpen, daily: daily.onOpen, feats: feats.onOpen, heroUp: () => heroUp?.onAd() },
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
      `<div class="panel results ${r.won ? 'win' : 'lose'}${r.still ? ' no-anim' : ''}">
        <div><div class="title">${t(r.won ? 'win.title' : 'lose.title')}</div>
        ${r.won ? `<div class="stars">${stars}</div>` : ''}
        <div class="tiles">${tile(icon('fist'), w.knockouts)}${tile(icon('flush'), w.flushes)}${tile(icon('fire'), `x${w.bestCombo}`)}</div>
        <div class="gain-coins">+${w.coins + r.levelReward + r.bonus} <span class="coin-icon"></span>${r.plungers ? `<span class="gain-plungers">+${r.plungers} ${icon('plunger')}</span>` : ''}</div></div>
        <div>${r.ad ? `<button class="ad-btn" data-act="ad">${adLabel(`${t('ad.coins', { n: r.ad.mul ?? 2 })} <span class="coin-icon small"></span>`)}</button>` : ''}
        ${r.hero.level > r.hero.levelBefore ? `<div class="hero-up">${rich(t('hero.levelUp', { n: r.hero.level }))}</div>` : ''}
        ${heroBar(r.hero.level, r.hero.xp, r.hero.xpNext, r.hero.xpGained)}
        <div class="btn-row">
          <button class="mid-btn" data-act="shop">${icon('arm')} ${coinChip(r.totalCoins)}</button>
          <button class="big-btn" data-act="main">${icon(r.won ? 'play' : 'retry')} ${t(r.won ? 'next' : 'again')}</button>
        </div></div>
      </div>`,
      { main: onMain, shop: onShop, ad: () => r.ad?.onAd() },
    );
  }

  /** "You evolved into…" card shown before the results when the hero reaches a new stage. */
  evolution(stage: number, pic: string, opened: StageSkill[], onOk: () => void): void {
    const list = opened.length
      ? `<div class="evo-unlocks">${opened.map((k) => `<div class="evo-skill">${rich(t(`skill.${k}`))}</div>`).join('')}</div>`
      : '';
    this.show(
      `<div class="panel evo">
        <div class="evo-title">${t('evo.title')}</div>
        <div class="evo-name">${t(`stage.${stage}`)}!</div>
        <img class="hero-pic evo-pic" src="${pic}" alt="">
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

  /** Chests on top, everything the hero can wear below. */
  wardrobe(w: WardrobeInfo): void {
    const s = w.save;
    const G = BALANCE.chests.golden;
    const cell = (id: SkinId) => {
      const have = s.skins.includes(id);
      const on = (Object.values(s.outfit) as SkinId[]).includes(id);
      return `<button class="skin${have ? '' : ' locked'}${on ? ' on' : ''}" data-skin="${id}" aria-label="${t(`skin.${id}`)}"><img ${this.thumbs.has(id) ? `src="${this.thumbs.get(id)}"` : `data-thumb="${id}"`} alt="">${have ? '' : '<b>?</b>'}</button>`;
    };
    const scroll = this.root.querySelector('.skins')?.scrollTop;
    this.show(
      `<div class="panel shop wardrobe${scroll === undefined ? '' : ' no-anim'}">
        <div class="shop-head"><div class="title">${t('chest.title')}</div><span class="chips">${coinChip(s.coins)}${plungerChip(s.plungers)}</span></div>
        <div class="chest-row">
          <img class="hero-pic" src="${w.hero()}" alt="">
          <div class="chest-card" data-chest="plain"></div>
          <div class="chest-card golden">${chestPic('golden')}
            <button class="buy-btn" data-act="golden" ${canOpenGolden(s) ? '' : 'disabled'}>${icon('plunger')} ${Math.min(s.plungers, G.cost)}/${G.cost}</button>
          </div>
        </div>
        <div class="skins">${SLOTS.flatMap((slot) => (SKINS[slot] as readonly SkinId[]).map(cell)).join('')}</div>
        <div class="btn-row"><button class="mid-btn" data-act="back">${t('back')}</button></div>
      </div>`,
      { golden: () => w.onOpen('golden'), back: w.onBack },
    );
    if (scroll) this.root.querySelector('.skins')!.scrollTop = scroll;
    this.root.querySelectorAll<HTMLButtonElement>('[data-skin]').forEach((b) => {
      const id = b.dataset.skin as SkinId;
      b.addEventListener('click', () => {
        if (s.skins.includes(id)) w.onWear(id);
        else this.toast(t('chest.lock'));
      });
    });
    this.drawThumbs(w);
    this.runPlainChest(this.root.querySelector<HTMLElement>('[data-chest]')!, w);
  }

  /** One picture per frame: all at once would freeze a slow phone. */
  private drawThumbs(w: WardrobeInfo): void {
    const img = this.root.querySelector<HTMLImageElement>('[data-thumb]');
    if (!img) return;
    requestAnimationFrame(() => {
      if (!img.isConnected) return;
      const id = img.dataset.thumb as SkinId;
      this.thumbs.set(id, w.thumb(id));
      img.src = this.thumbs.get(id)!;
      delete img.dataset.thumb;
      this.drawThumbs(w);
    });
  }

  /** The free chest: a button when it is ready, else a clock and (maybe) an ad. Redrawn as the clock ticks. */
  private runPlainChest(card: HTMLElement, w: WardrobeInfo): void {
    let shown = '';
    const draw = () => {
      const left = w.wait();
      const state = left <= 0 ? 'ready' : w.canAd() ? 'ad' : 'wait';
      if (state !== shown) {
        shown = state;
        const clock = `<div class="chest-clock">${icon('timer')} <span></span></div>`;
        card.innerHTML =
          chestPic('plain') +
          (state === 'ready'
            ? `<button class="buy-btn free" data-free>${t('chest.open')}</button>`
            : clock + (state === 'ad' ? `<button class="ad-btn small" data-ad>${adLabel(t('chest.now'))}</button>` : ''));
        card.classList.toggle('ready', state === 'ready');
        card.querySelector('[data-free]')?.addEventListener('click', () => w.onOpen('plain'));
        card.querySelector('[data-ad]')?.addEventListener('click', () => w.onAd());
      }
      const time = card.querySelector('.chest-clock span');
      if (time) time.textContent = clockText(left);
    };
    draw();
    const timer = window.setInterval(() => (card.isConnected ? draw() : window.clearInterval(timer)), 1000);
  }

  /** Achievements: name, progress and what the next step pays. just: the one just paid (redrawn in place). */
  feats(save: SaveData, list: FeatView[], onTake: (id: FeatId) => void, onBack: () => void, just?: FeatId): void {
    // The list itself says it all: no banners over it.
    this.root.parentElement?.querySelectorAll('.feat-toast').forEach((el) => el.remove());
    const card = (f: FeatView) => {
      const done = f.taken >= f.def.goals.length;
      const cups = f.def.goals.map((_, i) => `<i class="${i < f.taken ? 'on' : ''}"></i>`).join('');
      const pay = `<span><span class="coin-icon small"></span>${f.reward.coins}</span>${f.reward.plungers ? `<span>${icon('plunger')}${f.reward.plungers}</span>` : ''}`;
      return `<div class="card feat${f.ready ? ' ready' : ''}${done ? ' done' : ''}${f.def.id === just ? ' bought' : ''}">
        <div class="card-icon">${icon(f.def.icon)}</div>
        <div class="card-body">
          <div class="card-name">${t(`feat.${f.def.id}`)}</div>
          <div class="feat-what"><span>${t(`feat.${f.def.id}.what`)}</span><span class="feat-steps">${cups}</span></div>
          <div class="xp-track"><div class="xp-fill" style="width:${Math.min(100, (f.value / f.goal) * 100)}%"></div><b>${done ? f.value : `${Math.min(f.value, f.goal)}/${f.goal}`}</b></div>
        </div>
        ${done ? `<div class="feat-done">${icon('check')}</div>` : `<button class="buy-btn feat-pay" data-feat="${f.def.id}" ${f.ready ? '' : 'disabled'}>${pay}</button>`}
      </div>`;
    };
    const scroll = just ? (this.root.querySelector('.cards')?.scrollTop ?? 0) : 0;
    this.show(
      `<div class="panel shop feats${just ? ' no-anim' : ''}">
        <div class="shop-head"><div class="title">${t('feats.title')}</div><span class="chips">${coinChip(save.coins)}${plungerChip(save.plungers)}</span></div>
        <div class="cards">${list.map(card).join('')}</div>
        <div class="btn-row"><button class="mid-btn" data-act="back">${t('back')}</button></div>
      </div>`,
      { back: onBack },
    );
    this.root.querySelector('.cards')!.scrollTop = scroll;
    this.root.querySelectorAll<HTMLButtonElement>('[data-feat]').forEach((b) => b.addEventListener('click', () => onTake(b.dataset.feat as FeatId)));
  }

  /** Seven gifts: taken ones ticked, today's one jumps. */
  daily(d: DailyInfo): void {
    const cell = (g: DailyGift, i: number) => {
      const done = i < d.step;
      const now = i === d.step && d.ready;
      const what = g.skin
        ? `<span class="gift-pic">${icon('gift')}</span><b>${t('daily.skin')}</b>`
        : g.coins
          ? `<span class="gift-pic"><span class="coin-icon"></span></span><b>+${g.coins}</b>`
          : `<span class="gift-pic">${icon('plunger')}</span><b>+${g.plungers}</b>`;
      return `<div class="day${done ? ' done' : ''}${now ? ' now' : ''}${i === d.gifts.length - 1 ? ' last' : ''}"><small>${t('daily.day', { n: i + 1 })}</small>${what}${done ? `<span class="day-check">${icon('check')}</span>` : ''}</div>`;
    };
    this.show(
      `<div class="panel daily">
        <div class="title">${t('daily.title')}</div>
        <div class="days">${d.gifts.map(cell).join('')}</div>
        ${d.ready ? '' : `<div class="daily-wait">${icon('timer')} ${t('daily.tomorrow')}</div>`}
        <div class="btn-row">
          ${d.ready ? `<button class="big-btn" data-act="take">${t('daily.take')}</button>${d.ad ? `<button class="ad-btn" data-act="ad">${adLabel(`x${d.ad.mul}`)}</button>` : ''}` : `<button class="mid-btn" data-act="back">${t('back')}</button>`}
        </div>
      </div>`,
      { take: d.onTake, ad: () => d.ad?.onAd(), back: d.onBack },
    );
  }

  /** The chest on a black screen: tap it, see what was inside. pic: the hero in the new thing. */
  chest(kind: ChestKind, loot: Loot, pic: string, hooks: { onTap: () => void; onWear: () => void; onOk: () => void }): void {
    this.show(
      `<div class="chest-stage">
        <button class="chest-tap" data-act="tap" aria-label="${t('chest.open')}">${chestPic(kind)}</button>
        <div class="chest-hint">${t('chest.tap')}</div>
      </div>`,
      {
        tap: () => {
          const box = this.root.querySelector('.chest-tap');
          if (!box || box.classList.contains('opening')) return;
          box.classList.add('opening');
          hooks.onTap();
          window.setTimeout(() => {
            if (box.isConnected) this.loot(loot, pic, hooks);
          }, 650);
        },
      },
    );
  }

  /** What was inside, with confetti. */
  loot(loot: Loot, pic: string, hooks: { onWear: () => void; onOk: () => void }): void {
    const bits = Array.from({ length: 26 }, (_, i) => `<i style="--a:${(i * 137) % 360}deg;--r:${32 + ((i * 53) % 30)}vmin;--c:${['#ff5fd2', '#5fe0ff', '#ffe14d', '#7dff9b', '#ff8a1f'][i % 5]}"></i>`).join('');
    const gains = [loot.coins ? `<div class="gain-coins">+${loot.coins} <span class="coin-icon"></span></div>` : '', loot.plungers ? `<div class="gain-coins">+${loot.plungers} ${icon('plunger')}</div>` : ''].join('');
    this.show(
      `<div class="confetti">${bits}</div>
      <div class="panel evo loot">
        ${loot.skin ? `<div class="evo-title">${t('chest.new')}</div><div class="evo-name">${t(`skin.${loot.skin}`)}</div><img class="hero-pic" src="${pic}" alt="">` : ''}
        ${gains}
        <div class="btn-row">
          ${loot.skin ? `<button class="mid-btn" data-act="ok">${t('chest.ok')}</button><button class="big-btn" data-act="wear">${t('chest.wear')}</button>` : `<button class="big-btn" data-act="ok">${t('chest.ok')}</button>`}
        </div>
      </div>`,
      { ok: hooks.onOk, wear: hooks.onWear },
    );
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

function plungerChip(n: number): string {
  return `<span class="coin-chip plungers">${icon('plunger')} ${n}</span>`;
}

function clockText(seconds: number): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`;
}

/** A chest with a toilet lid. */
function chestPic(kind: ChestKind): string {
  const [box, dark, lid, trim] = kind === 'golden' ? ['#ffc21a', '#e08a00', '#ffe58a', '#ff5b6e'] : ['#c98a52', '#96602f', '#ffffff', '#4fb3ff'];
  return `<svg class="chest-pic" viewBox="0 0 120 110" aria-hidden="true" stroke="#1d1424" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <g class="chest-lid"><path d="M12 52C12 22 30 8 60 8s48 14 48 44z" fill="${lid}"/><path d="M30 42c2-12 10-20 24-21" fill="none" stroke="${box}" stroke-width="6"/></g>
    <rect x="10" y="50" width="100" height="52" rx="9" fill="${box}"/><path d="M12 84h96" stroke="${dark}" stroke-width="6"/><path d="M30 52v48M90 52v48" stroke="${dark}" stroke-width="6"/>
    <rect x="46" y="42" width="28" height="30" rx="8" fill="${trim}"/><circle cx="60" cy="55" r="4" fill="#1d1424" stroke="none"/><path d="M60 57v7" stroke-width="4"/>
  </svg>`;
}

function coinChip(n: number): string {
  return `<span class="coin-chip"><span class="coin-icon small"></span>${n}</span>`;
}
