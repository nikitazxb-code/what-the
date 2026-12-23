/** Every ad limit and cooldown lives here, per platform (ТЗ 9). */
export type AdPlatform = 'none' | 'dev' | 'playgama' | 'youtube';

export interface AdConfig {
  /** Off: no adapter is created, ad buttons never show and nothing interrupts the game. */
  enabled: boolean;
  interstitial: {
    /** Seconds since the last ad of any kind (and since the game was opened). */
    cooldown: number;
    /** Finished levels (won or lost) between two interstitials. */
    everyLevels: number;
  };
  /** Coins of a finished level are multiplied by this; boss levels have their own number. */
  rewardMul: { level: number; boss: number };
  revivesPerLevel: number;
  /** Free upgrades of each stat between two finished levels. */
  upsPerStat: number;
  /** Seconds between "+1 hero level" ads. */
  heroUpCooldown: number;
  /** Seconds between "open the chest now" ads. */
  chestCooldown: number;
  /** The daily gift is multiplied by this (never a skin). */
  dailyMul: number;
}

const BASE: AdConfig = {
  enabled: true,
  interstitial: { cooldown: 90, everyLevels: 2 },
  rewardMul: { level: 2, boss: 3 },
  revivesPerLevel: 1,
  upsPerStat: 1,
  heroUpCooldown: 600,
  chestCooldown: 180,
  dailyMul: 2,
};

export const AD_CONFIG: Record<AdPlatform, AdConfig> = {
  /** Plain web build (GitHub Pages): no ad SDK there. */
  none: { ...BASE, enabled: false },
  dev: BASE,
  /** The Bridge keeps its own delay between interstitials and asks games not to add another. */
  playgama: { ...BASE, interstitial: { cooldown: 0, everyLevels: 1 } },
  /** Playables: ads inside the game are not allowed. */
  youtube: { ...BASE, enabled: false },
};
