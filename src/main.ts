import './style.css';
import { Game } from './core/Game';
import { detectLang, t } from './i18n';

detectLang();
document.title = t('title');
new Game();
