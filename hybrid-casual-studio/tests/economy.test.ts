// @vitest-environment node
import { beforeAll, describe, expect, it, vi } from 'vitest';

beforeAll(() => {
  const mem = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => mem.set(k, v) });
});

describe('ads policy', async () => {
  const { interstitialDue } = await import('../src/services/ads');
  const ok = { noAds: false, winsSinceAd: 6, lastAdAt: 0 }, now = 1e12;
  it('never shows a forced ad in the first 10 levels', () => { for (let l = 1; l <= 10; l++) expect(interstitialDue({ ...ok, winsSinceAd: 99 }, l, now)).toBe(false); });
  it('waits six wins and three minutes', () => {
    expect(interstitialDue(ok, 11, now)).toBe(true);
    expect(interstitialDue({ ...ok, winsSinceAd: 5 }, 30, now)).toBe(false);
    expect(interstitialDue({ ...ok, lastAdAt: now - 60000 }, 30, now)).toBe(false);
  });
  it('is silent forever after Remove Ads', () => expect(interstitialDue({ ...ok, noAds: true, winsSinceAd: 500 }, 300, now)).toBe(false));
});

describe('purchases', async () => {
  const { fulfil, product, setMovesHandler } = await import('../src/services/iap');
  const { save, sanitize, freshSave } = await import('../src/services/save');
  it('delivers a transaction exactly once', () => {
    const g = save.gems;
    expect(fulfil(product('gems_550'), 'tx1')).toBe(true);
    expect(fulfil(product('gems_550'), 'tx1')).toBe(false);
    expect(save.gems).toBe(g + 550);
  });
  it('remove ads is permanent and brings gems', () => { fulfil(product('remove_ads_forever'), 'tx2'); expect(save.noAds).toBe(true); expect(save.owned).toContain('remove_ads_forever'); });
  it('piggy bank empties into the wallet', () => { save.piggy = 800; const g = save.gems; fulfil(product('piggy_bank'), 'tx3'); expect([save.gems, save.piggy]).toEqual([g + 800, 0]); });
  it('late rescue moves become gems instead of disappearing', () => {
    setMovesHandler(() => false); const g = save.gems;
    fulfil(product('out_of_moves_offer'), 'tx4'); expect(save.gems).toBe(g + 100 + 100);
  });
  it('survives a damaged save file', () => {
    expect(sanitize('nonsense')).toEqual(freshSave());
    const s = sanitize({ level: 7, gems: 'many', undo: -4, settings: { sound: false } });
    expect([s.level, s.gems, s.undo, s.settings.sound, s.settings.music]).toEqual([7, 300, 2, false, true]);
  });
});

describe('translations', () => {
  it('every language has every key and the same placeholders', async () => {
    const en = (await import('../src/i18n/en.json')).default as Record<string, string>;
    const marks = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    for (const l of ['tr', 'de', 'fr', 'es']) {
      const d = (await import(`../src/i18n/${l}.json`)).default as Record<string, string>;
      expect(Object.keys(d)).toEqual(Object.keys(en));
      for (const k of Object.keys(en)) expect(marks(d[k]), `${l}.${k}`).toBe(marks(en[k]));
    }
  });
});
