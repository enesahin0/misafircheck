/** HTML interface on top of the canvas: HUD, menus, shop, results. Text stays crisp and easy to edit. */
import { App as Native } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import economy from '../config/economy.json';
import release from '../config/release.json';
import { signPicture } from '../looks/sign';
import { CITIES, cityAt, cityOf } from '../game/city';
import { shellDataUrl } from '../game/textures';
import type { App } from '../game/app';
import { streakAfterLoss, streakMoves } from '../game/app';
import type { MoveResult, State } from '../core/rules';
import { FINALE_CHAIN, FUSE_MOVES } from '../core/rules';
import { showNumber } from '../core/show';
import { adsMode, openAdPrivacy, watchRewarded } from '../services/ads';
import { track } from '../services/analytics';
import { audio } from '../services/audio';
import { buzz } from '../services/haptics';
import { buy, catalog, gemValue, product, restore } from '../services/iap';
import { LANGS, currentLang, t, type Key } from '../services/i18n';
import { persist, save, today, totalStars, type Booster } from '../services/save';

const I = {
  gem: '<svg viewBox="0 0 24 24" class="i gem"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4be0ff"/><path d="M6 3l3 6h6l3-6M2 9h20M9 9l3 12 3-12" fill="none" stroke="#0a78b8" stroke-width="1.3"/><path d="M6 3h6L9 9H2z" fill="#c9f6ff"/></svg>',
  star: '<svg viewBox="0 0 24 24" class="i"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.3 1.8 9.3l7.1-.9z" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" class="i"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
  gear: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M13.8 2l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.8 3.1-2 1.7a7 7 0 010 2l2 1.7-1.8 3.1-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.8h-3.6l-.5-2.8c-.6-.2-1.2-.5-1.7-.9l-2.5.9-1.8-3.1 2-1.7a7 7 0 010-2l-2-1.7 1.8-3.1 2.5.9c.5-.4 1.1-.7 1.7-.9L10.200 2zM12 7.600a2.800 2.800 0 100 5.600 2.800 2.800 0 000-5.600z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M5 8h14l1.200 13H3.800zM8 9V7a4 4 0 018 0v2h-2V7a2 2 0 00-4 0v2z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" class="i"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></g></svg>',
  gift: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M3 8h18v4H3zM4.500 13.500h6.500V21H4.500zM13 13.500h6.500V21H13zM12 7C8 7 6 5.500 7 3.500s4-.5 5 3.500c1-4 4-5.500 5-3.500S16 7 12 7z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M4 5h3V3h2v2h6V3h2v2h3v16H4zm2 5v9h12v-9z"/><path fill="currentColor" d="M12 11l1 2.100 2.300.3-1.700 1.600.4 2.300-2-1.100-2 1.100.4-2.300-1.700-1.600 2.300-.3z"/></svg>',
  undo: '<svg viewBox="0 0 24 24" class="i"><path fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" d="M8 5L4 9l4 4M4.500 9H14a5 5 0 010 10H9"/></svg>',
  tube: '<svg viewBox="0 0 24 24" class="i"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M5 4h8M6.500 4v12.500a2.500 2.500 0 005 0V4M18 9v7M14.500 12.500h7"/></svg>',
  remix: '<svg viewBox="0 0 24 24" class="i"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M3 7h4l9 10h5M3 17h4l2.500-2.800M13.500 9.800L16 7h5M18.500 4.500L21 7l-2.500 2.500M18.500 14.500L21 17l-2.500 2.500"/></svg>',
  shield: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M13 2c1 4 6 6.500 6 12a7 7 0 01-14 0c0-3 1.500-4.500 3-6.500.3 2 1 3 2 3.500C9.500 8 10.500 4.500 13 2z"/></svg>',
  pig: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M4 12c0-4 3.500-6 8-6 1.500 0 2.800.2 4 .7L19 5v3.500c.8.700 1.300 1.500 1.600 2.500H22v4h-2c-.5.900-1.200 1.600-2 2.100V20h-3v-1.700H9.500V20h-3v-2.700C5 16.200 4 14.400 4 12z"/></svg>',
  ad: '<svg viewBox="0 0 24 24" class="i"><path fill="currentColor" d="M3 5h18v14H3zm7 3.500v7l6-3.500z" fill-rule="evenodd"/></svg>',
  x: '<svg viewBox="0 0 24 24" class="i"><path stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
};
type Html = string;
const fmt = (n: number) => n.toLocaleString(currentLang());

