import { Quality } from './Quality';
import { newElite } from '../config/elites';
import { bossId } from '../config/bosses';
import { createAds } from '../ads';
import type { AdService, RewardedPlacement } from '../ads/AdService';
import { RING } from '../arena/ring';
import { arenaFor, isNewArena } from '../config/arenas';
import { BALANCE } from '../config/balance';
import { AudioEngine } from '../audio/AudioEngine';
import { MuteState } from '../audio/MuteState';
import { Music } from '../audio/Music';
import { Sfx } from '../audio/Sfx';
import type { Fighter } from '../entities/fighter';
import { enemyName } from '../entities/enemies/nameGenerator';
import { FxText } from '../fx/FxText';
import { t, tRandom } from '../i18n';
import { getLevel, levelReward, newcomer } from '../levels/levels';
import type { PlatformSDK } from '../platform/PlatformSDK';
import type { SaveData } from '../platform/save';
import { addXp, levelXp, skillsOpenedAt, stageForLevel, stageHas, xpToNext } from '../entities/player/stages';
import { slotOf, type Outfit, type SkinId, type TrailId } from '../config/skins';
import { canOpenGolden, chestWait, openChest, plungersFor, toggleSkin, type ChestKind, type Loot } from '../progression/chests';
import { claimDaily, dailyGifts, dailyReady, dayNumber } from '../progression/daily';
import { FEATS, type FeatId } from '../config/feats';
import { anyFeatReady, bestFeat, countFeat, featList, featSteps, takeFeat } from '../progression/feats';
import { computePlayerStats, isMaxed, statCost, type StatId } from '../progression/stats';
import { GameRenderer } from '../render/Renderer';
import { Hud } from '../ui/Hud';
import { trailPic } from '../ui/trailPic';
import { Screens, type SoundToggle } from '../ui/Screens';
import { EventBus } from './EventBus';
import type { GameEvents } from './events';
import { Input } from './Input';
import { NO_INPUT, World, type SimInput } from './World';

const STEP = 1 / 60;
/** Background of the panels (style.css), for pictures of the hero on them. */
const PANEL = 0xfff7e6;
type Phase = 'menu' | 'playing' | 'paused' | 'over' | 'offer' | 'shop';

export class Game {
  private bus = new EventBus<GameEvents>();
  private world!: World;
  private readonly renderer: GameRenderer;
  private readonly input: Input;
  private readonly audio = new AudioEngine();
  private readonly sfx = new Sfx(this.audio);
  private readonly music = new Music(this.audio);
  private readonly mute = new MuteState((m) => this.audio.setMuted(m));
  private readonly hud: Hud;
  private readonly screens: Screens;
  private readonly fx: FxText;
  private readonly ads: AdService;
  private adOpen = false;
  private revives = 0;
  /** When the last "open the chest now" ad was watched. */
  private chestAdAt = 0;
  /** The daily gift has been put in front of the player once; after that only the button. */
  private dailyShown = false;
  /** Achievement steps reached so far: a new one is announced. */
  private readonly featsSeen = new Map<FeatId, number>();
  private phase: Phase = 'menu';
  private acc = 0;
  private last = performance.now();
  private hitstop = 0;
  private readonly night: HTMLElement;
  private nightPx = 0;

