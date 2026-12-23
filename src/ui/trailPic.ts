import type { TrailId } from '../config/skins';

const star = (x: number, y: number, s: number, c: string) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.5 7 .8-5.2 4.8 1.4 7L0 5.6l-6.2 3.5 1.4-7L-10-2.7l7-.8z" fill="${c}"/>`;
const note = (x: number, y: number, s: number, c: string) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M3-12v19M3-12c2 4 7 4 8 9" fill="none" stroke-width="6"/><path d="M3-12v19M3-12c2 4 7 4 8 9" fill="none" stroke="${c}" stroke-width="2.5"/><ellipse cx="-1.5" cy="8" rx="5.5" ry="4.2" fill="${c}"/></g>`;
const bubble = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.5} ${y}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.5}-${r * 0.5}" fill="none" stroke="#fff"/>`;

const PICS: Record<TrailId, string> = {
  bubbles: bubble(24, 46, 13, '#bfefff') + bubble(50, 26, 10, '#ffc9ec') + bubble(52, 54, 6, '#e6fbff') + bubble(26, 18, 6, '#e6fbff'),
  stars: star(26, 44, 1.6, '#ffd23f') + star(54, 24, 1.1, '#ff8a1f') + star(56, 58, 0.7, '#fff'),
  notes: note(24, 48, 1.5, '#ff3d7f') + note(52, 28, 1.2, '#9b6bff'),
};

/** Picture of a trail for the wardrobe: a trail is not something the hero has on. */
export function trailPic(id: TrailId): string {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 76" stroke="#1d1424" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${PICS[id]}</svg>`)}`;
}
