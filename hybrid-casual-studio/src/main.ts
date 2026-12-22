import '@fontsource/fredoka/latin-600.css';
import '@fontsource/fredoka/latin-ext-600.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/fredoka/latin-ext-700.css';
import './ui/styles.css';
import './ui/skin.css';
import { App } from './game/app';
import { stopOf } from './game/city';
import { createGame } from './game/stage';
import { initAds } from './services/ads';
import { track } from './services/analytics';
import { initIap } from './services/iap';
import { save } from './services/save';
import { UI } from './ui/ui';

window.addEventListener('error', (e) => track('error', { where: 'window', msg: e.message }));
window.addEventListener('unhandledrejection', (e) => track('error', { where: 'promise', msg: String(e.reason) }));

/** A hidden or collapsed window has no size, and WebGL textures cannot be 0 px. Wait until it is shown. */
const visible = () => new Promise<void>((ready) => {
  const look = () => { if (window.innerWidth > 1 && window.innerHeight > 1) { window.removeEventListener('resize', look); ready(); } };
  window.addEventListener('resize', look); look();
});

async function boot(): Promise<void> {
  await visible();
  await Promise.race([document.fonts.load('700 40px Fredoka'), new Promise((r) => setTimeout(r, 1200))]).catch(() => {});
  const stage = await createGame(document.getElementById('game')!, stopOf(save.level));
  const ui = new UI();
  const app = new App(stage, ui);
  ui.app = app;
  (window as any).__app = app; // used by the automated play-through test
  track('app_open', { level: save.level });
  document.getElementById('boot')?.remove();
  if (save.level === 1) app.play(); else app.goHome(); // new players are playing within a second
  void initIap().then(() => ui.wallet());
  void initAds();
}
boot().catch((e) => { const b = document.getElementById('boot'); if (b) b.textContent = `Could not start: ${e?.message ?? e}`; });
