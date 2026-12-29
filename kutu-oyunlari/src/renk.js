// 7) Elden kart bitirme
(() => {
  const C = ['#d64545', '#2f7fd1', '#2a9d5c', '#e0a100', '#333'], CN = ['Kırmızı', 'Mavi', 'Yeşil', 'Sarı'];
  const L = { skip: '⛔', two: '+2', wild: '🌈' };
  let uid = 0;
  const card = () => { const r = rnd(20); if (r === 0) return { c: 4, v: 'wild' }; const c = rnd(4); return { c, v: r === 1 ? 'skip' : r === 2 ? 'two' : 1 + rnd(7) }; };
  const make = () => Object.assign(card(), { id: Date.now() % 1e7 + ++uid });
  const ok = (s, k) => k.v === 'wild' || k.c === s.color || k.v === s.top.v;
  const face = k => L[k.v] || String(k.v);
  const give = (s, i, n) => { for (; n > 0; n--) s.p[i].h.push(make()); };
  function next(s, step = 1) { if (s.turn === 0) s.myTurns++; s.turn = (s.turn + step) % 3; s.choose = false; s.drew = false; }
  function play(s, n, color) {
    const me = s.turn, k = s.p[me].h.splice(n, 1)[0];
    s.top = k; s.by = me; s.color = k.v === 'wild' ? color : k.c;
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
    orient: 'land', coach: 'left:200px;top:4px;width:380px', toast: 'left:390px;top:244px',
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
      const mine = !s.over && s.turn === 0, me = s.p[0], any = me.h.some(k => ok(s, k));
      const fid = k => 'pc' + (k.id ?? k.c + '' + k.v), n = me.h.length, gap = Math.min(64, 560 / Math.max(1, n));
      const opp = (i, x) => box(x, 36, 190, 120, 'opp', panel(s, i, `${s.p[i].h.length} kart`), h('div', { class: 'backs' }, range(Math.min(s.p[i].h.length, 9)).map(j => h('span', { class: 'bk', 'data-fid': `back${i}_${j}`, 'data-from': 'deck', style: `--r:${(j - Math.min(s.p[i].h.length, 9) / 2) * 6}deg` }, cardBack()))));
      const deck = h(mine && !s.drew && !s.choose ? 'button' : 'div', { class: 'deck', 'data-fid': 'deck' }, cardBack());
      if (mine && !s.drew && !s.choose) tap(deck, 'draw', () => draw(s));
      return [box(0, 0, 780, 375, 'sky', art('0 0 780 375', range(40).map(i => P(`M${(i * 137) % 780} ${(i * 71) % 370}q5 8 5 11a5 4 0 0 1-10 0q0-3 5-11z`, '#bcd4ff', 'opacity=".13"')).join(''))),
        box(150, 40, 480, 230, 'table'), opp(1, 20), opp(2, 570),
        box(280, 78, 220, 128, 'pile', deck, h('div', { class: 'top', 'data-fid': fid(s.top), 'data-from': 'seat' + (s.by ?? 1) }, weatherCard(s.top))),
        box(290, 212, 200, 28, 'now c' + s.color, h('span', {}, `Geçerli: ${CN[s.color]}`)),
        box(20, 190, 110, 60, '', panel(s, 0, `${n} kart`)),
        box(100, 262, 580, 112, 'hand', me.h.map((k, i) => {
          const can = mine && !s.choose && ok(s, k), x = 290 - (gap * (n - 1) + 68) / 2 + i * gap;
          const e = h(can ? 'button' : 'div', { class: 'hc' + (can ? ' can' : ' dim'), style: `left:${x}px;--r:${(i - (n - 1) / 2) * Math.min(4, 30 / n)}deg`, 'data-fid': fid(k), 'data-from': 'deck' }, weatherCard(k));
          return can ? tap(e, 'h' + i, () => { if (k.v === 'wild') { s.choose = true; s.wildAt = i; } else play(s, i); }) : e;
        })),
        box(650, 196, 110, 60, 'actions', mine && s.drew && !any ? act('Pas ➜', 'pass', () => next(s), 'go') : mine && !s.drew && !any ? h('p', { class: 'bidnow' }, 'Desteden çek') : null),
        s.choose && mine ? box(200, 90, 380, 120, 'chooser', h('b', {}, 'Renk seç'), h('div', {}, CN.map((name, c) => tap(h('button', { class: 'colbtn c' + c }, art('0 0 40 40', SUIT[c]), name), 'col', () => play(s, s.wildAt, c))))) : null];
    }
  });
})();
