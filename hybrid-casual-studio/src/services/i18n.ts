/** Add a language: copy en.json, translate it, register it here. */
import en from '../i18n/en.json';
import tr from '../i18n/tr.json';
import de from '../i18n/de.json';
import fr from '../i18n/fr.json';
import es from '../i18n/es.json';
import { save } from './save';

export type Key = keyof typeof en;
const dict: Record<string, Partial<Record<Key, string>>> = { en, tr, de, fr, es };
export const LANGS: [string, string][] = [['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['es', 'Español'], ['tr', 'Türkçe']];

export function currentLang(): string {
  if (save.settings.lang && dict[save.settings.lang]) return save.settings.lang;
  const l = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return dict[l] ? l : 'en';
}
export function t(key: Key, vars: Record<string, string | number> = {}): string {
  const s = dict[currentLang()][key] ?? en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
