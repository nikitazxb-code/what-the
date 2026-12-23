import type { AdAdapter } from '../ads/AdService';

export type LevelEvent = 'level_started' | 'level_completed' | 'level_failed';

/** Where the game runs: saves, language, sound and pause rules, ads. The game never talks to an SDK directly. */
export interface PlatformSDK {
  readonly language: string;
  /** May Esc pause the game? Some sites keep that key for themselves (P always works). */
  readonly escPauses: boolean;
  /** Saved text (or an already parsed object), null if there is none. */
  load(): Promise<unknown>;
  save(json: string): void;
  /** The first playable frame is on screen. */
  gameReady(): void;
  levelEvent(e: LevelEvent, level: number): void;
  /** Fires at once with the current state, then on every change. */
  onAudio(cb: (enabled: boolean) => void): void;
  onPause(cb: (paused: boolean) => void): void;
  /** null: no ads here. */
  createAds(root: HTMLElement): AdAdapter | null;
}
