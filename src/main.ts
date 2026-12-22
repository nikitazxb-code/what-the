import './style.css';
import { Game } from './core/Game';
import { setLang, t } from './i18n';
import { installIcons } from './ui/icons';
import { createPlatform } from './platform';
import { parseSave } from './platform/save';

async function boot(): Promise<void> {
  const platform = await createPlatform();
  setLang(platform.language);
  document.title = t('title');
  installIcons();
  new Game(platform, parseSave(await platform.load()));
  // The first frame is drawn by then.
  requestAnimationFrame(() => requestAnimationFrame(() => platform.gameReady()));
}

void boot();
