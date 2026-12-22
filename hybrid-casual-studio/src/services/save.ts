/** Player progress. One JSON blob in local storage, versioned and validated on load. */
import economy from '../config/economy.json';

export type Booster = 'undo' | 'remix' | 'tube';
export interface SaveData {
  v: 1;
  level: number;
  gems: number;
  undo: number; remix: number; tube: number;
  shields: number;
  noAds: boolean;
  owned: string[];
  winStreak: number; bestStreak: number;
  piggy: number;
  stars: number[];
  chests: number[];
  daily: { last: string; day: number };
  adGems: { date: string; n: number };
  /** best result of today's shared level */
  show: { date: string; score: number; result: string };
  /** half-finished level, so closing the app never costs progress */
  run: { level: number; json: string };
  lossesHere: number;
  lastOffer: string;
  winsSinceAd: number;
  lastAdAt: number;
  seen: string[];
  grantedTx: string[];
  txSynced: boolean;
  /** which cat sits on the terrace, 0..4 */
  cat: number;
  settings: { sound: boolean; music: boolean; haptics: boolean; calm: boolean; lang: string };
}
const KEY = 'sortacular-save-v1'; // the first working title; renaming the key would lose the progress of testers

export function freshSave(): SaveData {
  return {
    v: 1, level: 1, gems: economy.start.gems,
    undo: economy.start.undo, remix: economy.start.remix, tube: economy.start.tube,
    shields: 0, noAds: false, owned: [], winStreak: 0, bestStreak: 0, piggy: 0, stars: [], chests: [],
    daily: { last: '', day: 0 }, adGems: { date: '', n: 0 },
    show: { date: '', score: 0, result: '' }, run: { level: 0, json: '' }, lossesHere: 0, lastOffer: '', winsSinceAd: 0, lastAdAt: 0, seen: [],
    grantedTx: [], txSynced: false, cat: 1,
    settings: { sound: true, music: true, haptics: true, calm: false, lang: '' },
  };
}

/** Keeps every field whose type matches the default; anything corrupt falls back to the default. */
export function sanitize(raw: unknown): SaveData {
  const base = freshSave();
  if (!raw || typeof raw !== 'object') return base;
  const merge = (def: any, val: any): any => {
    if (Array.isArray(def)) return Array.isArray(val) ? val : def;
    if (def && typeof def === 'object') {
      const out: any = {};
      for (const k of Object.keys(def)) out[k] = merge(def[k], val && typeof val === 'object' ? val[k] : undefined);
      return out;
    }
    if (typeof val !== typeof def) return def;
    return typeof def === 'number' && (!Number.isFinite(val) || val < 0) ? def : val;
  };
  const s = merge(base, raw) as SaveData;
  s.v = 1;
  s.level = Math.max(1, Math.floor(s.level));
  s.cat = Math.floor(s.cat) % 5;
  return s;
}

function read(): SaveData {
  try { return sanitize(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { return freshSave(); }
}

export const save: SaveData = read();
export function persist(): void {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* storage blocked: play on without saving */ }
}
export function wipe(): void {
  Object.assign(save, freshSave());
  persist();
}
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const totalStars = () => save.stars.reduce((a, b) => a + (b || 0), 0);
