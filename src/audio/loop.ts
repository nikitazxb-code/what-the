/**
 * theme.mp3 ends with a fade-out and 4 s of silence. These two points are exactly 36 bars apart (110 bpm) and
 * sound the same, so jumping from end to start can't be heard. The intro before `start` plays only once.
 */
export const LOOP = { start: 21.86, end: 21.86 + 78.54546 };

/** Where in the file the player is after `played` seconds. */
export function loopPosition(played: number): number {
  return played < LOOP.end ? played : LOOP.start + ((played - LOOP.start) % (LOOP.end - LOOP.start));
}
