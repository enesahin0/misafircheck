// What makes one order different from the next: three hearts for mistakes, orders that are given as a riddle or have to be remembered, and orders in a hurry. No pictures here, so it can be tested.
import type { Kind } from './hand.ts';
export const HEARTS = 3, KINDS: Kind[] = ['candy', 'moon', 'carrot', 'heart', 'tree', 'star', 'crown', 'man'];
/** slip = the order is written on a slip and the player picks the cutters; rush = a clock runs while the dough is worked */
export interface Order { slip?: 'riddle' | 'memory'; rush?: boolean }
/** levels that already bring something new of their own: two doughs, yellow and blue dough, a bigger pin */ const CALM = [1, 2, 6, 7, 12, 26, 32];
/** what kind of order the level (counted from 0) is */
export function order(i: number): Order { const n = i + 1; if (n % 10 === 0) return { slip: n % 20 ? 'riddle' : 'memory', rush: true }; if (CALM.includes(n)) return {}; if (n === 3) return { slip: 'riddle' }; if (n === 4) return { rush: true }; if (n === 5) return { slip: 'memory' }; return ([{ rush: true }, { slip: 'memory' }, {}, { slip: 'riddle' }] as Order[])[n % 4]!; }
/** the seconds for rolling, cutting and kneading: enough for a calm hand, not for a dreaming one */
export const seconds = (pulls: number, cookies: number, kneads: number) => Math.round(((10 + 2.2 * pulls + 6.5 * cookies + 16 * kneads) * 1.25) / 5) * 5;
/** the bigger tip, as a share of the price: in time +50 %, the slip read without help +25 % */
export const EXTRA = { rush: 0.5, slip: 0.25 }; export const extra = (o: Order, late: boolean, helped: boolean) => (o.rush && !late ? EXTRA.rush : 0) + (o.slip && !helped ? EXTRA.slip : 0);
/** the cookies of an order without repeats, and how many of each */
export const kinds = (t: readonly (readonly Kind[])[]) => { const m = new Map<Kind, number>(); for (const k of t.flat()) m.set(k, (m.get(k) ?? 0) + 1); return [...m].map(([k, n]) => ({ k, n })); };
/** the slip: which cookies are asked for (at most two riddles, the others are drawn on it; everything has to be remembered on a memory slip) and which cutters lie on the table */
export function slip(t: readonly (readonly Kind[])[], how: 'riddle' | 'memory', i: number, rnd = Math.random) {
  const all = kinds(t).map((v) => ({ ...v, ask: true })); if (how === 'riddle' && all.length > 2) { const z = shuffle(all, rnd); z.forEach((v, j) => (v.ask = j < 2)); }
  const ask = all.filter((v) => v.ask).map((v) => v.k), shown = all.filter((v) => !v.ask).map((v) => v.k), more = shuffle(KINDS.filter((k) => !ask.includes(k) && !shown.includes(k)), rnd), n = Math.min(ask.length + more.length, Math.max(ask.length + 2, i < 5 ? 4 : i < 15 ? 6 : 8)); return { lines: all, choice: shuffle([...ask, ...more.slice(0, n - ask.length)], rnd) };
}
function shuffle<T>(a: readonly T[], rnd: () => number) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j]!, b[i]!]; } return b; }
/** Every riddle fits one cutter only. They are about the thing, never about the player or the guest. */
export const RIDDLES: Record<'tr' | 'en', Record<Kind, string[]>> = {
  tr: {
    moon: ['Gece çıkar, her gün şekil değiştirir.', 'Bazen incecik, bazen yusyuvarlak.', 'Gökte bir tane, denizi o çeker.', 'Astronotlar oraya ayak bastı.'],
    star: ['Gündüz kaybolur, gece göz kırpar.', 'Beş köşesi var, gökte binlercesi.', 'Kayarken gören dilek tutar.', 'İyi otelde beş tane bulunur.'],
    heart: ['Durmadan atar ama hiç yorulmaz.', 'Mektubun sonuna çizilir, “seviyorum” demek.', 'Göğsünde taşırsın, küt küt eder.', 'Âşıklar ağaca bunu kazır.'],
    tree: ['Kışın bile yeşil kalır.', 'Yılbaşında süslenir, ışıkla parlar.', 'Kökü yerde, tepesi sivri.', 'Ormanda büyür, kozalak verir.'],
    carrot: ['Yarısı toprakta büyür, tavşan bayılır.', 'Kardan adamın burnu olur.', 'Turuncudur, yeşil saçı vardır.', 'Topraktan çekince kıtır kıtır yenir.'],
    crown: ['Kralın başında durur.', 'Şapka değil ama başa takılır, altındandır.', 'Kraliçe törende bunu takar.', 'Masalda prensin başında parlar.'],
    candy: ['İki ucu bükülü, içi tatlı.', 'Bayramda çocuklara dağıtılır.', 'Kâğıdını açar, ağzına atarsın.', 'Kavanozda durur, rengârenk, tatlı mı tatlı.'],
    man: ['Kolu bacağı var ama yürümez.', 'Masalda fırından kaçan odur.', 'Düğmesi var, gömleği yok.', 'İki ayağı var, tepside yatar.'],
  },
  en: {
    moon: ['It comes at night and changes its shape every day.', 'Sometimes thin, sometimes round as a ball.', 'Only one in our sky, and it pulls the sea.', 'Astronauts have walked on it.'],
    star: ['Gone by day, it twinkles at night.', 'Five points, and thousands of them in the sky.', 'When one falls, people make a wish.', 'The best hotels have five of them.'],
    heart: ['It beats all day and never gets tired.', 'Drawn at the end of a letter, it means love.', 'You carry it in your chest: thump, thump.', 'Couples carve it into bark.'],
    tree: ['It stays green even in winter.', 'Dressed up and lit for the New Year.', 'Roots in the ground, a pointed top.', 'It grows in the forest and drops cones.'],
    carrot: ['Half of it hides in the ground, and rabbits love it.', 'It makes a fine nose for a snowman.', 'Orange, with green hair.', 'Pull it from the soil and crunch!'],
    crown: ['It sits on a king’s head.', 'Not a hat, but worn on the head and made of gold.', 'A queen wears it at a ceremony.', 'It shines on the prince in a fairy tale.'],
    candy: ['Both ends are twisted, the middle is sweet.', 'Children fill their bags with it at Halloween.', 'Unwrap it and pop it in your mouth.', 'It lives in a jar, colourful and very sweet.'],
    man: ['It has arms and legs but cannot walk.', 'In the story it runs away from the oven.', 'It has buttons but no shirt.', 'It has two feet and lies on a tray.'],
  },
};
