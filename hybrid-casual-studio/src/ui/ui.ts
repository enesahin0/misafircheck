/** HTML interface on top of the canvas: HUD, menus, shop, results. Text stays crisp and easy to edit. */
import { App as Native } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import economy from '../config/economy.json';
import release from '../config/release.json';
import { CITIES, cityAt, cityOf } from '../game/city';
import type { App } from '../game/app';
import { streakAfterLoss, streakMoves } from '../game/app';
import type { MoveResult, State } from '../core/rules';
import { FINALE_CHAIN, FUSE_MOVES, starsFor } from '../core/rules';
import { showNumber } from '../core/show';
import { adsMode, openAdPrivacy, watchRewarded } from '../services/ads';
import { track } from '../services/analytics';
import { audio } from '../services/audio';
import { buzz } from '../services/haptics';
import { buy, catalog, gemValue, product, restore } from '../services/iap';
import { LANGS, currentLang, t, type Key } from '../services/i18n';
import { persist, save, today, totalStars, type Booster } from '../services/save';

/** Pictures from tools/art, by file name */
const files = import.meta.glob<string>('../assets/kit/*.webp', { eager: true, query: '?url', import: 'default' });
const kit = (name: string): string => files[`../assets/kit/${name}.webp`] ?? '';
const icon = (name: string): Html => `<img class="i" src="${kit(`i-${name}`)}" alt="" draggable="false">`;
const I = { gem: icon('gem'), star: icon('star'), play: icon('play'), gear: icon('gear'), bag: icon('bag'), globe: icon('globe'), gift: icon('gift'), ticket: icon('ticket'), undo: icon('undo'), tube: icon('tube'), remix: icon('mix'), shield: icon('shield'), flame: icon('flame'), pig: icon('pig'), ad: icon('ad'), home: icon('home'), rocket: icon('rocket'), paw: icon('paw'), coin: icon('coin'), lock: icon('lock') };
const CATS = 5;
type Html = string;
const fmt = (n: number) => n.toLocaleString(currentLang());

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
  private modal(cls: string, title: string, html: Html, actions: Record<string, (b: HTMLElement) => unknown>, closable = true, above: Html = ''): HTMLElement {
    const m = document.createElement('div');
    m.className = `modal ${cls}`;
    m.innerHTML = `<div class="wrap">${above}<div class="card" role="dialog" aria-modal="true"><h2${title.length > 20 ? ' class="tight"' : ''}><span>${title}</span></h2>${closable ? `<button class="x" data-a="close" aria-label="${t('close')}"></button>` : ''}<div class="scroll">${html}</div></div></div>`;
    const close = () => { m.remove(); this.modals = this.modals.filter((k) => k !== m); this.wallet(); };
    this.wire(m, { close, ...actions });
    if (closable) m.addEventListener('click', (e) => { if (e.target === m || (e.target as HTMLElement).className === 'wrap') close(); });
    this.root.append(m); this.modals.push(m);
    return m;
  }
  private back(): void {
    const top = this.modals.at(-1);
    if (top) { this.$('[data-a=close]', top)?.click(); return; }
    if (this.app.mode === 'play') this.settings(); else void Native.minimizeApp();
  }
  private walletHtml(): Html { return `<button class="pill wallet" data-a="shop" aria-label="${t('shop')}">${I.gem}<b class="gems">${fmt(save.gems)}</b><i class="plus"></i></button>`; }
  private purse(): Html { return `<span class="pill purse">${I.gem}<b class="gems">${fmt(save.gems)}</b></span>`; }
  private cat(k = save.cat): Html { return `<img class="body" src="${kit(`cat${k}`)}" alt="" draggable="false"><img class="blink" src="${kit(`blink${k}`)}" alt="" draggable="false">`; }
  private sign(city: number): Html { const name = t(`city_${cityAt(city).id}` as Key); return `<div class="sign${name.length > 9 ? ' w3' : name.length > 6 ? ' w2' : ''}"><span>${name}</span></div>`; }
  wallet(): void { document.querySelectorAll('.gems').forEach((e) => { e.textContent = fmt(save.gems); }); }
  private cost(gems: number): Html { return `<span class="cost">${I.gem}${gems}<small>≈ ${gemValue(gems)}</small></span>`; }

  // ---------- home ----------
  home(): void {
    this.closeAll(); this.clearTip();
    document.documentElement.lang = currentLang();
    const n = save.level, city = cityOf(n), p = (n - 1) % 10, giftReady = save.daily.last !== today(), showDone = save.show.date === today();
    const starterOn = n >= economy.starterOfferFromLevel && !save.owned.includes('starter_pack');
    const tile = (a: string, pic: Html, label: string, badge = '') => `<button class="tile" data-a="${a}">${pic}<b class="o">${label}</b>${badge ? `<i class="badge">${badge}</i>` : ''}</button>`;
    const tab = (a: string, pic: Html, label: string, on = false, dot = false) => `<button class="${on ? 'on' : ''}" data-a="${a}"${on ? ' aria-current="page"' : ''}>${pic}<b class="o">${label}</b>${dot ? '<i class="badge">!</i>' : ''}</button>`;
    this.root.innerHTML = `
      <div class="home">
        <button class="mascot" data-a="pet" aria-label="${t(`cat${save.cat}` as Key)}">${this.cat()}</button>
        <header>${this.walletHtml()}<span class="pill">${I.star}<b>${fmt(totalStars())}</b></span><span class="sp"></span><button class="round" data-a="settings" aria-label="${t('settings')}">${I.gear}</button></header>
        <h1 class="logo"><img src="${kit('logo')}" alt="Popati" draggable="false"></h1>
        ${this.sign(city)}
        <div class="trip"><i style="width:${p * 10}%"></i><b class="o">${p}/10</b></div>
        <div class="side left">${tile('gift', I.gift, t('giftShort'), giftReady ? '1' : '')}</div>
        <div class="side right">${starterOn ? tile('starter', I.coin, t('offerShort')) : ''}${save.winStreak >= 2 ? tile('streak', I.rocket, `${t('streakShort')} ${save.winStreak}`) : ''}</div>
        <span class="sp"></span>
        <button class="cta play" data-a="play"><span class="o">${t('level', { n })}</span></button>
        <nav>${tab('shop', I.bag, t('shop'))}${tab('cats', I.paw, t('cats'))}${tab('home', I.home, t('home'), true)}${tab('album', I.globe, t('cities'))}${tab('show', I.ticket, t('showShort'), false, !showDone)}</nav>
      </div>`;
    const home = this.$('.home')!;
    this.wire(home, {
      play: () => this.app.play(), shop: () => this.shop('home'), settings: () => this.settings(), album: () => this.album(), cats: () => this.cats(), pet: (b) => this.pet(b), home: () => {},
      gift: () => this.gift(), show: () => this.show(), starter: () => this.offer('starter_pack', 'home'),
      streak: () => this.message(`${t('streak')}: ${save.winStreak} · ${t('addMoves', { n: streakMoves(save.winStreak) })}`),
    });
  }
  /** The cat hops when it is stroked. */
  private pet(b: HTMLElement): void {
    b.animate([{ transform: 'none' }, { transform: 'scale(1.05,.93)', offset: 0.2 }, { transform: 'translateY(-7%) scale(.97,1.04)', offset: 0.5 }, { transform: 'scale(1.04,.95)', offset: 0.8 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' });
    const s = this.app.stage; s.fx.burst(s.vw * (0.3 + Math.random() * 0.4), s.vh * 0.3, Math.floor(Math.random() * 9), 0.6); audio.reveal();
  }

  // ---------- HUD ----------
  level(app: App, bonus: number): void {
    this.closeAll();
    const d = app.def, tag = app.isShow ? t('show') : d.tag === 'hard' ? t('hard') : d.tag === 'finale' ? t('finale') : '';
    this.root.innerHTML = `
      <div class="hud ${d.tag}">
        <header><div class="lv"><small class="o">${app.isShow ? t('showShort') : t('levelWord')}</small><b class="o">${app.isShow ? `#${-d.id}` : d.id}</b></div>
          <div class="mid"><b class="moves">${app.state.moves}</b><small>${t('moves')}</small></div>
          <div class="live">${I.star.repeat(3)}</div></header>
        ${this.sign(cityOf(app.isShow ? save.level : d.id))}
        ${tag ? `<div class="tag o">${tag}</div>` : ''}
        <div class="chain" aria-live="polite"></div>
        <div class="tip" hidden></div>
        <footer>${(['undo', 'tube', 'remix'] as Booster[]).map((k) => `<button class="boost" data-a="${k}" data-k="${k}">${I[k]}<b class="o">${t(k)}</b><i class="badge"></i></button>`).join('')}<button class="boost" data-a="menu">${I.gear}<b class="o">${t('settings')}</b></button></footer>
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
    this.hud.querySelectorAll<HTMLButtonElement>('.boost[data-k]').forEach((b) => {
      const k = b.dataset.k as Booster, locked = !app.isShow && save.level < economy.boosterUnlock[k];
      b.disabled = locked;
      b.title = locked ? t('locked', { n: economy.boosterUnlock[k] }) : t(k);
      const c = this.$('i.badge', b)!; c.className = `badge${locked ? ' lock' : save[k] > 0 ? '' : ' more'}`; c.textContent = locked || save[k] <= 0 ? '' : String(save[k]);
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
  score(s: State): void { const n = this.app.isShow ? (s.launched ? 3 : 0) : s.launched ? starsFor(this.app.def, s.score) : 0; this.root.querySelectorAll('.live .i').forEach((e, k) => e.classList.toggle('on', k < n)); }
  chain(s: State): void {
    const c = this.$('.chain'); if (!c) return;
    this.hud.classList.toggle('burning', s.chain > 0);
    c.className = `chain${s.chain ? ' on' : ''}${s.chain >= FINALE_CHAIN ? ' hot' : ''}`;
    c.innerHTML = s.chain ? `<b>${t('chain', { n: s.chain })}</b><small>${t('fuseHint', { n: s.fuse || FUSE_MOVES })}</small>` : '';
  }
  hype(r: MoveResult, x: number, y: number): void {
    const word = t(r.chain >= 4 ? 'w4' : (`w${r.chain}` as Key));
    if (r.chain < FINALE_CHAIN || r.chain === FINALE_CHAIN) this.pop(word, r.chain >= FINALE_CHAIN ? 'finale' : `h${r.chain}`);
    const p = document.createElement('div'); p.className = 'points'; p.textContent = `+${fmt(r.points)}`;
    p.style.left = `${Math.max(50, Math.min(this.app.stage.vw - 50, x))}px`; p.style.top = `${y + 46}px`;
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
    const e = document.createElement('div'); e.className = 'toast'; e.textContent = text; this.root.parentElement!.append(e); setTimeout(() => e.remove(), 2600);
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
    const m = this.modal('win', r.chest ? t('chest', { city: cityName }) : t('win'), `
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
    }, false, `<div class="peek">${this.cat()}</div>`);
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
    this.modal('fail', t(why === 'moves' ? 'failMoves' : 'failStuck'), `${this.purse()}
      <p class="near">${left === 1 ? t('left1') : t('left', { n: left })}</p>
      <div class="shells">${colors.map((c) => `<img alt="" src="${kit(`shell${c}`)}">`).join('')}</div>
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
    const pics: Record<string, string> = { gems: I.gem, undo: I.undo, tube: I.tube, remix: I.remix, shield: I.shield, moves: '' };
    return Object.entries(g).filter(([k]) => k in pics).map(([k, v]) => (k === 'moves' ? `<span>${t('addMoves', { n: v as number })}</span>` : `<span>${pics[k]}${v}</span>`)).join('');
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
    const m = this.modal('single', t(ads ? 'removeAds' : 'starter'), `<p>${ads ? t('removeAdsBody', { n: p.grant.gems! }) : t('once')}</p>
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
    const body = () => `${this.purse()}<div class="list">
      <button class="row hero" data-a="buy" data-id="remove_ads_forever" ${save.noAds ? 'disabled' : ''}><div><b>${t('removeAds')}</b><small>${t('removeAdsBody', { n: 500 })}</small></div>${price('remove_ads_forever')}</button>
      ${own('starter_pack') ? '' : `<button class="row" data-a="buy" data-id="starter_pack"><div><b>${t('starter')}</b><small class="grants">${this.grantHtml('starter_pack')}</small></div>${price('starter_pack')}</button>`}
      <div class="grid">${catalog.filter((p) => p.id.startsWith('gems_')).map((p) => `<button class="gemcard" data-a="buy" data-id="${p.id}">${I.gem}<b>${fmt(p.grant.gems!)}</b><em>${p.price}</em></button>`).join('')}
      <button class="gemcard adcard" data-a="adgems" ${adLeft > 0 ? '' : 'disabled'}>${I.ad}<b>+${economy.ads.rewardedGems}</b><em>${t('free')} ${Math.max(0, adLeft)}/${economy.ads.rewardedGemsPerDay}</em></button></div>
      <button class="row" data-a="buy" data-id="piggy_bank" ${piggyReady ? '' : 'disabled'}><div><b>${I.pig} ${t('piggy')} ${fmt(save.piggy)}/${fmt(full)}</b><small>${t('piggyBody', { n: full })}</small><div class="bar"><i style="width:${(save.piggy / full) * 100}%"></i></div></div>${price('piggy_bank')}</button>
      <button class="row" data-a="buy" data-id="streak_shield_3"><div><b>${I.shield} ${t('shield')} x3</b><small>${t('streak')}: ${save.winStreak} · ${t('shield')}: ${save.shields}</small></div>${price('streak_shield_3')}</button>
      </div><button class="link" data-a="restore">${t('restore')}</button>`;
    const m = this.modal('shop', t('shop'), `<div class="body">${body()}</div>`, {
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
    const m = this.modal('single', t(k), `${this.purse()}<div class="bigicon">${I[k]}</div><p>${t(`${k}Body` as Key)}</p><button class="cta gemcta" data-a="buy">${t('buy')}${this.cost(cost)}</button>`, {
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
    const m = this.modal('gift', t('gift'), `<p>${t('giftBody')}</p><div class="days">${economy.daily.map((g, i) => `<div class="${i < day ? 'done' : i === day && ready ? 'now' : ''}"><small>${i + 1}</small>${this.items(g)}</div>`).join('')}</div>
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
    this.modal('single', `${t('show')} #${showNumber(today())}`, `<div class="bigicon">${I.ticket}</div>${done ? `<p>${t('showDone')}</p><pre>${save.show.result}</pre><button class="cta" data-a="share">${t('share')}</button><button class="ghostbtn" data-a="go">${t('retry')}</button>` : `<p>${t('showBody')}</p><button class="cta" data-a="go">${t('play')}</button>`}`, {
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
    this.modal('album', t('album'), `<div class="list">${CITIES.map((c, k) => {
      const i = lap && k > now - lap ? lap - CITIES.length + k : lap + k, open = i <= now; // after a full lap every card stays open
      const st = save.stars.slice(i * 10, i * 10 + 10).reduce((a, b) => a + (b || 0), 0);
      return `<div class="row${open ? '' : ' off'}${i === now ? ' here' : ''}">${open ? (c.painted ? `<img class="scene" src="${kit('istanbul')}" alt="">` : I.globe) : I.lock}<div><b>${t(`city_${c.id}` as Key)}</b><small>${open ? `${st}/30 ★` : t('locked', { n: i * 10 + 1 })}</small></div></div>`;
    }).join('')}</div>`, {});
    this.$('.album .here')?.scrollIntoView({ block: 'nearest' });
  }
  /** Which cat sits on the terrace. */
  cats(): void {
    const m = this.modal('cats', t('cats'), `<p>${t('catsBody')}</p><div class="catlist">${Array.from({ length: CATS }, (_, k) => `<button class="${k === save.cat ? 'on' : ''}" data-a="pick" data-k="${k}" aria-pressed="${k === save.cat}"><span><img src="${kit(`cat${k}`)}" alt=""></span><b>${t(`cat${k}` as Key)}</b></button>`).join('')}</div>`, {
      pick: (b) => { save.cat = Number(b.dataset.k); persist(); track('cat_pick', { k: save.cat }); this.closeModal(m); this.home(); const c = this.$('.mascot'); if (c) this.pet(c); },
    });
  }
  /** Covers the screen while the tour moves on to its next stop. */
  travel(stop: number, arrive: () => void): void {
    this.closeAll(); this.clearTip(); document.querySelector('.travel')?.remove();
    const el = document.createElement('div'); el.className = 'travel';
    el.innerHTML = `<div><p class="o">${t('nextStop')}</p>${this.sign(stop)}<div class="ride">${this.cat()}</div></div>`; this.root.parentElement!.append(el);
    setTimeout(() => { arrive(); setTimeout(() => { el.classList.add('gone'); setTimeout(() => el.remove(), 420); }, 1000); }, 420);
  }
  settings(): void {
    const s = save.settings, inLevel = this.app.mode === 'play';
    const sw = (k: 'sound' | 'music' | 'haptics' | 'calm') => `<label class="sw"><span>${t(k)}</span><input type="checkbox" data-s="${k}" ${s[k] ? 'checked' : ''}><i></i></label>`;
    const m = this.modal('settings', t('settings'), `${sw('sound')}${sw('music')}${sw('haptics')}${sw('calm')}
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
      else { s.lang = el.value; document.documentElement.lang = s.lang; this.closeAll(); if (inLevel) { this.level(this.app, 0); } else this.home(); this.settings(); }
      persist();
    });
  }
}
