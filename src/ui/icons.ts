/** Our own icons (24×24, dark outline, flat colours). In texts they are written as [name]: see rich(). */
const O = '#1d1424';
const line = (d: string, c = O, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
const dot = (x: number, y: number, r: number, fill = O) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
const eyes = (x: number, y: number, gap = 5) => dot(x, y, 1.3) + dot(x + gap, y, 1.3);
const swirl = (c: string, w: number) => line('M12 12c0-1.6 2.6-1.6 2.6.6 0 2.6-3 3.6-5 2.2-2.8-2-2-6.4 1.2-7.6 4.2-1.5 8.4 1.6 8.2 6', c, w);

const ICONS = {
  // --- skills
  run: shape('M3 8l5-1 3 4 7 2c3 .8 3.6 2.4 3.4 5H3z', '#ff5b6e') + shape('M3 16h18.4v3H3z', '#fff') + line('M10 9.5l-2 1.6M12.4 11.6l-1.6 1.8', '#fff', 1.4),
  fist: shape('M5 10c0-3 2-4.5 4-4.2C10 4.4 12.6 4.4 13.5 5.6c1.6-.6 3.2 0 3.6 1.4 1.800.2 2.9 1.4 2.9 3.4v4c0 4-3 6.6-7.4 6.6S5 18 5 14z', '#ffc58f') + line('M9.2 6.2v4M13.3 6v4M17 7.4v3M5.5 12.5h7.5c2 0 2 3 0 3h-2.5', O, 1.6),
  dash: shape('M9 13a4 4 0 0 1 4-5 4.6 4.6 0 0 1 8 2.5c1.5 4-1 6.5-4 6.5h-5c-2 0-3.3-1.8-3-4z', '#fff') + line('M2 9h5M1.5 13h5M3 17h5'),
  boom: shape('M12 1.8l2.5 5 5-2.3-1.6 5.2 4.6 2.5-4.9 2.2 1.5 5.3-5-2.2L12 22.2l-2.3-4.7-5 2.2 1.5-5.3-4.7-2.2 4.6-2.5-1.6-5.2 5 2.3z', '#ffd23f') + shape('M12 8l1.2 2.7 2.8 1.3-2.8 1.3L12 16l-1.2-2.7L8 12l2.8-1.3z', '#ff5b6e'),
  plane: shape('M2 11.5L22 3l-5 17-5.5-5z', '#fff') + shape('M22 3L9.5 14l.5 6 2-4.5z', '#c9ecff'),
  whip: line('M3 19c5 2 7-2 5-5s1-7 5-5 0 7 3 7 6-5 4-11', O, 5.5) + line('M3 19c5 2 7-2 5-5s1-7 5-5 0 7 3 7 6-5 4-11', '#ff9ad5', 2.6),
  shield: '<circle cx="12" cy="12" r="9" fill="#ff9ad5" fill-opacity=".55"/>' + line('M7 10.5A5.5 5.5 0 0 1 11 7', '#fff', 2.2) + dot(16.5, 15.5, 1.2, '#fff'),
  flush: '<circle cx="12" cy="12" r="9.5" fill="#19c8e8"/>' + swirl('#fff', 2.2),
  // --- level types and rules
  soap: '<rect x="3" y="10" width="18" height="10" rx="4" fill="#ff9ad5"/><rect x="7" y="13" width="10" height="4" rx="2" fill="#ffd0ec" stroke-width="1.2"/><circle cx="8" cy="6" r="2.6" fill="#c9ecff"/><circle cx="14" cy="4.5" r="1.9" fill="#c9ecff"/>',
  crown: shape('M3 18L2 7l5.5 4L12 4l4.5 7L22 7l-1 11z', '#ffd23f') + shape('M3 18h18v3H3z', '#ff9f1c') + dot(12, 14.5, 1.6, '#ff5b6e'),
  moon: shape('M15 2.5A9.8 9.8 0 1 0 21.5 15 8 8 0 0 1 15 2.5z', '#ffe58a') + dot(9, 13, 1.3, '#e0b93a') + dot(12.5, 17, 1, '#e0b93a'),
  duck: shape('M9 12c-2-6 7-10 9.5-4.5L22 9.5l-3 2c-.5 1.5-.5 2 .5 3C20 19 16 21 11.5 21 6 21 2.5 18 3 12.5c1.5 1.5 4 1.5 6-.5z', '#ffe14d') + shape('M18.5 7.5L22.5 9.5l-3.8 2z', '#ff8a1f') + dot(15, 7.5, 1.3),
  dice: '<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#fff"/>' + dot(8, 8, 1.7, '#ff3d6e') + dot(16, 8, 1.7) + dot(12, 12, 1.7) + dot(8, 16, 1.7) + dot(16, 16, 1.7, '#ff3d6e'),
  balloon: line('M12 17c-2 2 2 3 0 6', O, 1.6) + shape('M12 1.5c4.5 0 7 3.2 7 7.2 0 4.6-3.5 8.3-7 8.3s-7-3.7-7-8.3c0-4 2.5-7.2 7-7.2z', '#ff5b6e') + line('M8.3 7.5c.2-1.5 1-2.5 2.2-2.9', '#fff'),
  banana: shape('M17 2l2.500.8c-.3 1.3 0 2.200.5 3.7C22 14 16 21.5 5 21c-2 0-2.5-2.5-.7-3C11 16.5 15.5 12 16.5 6.5 16.8 5 17.2 3.5 17 2z', '#ffe14d') + line('M18 7c.3 5-4 10-10 12', '#c99a00', 1.4),
  big: shape('M4 21V9l2.5-1.8L9 9l3-1.8L15 9l2.5-1.8L20 9v12z', '#fff') + eyes(9.5, 14) + line('M12 5.5V1.5M9.5 3.5L12 1.2l2.5 2.3', '#3ecf6a', 2.2) + line('M9.5 17.5c1.5 1.2 3.5 1.2 5 0', O, 1.5),
  tiny: '<circle cx="12" cy="17" r="4.5" fill="#9b6bff"/>' + dot(10.5, 16.5, 1) + dot(13.5, 16.5, 1) + line('M12 2v7M8.5 6L12 9.5 15.5 6', '#ff5b6e', 2.4),
  // --- battle
  wave: shape('M2 20V13C4 6 10 3 15 5c3.5 1.5 4 5.5 1 6-2 .3-2.5-1.5-1.5-2.5-3.5-.5-4.5 4-1.5 6 2.5 1.7 6 1.5 9 .5v5z', '#4fb3ff') + line('M5 16c1 1.5 3 1.5 4 .5', '#fff', 1.5),
  foe: shape('M4 13c0-6 3.5-9 8-9s8 3 8 9v7l-2.7-2-2.6 2L12 18l-2.7 2-2.6-2L4 20z', '#9b6bff') + line('M7 8.5l3 1.7M17 8.5l-3 1.7', O, 1.8) + eyes(9, 12.3, 6),
  gift: '<rect x="3.5" y="10" width="17" height="11.5" rx="1.5" fill="#ff5b6e"/><rect x="2" y="6.5" width="20" height="5" rx="1.5" fill="#ff8a98"/><rect x="10" y="6.5" width="4" height="15" fill="#ffe14d"/>' + shape('M12 6.5C9 6.5 6 5.5 6.5 3.5 7.2 1 11 2.5 12 6.5zM12 6.5c3 0 6-1 5.5-3C16.8 1 13 2.5 12 6.5z', '#ffe14d'),
  cup: line('M6 5H2.5c0 4 1.5 6 4.5 6.5M18 5h3.5c0 4-1.5 6-4.5 6.5', O, 2.4) + shape('M6 2.5h12v7c0 4-2.5 6-6 6s-6-2-6-6z', '#ffd23f') + '<rect x="10.3" y="15" width="3.4" height="4" fill="#ff9f1c"/><rect x="6.5" y="18.5" width="11" height="3.5" rx="1" fill="#c96a1c"/>' + line('M9 5.5v4', '#fff', 1.8),
  check: line('M4 13l5.5 5.5L20 6.5', O, 7) + line('M4 13l5.5 5.5L20 6.5', '#3ecf6a', 3.6),
  timer: line('M12 1.5v3M9.5 1.5h5M19 5.5l1.5 1.5') + '<circle cx="12" cy="13.5" r="8.5" fill="#fff"/>' + line('M12 9v4.5l3 2', '#ff3d6e', 2.2),
  drop: shape('M12 2c4 5.5 7 8.5 7 12.5a7 7 0 0 1-14 0C5 10.5 8 7.5 12 2z', '#4fc9ff') + line('M8.5 14.5c0 2 1.2 3.3 3 3.6', '#fff'),
  toilet: '<rect x="4" y="2" width="6" height="9" rx="1.5" fill="#fff"/>' + shape('M4 11h16c0 4-2 6.5-5 7.5V22H7v-4c-2-1.5-3-4-3-7z', '#fff') + '<rect x="3" y="9.5" width="18" height="3" rx="1.5" fill="#c9ecff"/>',
  speaker: '<rect x="5" y="2" width="14" height="20" rx="3" fill="#6a3fd6"/><circle cx="12" cy="15" r="4.3" fill="#ffe14d"/><circle cx="12" cy="7" r="2.2" fill="#ffe14d"/>' + dot(12, 15, 1.5),
  plugged: '<circle cx="12" cy="12" r="9.5" fill="#9aa6c8"/>' + swirl('#fff', 1.8) + line('M4 4l16 16', O, 5) + line('M4 4l16 16', '#ff3d6e', 2.6),
  fire: shape('M12 1.5c1 4 6.5 6 6.5 12.5a6.5 6.5 0 0 1-13 .5c0-3 1.5-4.5 2.5-6 .7 1.3 1.3 2 2.2 2.3C9.8 7 10.5 4 12 1.5z', '#ff7a1f') + shape('M12 12c1.5 1.5 3 2.5 3 4.8a3 3 0 0 1-6 0c0-1.8 1.8-2.8 3-4.8z', '#ffe14d'),
  // --- upgrades
  arm: shape('M4 5.5C4 3.5 6 2.5 8 3l2 1.5L9 8l-1.500.2L8 12c2.5-2.5 6-3.5 9-2 4 2 5 7 3 11H8c-4 0-5.5-3-5-7z', '#ffc58f') + line('M13 14c1.5-1.3 3.3-1.3 4.5-.3', O, 1.6),
  sponge: '<rect x="2.5" y="6" width="19" height="13" rx="3.5" fill="#ffd23f"/><path d="M2.5 14h19v1.5a3.5 3.5 0 0 1-3.5 3.5H6a3.5 3.5 0 0 1-3.5-3.5z" fill="#3ecf6a"/>' + dot(7, 9.5, 1.2, '#c98a00') + dot(12, 11, 1.5, '#c98a00') + dot(16.8, 9, 1.1, '#c98a00'),
  weight: shape('M6 9h12l3 12H3z', '#8fa3b5') + '<circle cx="12" cy="6" r="3.2" fill="none"/>' + line('M9 17.5l1.5-4 1.5 2.5 1.5-2.5 1.5 4', '#fff', 1.6),
  target: '<circle cx="12" cy="12" r="9.5" fill="#fff"/><circle cx="12" cy="12" r="5.8" fill="#ff5b6e"/>' + dot(12, 12, 2, '#fff'),
  roll: shape('M8 4h9c2.5 0 4 3 4 6.5v10l-2.2-1.5-2.2 1.5-2.2-1.5V17H8z', '#fff') + '<ellipse cx="8" cy="10.5" rx="5" ry="6.5" fill="#fff"/><ellipse cx="8" cy="10.5" rx="1.7" ry="2.3" fill="#c99a6b"/>',
  // --- interface
  star: shape('M12 1.8l3.1 6.5 7.100.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z', 'var(--star, #ffd23f)'),
  tv: line('M8 2l4 4 4-4') + '<rect x="2" y="6" width="20" height="14.5" rx="3.5" fill="#4fb3ff"/>' + shape('M9.8 9.5l6 3.7-6 3.7z', '#fff'),
  play: shape('M6 3.5l14 8.5L6 20.5z', '#fff'),
  chest: shape('M3 11C3 6 5 4 8 4h8c3 0 5 2 5 7z', '#ff9f1c') + '<rect x="2.5" y="11" width="19" height="9.5" rx="1.5" fill="#c96a1c"/>' + '<rect x="9.5" y="9" width="5" height="6" rx="1.5" fill="#ffe14d"/>' + dot(12, 11.8, 1.1),
  plunger: line('M12 2v11', O, 6) + line('M12 2.6v11', '#ffd23f', 2.8) + shape('M8 13h8c1 0 1.5.6 1.8 1.6L19.5 20a1.5 1.5 0 0 1-1.5 2H6a1.5 1.5 0 0 1-1.5-2l1.7-5.4C6.5 13.6 7 13 8 13z', '#ffc21a') + line('M8.5 16.5l-1 3', '#fff', 1.6),
  retry: line('M19.5 12a7.5 7.5 0 1 1-2.5-5.6', O, 5.5) + line('M19.5 12a7.5 7.5 0 1 1-2.5-5.6', '#fff', 2.6) + shape('M20.5 2v7h-7z', '#fff'),
} as const;

export type IconName = keyof typeof ICONS;

export function icon(name: IconName): string {
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#ico-${name}"/></svg>`;
}

/** Text from our dictionaries as HTML: [name] becomes an icon. */
export function rich(text: string): string {
  return text.replace(/\[(\w+)\]/g, (m, n: string) => (n in ICONS ? icon(n as IconName) : m));
}

/** Every icon named in a text exists? (used by tests) */
export function unknownIcons(text: string): string[] {
  return [...text.matchAll(/\[(\w+)\]/g)].map((m) => m[1]).filter((n) => !(n in ICONS));
}

/** Put the drawings into the page once; icon() only refers to them. */
export function installIcons(): void {
  const el = document.createElement('div');
  el.style.display = 'none';
  el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(ICONS)
    .map(([n, d]) => `<symbol id="ico-${n}" viewBox="0 0 24 24"><g stroke="${O}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${d}</g></symbol>`)
    .join('')}</svg>`;
  document.body.append(el);
}