  constructor(
    private readonly platform: PlatformSDK,
    private readonly save: SaveData,
  ) {
    const $ = (id: string) => document.getElementById(id)!;
    this.renderer = new GameRenderer($('game') as HTMLCanvasElement, $('labels'));
    this.input = new Input($('game') as HTMLCanvasElement, $('touch'));
    this.hud = new Hud($('hud'), () => {
      if (this.phase === 'playing') this.pause();
    });
    this.screens = new Screens($('screens'));
    this.fx = new FxText($('fx'));
    this.night = $('night');
    this.ads = createAds($('app'), platform, {
      onStart: () => this.setAdOpen(true),
      onEnd: () => this.setAdOpen(false),
    });

    this.checkFeats(false);
    this.renderer.setOutfit(save.outfit);
    this.mute.set('user', save.muted);
    platform.onAudio((on) => this.mute.set('platform', !on));
    platform.onPause((on) => {
      this.mute.set('platformPause', on);
      if (on && this.phase === 'playing') this.pause();
    });

    // Browsers allow sound only after a gesture. From then on the music never stops, except for boss songs.
    const wake = () => this.audio.init();
    for (const e of ['pointerup', 'keydown', 'touchend']) window.addEventListener(e, wake);
    this.music.play();
    $('screens').addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('button')) this.sfx.click();
    });

    this.newWorld();
    this.showMenu();

    window.addEventListener('keydown', (e) => {
      if (!this.adOpen && ((e.code === 'Escape' && platform.escPauses) || e.code === 'KeyP')) {
        if (this.phase === 'playing') this.pause();
        else if (this.phase === 'paused') this.resume();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.phase === 'playing') this.pause();
    });
    window.addEventListener('blur', () => {
      if (this.phase === 'playing') this.pause();
    });

    if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = this;
    requestAnimationFrame((n) => this.frame(n));
  }

  private showMenu(): void {
    this.music.play();
    this.newWorld();
    // Not before the first level is won: a newcomer should see the game, not a calendar.
    if (!this.dailyShown && this.save.maxLevel > 1 && this.dailyReady()) return this.showDaily();
    this.setPhase('menu');
    this.screens.menu(
      this.save,
      this.heroPic(PANEL),
      () => this.start(),
      () => this.showShop(() => this.showMenu()),
      { ready: chestWait(this.save, Date.now()) === 0 || canOpenGolden(this.save), onOpen: () => this.showWardrobe() },
      { ready: this.dailyReady(), onOpen: () => this.showDaily() },
      { ready: anyFeatReady(this.save), onOpen: () => this.showFeats() },
      this.canHeroUp() ? { onAd: () => void this.heroUp() } : null,
      this.soundToggle(),
    );
  }

  // ---------- achievements ----------

  /** Announces the steps reached since the last look. */
  private checkFeats(announce = true): void {
    for (const def of FEATS) {
      const n = featSteps(this.save, def);
      if (n <= (this.featsSeen.get(def.id) ?? 0)) continue;
      this.featsSeen.set(def.id, n);
      if (!announce) continue;
      this.screens.featToast(def.id, def.icon);
      this.sfx.upgrade();
    }
  }

  /** Counts what the player does in a fight. Kept with the save, written when the level ends. */
  private bindFeats(): void {
    const b = this.bus;
    const add = (id: Parameters<typeof countFeat>[1]) => {
      countFeat(this.save, id);
      this.checkFeats();
    };
    const elite = (f: Fighter) => {
      if (f.elite || f.elitePaid) add('elite');
    };
    b.on('flush', ({ fighter, combo }) => {
      bestFeat(this.save, 'combo', combo);
      add('flush');
      elite(fighter);
    });
    b.on('knockout', ({ fighter }) => {
      // Into a plugged bowl: neither the floor nor a flush.
      if (fighter.fallSide === 'out') add('floor');
      elite(fighter);
    });
    b.on('twinFlush', () => add('flush'));
    b.on('bossFlush', () => {
      add('flush');
      add('boss');
    });
    b.on('planeGone', ({ hit }) => {
      if (hit) add('plane');
    });
    b.on('slip', ({ fighter }) => {
      if (fighter !== this.world.player) add('slip');
    });
    b.on('ult', () => add('ult'));
    b.on('playerFell', ({ side }) => {
      if (side === 'in') add('self');
    });
  }

  private showFeats(just?: FeatId): void {
    this.setPhase('shop');
    this.screens.feats(
      this.save,
      featList(this.save),
      (id) => {
        if (!takeFeat(this.save, id)) return;
        this.store();
        this.audio.init();
        this.sfx.upgrade();
        this.showFeats(id);
      },
      () => this.showMenu(),
      just,
    );
  }

  // ---------- daily gift ----------

  private dailyReady(): boolean {
    return dailyReady(this.save, dayNumber(Date.now()));
  }

  private showDaily(): void {
    this.dailyShown = true;
    this.setPhase('shop');
    const gifts = dailyGifts(this.save);
    const mul = this.ads.config.dailyMul;
    this.screens.daily({
      gifts,
      step: this.save.dailyStep,
      ready: this.dailyReady(),
      onTake: () => this.takeDaily(1),
      ad:
        this.ads.available && !gifts[this.save.dailyStep].skin
          ? {
              mul,
              onAd: async () => {
                if (await this.watchAd('daily')) this.takeDaily(mul);
              },
            }
          : null,
      onBack: () => this.showMenu(),
    });
  }

  private takeDaily(mul: number): void {
    const loot = claimDaily(this.save, dayNumber(Date.now()), mul);
    if (!loot) return this.showMenu();
    this.store();
    this.checkFeats(false);
    this.audio.init();
    this.sfx.chestOpen();
    this.screens.loot(loot, this.lootPic(loot), {
      onWear: () => {
        if (loot.skin) this.wear(loot.skin);
        this.showMenu();
      },
      onOk: () => this.showMenu(),
    });
  }

  // ---------- chests and skins ----------

  /** The hero in what they have just got. */
  private lootPic({ skin }: Loot): string {
    if (!skin) return '';
    return slotOf(skin) === 'trail' ? trailPic(skin as TrailId) : this.heroPic(PANEL, { ...this.save.outfit, [slotOf(skin)]: skin });
  }

  /** The hero as they look now, for the menus. */
  private heroPic(back: number, outfit: Outfit = this.save.outfit): string {
    return this.renderer.portraits.take(stageForLevel(this.save.heroLevel).model, outfit, back);
  }

  private showWardrobe(): void {
    this.setPhase('shop');
    const wait = () => chestWait(this.save, Date.now());
    this.screens.wardrobe({
      save: this.save,
      wait,
      canAd: () => this.ads.available && Date.now() - this.chestAdAt >= this.ads.config.chestCooldown * 1000,
      hero: () => this.heroPic(PANEL),
      // Trails are not on the hero: shown by their icons. Everything else on a plain piece of paper.
      thumb: (id) => (slotOf(id) === 'trail' ? trailPic(id as TrailId) : this.renderer.portraits.take('piece', { [slotOf(id)]: id }, 0xffffff, true)),
      onOpen: (kind) => {
        if (kind === 'golden' || wait() === 0) this.openChest(kind);
      },
      onAd: async () => {
        if (!(await this.watchAd('chest'))) return;
        this.chestAdAt = Date.now();
        this.openChest('plain');
      },
      onWear: (id) => {
        this.wear(id);
        this.showWardrobe();
      },
      onBack: () => this.showMenu(),
    });
  }

  private wear(id: SkinId): void {
    if (!toggleSkin(this.save, id)) return;
    this.renderer.setOutfit(this.save.outfit);
    this.store();
    this.audio.init();
    this.sfx.pop();
  }

  private openChest(kind: ChestKind): void {
    const loot = openChest(this.save, kind, Date.now());
    if (!loot) return;
    // Saved before the show: closing the game now loses nothing.
    this.store();
    this.checkFeats(false);
    this.audio.init();
    this.sfx.chestShake();
    const { skin } = loot;
    this.screens.chest(kind, loot, this.lootPic(loot), {
      onTap: () => this.sfx.chestOpen(),
      onWear: () => {
        if (skin) this.wear(skin);
        this.showWardrobe();
      },
      onOk: () => this.showWardrobe(),
    });
  }

  private store(): void {
    this.platform.save(JSON.stringify(this.save));
  }

  private soundToggle(): SoundToggle {
    return {
      on: () => !this.save.muted,
      toggle: () => {
        this.save.muted = !this.save.muted;
        this.mute.set('user', this.save.muted);
        this.store();
      },
    };
  }

  // ---------- ads ----------

  /** The game stands still and silent while an ad is on. */
  private setAdOpen(on: boolean): void {
    this.adOpen = on;
    this.mute.set('ad', on);
    this.screens.setInert(on);
  }

  /** Plays a rewarded ad; true only if the reward is earned. Otherwise says why not. */
  private async watchAd(placement: RewardedPlacement): Promise<boolean> {
    const r = await this.ads.rewarded(placement);
    if (r !== 'rewarded') this.screens.toast(t(r === 'skipped' ? 'ad.skipped' : 'ad.failed'));
    return r === 'rewarded';
  }

  private canHeroUp(): boolean {
    const since = (Date.now() - this.save.heroUpAt) / 1000;
    // A clock set back (since < 0) must not lock the button for long.
    const rested = since < 0 || since >= this.ads.config.heroUpCooldown;
    return this.ads.available && rested && this.save.heroLevel < BALANCE.xp.maxLevel;
  }

  private async heroUp(): Promise<void> {
    if (!(await this.watchAd('heroUp'))) return;
    const before = stageForLevel(this.save.heroLevel).n;
    this.save.heroLevel++;
    this.save.heroUpAt = Date.now();
    this.store();
    const stage = stageForLevel(this.save.heroLevel).n;
    this.audio.init();
    if (stage > before) {
      this.sfx.fanfare();
      this.screens.evolution(stage, this.heroPic(PANEL), skillsOpenedAt(stage), () => this.showMenu());
    } else {
      this.sfx.upgrade();
      this.showMenu();
    }
  }

  private canFreeUp(id: StatId): boolean {
    return this.ads.available && !isMaxed(this.save.stats[id]) && (this.save.adUps[id] ?? 0) < this.ads.config.upsPerStat;
  }

  private async freeUp(id: StatId): Promise<boolean> {
    if (!(await this.watchAd('statUp'))) return false;
    this.save.stats[id]++;
    this.save.adUps[id] = (this.save.adUps[id] ?? 0) + 1;
    this.store();
    this.audio.init();
    this.sfx.upgrade();
    return true;
  }

  /** Out of lives: offer to come back for an ad before the level counts as lost. */
  private onLose(): void {
    if (!this.ads.available || !this.world.canRevive || this.revives >= this.ads.config.revivesPerLevel) {
      this.finish(false);
      return;
    }
    this.setPhase('offer');
    this.screens.revive(
      async () => {
        if (!(await this.watchAd('revive'))) return;
        this.revives++;
        this.world.revive();
        this.resume();
        // The player may have switched away during the ad.
        if (document.hidden) this.pause();
      },
      () => {
        this.screens.hide();
        this.finish(false);
      },
    );
  }

  /** Between levels and on the way to the menu: maybe an interstitial, then go on. */
  private async nextLevel(): Promise<void> {
    await this.ads.interstitial('nextLevel');
    this.start();
  }

  private showShop(onBack: () => void): void {
    this.setPhase('shop');
    this.screens.shop(this.save, (id) => this.buy(id), () => this.start(), onBack, {
      canUse: (id) => this.canFreeUp(id),
      onAd: (id) => this.freeUp(id),
    });
  }

  private buy(id: StatId): boolean {
    const lvl = this.save.stats[id];
    const cost = statCost(lvl);
    if (isMaxed(lvl) || this.save.coins < cost) return false;
    this.save.coins -= cost;
    this.save.stats[id] = lvl + 1;
    this.store();
    this.audio.init();
    this.sfx.upgrade();
    return true;
  }

  private start(): void {
    this.audio.init();
    this.newWorld();
    // Boss fights have their own song (synth, timed to the boss's attacks).
    if (this.world.level.boss) this.music.stop();
    else this.music.play();
    this.hud.bank = this.save.coins;
    this.screens.hide();
    this.fx.clear();
    this.setPhase('playing');
    const { boss, type, id } = this.world.level;
    this.platform.levelEvent('level_started', id);
    if (boss) this.fx.banner(this.bossName(), 'boss');
    else if (isNewArena(id)) this.fx.banner(t(`arena.${arenaFor(id).id}`), 'event');
    else this.fx.banner(type ? t(`type.${type}`) : t('intro', { n: id }), 'intro');
  }

  private bossName(): string {
    const v = this.world.level.boss ?? 1;
    const id = bossId(v);
    return t(id > 1 ? `boss.name${id}` : 'boss.name');
  }

  /** Night level: a dark sheet with a round hole that follows the hero. The disco lights it up. */
  private updateNight(): void {
    const w = this.world;
    const on = w.level.type === 'night' && this.phase !== 'menu' && this.phase !== 'shop';
    const el = this.night;
    el.style.opacity = !on ? '0' : w.event?.kind === 'dance' ? '0.35' : '1';
    if (!on) return;
    const p = w.player;
    const s = this.renderer.worldToScreen(p.x, p.y + 0.8, p.z);
    el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`;
    const N = BALANCE.levelTypes.night;
    const px = Math.round(this.renderer.pxPerUnit());
    if (px === this.nightPx) return;
    this.nightPx = px;
    el.style.setProperty('--clear', `${px * N.clear}px`);
    el.style.setProperty('--dark', `${px * N.dark}px`);
  }

  private pause(): void {
    this.setPhase('paused');
    this.mute.set('pause', true);
    this.screens.pause(
      () => this.resume(),
      async () => {
        // Leaving keeps what was earned so far (coins and XP).
        this.save.coins += this.world.coins;
        this.gainXp(levelXp(this.world.knockouts, this.world.flushes, false, this.world.level.id));
        this.store();
        // The menu first: the level is over before the ad, so nothing can resume it.
        this.showMenu();
        await this.ads.interstitial('toMenu');
        this.mute.set('pause', false);
      },
      this.soundToggle(),
    );
  }

  private resume(): void {
    this.screens.hide();
    this.mute.set('pause', false);
    this.setPhase('playing');
    this.last = performance.now();
  }

  private setPhase(p: Phase): void {
    this.phase = p;
    this.hud.setVisible(p === 'playing' || p === 'paused');
    this.input.setEnabled(p === 'playing');
  }

  private readonly quality = new Quality();

  private newWorld(): void {
    this.bus.clear();
    this.revives = 0;
    const stage = stageForLevel(this.save.heroLevel).n;
    this.world = new World(getLevel(this.save.level), this.bus, { nameFor: enemyName, player: computePlayerStats(this.save.stats), stage });
    this.input.setSkills(stageHas(stage, 'dash'), stageHas(stage, 'plane'));
    this.renderer.setArena(arenaFor(this.save.level));
    this.bindEvents();
    this.bindFeats();
    this.quality.restart();
    this.acc = 0;
  }

  private frame(now: number): void {
    const real = (now - this.last) / 1000;
    const dt = Math.min(0.1, real);
    this.last = now;
    if (this.phase === 'playing' && !this.adOpen && this.quality.frame(real)) this.renderer.setQuality(this.quality.scale);

    if (!this.adOpen && (this.phase === 'playing' || this.phase === 'over')) {
      if (this.hitstop > 0) {
        this.hitstop -= dt;
      } else {
        this.acc += dt;
        // Read only when a step will run: reading consumes one-shot presses, and on fast (120+ Hz) screens
        // many frames have no step, which would swallow them.
        let input: SimInput = this.phase === 'playing' && this.acc >= STEP ? this.readInput() : NO_INPUT;
        while (this.acc >= STEP) {
          this.world.step(STEP, input);
          input = { ...input, attack: false, dash: false, ability: false, ult: false };
          this.acc -= STEP;
        }
      }
    }

    this.renderer.sync(this.world, this.acc / STEP, this.phase === 'paused' ? 0 : dt);
    this.updateNight();
    this.hud.update(this.world);
    this.renderer.render();
    requestAnimationFrame((n) => this.frame(n));
  }

  private readInput(): SimInput {
    const i = this.input.read();
    const { right, fwd, angle } = this.renderer.groundBasis();
    return {
      mx: right.x * i.x + fwd.x * i.y,
      mz: right.z * i.x + fwd.z * i.y,
      attack: i.attack,
      dash: i.dash,
      ability: i.ability,
      ult: i.ult,
      basisAngle: angle,
    };
  }

  private popAt(text: string, x: number, y: number, z: number, cls = ''): void {
    const p = this.renderer.worldToScreen(x, y, z);
    this.fx.pop(text, p.x, p.y, cls);
  }

  private bindEvents(): void {
    const b = this.bus;
    const r = this.renderer;
    const parts = r.particles;

    b.on('swing', ({ fighter, ram, whip }) => {
      this.sfx.swing();
      if (whip) {
        this.sfx.dash();
        r.whipLash(fighter, BALANCE.whip.extraRange + BALANCE.punch.range);
        r.addShake(0.12);
      } else if (fighter.kind === 'player') r.swoosh(fighter, fighter.combo === 2);
      if (ram) this.popAt(t('fx.ram'), fighter.x, fighter.y + 2.1, fighter.z, 'strong');
    });
    b.on('hit', ({ attacker, target, strength, crit }) => {
      this.sfx.slap();
      const shove = attacker?.kind === 'player' && attacker.combo === 2;
      if (shove) {
        this.sfx.shove();
        r.addPunch(0.06);
        r.addShake(0.2);
        this.hitstop = Math.max(this.hitstop, 0.09);
        parts.burst(target.x, target.y + 0.5, target.z, 10, 0xffffff, { speed: 5, up: 1.5, size: 0.1, life: 0.35 });
      }
      if (strength > 9) r.addPunch(0.04);
      if (crit) {
        this.sfx.crit();
        this.popAt(t('fx.crit'), target.x, target.y + 1.9, target.z, 'crit');
        this.hitstop = 0.1;
      }
      if (target.kind === 'player') this.sfx.squeak();
      if (target.kind === 'duckling') this.sfx.quack();
      r.squash(target.id);
      parts.burst(target.x, target.y + 0.6, target.z, 8, target.kind === 'player' ? 0xffffff : 0xffe066, { speed: 3 + strength * 0.3, size: 0.07 });
      this.popAt(tRandom('fx.slap'), target.x, target.y + 1.2, target.z, strength > 8 ? 'strong' : '');
      r.addShake(0.12 + strength * 0.03);
      if (strength > 7) this.hitstop = Math.max(this.hitstop, 0.07);
    });
    b.on('throw', ({ fighter: f }) => {
      this.sfx.paperThrow();
      this.popAt(t('fx.plane'), f.x, f.y + 1.6, f.z, 'slip');
      parts.burst(f.x, f.y + 0.7, f.z, 5, 0xffffff, { speed: 1.5, up: 1, size: 0.06, life: 0.3 });
    });
    b.on('planeGone', ({ plane, hit }) => {
      this.sfx.crumple();
      parts.burst(plane.x, plane.y, plane.z, hit ? 10 : 5, 0xfbf8ef, { speed: hit ? 3 : 1.5, up: 1.5, size: 0.07, life: 0.4 });
    });
    b.on('dash', ({ fighter: f }) => {
      this.sfx.dash();
      parts.burst(f.x, f.y + 0.2, f.z, 6, 0xffffff, { speed: 2, up: 1, size: 0.06, life: 0.4 });
    });
    let fresh = newcomer(this.world.level.id);
    let twist = newElite(this.world.level.id);
    b.on('spawn', ({ fighter: f }) => {
      this.sfx.pop();
      if (f.kind === fresh) {
        // First time on stage: say its name out loud.
        fresh = undefined;
        this.sfx.event();
        this.fx.banner(t(`debut.${f.kind}`), 'event');
      }
      if (f.elite && f.elite === twist) {
        twist = undefined;
        this.sfx.event();
        this.fx.banner(t(`elite.${f.elite}`), 'event');
      }
      if (f.y <= RING.waterY + 0.5) parts.burst(f.x, RING.waterY + 0.1, f.z, 14, r.splashColor, { speed: 2.5, up: 5, size: 0.1 });
    });
    b.on('stomp', ({ fighter: f }) => {
      this.sfx.thud();
      parts.burst(f.x, f.y + 0.1, f.z, 16, 0xffffff, { speed: 4, up: 2, size: 0.1, life: 0.5 });
      r.addShake(0.15 + f.scale * 0.05);
    });
    b.on('lunge', ({ fighter: f }) => {
      this.sfx.dash();
      this.popAt(tRandom('fx.lunge'), f.x, f.y + 1.3, f.z, 'panic');
    });
    b.on('spring', ({ fighter: f }) => {
      this.sfx.boing();
      this.popAt(tRandom('fx.boing'), f.x, f.y + 1.2, f.z, 'slip');
    });
    b.on('bossAppear', ({ fighter: f }) => {
      this.sfx.splash();
      this.sfx.bossHonk();
      r.addShake(0.4);
      parts.burst(0, RING.waterY + 0.2, 0, 40, r.splashColor, { speed: 5, up: 10, size: 0.14, life: 1 });
      this.fx.banner(this.bossName(), 'boss');
      void f;
    });
    b.on('bossBeat', ({ beat }) => {
      this.sfx.bossBeat(beat);
      if (beat % 4 === 0) r.addPunch(0.015);
    });
    b.on('bossWindup', ({ fighter: f }) => {
      this.sfx.bossHonk();
      this.popAt(t('fx.bossHonk'), f.x, f.y + 3, f.z, 'crit');
    });
    b.on('bossWobble', ({ fighter: f }) => {
      this.sfx.crit();
      this.sfx.boing();
      r.addShake(0.3);
      this.hitstop = 0.15;
      parts.burst(f.x, f.y + 2.4, f.z, 20, 0xffe14d, { speed: 4, up: 3, size: 0.12, life: 0.7 });
      this.fx.banner(t('fx.bossWobble'), 'event');
    });
    b.on('bossBack', ({ fighter: f }) => {
      this.popAt(t('fx.bossBack'), f.x, f.y + 2, f.z, 'panic');
    });
    b.on('bossFlush', ({ fighter: f, coins }) => {
      this.sfx.flush(5);
      this.sfx.fanfare();
      r.toilet.flush(3);
      r.addShake(0.8);
      r.addPunch(0.2);
      this.hitstop = 0.2;
      for (const c of [0xff0090, 0x00e5ff, 0xffe600, 0x2bff4a, 0xff5a00, 0x8c1aff]) {
        parts.burst(f.x, RING.waterY + 0.3, f.z, 30, c, { speed: 5, up: 14, size: 0.13, life: 1.8 });
      }
      this.fx.banner(t('fx.greatFlush'), 'flush c4 great');
      this.popAt(`+${coins}`, f.x, RING.waterY + 2, f.z, 'coins');
      this.hud.bumpCoins();
    });
    b.on('ultReady', () => {
      this.sfx.ultReady();
      const p = this.world.player;
      this.popAt(t('btn.ult'), p.x, p.y + 2, p.z, 'strong');
    });
    b.on('ult', () => {
      this.sfx.ult();
      this.sfx.flush(4);
      r.toilet.flush(3);
      r.addShake(0.5);
      r.addPunch(0.15);
      this.hitstop = 0.12;
      this.fx.banner(t('fx.ult'), 'flush great');
    });
    b.on('twinFlush', ({ fighter: f, left, coins }) => {
      this.sfx.flush(3);
      r.toilet.flush(2);
      r.addShake(0.5);
      parts.burst(f.x, RING.waterY + 0.3, f.z, 40, r.splashColor, { speed: 5, up: 12, size: 0.13, life: 1.2 });
      this.fx.banner(t('fx.twinFlush'), 'event');
      this.popAt(`+${coins}`, f.x, RING.waterY + 2, f.z, 'coins');
      this.popAt(t('fx.twinAngry'), left.x, left.y + 3, left.z, 'panic');
      this.hud.bumpCoins();
    });
    b.on('bossStage', ({ fighter: f }) => {
      this.sfx.stage();
      this.sfx.boom();
      r.addShake(0.6);
      r.addPunch(0.12);
      this.hitstop = 0.15;
      for (const c of [0xffd23f, 0xff2f4d, 0xffffff]) parts.burst(f.x, f.y + 1.5, f.z, 24, c, { speed: 8, up: 6, size: 0.16, life: 0.8 });
      this.fx.banner(t('fx.bossStage'), 'boss');
    });
    b.on('bossTrick', ({ fighter: f, trick }) => {
      if (trick === 'aria') this.sfx.aria();
      else if (trick === 'air') this.sfx.rocket();
      if (trick === 'aria' || trick === 'air' || trick === 'babies') this.popAt(t(`fx.${trick}`), f.x, f.y + 3.2, f.z, 'crit');
    });
    b.on('hatch', ({ fighter: f }) => {
      this.sfx.baby();
      parts.burst(f.x, f.y, f.z, 10, r.splashColor, { speed: 2.5, up: 4, size: 0.1, life: 0.5 });
    });
    b.on('bossSlam', ({ fighter: f }) => {
      this.sfx.slam();
      r.addShake(0.6);
      r.squash(f.id);
      parts.burst(f.x, f.y + 0.15, f.z, 26, 0xffffff, { speed: 8, up: 2, size: 0.17, life: 0.45 });
      this.popAt(t('fx.slam'), f.x, f.y + 2.5, f.z, 'strong');
    });
    b.on('bossHaunt', ({ fighter: f, x, y, z }) => {
      this.sfx.poof();
      for (const p of [{ x, y, z }, f]) parts.burst(p.x, p.y + 1, p.z, 16, 0xc9b8ff, { speed: 2.5, up: 2, size: 0.16, life: 0.5, grav: -1 });
    });
    b.on('bossBoo', ({ fighter: f }) => {
      this.sfx.boo();
      r.addShake(0.35);
      this.popAt(t('fx.boo'), f.x, f.y + 3, f.z, 'strong');
    });
    b.on('climbBack', ({ fighter: f }) => this.popAt(t('fx.climbBack'), f.x, f.y + 1, f.z, 'panic'));
    b.on('bossBlocked', ({ fighter: f }) => {
      this.sfx.clank();
      this.popAt(t('fx.blocked'), f.x, f.y + 3, f.z, 'slip');
    });
    b.on('soundWave', ({ x, y, z }) => {
      this.sfx.soundWave();
      r.addShake(0.15);
      parts.burst(x, y + 0.6, z, 12, 0xff5fd2, { speed: 6, up: 1, size: 0.1, life: 0.35 });
    });
    b.on('speakerBroken', ({ fighter: f, left }) => {
      this.sfx.crash();
      r.addShake(0.3);
      for (const c of [0x6a3fd6, 0xffe14d, 0x1d1424]) parts.burst(f.x, f.y + 0.8, f.z, 10, c, { speed: 5, up: 5, size: 0.14, life: 0.7 });
      if (left === 0 && this.world.ultT <= 0 && !this.world.boss?.flushed) this.fx.banner(t('fx.bossOpen'), 'event');
    });
    b.on('spit', ({ spit }) => {
      if (spit.kind === 'toast') this.sfx.toast();
      else if (spit.kind === 'rocket') this.sfx.rocket();
      else this.sfx.spit();
    });
    b.on('suck', ({ fighter: f }) => {
      this.sfx.suck();
      this.popAt(tRandom('fx.suck'), f.x, f.y + 1.6, f.z, 'slip');
    });
    b.on('jelly', ({ fighter: f }) => {
      this.sfx.jelly();
      this.popAt(tRandom('fx.jelly'), f.x, f.y + 1.6, f.z, 'slip');
      parts.burst(f.x, f.y + 0.6, f.z, 8, 0x5fe08a, { speed: 3, up: 3, size: 0.08, life: 0.45 });
    });
    b.on('teleport', ({ fighter: f, x, y, z }) => {
      this.sfx.poof();
      parts.burst(x, y + 0.6, z, 14, 0xff4d3a, { speed: 2.5, up: 2, size: 0.12, life: 0.45, grav: 2 });
      parts.burst(f.x, f.y + 0.6, f.z, 12, 0x4a4358, { speed: 2.5, up: 2, size: 0.13, life: 0.45, grav: 0 });
      this.popAt(tRandom('fx.ninja'), f.x, f.y + 1.7, f.z, 'panic');
    });
    b.on('prick', ({ fighter: f }) => {
      this.sfx.prick();
      this.popAt(tRandom('fx.hug'), f.x, f.y + 1.8, f.z, 'slip');
    });
    b.on('blastCharge', () => this.sfx.countdown());
    b.on('blast', ({ fighter: f }) => {
      this.sfx.boom();
      r.addShake(0.35);
      r.addPunch(0.05);
      for (const c of [0xff7a1a, 0xffd23f, 0xffffff]) parts.burst(f.x, f.y + 0.5, f.z, 16, c, { speed: 8, up: 3, size: 0.15, life: 0.45, grav: 4 });
      this.popAt(t('fx.ding'), f.x, f.y + 1.8, f.z, 'crit');
    });
    b.on('split', ({ fighter: f }) => {
      this.sfx.splat();
      r.addShake(0.25);
      parts.burst(f.x, f.y + 0.7, f.z, 22, 0xff4d5e, { speed: 4, up: 5, size: 0.12, life: 0.7 });
      parts.burst(f.x, f.y + 0.7, f.z, 8, 0x1d1424, { speed: 4, up: 5, size: 0.05, life: 0.7 });
      this.popAt(t('fx.split'), f.x, f.y + 1.8, f.z, 'strong');
    });
    b.on('foil', ({ fighter: f, left }) => {
      r.squash(f.id);
      if (left > 0) {
        this.sfx.foil();
        this.popAt(tRandom('fx.foil'), f.x, f.y + 1.6, f.z, 'slip');
        parts.burst(f.x, f.y + 0.7, f.z, 7, 0xdfe8f2, { speed: 3, up: 2.5, size: 0.08, life: 0.4 });
        return;
      }
      this.sfx.foilTear();
      r.addShake(0.2);
      for (const c of [0xffffff, 0xb4c3d3]) parts.burst(f.x, f.y + 0.7, f.z, 14, c, { speed: 5, up: 4, size: 0.13, life: 0.6 });
      this.popAt(t('fx.foilTear'), f.x, f.y + 1.8, f.z, 'strong');
    });
    b.on('ghost', ({ fighter: f, faded }) => {
      if (faded) this.sfx.ghost();
      parts.burst(f.x, f.y + 0.7, f.z, 6, 0xbfe8ff, { speed: 1.5, up: 1.5, size: 0.11, life: 0.4, grav: -1 });
    });
    b.on('fuse', ({ fighter: f }) => {
      this.sfx.fuse();
      this.popAt(tRandom('fx.fuse'), f.x, f.y + 1.8, f.z, 'panic');
    });
    b.on('eliteBlast', ({ fighter: f }) => {
      this.sfx.boom();
      r.addShake(0.35);
      r.addPunch(0.05);
      for (const c of [0xff7a1a, 0xffd23f, 0xffffff]) parts.burst(f.x, f.y + 0.5, f.z, 16, c, { speed: 7, up: 4, size: 0.15, life: 0.45, grav: 4 });
      this.popAt(t('fx.slam'), f.x, f.y + 1.8, f.z, 'crit');
    });
    b.on('double', ({ fighter: f }) => {
      this.sfx.pop();
      this.sfx.boing();
      this.popAt(t('fx.double'), f.x, f.y + 2, f.z, 'panic');
    });
    b.on('hug', ({ fighter: f }) => {
      this.sfx.kiss();
      this.popAt(tRandom('fx.love'), f.x, f.y + 1.9, f.z, 'slip');
    });
    b.on('bossLaser', ({ firing }) => {
      if (!firing) {
        this.sfx.laserCharge();
        return;
      }
      this.sfx.laserFire();
      r.addShake(0.3);
    });
    b.on('spitLand', ({ x, y, z, kind }) => {
      if (kind === 'rocket') {
        this.sfx.boom();
        r.addShake(0.25);
        for (const c of [0xff7a1a, 0xffd23f, 0xffffff]) parts.burst(x, y + 0.3, z, 9, c, { speed: 5, up: 3, size: 0.15, life: 0.4 });
        return;
      }
      if (kind === 'toast') {
        this.sfx.crunch();
        parts.burst(x, y + 0.1, z, 12, 0xd9964a, { speed: 3.5, up: 4, size: 0.08, life: 0.5 });
        return;
      }
      this.sfx.splash();
      parts.burst(x, y + 0.1, z, 18, r.splashColor, { speed: 4, up: 5, size: 0.11, life: 0.6 });
    });
    b.on('shield', ({ fighter: f, up }) => {
      if (up) {
        this.sfx.pop();
        return;
      }
      this.sfx.boing();
      this.popAt(t('fx.shield'), f.x, f.y + 1.5, f.z, 'slip');
      parts.burst(f.x, f.y + 0.6, f.z, 16, 0xff9ad5, { speed: 4, up: 2, size: 0.1, life: 0.45 });
    });
    b.on('poke', ({ fighter: f }) => {
      this.popAt(tRandom('fx.poke'), f.x, f.y + 1.4, f.z, 'slip');
    });
    b.on('plugged', ({ fighter: f, on }) => {
      if (on && f) {
        this.sfx.thud();
        this.sfx.plop();
        r.addShake(0.25);
        parts.burst(f.x, RING.waterY + 0.1, f.z, 16, 0x3a3f55, { speed: 3, up: 6, size: 0.12, life: 0.7 });
      }
      this.fx.banner(t(on ? 'fx.plugged' : 'fx.unplugged'), on ? 'plugged' : 'event');
    });
    b.on('arenaEvent', ({ kind }) => {
      this.sfx.event();
      this.fx.banner(t(`event.${kind}`), 'event');
      r.addPunch(0.05);
      if (kind === 'autoFlush') {
        r.toilet.flush(2.5);
        this.sfx.flush(1);
      }
    });
    b.on('duckLand', ({ x, y, z }) => {
      this.sfx.quack();
      this.sfx.thud();
      parts.burst(x, y + 0.2, z, 14, 0xffe14d, { speed: 4, up: 4, size: 0.11, life: 0.6 });
      parts.burst(x, y + 0.1, z, 8, 0xffffff, { speed: 3, up: 2, size: 0.08, life: 0.4 });
      r.addShake(0.12);
    });
    b.on('landed', ({ fighter: f }) => {
      parts.burst(f.x, f.y + 0.05, f.z, 6, 0xdde6f0, { speed: 2, up: 1.5, size: 0.06, life: 0.35 });
    });
    b.on('fell', ({ fighter: f, side }) => {
      if (side === 'out') this.sfx.whistle();
      if (f.kind !== 'player' && f.kind !== 'duckling' && side === 'out') this.popAt(t('fx.knockout'), f.x, f.y + 1, f.z, 'ko');
    });
    b.on('knockout', ({ fighter: f, coins }) => {
      this.popAt(`+${coins}`, f.x, f.y + 0.3, f.z, 'coins');
      this.hud.bumpCoins();
    });
    b.on('splash', ({ x, z }) => {
      this.sfx.splash();
      parts.burst(x, RING.waterY + 0.1, z, 26, r.splashColor, { speed: 4, up: 7, size: 0.12, life: 0.8 });
      parts.burst(x, RING.waterY + 0.1, z, 10, 0xffffff, { speed: 3, up: 8, size: 0.08, life: 0.7 });
    });
    b.on('flush', ({ fighter: f, combo, coins }) => {
      this.sfx.flush(combo);
      r.toilet.flush(0.8 + combo * 0.3);
      r.addShake(0.35 + combo * 0.08);
      r.addPunch(0.06 + Math.min(combo, 5) * 0.025);
      // Confetti fountain out of the bowl.
      for (const c of [0xff5fd2, 0x5fe0ff, 0xffe14d, 0x7dff9b, 0xff8a1f]) {
        parts.burst(f.x, RING.waterY + 0.3, f.z, 5 + combo * 2, c, { speed: 3.5, up: 11, size: 0.09, life: 1.3 });
      }
      this.hitstop = 0.08;
      const key = combo === 1 ? 'fx.flush1' : combo === 2 ? 'fx.flush2' : combo === 3 ? 'fx.flush3' : 'fx.flushN';
      this.fx.banner(t(key, { n: combo }), `flush c${Math.min(combo, 4)}`);
      this.popAt(`+${coins}`, f.x, RING.waterY + 1.5, f.z, 'coins');
      this.hud.bumpCoins();
    });
    b.on('landFloor', ({ fighter: f }) => {
      this.sfx.thud();
      parts.burst(f.x, f.y + 0.1, f.z, 10, 0xffffff, { speed: 3, up: 3, size: 0.09 });
    });
    b.on('peelDrop', () => this.sfx.plop());
    b.on('panic', ({ fighter: f }) => {
      this.sfx.fire();
      this.popAt(tRandom('fx.panic'), f.x, f.y + 1.6, f.z, 'panic');
    });
    b.on('slip', ({ fighter: f }) => {
      this.sfx.boing();
      this.popAt(tRandom('fx.slip'), f.x, f.y + 1.2, f.z, 'slip');
    });
    b.on('playerFell', ({ side }) => {
      const p = this.world.player;
      this.popAt(t(side === 'in' ? 'fx.wet' : 'fx.fallOut'), p.x, p.y + 1.2, p.z, 'bad');
      r.addShake(0.3);
    });
    b.on('wave', ({ index }) => {
      if (index > 0) this.fx.banner(t('fx.wave', { n: index + 1 }), 'wave');
    });
    b.on('duckLost', () => {
      this.sfx.quack();
      this.sfx.whistle();
      r.addShake(0.4);
      this.fx.banner(t('fx.duckLost'), 'plugged');
    });
    b.on('chaosRule', ({ rule }) => {
      this.sfx.event();
      r.addPunch(0.08);
      this.fx.banner(t(`chaos.${rule}`), 'event');
      const w = this.world;
      for (const f of w.fighters) {
        if (f.state === 'gone' || (f === w.player) !== (rule === 'giantHero')) continue;
        r.squash(f.id);
        parts.burst(f.x, f.y + 0.6, f.z, 10, 0xffffff, { speed: 3, up: 2, size: 0.12, life: 0.45 });
      }
    });
    b.on('win', () => this.finish(true));
    b.on('lose', () => this.onLose());
  }

  private gainXp(amount: number): void {
    const r = addXp(this.save.heroLevel, this.save.xp, amount);
    this.save.heroLevel = r.level;
    this.save.xp = r.xp;
  }

  private finish(won: boolean): void {
    this.music.play();
    this.setPhase('over');
    const w = this.world;
    const n = w.level.id;
    const reward = won ? levelReward(n) : 0;
    const stars = w.stars;
    const earned = w.coins + reward;
    this.save.coins += earned;
    this.save.adUps = {};
    this.ads.levelFinished();
    this.platform.levelEvent(won ? 'level_completed' : 'level_failed', n);
    const xpGained = levelXp(w.knockouts, w.flushes, won, n);
    const before = { level: this.save.heroLevel, stage: stageForLevel(this.save.heroLevel).n };
    this.gainXp(xpGained);
    const stageNow = stageForLevel(this.save.heroLevel).n;
    const plungers = won ? plungersFor(n, stars, this.save.stars[n] ?? 0) : 0;
    this.save.plungers += plungers;
    if (won) {
      this.save.level = n + 1;
      this.save.maxLevel = Math.max(this.save.maxLevel, n + 1);
      this.save.stars[n] = Math.max(this.save.stars[n] ?? 0, stars);
    }
    this.store();
    this.checkFeats();
    if (won) this.sfx.win();
    else this.sfx.lose();
    const hero = {
      xpGained,
      levelBefore: before.level,
      level: this.save.heroLevel,
      xp: this.save.xp,
      xpNext: xpToNext(this.save.heroLevel),
    };
    const M = this.ads.config.rewardMul;
    const mul = w.level.boss ? M.boss : M.level;
    let bonus = 0;
    const drawResults = () => {
      const canMultiply = this.ads.available && bonus === 0 && earned > 0;
      this.screens.results(
        { won, world: w, levelNumber: n, stars, levelReward: reward, totalCoins: this.save.coins, hero, plungers, bonus, still: bonus > 0, ad: canMultiply ? { mul, onAd: () => void multiply() } : null },
        () => void this.nextLevel(),
        () => this.showShop(() => this.showMenu()),
      );
    };
    const multiply = async () => {
      if (!(await this.watchAd('levelReward'))) return;
      bonus = earned * (mul - 1);
      this.save.coins += bonus;
      this.store();
      this.audio.init();
      this.sfx.upgrade();
      drawResults();
    };
    const showResults = () => {
      drawResults();
      if (won) setTimeout(() => this.sfx.stars(stars), 300);
    };
    setTimeout(() => {
      if (stageNow > before.stage) {
        this.sfx.fanfare();
        this.screens.evolution(stageNow, this.heroPic(PANEL), skillsOpenedAt(stageNow), showResults);
      } else showResults();
    }, 700);
  }
}
