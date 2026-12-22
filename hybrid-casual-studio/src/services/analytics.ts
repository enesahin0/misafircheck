/**
 * One place for every analytics event. Today events go to the console and a local
 * ring buffer; to go live, call setSink() with Firebase / GameAnalytics.
 */
export type EventName =
  | 'app_open' | 'level_start' | 'level_complete' | 'level_fail' | 'level_continue' | 'booster_use'
  | 'iap_view' | 'iap_click' | 'iap_success' | 'iap_fail' | 'ad_offer' | 'ad_watch' | 'ad_skip'
  | 'gems_earn' | 'gems_spend' | 'daily_claim' | 'chest_open' | 'tutorial_step' | 'cat_pick' | 'error';
type Params = Record<string, string | number | boolean>;
type Sink = (name: EventName, params: Params) => void;

const buffer: { t: number; name: EventName; params: Params }[] = [];
let sink: Sink | null = null;

export function track(name: EventName, params: Params = {}): void {
  buffer.push({ t: Date.now(), name, params });
  if (buffer.length > 300) buffer.shift();
  if (import.meta.env?.DEV) console.debug('[event]', name, params);
  try { sink?.(name, params); } catch { /* analytics must never break the game */ }
}
export function setSink(s: Sink): void { sink = s; }
export const recentEvents = () => buffer.slice();
