// The two O of MOOD: cookies that blink, look at each other, laugh and pull faces while the menu is open.
type Eye = 'eye' | 'arc'; type Mouth = 'laugh' | 'tongue' | 'smile' | 'ooh';
/** x,y = where it looks (-1..1), l,r = its eyes, m = its mouth, tilt = degrees, lift = how far it stretches */
type Look = { x?: number; y?: number; l?: Eye; r?: Eye; m?: Mouth; tilt?: number; lift?: number };
const REST: [Look, Look] = [{ m: 'laugh' }, { r: 'arc', m: 'tongue' }];
/** little scenes: what the left and the right cookie do, and for how long */
const PLAY: [Look, Look, number][][] = [
  // they notice each other and burst out laughing
  [[{ x: 1, m: 'smile', tilt: 4 }, { x: -1, m: 'smile', tilt: -4 }, 1100], [{ x: 0.6, l: 'arc', r: 'arc', m: 'laugh', tilt: 7, lift: 1 }, { x: -0.6, l: 'arc', r: 'arc', m: 'laugh', tilt: -7, lift: 1 }, 1300]],
  // the right one winks and sticks its tongue out, the left one cannot believe it
  [[{ x: 0.9, m: 'smile' }, { x: -0.9, r: 'arc', m: 'tongue', tilt: -8 }, 1100], [{ x: 0.9, m: 'ooh', tilt: -4, lift: 1 }, { x: -0.9, r: 'arc', m: 'tongue', tilt: -8 }, 900], [{ x: 0.7, l: 'arc', r: 'arc', m: 'laugh', tilt: 6 }, { x: -0.7, m: 'smile', tilt: -4 }, 1200]],
  // something smells good above them
  [[{ x: 0.2, y: -1, m: 'ooh', lift: 1 }, { x: -0.6, m: 'smile' }, 900], [{ x: 0.2, y: -1, m: 'ooh' }, { x: -0.2, y: -1, m: 'ooh', lift: 1 }, 1000], [{ x: 1, m: 'smile' }, { x: -1, m: 'smile' }, 1000]],
  // the dough down there
  [[{ x: 0.3, y: 1, m: 'smile', tilt: 5 }, { x: -0.3, y: 1, m: 'ooh', tilt: -5 }, 1300], [{ x: 1, l: 'arc', r: 'arc', m: 'smile' }, { x: -1, l: 'arc', r: 'arc', m: 'smile' }, 1000]],
  // cheek to cheek
  [[{ l: 'arc', r: 'arc', m: 'smile', tilt: 11 }, { l: 'arc', r: 'arc', m: 'smile', tilt: -11 }, 1700]],
  // out to the player
  [[{ x: -0.8, m: 'smile', tilt: -5 }, { x: 0.8, m: 'smile', tilt: 5 }, 1000], [{ r: 'arc', m: 'smile', tilt: 5, lift: 1 }, { m: 'laugh', lift: 1 }, 1100]],
];
export function faces(logo: HTMLElement, pic: (n: string, cls?: string, p?: Element) => HTMLImageElement, calm: boolean, awake: () => boolean, giggle: () => void) {
  const box = (cls: string, p: Element) => { const e = document.createElement('i'); e.className = cls; p.append(e); return e; };
  const two = (['a', 'b'] as const).map((n) => {
    const e = box('moo ' + n, logo), bd = box('bd', e); pic('ck_' + n, '', bd); const fc = box('fc', bd); pic('cf_cheeks', '', fc);
    const P: Record<string, HTMLImageElement> = {}; for (const m of ['laugh', 'tongue', 'smile', 'ooh']) P[m] = pic('cf_' + m, 'no', fc); const ey = box('ey', fc); for (const k of ['eyel', 'eyer', 'arcl', 'arcr']) P[k] = pic('cf_' + k, 'no', ey);
    let now: Look = {}; const set = (l: Look) => { now = l; const on = [l.m ?? 'smile', (l.l ?? 'eye') + 'l', (l.r ?? 'eye') + 'r']; for (const k in P) P[k]!.classList.toggle('no', !on.includes(k)); fc.style.transform = `translate(${(l.x ?? 0) * 5}%,${(l.y ?? 0) * 5}%)`; ey.style.transform = `translate(${(l.x ?? 0) * 3}%,${(l.y ?? 0) * 3}%)`; bd.style.transform = `rotate(${l.tilt ?? 0}deg) scale(${1 - (l.lift ?? 0) * 0.02},${1 + (l.lift ?? 0) * 0.035})`; };
    /** closed for a moment; the lids meet at the middle of the eyes */
    const blink = () => { for (const k of ['eyel', 'eyer']) { P[k]!.style.transformOrigin = '50% 43%'; P[k]!.animate([{ transform: 'none' }, { transform: 'scaleY(.08)' }, { transform: 'none' }], { duration: 190 }); } };
    const hop = (k = 1) => bd.animate([{ translate: '0 0', scale: '1 1' }, { translate: '0 2%', scale: '1.05 .94', offset: 0.18 }, { translate: `0 ${-7 * k}%`, scale: '.97 1.04', offset: 0.5 }, { translate: '0 1%', scale: '1.04 .96', offset: 0.8 }, { translate: '0 0', scale: '1 1' }], { duration: 440, easing: 'ease-in-out' });
    return { e, set, blink, hop, get now() { return now; } };
  });
  const [a, b] = [two[0]!, two[1]!]; let turn = 0, last = -1, timer: ReturnType<typeof setTimeout>; const rest = () => { a.set(REST[0]); b.set(REST[1]); }; rest();
  const later = (f: () => void, ms: number) => { clearTimeout(timer); timer = setTimeout(f, ms); };
  const act = (n: number, k = 0) => { if (!awake()) { rest(); later(next, 1200); return; } const s = PLAY[n]![k]; if (!s) { rest(); later(next, 1300 + Math.random() * 1500); return; } for (const [c, l] of [[a, s[0]], [b, s[1]]] as const) { c.set(l); if (l.lift) c.hop(); } later(() => act(n, k + 1), s[2]); };
  const next = () => { if (!awake() || document.hidden) { later(next, 900); return; } let n = 0; if (turn++) do n = Math.floor(Math.random() * PLAY.length); while (n === last); last = n; act(n); };
  if (!calm) { later(next, 1500); for (const c of two) { const f = () => { if (awake()) c.blink(); setTimeout(f, 1700 + Math.random() * 2600); }; setTimeout(f, 900 + Math.random() * 1200); } }
  // tickled: this one laughs, the other one looks over
  two.forEach((c, i) => c.e.addEventListener('pointerdown', (e) => { if (!awake()) return; e.stopPropagation(); giggle(); const o = two[1 - i]!, d = i ? -1 : 1; c.set({ l: 'arc', r: 'arc', m: 'laugh', tilt: d * 4 }); o.set({ x: -d, m: 'ooh' }); if (!calm) c.hop(1.5); later(() => { o.set({ x: -d * 0.6, l: 'arc', r: 'arc', m: 'laugh' }); if (!calm) o.hop(); later(() => { rest(); if (!calm) later(next, 1600); }, 1000); }, 560); }));
  return { act, rest };
}
