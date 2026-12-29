// 5) Kart biriktirip güçlenme
(() => {
  const G = ['🔴', '🔵', '🟢', '🟡'];
  const WORK = [['Çırak Tezgâhı', 'Bakırcı', 'Halıcı', 'Aktar'], ['Usta Atölyesi', 'Kuyumcu', 'Saatçi', 'Lokumcu'], ['Büyük Han', 'Bedesten', 'Kervansaray', 'Lonca']];
  let uid = 0;
  function make() {
    const tier = [0, 0, 0, 0, 1, 1, 2][rnd(7)], cost = [0, 0, 0, 0];
    for (let n = [3, 5, 7][tier]; n > 0; n--) cost[rnd(4)]++;
    return { id: Date.now() % 1e7 + ++uid, n: pick(WORK[tier]), cost, bonus: rnd(4), pts: [0, 2, 4][tier] + (tier === 0 && rnd(3) === 0 ? 1 : 0) };
  }
  const due = (p, c) => c.cost.map((n, i) => Math.max(0, n - p.bonus[i]));
  const afford = (p, c) => due(p, c).every((n, i) => p.gem[i] >= n);
  const count = p => p.gem.reduce((a, b) => a + b);
  function next(s) {
    if (s.turn === 0) { s.myTurns++; s.sel = []; }
    s.turn = 1 - s.turn;
    if (s.turn === 0) {
      s.round++;
      const [a, b] = s.p.map(p => p.pts);
      if (a >= 12 || b >= 12 || s.round > 40) s.over = a >= b ? `🏆 Kazandın! ${a} - ${b}` : `Bot Ada kazandı: ${b} - ${a}`;
    }
  }
  function buy(s, k) {
    const p = s.p[s.turn], c = s.market[k];
    due(p, c).forEach((n, i) => p.gem[i] -= n);
    p.bonus[c.bonus]++; p.pts += c.pts; s.market[k] = make();
    log(s, `${PNAME[s.turn]} ${c.n} aldı (+${c.pts} puan, ${G[c.bonus]} indirimi)`); next(s);
  }
  function take(s, list) {
    const p = s.p[s.turn];
    list.forEach(i => { if (count(p) < 10) p.gem[i]++; });
    log(s, `${PNAME[s.turn]} taş aldı: ${list.map(i => G[i]).join('')}`); next(s);
  }
  GAMES.push({
    id: 'carsi', name: 'Usta Çarşısı', icon: '💎', type: 'Güçlenme (motor kurma)',
    orient: 'land', coach: 'left:190px;bottom:5px;width:390px', toast: 'left:385px;top:6px',
    goal: 'Dükkân satın alıp indirim biriktir, 12 puana ilk sen ulaş.',
    how: ['Her turda ya en fazla 3 farklı taş alırsın ya da bir kart.', 'Her kart sana o renkte kalıcı 1 indirim verir.', 'İndirim biriktikçe pahalı ve puanlı kartlar ucuzlar.', 'Elinde en fazla 10 taş olabilir.'],
    init() { return { p: [0, 1].map(() => ({ gem: [0, 0, 0, 0], bonus: [0, 0, 0, 0], pts: 0 })), market: range(6).map(make), sel: [], round: 1 }; },
    actor: s => s.turn,
    bot(s) {
      const p = s.p[1], can = range(6).filter(k => afford(p, s.market[k]));
      const gap = c => due(p, c).reduce((a, n, i) => a + Math.max(0, n - p.gem[i]), 0);
      if (can.length) return buy(s, best(can, k => s.market[k].pts * 3 + 1));
      if (count(p) >= 10) { const i = p.gem.indexOf(Math.max(...p.gem)); p.gem[i] -= 2; }
      const goal = best(s.market, c => (c.pts + 1) / (gap(c) + 1)), d = due(p, goal);
      take(s, [0, 1, 2, 3].sort((a, b) => (d[b] - p.gem[b]) - (d[a] - p.gem[a])).slice(0, 3));
    },
    tip(s) {
      const k = range(6).find(k => afford(s.p[0], s.market[k]));
      if (k !== undefined) return ['Bir kartı alacak taşın var! Parlayan karta dokun, kalıcı indirim kazan.', 'c' + k];
      return ['Önce taş topla: sağdaki keselerden 3 farklı renk seç, sonra “Taşları al” de. Dükkânların altındaki taşlar fiyatıdır.', s.sel.length === 3 ? 'take' : [0, 1, 2, 3].filter(i => !s.sel.includes(i)).map(i => 'g' + i)];
    },

    view(s) {
      const me = s.p[0], mine = !s.over && s.turn === 0, full = count(me) >= 10;
      const chip = (i, n, fid, val) => h('span', { class: 'chip j' + i, 'data-fid': fid, 'data-val': val }, gem(i), n === '' ? null : h('b', {}, n));
      const market = s.market.map((c, k) => {
        const inner = [h('div', { class: 'mch j' + c.bonus }, h('b', {}, c.pts ? `★${c.pts}` : ''), gem(c.bonus)), shopArt(c.n, c.bonus), h('small', {}, c.n), h('span', { class: 'price' }, c.cost.map((n, i) => n ? chip(i, String(n)) : null))];
        const e = h(mine && afford(me, c) ? 'button' : 'div', { class: 'mc' + (mine && afford(me, c) ? ' can' : ''), 'data-fid': 'mc' + c.id, 'data-from': 'deck' }, inner);
        return mine && afford(me, c) ? tap(e, 'c' + k, () => buy(s, k)) : e;
      });
      const owner = i => h('div', { class: 'inv' }, [0, 1, 2, 3].map(g => h('span', {}, gem(g), h('b', { 'data-fid': `gem${i}_${g}`, 'data-val': s.p[i].gem[g] }, String(s.p[i].gem[g])), h('i', {}, s.p[i].bonus[g] ? `−${s.p[i].bonus[g]}` : ''))));
      return [box(6, 40, 170, 120, 'col', panel(s, 1, `${s.p[1].pts}/12 ★`, s.p[1].pts), owner(1)),
        box(6, 248, 170, 120, 'col', panel(s, 0, `${me.pts}/12 ★ · ${count(me)}/10 taş`, me.pts), owner(0)),
        box(6, 180, 170, 48, 'sign', h('b', {}, 'USTA ÇARŞISI')),
        box(184, 6, 402, 363, 'market', market),
        box(596, 40, 178, 26, 'status', mine ? 'Taş kesesi' : 'Bot alışverişte…'),
        box(596, 70, 178, 170, 'bank', [0, 1, 2, 3].map(i => {
          const on = s.sel.includes(i), e = h(mine ? 'button' : 'div', { class: 'pile j' + i + (on ? ' sel' : ''), 'data-fid': 'deck' + i }, gem(i), gem(i), gem(i));
          return mine ? tap(e, 'g' + i, () => { const at = s.sel.indexOf(i); if (at >= 0) s.sel.splice(at, 1); else if (s.sel.length < 3) s.sel.push(i); }) : e;
        })),
        box(596, 248, 178, 34, 'chosen', s.sel.map(i => gem(i))),
        box(596, 290, 178, 78, 'actions', mine && s.sel.length && !full ? act('Taşları al', 'take', () => take(s, s.sel), 'go') : null,
          mine && full ? act('Elin dolu: 2 taş boşalt', 'dump', () => { const i = me.gem.indexOf(Math.max(...me.gem)); me.gem[i] -= 2; next(s); }) : null)];
    }
  });
})();
