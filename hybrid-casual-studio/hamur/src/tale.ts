// How it all began: four pictures before the first day. A tap turns the page.
import { type Guest, type Look, child, guest, master } from './crowd.ts'; import { snd } from './sound.ts'; import { lang } from './text.ts';
const T = {
  tr: { skip: 'Geç', go: 'Dükkâna gir', p: ['Bu sokakta küçük bir kurabiyeci vardı. Kemal Usta fırını yakınca bütün mahalle kurabiye kokardı.', 'Küçükken her gün camına yapışırdın. Usta da sana hep en güzel kurabiyeyi verirdi.', 'Sonra Kemal Usta yoruldu, fırın söndü. O günden beri mahallenin hiç keyfi yok.', 'Bir sabah kapına mektup geldi, içinde bir anahtar: “Fırın artık senin. Gel, sana her şeyi öğreteyim!”'] },
  en: { skip: 'Skip', go: 'Go inside', p: ['There was a little cookie shop in this street. When Master Kemal lit the oven, the whole street smelled of cookies.', 'As a child you pressed your nose against its window every day. He always gave you the best cookie.', 'Then Master Kemal grew tired and the oven went cold. Nobody has been cheerful here since.', 'One morning a letter came, with a key inside: “The bakery is yours now. Come, I will teach you everything!”'] },
};
interface Deps { F: HTMLElement; el: <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, parent?: Element, html?: string) => HTMLElementTagNameMap[K]; pic: (n: string, cls?: string, parent?: Element) => HTMLImageElement; btn: (cls: string, label: string, f: () => void, parent: Element) => HTMLButtonElement; portrait: (g: Guest, l: Look) => Promise<HTMLCanvasElement>; calm: boolean }
/** who stands where: middle and top of the figure and how wide it is, as parts of the picture */
type Who = [Guest, Look, number, number, number];
export function tell(d: Deps): Promise<void> {
  const { el, pic, btn } = d, t = T[lang], root = el('div', 'tale', d.F), view = el('div', 'tview', root), card = el('div', 'tcard', root), P = el('p', '', card), dots = el('div', 'tdots', card); t.p.forEach(() => el('i', '', dots));
  const people: Who[][] = [[[guest(9013, 'mild'), 'glad', 0.215, 0.485, 0.30], [guest(9014, 'mild'), 'glad', 0.79, 0.535, 0.27], [master(), 'glad', 0.51, 0.435, 0.36]], [[child(), 'glad', 0.5, 0.30, 0.46]], [[master(), 'sad', 0.52, 0.435, 0.36]], []], back = ['in_shop', 'in_street', 'in_dark', 'in_key'];
  const pages = back.map((b, i) => { const s = el('div', 'tpage p' + i, view), z = el('div', 'tz', s); pic(b, 'tb', z); const all = people[i]!.map(async ([g, l, x, y, w], n) => { const e = el('div', 'tw', z); e.style.cssText = `left:${(x - w / 2) * 100}%;top:${y * 100}%;width:${w * 100}%;animation-delay:${-n * 0.7}s`; e.append(await d.portrait(g, l)); }); if (i === 1) { void Promise.all(all).then(() => { pic('in_win', 'tb tf', z); el('u', 'breath', z); }); } return s; });
  return new Promise((done) => {
    let i = -1, busy = false; const end = () => { if (busy) return; busy = true; snd.play('door', { v: 0.5 }); root.classList.add('bye'); setTimeout(() => { root.remove(); done(); }, d.calm ? 80 : 520); };
    const next = () => { if (busy) return; if (i >= pages.length - 1) { end(); return; } i++; pages.forEach((p, k) => p.classList.toggle('on', k === i)); [...dots.children].forEach((e, k) => e.classList.toggle('on', k === i)); P.textContent = t.p[i]!; void P.animate([{ opacity: 0 }, { opacity: 1 }], 350); snd.play(i === 3 ? 'paper' : 'pop', { v: 0.4 }); if (i === 0 || i === 3) snd.tune([0, 4, 7, 12], 0.12, 0.35); if (i === 2) snd.tune([7, 3, 0], 0.22, 0.3); go.classList.toggle('last', i === 3); go.querySelector('span')!.textContent = i === 3 ? t.go : ''; };
    const go = btn('big red tgo', '<span></span>', next, card); pic('ic_play', '', go); view.addEventListener('pointerup', () => { snd.wake(); next(); }); btn('tskip', t.skip, end, root); next(); void root.offsetWidth; root.classList.add('on');
  });
}
