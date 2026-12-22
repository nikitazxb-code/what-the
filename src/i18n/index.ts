import ru from './ru.json';
import en from './en.json';

type Dict = Record<string, string | string[]>;
const dicts: Record<string, Dict> = { ru, en };
let lang = 'ru';

/** Any language tag: Russian for its neighbours too, English for everyone else. */
export function setLang(tag: string): void {
  lang = ['ru', 'be', 'uk', 'kk'].includes(tag.slice(0, 2).toLowerCase()) ? 'ru' : 'en';
  document.documentElement.lang = lang;
}

function raw(key: string): string | string[] {
  return dicts[lang][key] ?? dicts.en[key] ?? key;
}

export function t(key: string, params?: Record<string, string | number>): string {
  const v = raw(key);
  let s = Array.isArray(v) ? v[0] : v;
  if (params) for (const [k, val] of Object.entries(params)) s = s.replace(`{${k}}`, String(val));
  return s;
}

export function tList(key: string): string[] {
  const v = raw(key);
  return Array.isArray(v) ? v : [v];
}

export function tRandom(key: string): string {
  const l = tList(key);
  return l[Math.floor(Math.random() * l.length)];
}
