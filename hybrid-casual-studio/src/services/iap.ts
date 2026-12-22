/**
 * In-app purchases. The game only talks to this file. Mock mode opens a clearly labelled
 * test sheet; live mode uses RevenueCat (Google Play Billing / StoreKit underneath).
 */
import { Capacitor } from '@capacitor/core';
import products from '../config/products.json';
import release from '../config/release.json';
import { persist, save } from './save';
import { track } from './analytics';

export interface Grant { gems?: number; undo?: number; remix?: number; tube?: number; shield?: number; moves?: number; noAds?: boolean; piggy?: boolean }
export interface Product { id: string; kind: 'permanent' | 'once' | 'consumable'; usd: number; grant: Grant; price: string; amount: number; currency: string }
type Outcome = { ok: true; tx: string } | { ok: false; reason: 'cancelled' | 'error' };

export const catalog: Product[] = (products as Omit<Product, 'price' | 'amount' | 'currency'>[]).map((p) => ({ ...p, price: `$${p.usd.toFixed(2)}`, amount: p.usd, currency: 'USD' }));
export const product = (id: string) => catalog.find((p) => p.id === id)!;

/** Real-money value of a gem price, based on the smallest pack (EU consumer guidance asks for this). */
export function gemValue(gems: number): string {
  const p = product('gems_100'), v = (p.amount / 100) * gems;
  try { return new Intl.NumberFormat(document.documentElement.lang || 'en', { style: 'currency', currency: p.currency }).format(v); } catch { return `${v.toFixed(2)} ${p.currency}`; }
}

/** Set by the game: applies "+10 moves" to the running level. Returns false when no level is waiting for them. */
let onMoves: (n: number) => boolean = () => false;
export const setMovesHandler = (f: (n: number) => boolean) => { onMoves = f; };
/** Paid moves that arrive too late (app was closed) are given as gems instead of being lost. */
const GEMS_PER_LATE_MOVE = 20;

/** Gives the content of a purchase exactly once per transaction id. */
export function fulfil(p: Product, tx: string): boolean {
  if (save.grantedTx.includes(tx)) return false;
  const g = p.grant;
  if (g.noAds) save.noAds = true;
  save.gems += g.gems ?? 0;
  save.undo += g.undo ?? 0;
  save.remix += g.remix ?? 0;
  save.tube += g.tube ?? 0;
  save.shields += g.shield ?? 0;
  if (g.piggy) { save.gems += save.piggy; save.piggy = 0; }
  if (p.kind !== 'consumable' && !save.owned.includes(p.id)) save.owned.push(p.id);
  save.grantedTx.push(tx);
  persist();
  if (g.moves && !onMoves(g.moves)) { save.gems += g.moves * GEMS_PER_LATE_MOVE; persist(); }
  return true;
}

interface Store {
  init(): Promise<void>;
  buy(p: Product): Promise<Outcome>;
  /** ids of permanent products the account owns */
  restore(): Promise<string[]>;
}

class MockStore implements Store {
  async init() {}
  buy(p: Product): Promise<Outcome> {
    return new Promise((done) => {
      const el = document.createElement('div');
      el.className = 'mock-buy';
      el.innerHTML = `<div><b>TEST PURCHASE</b><p>${p.id}<br><strong>${p.price}</strong></p><p>No real money is charged.</p><button data-r="1">Buy (test)</button><button data-r="0">Cancel</button></div>`;
      el.addEventListener('click', (e) => {
        const r = (e.target as HTMLElement).dataset.r;
        if (!r) return;
        el.remove();
        done(r === '1' ? { ok: true, tx: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` } : { ok: false, reason: 'cancelled' });
      });
      document.body.append(el);
    });
  }
  async restore() { return save.owned.filter((id) => product(id)?.kind === 'permanent'); }
}

class RevenueCatStore implements Store {
  private rc!: typeof import('@revenuecat/purchases-capacitor');
  private items = new Map<string, any>();
  async init() {
    this.rc = await import('@revenuecat/purchases-capacitor');
    const apiKey = Capacitor.getPlatform() === 'ios' ? release.revenueCatIosKey : release.revenueCatAndroidKey;
    await this.rc.Purchases.configure({ apiKey });
    const { products: list } = await this.rc.Purchases.getProducts({
      productIdentifiers: catalog.map((p) => p.id), type: this.rc.PRODUCT_CATEGORY.NON_SUBSCRIPTION,
    });
    for (const sp of list) {
      this.items.set(sp.identifier, sp);
      const mine = catalog.find((p) => p.id === sp.identifier);
      if (mine) { mine.price = sp.priceString; mine.amount = sp.price; mine.currency = sp.currencyCode; } // real local price
    }
    await this.reconcile();
  }
  /** Hands out purchases that were paid but never delivered (app closed mid-purchase, slow card...). */
  private async reconcile() {
    const { customerInfo } = await this.rc.Purchases.getCustomerInfo();
    for (const t of customerInfo.nonSubscriptionTransactions) {
      const p = catalog.find((x) => x.id === t.productIdentifier);
      if (!p) continue;
      if (!save.txSynced && p.kind !== 'permanent') { if (!save.grantedTx.includes(t.transactionIdentifier)) save.grantedTx.push(t.transactionIdentifier); }
      else if (p.kind === 'permanent' && !save.txSynced) { save.noAds = true; if (!save.owned.includes(p.id)) save.owned.push(p.id); save.grantedTx.push(t.transactionIdentifier); }
      else fulfil(p, t.transactionIdentifier);
    }
    save.txSynced = true;
    persist();
  }
  async buy(p: Product): Promise<Outcome> {
    const sp = this.items.get(p.id);
    if (!sp) return { ok: false, reason: 'error' };
    try {
      const r = await this.rc.Purchases.purchaseStoreProduct({ product: sp });
      return { ok: true, tx: r.transaction.transactionIdentifier };
    } catch (e: any) {
      return { ok: false, reason: e?.userCancelled || e?.code === this.rc.PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR ? 'cancelled' : 'error' };
    }
  }
  async restore() {
    const { customerInfo } = await this.rc.Purchases.restorePurchases();
    return customerInfo.allPurchasedProductIdentifiers.filter((id) => product(id)?.kind === 'permanent');
  }
}

const live = release.iap === 'live' && Capacitor.isNativePlatform();
const store: Store = live ? new RevenueCatStore() : new MockStore();
export const iapMode = live ? 'live' : 'mock';

export async function initIap(): Promise<void> {
  try { await store.init(); } catch (e) { track('error', { where: 'iap_init', msg: String(e) }); }
}

export async function buy(id: string, source: string): Promise<'ok' | 'cancelled' | 'error'> {
  const p = product(id);
  track('iap_click', { product: id, usd: p.usd, source });
  const r = await store.buy(p).catch((): Outcome => ({ ok: false, reason: 'error' }));
  if (!r.ok) { track('iap_fail', { product: id, reason: r.reason, source }); return r.reason; }
  fulfil(p, r.tx);
  track('iap_success', { product: id, usd: p.usd, source, mode: iapMode });
  return 'ok';
}

export async function restore(): Promise<number> {
  const ids = await store.restore();
  for (const id of ids) {
    if (product(id).grant.noAds) save.noAds = true;
    if (!save.owned.includes(id)) save.owned.push(id);
  }
  persist();
  return ids.length;
}
