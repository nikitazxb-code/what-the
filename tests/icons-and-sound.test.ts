import { describe, expect, it } from 'vitest';
import sprite from '../assets/sfx/sfx.json';
import { LOOP, loopPosition } from '../src/audio/loop';
import { BOSS } from '../src/config/bosses';
import en from '../src/i18n/en.json';
import ru from '../src/i18n/ru.json';
import { rich, unknownIcons } from '../src/ui/icons';

describe('icons', () => {
  it('no emoji anywhere: game sites reject them as icons', () => {
    const files = import.meta.glob<string>('../src/**/*.{ts,json,css}', { query: '?raw', import: 'default', eager: true });
    expect(Object.keys(files).length).toBeGreaterThan(30);
    const bad = Object.keys(files).filter((f) => /\p{Extended_Pictographic}|[\u25a0-\u27bf]/u.test(files[f]));
    expect(bad).toEqual([]);
  });

  it('every icon named in a text exists, in both languages', () => {
    for (const d of [ru, en]) expect(unknownIcons(Object.values(d).flat().join(' '))).toEqual([]);
    expect(rich('[duck] x2')).toContain('#ico-duck');
    expect(rich('[nope]')).toBe('[nope]');
  });

  it('both languages have the same keys', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ru).sort());
  });
});

describe('sound', () => {
  it('clips do not overlap; the boss has a clip for every beat, no shorter than the beat', () => {
    const clips = Object.values(sprite.clips);
    for (let i = 1; i < clips.length; i++) expect(clips[i][0]).toBeGreaterThan(clips[i - 1][0] + clips[i - 1][1]);
    for (let i = 0; i < 32; i++) expect(sprite.clips[`beat${i}` as 'beat0'][1]).toBeGreaterThan((60 / BOSS.bpm) * 0.7);
  });

  it('the music loops on whole bars and resumes inside the loop', () => {
    const bar = 240 / 110;
    expect((LOOP.end - LOOP.start) / bar).toBeCloseTo(36, 3);
    expect(loopPosition(5)).toBe(5);
    expect(loopPosition(LOOP.end + 1)).toBeCloseTo(LOOP.start + 1);
    expect(loopPosition(1000)).toBeLessThan(LOOP.end);
  });
});
