// 7) Elden kart bitirme
(() => {
  const C = ['#d64545', '#2f7fd1', '#2a9d5c', '#e0a100', '#333'], CN = ['Kırmızı', 'Mavi', 'Yeşil', 'Sarı'];
  const L = { skip: '⛔', two: '+2', wild: '🌈' };
  const make = () => { const r = rnd(20); if (r === 0) return { c: 4, v: 'wild' }; const c = rnd(4); return { c, v: r === 1 ? 'skip' : r === 2 ? 'two' : 1 + rnd(7) }; };
  const ok = (s, k) => k.v === 'wild' || k.c === s.color || k.v === s.top.v;
  const face = k => L[k.v] || String(k.v);
  const give = (s, i, n) => { for (; n > 0; n--) s.p[i].h.push(make()); };
  function next(s, step = 1) { if (s.turn === 0) s.myTurns++; s.turn = (s.turn + step) % 3; s.choose = false; s.drew = false; }
  function play(s, n, color) {
    const me = s.turn, k = s.p[me].h.splice(n, 1)[0];
    s.top = k; s.color = k.v === 'wild' ? color : k.c;
    log(s, `${PNAME[me]}: ${face(k)} ${CN[s.color]}`);
    if (!s.p[me].h.length) { s.over = me ? `${PNAME[me]} elini bitirdi` : '🏆 Elini bitirdin, kazandın!'; return; }
    if (s.p[me].h.length === 1) log(s, `❗ ${PNAME[me]}: tek kart`);
    const nx = (me + 1) % 3;
    if (k.v === 'two') { give(s, nx, 2); log(s, `${PNAME[nx]} 2 kart çekti, sırası atlandı`); return next(s, 2); }
    next(s, k.v === 'skip' ? 2 : 1);
  }
  function draw(s) { give(s, s.turn, 1); log(s, `${PNAME[s.turn]} kart çekti`); if (s.turn === 0) s.drew = true; else next(s); }
  GAMES.push({
    id: 'renk', name: 'Renk Yağmuru', icon: '🃏', type: 'Kart bitirme',
    goal: 'Elindeki kartları herkesten önce bitir.',
    how: ['Ortadaki kartla aynı renk ya da aynı sayı/işareti at.', 'Atamıyorsan 1 kart çek.', '⛔ sıradakini atlatır, +2 kart çektirip atlatır.', '🌈 her zaman atılır, rengi sen seçersin.'],
    init() { const top = { c: rnd(4), v: 1 + rnd(7) }; return { p: [0, 1, 2].map(() => ({ h: range(6).map(make) })), top, color: top.c, choose: false, drew: false, wildAt: -1 }; },
    actor: s => s.turn,
    bot(s) {
      const h2 = s.p[s.turn].h, can = range(h2.length).filter(n => ok(s, h2[n]));
      if (!can.length) return draw(s);
      const n = best(can, n => ({ wild: 0, two: 3, skip: 2 }[h2[n].v] ?? 1));
      play(s, n, best([0, 1, 2, 3], c => h2.filter(k => k.c === c).length));
    },
    tip(s) {
      if (s.choose) return ['Hangi renkle devam edilsin? Elinde en çok olanı seç.', 'col'];
      const n = s.p[0].h.findIndex(k => ok(s, k));
      if (n >= 0) return ['Ortadaki karta renk ya da sayıca uyan bir kartın var. Parlayanı at.', 'h' + n];
      return s.drew ? ['Uyan kart gelmedi. “Pas” de.', 'pass'] : ['Uyan kartın yok. “Kart çek” de.', 'draw'];
    },
    view(s) {
      const mine = !s.over && s.turn === 0, me = s.p[0];
      const any = me.h.some(k => ok(s, k));
      return [scorebar(s, p => `${p.h.length} kart`),
        h('div', { class: 'pile' }, h('div', { class: 'pc big2', style: 'background:' + C[s.color] }, face(s.top)), h('small', {}, `Geçerli renk: ${CN[s.color]}`)),
        s.choose && mine ? row(CN.map((n, c) => act(n, 'col', () => play(s, s.wildAt, c), '', `background:${C[c]};color:#fff`))) : null,
        h('div', { class: 'cards' }, me.h.map((k, n) => mine && !s.choose && ok(s, k)
          ? act(face(k), 'h' + n, () => { if (k.v === 'wild') { s.choose = true; s.wildAt = n; } else play(s, n); }, 'pc', 'background:' + C[k.c])
          : h('div', { class: 'pc dim', style: 'background:' + C[k.c] }, face(k)))),
        mine && !s.choose ? row(!s.drew ? act('Kart çek', 'draw', () => draw(s), any ? '' : 'big') : !any ? act('Pas ➜', 'pass', () => next(s), 'big') : null) : null];
    }
  });
})();
