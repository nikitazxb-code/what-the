import { ENEMIES } from '../../config/enemies';
import { t, tRandom } from '../../i18n';
import type { EnemyKind } from '../fighter';

/** "Банан Валерий", "Грустная Спичка Олег", "ОГРОМНЫЙ Пельмень Борис". */
export function enemyName(kind: EnemyKind, giant: boolean): string {
  const g = ENEMIES[kind].gender;
  const base = `${t(`enemy.${kind}`)} ${tRandom('names')}`;
  if (giant) return `${t(`giant.${g}`)} ${base}`;
  return Math.random() < 0.5 ? `${tRandom(`adjectives.${g}`)} ${base}` : base;
}