const cards = import.meta.glob<string>('../assets/cities/*.webp', { eager: true, query: '?url', import: 'default' });
const postcard = (id: string): string => cards[`../assets/cities/${id}.webp`] ?? '';

export class UI {
  app!: App;
  private root = document.getElementById('ui')!;
  private hud!: HTMLElement;
  private modals: HTMLElement[] = [];
  private tipTimer = 0;
  private busy = false;

  constructor() {
    if (Capacitor.isNativePlatform()) {
      void Native.addListener('appStateChange', ({ isActive }) => (isActive ? audio.resume() : audio.pause()));
      void Native.addListener('backButton', () => this.back());
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? audio.pause() : audio.resume()));
  }
  private $(sel: string, from: ParentNode = this.root) { return from.querySelector<HTMLElement>(sel); }
  /** All buttons use data-a="action"; one listener keeps behaviour in one place. */
  private wire(el: HTMLElement, actions: Record<string, (b: HTMLElement) => unknown>): void {
    el.addEventListener('click', async (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-a]');
      if (!b || !el.contains(b) || this.busy) return;
      e.stopPropagation();
      const f = actions[b.dataset.a!];
      if (!f) return;
      audio.unlock(); audio.click(); buzz('light');
      this.busy = true; // one tap = one action, also while a purchase or an ad is open
      try { await f(b); } catch (err) { track('error', { where: `ui:${b.dataset.a}`, msg: String(err) }); } finally { this.busy = false; }
    });
  }
  blocked(): boolean { return this.modals.length > 0; }
  closeAll(): void { this.modals.forEach((m) => m.remove()); this.modals = []; }
  private modal(cls: string, html: Html, actions: Record<string, (b: HTMLElement) => unknown>, closable = true): HTMLElement {
    const m = document.createElement('div');
    m.className = `modal ${cls}`;
    m.innerHTML = `<div class="card" role="dialog" aria-modal="true">${closable ? `<button class="x" data-a="close" aria-label="${t('close')}">${I.x}</button>` : ''}${html}</div>`;
    const close = () => { m.remove(); this.modals = this.modals.filter((k) => k !== m); this.wallet(); };
    this.wire(m, { close, ...actions });
    if (closable) m.addEventListener('click', (e) => { if (e.target === m) close(); });
    this.root.append(m); this.modals.push(m);
    return m;
  }
  private back(): void {
    const top = this.modals.at(-1);
    if (top) { this.$('[data-a=close]', top)?.click(); return; }
    if (this.app.mode === 'play') this.settings(); else void Native.minimizeApp();
  }
  private walletHtml(): Html { return `<button class="pill wallet" data-a="shop" aria-label="${t('shop')}">${I.gem}<b class="gems">${fmt(save.gems)}</b><i class="plus">+</i></button>`; }
  wallet(): void { document.querySelectorAll('.gems').forEach((e) => { e.textContent = fmt(save.gems); }); }
  private cost(gems: number): Html { return `<span class="cost">${I.gem}${gems}<small>≈ ${gemValue(gems)}</small></span>`; }

  // ---------- home ----------
  home(): void {
    this.closeAll(); this.clearTip();
    document.documentElement.lang = currentLang();
    const n = save.level, city = cityOf(n), p = (n - 1) % 10, giftReady = save.daily.last !== today(), showDone = save.show.date === today();
    const cityName = t(`city_${CITIES[city % CITIES.length].id}` as Key);
    const starterOn = n >= economy.starterOfferFromLevel && !save.owned.includes('starter_pack');
    this.root.innerHTML = `
      <div class="home">
        <header>${this.walletHtml()}<span class="pill"><span class="gold">${I.star}</span><b>${fmt(totalStars())}</b></span><span class="sp"></span><button class="round" data-a="settings" aria-label="${t('settings')}">${I.gear}</button></header>
        <h1 class="logo"><span>Sort</span><span>acular</span></h1>
        <div class="sp2"></div>
        <div class="side">
          <button class="tile" data-a="show">${I.cal}<span>${t('show')}</span>${showDone ? '<i class="ok">✓</i>' : '<i class="dot"></i>'}</button>
          <button class="tile" data-a="gift">${I.gift}<span>${t('gift')}</span>${giftReady ? '<i class="dot"></i>' : ''}</button>
          <button class="tile" data-a="album">${I.globe}<span>${t('album')}</span></button>
          <button class="tile" data-a="shop">${I.bag}<span>${t('shop')}</span></button>
        </div>
        ${starterOn ? `<button class="offer" data-a="starter"><b>${t('starter')}</b><span>${this.grantHtml('starter_pack')}</span><em>${product('starter_pack').price}</em></button>` : ''}
        <div class="tour"><div><b>${cityName}</b><small>${p}/10</small></div><div class="bar"><i style="width:${p * 10}%"></i></div></div>
        <button class="cta" data-a="play">${I.play}<span>${save.run.level === n ? t('continue') : t('play')}<small>${t('level', { n })}</small></span></button>
        ${save.winStreak >= 2 ? `<div class="streak">${I.flame}${t('streak')} ${save.winStreak}${streakMoves(save.winStreak) ? ` · ${t('addMoves', { n: streakMoves(save.winStreak) })}` : ''}</div>` : '<div class="streak ghost">&nbsp;</div>'}
      </div>`;
    const home = this.$('.home')!;
    this.wire(home, {
      play: () => this.app.play(), shop: () => this.shop('home'), settings: () => this.settings(), album: () => this.album(),
      gift: () => this.gift(), show: () => this.show(), starter: () => this.offer('starter_pack', 'home'),
    });
  }

  // ---------- HUD ----------
  level(app: App, bonus: number): void {
    this.closeAll();
    const d = app.def, tag = app.isShow ? t('show') : d.tag === 'hard' ? t('hard') : d.tag === 'finale' ? t('finale') : '';
    this.root.innerHTML = `
      <div class="hud ${d.tag}">
        <header><button class="round" data-a="menu" aria-label="${t('settings')}">${I.gear}</button>
          <div class="mid"><small>${app.isShow ? `#${-d.id}` : t('level', { n: d.id })}</small><b class="moves">${app.state.moves}</b><small>${t('moves')}</small></div>
          ${this.walletHtml()}</header>
        ${tag ? `<div class="tag">${tag}</div>` : ''}
        <div class="chain" aria-live="polite"></div>
        <div class="tip" hidden></div>
        <footer>${(['undo', 'tube', 'remix'] as Booster[]).map((k) => `<button class="boost" data-a="${k}" data-k="${k}">${I[k]}<span>${t(k)}</span><i></i></button>`).join('')}</footer>
      </div>`;
    this.hud = this.$('.hud')!;
    this.wire(this.hud, {
      menu: () => this.settings(), shop: () => this.shop('hud'),
      undo: () => app.booster('undo'), tube: () => app.booster('tube'), remix: () => app.booster('remix'),
    });
    this.boosters(app);
    if (bonus) this.pop(t('streakBonus', { n: bonus }), 'info');
    this.score(app.state); this.chain(app.state);
  }
  boosters(app: App): void {
    this.hud.querySelectorAll<HTMLButtonElement>('.boost').forEach((b) => {
      const k = b.dataset.k as Booster, locked = !app.isShow && save.level < economy.boosterUnlock[k];
      b.disabled = locked;
      b.title = locked ? t('locked', { n: economy.boosterUnlock[k] }) : t(k);
      this.$('i', b)!.textContent = locked ? '🔒' : save[k] > 0 ? String(save[k]) : '+';
    });
    this.wallet();
  }
  nudge(k: string): void { const b = this.$(`[data-k=${k}]`); b?.animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 160 }); audio.nope(); }
  moves(n: number, gained = 0): void {
    const m = this.$('.moves'); if (!m) return;
    m.textContent = String(Math.max(0, n));
    m.classList.toggle('low', n <= 3);
    if (gained) {
      m.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)', color: 'var(--gain)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      const f = document.createElement('i'); f.className = 'gain'; f.textContent = `+${gained}`; m.parentElement!.append(f); setTimeout(() => f.remove(), 900);
    }
  }
  score(_s: State): void { /* score is shown on the result card; the HUD stays calm on purpose */ }
  chain(s: State): void {
    const c = this.$('.chain'); if (!c) return;
    c.className = `chain${s.chain ? ' on' : ''}${s.chain >= FINALE_CHAIN ? ' hot' : ''}`;
    c.innerHTML = s.chain ? `<b>${t('chain', { n: s.chain })}</b><small>${t('fuseHint', { n: s.fuse || FUSE_MOVES })}</small>` : '';
  }
  hype(r: MoveResult, x: number, y: number): void {
    const word = t(r.chain >= 4 ? 'w4' : (`w${r.chain}` as Key));
    if (r.chain < FINALE_CHAIN || r.chain === FINALE_CHAIN) this.pop(word, r.chain >= FINALE_CHAIN ? 'finale' : `h${r.chain}`);
    const p = document.createElement('div'); p.className = 'points'; p.textContent = `+${fmt(r.points)}`;
    p.style.left = `${Math.max(50, Math.min(innerWidth - 50, x))}px`; p.style.top = `${y + 46}px`;
    this.root.append(p); setTimeout(() => p.remove(), 1000);
    this.chain(this.app.state);
  }
  private pop(text: string, cls: string): void {
    this.root.querySelectorAll('.pop').forEach((e) => e.remove());
    const e = document.createElement('div'); e.className = `pop ${cls}`; e.textContent = text;
    this.root.append(e); setTimeout(() => e.remove(), cls === 'finale' ? 1700 : 1150);
  }
  toast(key: Key, vars = {}): void { this.message(t(key, vars)); }
  private message(text: string): void {
    document.querySelectorAll('.toast').forEach((e) => e.remove());
    const e = document.createElement('div'); e.className = 'toast'; e.textContent = text; document.body.append(e); setTimeout(() => e.remove(), 2600);
  }
  tip(key: Key, ms = 0): void {
    const e = this.$('.tip'); if (!e) return;
    clearTimeout(this.tipTimer);
    e.hidden = false; e.textContent = t(key);
    if (ms) this.tipTimer = window.setTimeout(() => this.clearTip(), ms);
  }
  clearTip(): void { clearTimeout(this.tipTimer); const e = this.$('.tip'); if (e) e.hidden = true; }

  // ---------- results ----------
  win(app: App, r: { stars: number; gems: number; left: number; chest: boolean; city: number }): void {
    this.clearTip();
    const show = app.isShow, doubleOk = r.gems > 0 && !show;
    const cityName = t(`city_${CITIES[r.city % CITIES.length].id}` as Key);
    const m = this.modal('win', `
      <h2>${r.chest ? t('chest', { city: cityName }) : t('win')}</h2>
      <div class="stars">${[0, 1, 2].map((i) => `<span class="${i < r.stars ? 'on' : ''}" style="--i:${i}">${I.star}</span>`).join('')}</div>
      <dl><div><dt>${t('score')}</dt><dd>${fmt(app.state.score)}</dd></div><div><dt>${t('bestChain')}</dt><dd>x${app.state.maxChain}</dd></div><div><dt>${t('moves')}</dt><dd>+${r.left}</dd></div></dl>
      ${r.chest ? `<div class="chestbox">${I.gift}<p>${t('chestBody')}</p><div class="grants">${this.items(economy.cityChest)}</div></div>` : ''}
      ${r.gems ? `<div class="earn">${I.gem}<b>+<span>${r.gems}</span></b></div>` : ''}
      ${show ? `<button class="cta" data-a="share">${t('share')}</button><button class="ghostbtn" data-a="home">${t('home')}</button>`
        : `<button class="cta" data-a="next">${t('next')}</button>${doubleOk ? `<button class="adbtn" data-a="double">${I.ad}${t('double')}</button>` : ''}<button class="ghostbtn" data-a="home">${t('home')}</button>`}
      ${!show && !save.noAds && save.lastAdAt && Date.now() - save.lastAdAt < 60000 ? `<button class="link" data-a="noads">${t('removeAds')} · ${product('remove_ads_forever').price}</button>` : ''}`, {
      next: () => { this.closeAll(); this.app.play(); },
      home: () => { this.closeAll(); this.app.goHome(); },
      share: () => this.share(save.show.result),
      noads: () => this.offer('remove_ads_forever', 'after_ad'),
      double: async (b) => {
        if (!(await watchRewarded('double'))) { if (adsMode === 'live') this.toast('adFail'); return; }
        save.gems += r.gems; persist(); track('gems_earn', { n: r.gems, source: 'double' });
        b.remove(); this.$('.earn span', m)!.textContent = String(r.gems * 2); this.wallet(); audio.coin(3);
      },
    }, false);
    for (let i = 0; i < r.stars; i++) setTimeout(() => { audio.star(i); buzz('light'); }, 260 + i * 230);
  }

  fail(app: App, why: 'moves' | 'stuck'): void {
    this.clearTip();
    const left = app.state.total - app.state.launched, cost = economy.continue.cost[app.usedContinues];
    const what = why === 'moves' ? t('addMoves', { n: economy.continue.moves }) : t('addTube');
    const adWhat = why === 'moves' ? t('addMoves', { n: economy.rewardedMoves }) : t('addTube');
    const bonusNow = !app.isShow && streakMoves(save.winStreak) > 0;
    // Paid rescue only from the second loss on the same level, at most once a day.
    const offer = !app.isShow && save.lossesHere >= 1 && save.lastOffer !== today();
    if (offer) { save.lastOffer = today(); persist(); track('iap_view', { product: 'out_of_moves_offer' }); }
    const colors = [...new Set(app.state.tubes.flat().map((s) => s & 15))];
    this.modal('fail', `
      <h2>${t(why === 'moves' ? 'failMoves' : 'failStuck')}</h2>
      <p class="near">${left === 1 ? t('left1') : t('left', { n: left })}</p>
      <div class="shells">${colors.map((c) => `<img alt="" src="${shellDataUrl(c)}">`).join('')}</div>
      ${cost !== undefined ? `<button class="cta gemcta" data-a="gems">${what}${this.cost(cost)}</button>` : ''}
      ${!app.usedAdMoves ? `<button class="adbtn" data-a="ad">${I.ad}${adWhat} · ${t('free')}</button>` : ''}
      <button class="cta alt" data-a="again">${t('retry')}</button>
      ${offer ? `<button class="offer" data-a="offer"><b>${t('rescue')}</b><span>${this.grantHtml('out_of_moves_offer')}</span><em>${product('out_of_moves_offer').price}</em></button>` : ''}
      ${bonusNow ? `<p class="note">${save.shields > 0 ? `${I.shield} ${t('shield')}: ${save.shields}` : `${I.flame} ${t('streakDrop', { a: save.winStreak, b: streakAfterLoss(save.winStreak) })}`}</p>` : ''}
      <button class="ghostbtn" data-a="home">${t('home')}</button>`, {
      gems: () => { if (!app.continueWithGems(why)) this.shop('continue'); },
      ad: async () => { if (!(await app.continueWithAd(why)) && adsMode === 'live') this.toast('adFail'); },
      again: () => { if (app.giveUp() === 'shield') this.toast('shieldUsed'); app.again(); },
      home: () => { if (app.giveUp() === 'shield') this.toast('shieldUsed'); app.goHome(); },
      offer: () => this.purchase('out_of_moves_offer', 'fail'),
    }, false);
  }

  // ---------- shop ----------
  private items(g: Record<string, unknown>): Html {
    const icon: Record<string, string> = { gems: I.gem, undo: I.undo, tube: I.tube, remix: I.remix, shield: I.shield, moves: '' };
    return Object.entries(g).filter(([k]) => k in icon).map(([k, v]) => (k === 'moves' ? `<span>${t('addMoves', { n: v as number })}</span>` : `<span>${icon[k]}${v}</span>`)).join('');
  }
  private grantHtml(id: string): Html { return this.items(product(id).grant as Record<string, unknown>); }
  private async purchase(id: string, source: string): Promise<boolean> {
    const r = await buy(id, source);
    if (r === 'error') this.toast('buyError');
    if (r === 'ok') { this.toast('thanks'); audio.win(); buzz('success'); this.wallet(); if (this.app.mode === 'play') this.boosters(this.app); }
    return r === 'ok';
  }
  offer(id: string, source: string): void {
    track('iap_view', { product: id, source });
    const p = product(id), ads = id === 'remove_ads_forever';
    const m = this.modal('single', `<h2>${t(ads ? 'removeAds' : 'starter')}</h2><p>${ads ? t('removeAdsBody', { n: p.grant.gems! }) : t('once')}</p>
      <div class="grants big">${this.grantHtml(id)}</div><button class="cta" data-a="buy">${t('buy')} · ${p.price}</button>`, {
      buy: async () => { if (await this.purchase(id, source)) { this.$('[data-a=close]', m)?.click(); m.remove(); this.modals = this.modals.filter((k) => k !== m); if (this.app.mode === 'home') this.home(); } },
    });
  }
  shop(source: string): void {
    track('iap_view', { source });
    const own = (id: string) => save.owned.includes(id);
    const price = (id: string) => (own(id) ? `<em class="own">${t('owned')}</em>` : `<em>${product(id).price}</em>`);
    const full = economy.piggy.full, piggyReady = save.piggy >= full;
    const adLeft = economy.ads.rewardedGemsPerDay - (save.adGems.date === today() ? save.adGems.n : 0);
    const body = () => `<h2>${t('shop')}</h2><div class="list">
      <button class="row hero" data-a="buy" data-id="remove_ads_forever" ${save.noAds ? 'disabled' : ''}><div><b>${t('removeAds')}</b><small>${t('removeAdsBody', { n: 500 })}</small></div>${price('remove_ads_forever')}</button>
      ${own('starter_pack') ? '' : `<button class="row" data-a="buy" data-id="starter_pack"><div><b>${t('starter')}</b><small class="grants">${this.grantHtml('starter_pack')}</small></div>${price('starter_pack')}</button>`}
      <div class="grid">${catalog.filter((p) => p.id.startsWith('gems_')).map((p) => `<button class="gemcard" data-a="buy" data-id="${p.id}">${I.gem}<b>${fmt(p.grant.gems!)}</b><em>${p.price}</em></button>`).join('')}
      <button class="gemcard adcard" data-a="adgems" ${adLeft > 0 ? '' : 'disabled'}>${I.ad}<b>+${economy.ads.rewardedGems}</b><em>${t('free')} ${Math.max(0, adLeft)}/${economy.ads.rewardedGemsPerDay}</em></button></div>
      <button class="row" data-a="buy" data-id="piggy_bank" ${piggyReady ? '' : 'disabled'}><div><b>${I.pig} ${t('piggy')} ${fmt(save.piggy)}/${fmt(full)}</b><small>${t('piggyBody', { n: full })}</small><div class="bar"><i style="width:${(save.piggy / full) * 100}%"></i></div></div>${price('piggy_bank')}</button>
      <button class="row" data-a="buy" data-id="streak_shield_3"><div><b>${I.shield} ${t('shield')} x3</b><small>${t('streak')}: ${save.winStreak} · ${t('shield')}: ${save.shields}</small></div>${price('streak_shield_3')}</button>
      </div><button class="link" data-a="restore">${t('restore')}</button>`;
    const m = this.modal('shop', `<div class="body">${body()}</div>`, {
      buy: async (b) => { if (await this.purchase(b.dataset.id!, source)) { this.closeModal(m); if (source === 'home') this.home(); else if (!this.app.isShow || this.app.mode === 'play') this.refreshFail(); } },
      adgems: async () => {
        if (!(await watchRewarded('shop_gems'))) return;
        save.adGems = save.adGems.date === today() ? { date: today(), n: save.adGems.n + 1 } : { date: today(), n: 1 };
        save.gems += economy.ads.rewardedGems; persist(); track('gems_earn', { n: economy.ads.rewardedGems, source: 'ad' }); audio.coin(2);
        this.closeModal(m); this.shop(source);
      },
      restore: async () => { try { this.toast('restored', { n: await restore() }); } catch { this.toast('buyError'); } },
    });
  }
  private closeModal(m: HTMLElement): void { m.remove(); this.modals = this.modals.filter((k) => k !== m); this.wallet(); }
  private refreshFail(): void { this.wallet(); }

  buyBooster(app: App, k: Booster): void {
    const cost = economy.boosterCost[k];
    const m = this.modal('single', `<div class="bigicon">${I[k]}</div><h2>${t(k)}</h2><p>${t(`${k}Body` as Key)}</p><button class="cta gemcta" data-a="buy">${t('buy')}${this.cost(cost)}</button>`, {
      buy: () => {
        if (save.gems < cost) { this.toast('notEnough'); this.closeModal(m); this.shop('booster'); return; }
        save.gems -= cost; save[k]++; persist(); track('gems_spend', { n: cost, on: k });
        this.closeModal(m); this.boosters(app); void app.booster(k);
      },
    });
  }

  // ---------- other screens ----------
  gift(): void {
    const ready = save.daily.last !== today(), day = save.daily.day % 7;
    const m = this.modal('gift', `<h2>${t('gift')}</h2><p>${t('giftBody')}</p><div class="days">${economy.daily.map((g, i) => `<div class="${i < day ? 'done' : i === day && ready ? 'now' : ''}"><small>${i + 1}</small>${this.items(g)}</div>`).join('')}</div>
      <button class="cta" data-a="claim" ${ready ? '' : 'disabled'}>${ready ? t('claim') : t('claimed')}</button>`, {
      claim: () => {
        const g = economy.daily[day] as { gems?: number; undo?: number; remix?: number; tube?: number; shield?: number };
        save.gems += g.gems ?? 0; save.undo += g.undo ?? 0; save.remix += g.remix ?? 0; save.tube += g.tube ?? 0; save.shields += g.shield ?? 0;
        save.daily = { last: today(), day: save.daily.day + 1 }; persist();
        track('daily_claim', { day: day + 1 }); audio.coin(4); buzz('success');
        this.closeModal(m); this.home();
      },
    });
  }
  show(): void {
    const done = save.show.date === today();
    this.modal('single', `<div class="bigicon">${I.cal}</div><h2>${t('show')} #${showNumber(today())}</h2>${done ? `<p>${t('showDone')}</p><pre>${save.show.result}</pre><button class="cta" data-a="share">${t('share')}</button><button class="ghostbtn" data-a="go">${t('retry')}</button>` : `<p>${t('showBody')}</p><button class="cta" data-a="go">${t('play')}</button>`}`, {
      go: () => { this.closeAll(); this.app.playShow(); }, share: () => this.share(save.show.result),
    });
  }
  private async share(text: string): Promise<void> {
    try {
      if (Capacitor.isNativePlatform()) { await Share.share({ text }); return; }
      if (navigator.share) { await navigator.share({ text }); return; }
      await navigator.clipboard.writeText(text); this.toast('copied');
    } catch { /* player closed the share sheet */ }
  }
  album(): void {
    const now = cityOf(save.level), lap = Math.floor(now / CITIES.length) * CITIES.length;
    this.modal('album', `<h2>${t('album')}</h2><div class="cities">${CITIES.map((c, k) => {
      const i = lap && k > now - lap ? lap - CITIES.length + k : lap + k, open = i <= now; // after a full lap every card stays open
      const st = save.stars.slice(i * 10, i * 10 + 10).reduce((a, b) => a + (b || 0), 0);
      return `<figure class="${open ? '' : 'off'}${i === now ? ' here' : ''}"><img src="${postcard(c.id)}" alt="" loading="lazy"><figcaption><b>${t(`city_${c.id}` as Key)}</b><small>${open ? `${st}/30 ★` : t('locked', { n: i * 10 + 1 })}</small></figcaption></figure>`;
    }).join('')}</div>`, {});
    this.$('.album .here')?.scrollIntoView({ block: 'nearest' });
  }
  /** Covers the screen with the next stop's postcard while its look is being built. */
  travel(stop: number, arrive: () => void): void {
    this.closeAll(); this.clearTip(); document.querySelector('.travel')?.remove();
    const c = cityAt(stop), el = document.createElement('div'); el.className = 'travel';
    el.innerHTML = `<div><img src="${postcard(c.id)}" alt=""><p>${t('nextStop')}</p><h2>${t(`city_${c.id}` as Key)}</h2></div>`; document.body.append(el);
    void signPicture(c.id, t(`city_${c.id}` as Key)).then((sign) => { sign.setAttribute('aria-hidden', 'true'); el.querySelector('img')?.after(sign); });
    const picture = el.querySelector('img')!, shown = Promise.race([picture.decode().catch(() => {}), new Promise((r) => setTimeout(r, 500))]);
    void shown.then(() => setTimeout(() => { arrive(); setTimeout(() => { el.classList.add('gone'); setTimeout(() => el.remove(), 420); }, 900); }, 420));
  }
  settings(): void {
    const s = save.settings, inLevel = this.app.mode === 'play';
    const sw = (k: 'sound' | 'music' | 'haptics' | 'calm') => `<label class="sw"><span>${t(k)}</span><input type="checkbox" data-s="${k}" ${s[k] ? 'checked' : ''}><i></i></label>`;
    const m = this.modal('settings', `<h2>${t('settings')}</h2>${sw('sound')}${sw('music')}${sw('haptics')}${sw('calm')}
      <label class="sw"><span>${t('lang')}</span><select>${LANGS.map(([k, n]) => `<option value="${k}" ${k === currentLang() ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      ${inLevel ? `<button class="cta alt" data-a="restart">${t('restart')}</button><button class="ghostbtn" data-a="quit">${t('home')}</button>` : `<button class="link" data-a="restore">${t('restore')}</button>`}
      ${release.privacyPolicyUrl ? `<a class="link" href="${release.privacyPolicyUrl}" target="_blank" rel="noopener">${t('privacy')}</a>` : ''}
      ${adsMode === 'live' ? `<button class="link" data-a="adprivacy">${t('adPrivacy')}</button>` : ''}`, {
      restart: () => { if (this.app.giveUp() === 'shield') this.toast('shieldUsed'); this.closeAll(); this.app.again(); },
      quit: () => { this.closeAll(); this.app.goHome(); }, // the board is saved, so leaving costs nothing
      restore: async () => { try { this.toast('restored', { n: await restore() }); } catch { this.toast('buyError'); } },
      adprivacy: () => openAdPrivacy(),
    });
    m.addEventListener('change', (e) => {
      const el = e.target as HTMLInputElement;
      if (el.dataset.s) { (s as any)[el.dataset.s] = el.checked; this.app.stage.fx.calm = s.calm; audio.unlock(); audio.refresh(); }
      else { s.lang = el.value; document.documentElement.lang = s.lang; this.app.stage.nameSign(); this.closeAll(); if (inLevel) { this.level(this.app, 0); } else this.home(); this.settings(); }
      persist();
    });
  }
}
