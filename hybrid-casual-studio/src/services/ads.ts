/**
 * Ads. Forced ads are rare by design (see economy.json > ads); rewarded ads only ever
 * start from a button the player pressed. Switch mock -> live in config/release.json.
 */
import { Capacitor } from '@capacitor/core';
import economy from '../config/economy.json';
import release from '../config/release.json';
import { persist, save } from './save';
import { track } from './analytics';

interface AdProvider {
  init(): Promise<void>;
  interstitial(): Promise<boolean>;
  rewarded(): Promise<boolean>;
}

/** Shows a clearly labelled fake ad so every flow can be tested without an AdMob account. */
class MockAds implements AdProvider {
  async init() {}
  interstitial() { return this.show(2, false); }
  rewarded() { return this.show(3, true); }
  private show(seconds: number, canCancel: boolean): Promise<boolean> {
    return new Promise((done) => {
      const el = document.createElement('div');
      el.className = 'mock-ad';
      el.innerHTML = `<b>TEST AD</b><span>${seconds}</span>${canCancel ? '<button>✕</button>' : ''}`;
      document.body.append(el);
      let left = seconds;
      const end = (ok: boolean) => { clearInterval(timer); el.remove(); done(ok); };
      const timer = setInterval(() => { if (--left <= 0) end(true); else el.querySelector('span')!.textContent = String(left); }, 1000);
      el.querySelector('button')?.addEventListener('click', () => end(false));
    });
  }
}

class AdMobAds implements AdProvider {
  private ids = Capacitor.getPlatform() === 'ios' ? release.admob.ios : release.admob.android;
  private allowed = false;
  private ready = { interstitial: false, rewarded: false };
  private api!: typeof import('@capacitor-community/admob');
  async init() {
    this.api = await import('@capacitor-community/admob');
    const { AdMob } = this.api;
    // Google UMP: shows the GDPR consent form in the EEA/UK/CH, does nothing elsewhere.
    let info = await AdMob.requestConsentInfo();
    if (info.isConsentFormAvailable && info.status === this.api.AdmobConsentStatus.REQUIRED) info = await AdMob.showConsentForm();
    this.allowed = info.canRequestAds;
    if (!this.allowed) return;
    await AdMob.initialize();
    this.loadRewarded();
    if (!save.noAds) this.loadInterstitial();
  }
  private loadInterstitial() {
    this.api.AdMob.prepareInterstitial({ adId: this.ids.interstitial, immersiveMode: true }).then(() => { this.ready.interstitial = true; }).catch(() => {});
  }
  private loadRewarded() {
    this.api.AdMob.prepareRewardVideoAd({ adId: this.ids.rewarded, immersiveMode: true }).then(() => { this.ready.rewarded = true; }).catch(() => {});
  }
  async interstitial() {
    if (!this.allowed) return false;
    if (!this.ready.interstitial) { this.loadInterstitial(); return false; }
    this.ready.interstitial = false;
    const { AdMob, InterstitialAdPluginEvents: E } = this.api;
    return this.run((on) => [on(AdMob.addListener(E.Dismissed, () => on.end(true))), on(AdMob.addListener(E.FailedToShow, () => on.end(false)))],
      () => AdMob.showInterstitial(), () => this.loadInterstitial());
  }
  async rewarded() {
    if (!this.allowed) return false;
    const { AdMob, RewardAdPluginEvents: E } = this.api;
    if (!this.ready.rewarded) {
      try { await AdMob.prepareRewardVideoAd({ adId: this.ids.rewarded, immersiveMode: true }); } catch { return false; }
    }
    this.ready.rewarded = false;
    let earned = false;
    return this.run((on) => [
      on(AdMob.addListener(E.Rewarded, () => { earned = true; })),
      on(AdMob.addListener(E.Dismissed, () => on.end(earned))),
      on(AdMob.addListener(E.FailedToShow, () => on.end(false))),
    ], () => AdMob.showRewardVideoAd(), () => this.loadRewarded());
  }
  /** Waits until the ad is really closed, then removes the listeners and preloads the next one. */
  private run(listen: (on: any) => unknown[], show: () => Promise<unknown>, reload: () => void): Promise<boolean> {
    return new Promise((done) => {
      const handles: Promise<{ remove(): Promise<void> }>[] = [];
      let finished = false;
      const on: any = (h: Promise<{ remove(): Promise<void> }>) => { handles.push(h); };
      on.end = (ok: boolean) => {
        if (finished) return;
        finished = true;
        handles.forEach((h) => h.then((x) => x.remove()).catch(() => {}));
        reload();
        done(ok);
      };
      listen(on);
      setTimeout(() => on.end(false), 180000); // a broken ad must never freeze the game
      Promise.all(handles).then(show).catch(() => on.end(false));
    });
  }
}

const live = release.ads === 'live' && Capacitor.isNativePlatform();
const provider: AdProvider = live ? new AdMobAds() : new MockAds();
export const adsMode = live ? 'live' : 'mock';

export async function initAds(): Promise<void> {
  try { await provider.init(); } catch (e) { track('error', { where: 'ads_init', msg: String(e) }); }
}

/** Pure decision, unit tested: may a forced ad appear after this win? */
export function interstitialDue(s: { noAds: boolean; winsSinceAd: number; lastAdAt: number }, levelJustWon: number, now: number): boolean {
  const a = economy.ads;
  return !s.noAds && levelJustWon > a.firstInterstitialAfterLevel && s.winsSinceAd >= a.interstitialEveryLevels
    && now - s.lastAdAt >= a.minSecondsBetween * 1000;
}

export async function maybeInterstitial(levelJustWon: number): Promise<void> {
  if (!interstitialDue(save, levelJustWon, Date.now())) return;
  const shown = await provider.interstitial().catch(() => false);
  if (shown) {
    save.winsSinceAd = 0; save.lastAdAt = Date.now(); persist();
    track('ad_watch', { type: 'interstitial', level: levelJustWon });
  }
}

/** Resolves true only when the player earned the reward. */
export async function watchRewarded(placement: string): Promise<boolean> {
  track('ad_offer', { placement });
  const ok = await provider.rewarded().catch(() => false);
  track(ok ? 'ad_watch' : 'ad_skip', { type: 'rewarded', placement });
  if (ok) { save.lastAdAt = Date.now(); persist(); } // a voluntary ad also delays the next forced one
  return ok;
}

/** Lets players in the EEA/UK change their consent later (required by Google). */
export async function openAdPrivacy(): Promise<void> {
  if (!live) return;
  const { AdMob } = await import('@capacitor-community/admob');
  await AdMob.showPrivacyOptionsForm();
}
