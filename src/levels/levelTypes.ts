/**
 * Special level rules (ТЗ 6.2).
 * soapDay   – the whole rim is soapy all level long
 * king      – survive a timer while enemies pour in without end
 * night     – only a circle of light around the hero is visible
 * flushOnly – only falls into the bowl count; whoever lands on the floor climbs back
 * guardDuck – a rubber duck sits on the rim and enemies are after it; lose it and the level is lost
 * chaos     – a new silly rule every few seconds (see chaos.ts)
 */
export type LevelType = 'soapDay' | 'king' | 'night' | 'flushOnly' | 'guardDuck' | 'chaos';

const ORDER: LevelType[] = ['soapDay', 'king', 'night', 'flushOnly', 'guardDuck', 'chaos'];

/** The 2nd and 4th level of every five are special, cycling through ORDER; the rest are plain (every 5th is a boss). */
export function levelType(n: number): LevelType | undefined {
  const k = n % 5;
  if (k !== 2 && k !== 4) return undefined;
  const idx = Math.floor(n / 5) * 2 + (k === 4 ? 1 : 0);
  return ORDER[idx % ORDER.length];
}
