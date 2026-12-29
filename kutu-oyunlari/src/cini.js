// 6) Karo ve desen
(() => {
  const C = ['#1f6fb2', '#c0392b', '#1e8c6e', '#d99a00'], S = ['✿', '✦', '❖', '☾'];
  const tile = c => h('span', { class: 'tl c' + c }, S[c]);
  const fill = () => range(4).map(() => rnd(4));
  const nb = a => [a - 4, a + 4, a % 4 ? a - 1 : -1, a % 4 < 3 ? a + 1 : -1].filter(b => b >= 0 && b < 16);
  function group(board, k) {
    const seen = new Set([k]), st = [k];
    while (st.length) nb(st.pop()).forEach(b => { if (!seen.has(b) && board[b] === board[k]) { seen.add(b); st.push(b); } });
    return seen.size;
  }
  const lines = k => { const r = (k / 4) | 0, c = k % 4; return [range(4).map(i => r * 4 + i), range(4).map(i => i * 4 + c)]; };
  function gain(board, k, c) {
    const b = board.slice(); b[k] = c;
    let v = group(b, k);
    for (const l of lines(k)) if (l.every(i => b[i] !== null)) v += new Set(l.map(i => b[i])).size === 4 ? 6 : 3;
    return v;
  }
  function take(s, tray, c) {
    s.from = tray < 0 ? 'trayyard' : 'tray' + tray;
    const src = tray < 0 ? s.yard : s.trays[tray];
    s.hand = src.filter(x => x === c);
    const rest = src.filter(x => x !== c);
    if (tray < 0) s.yard = rest; else { s.yard.push(...rest); s.trays[tray] = []; }
    log(s, `${PNAME[s.turn]} ${s.hand.length} adet ${S[c]} aldı`);
  }
  function put(s, k) {
    const p = s.p[s.turn], c = s.hand.pop(), v = gain(p.b, k, c);
    p.b[k] = c; p.pts += v; s.moves = (s.moves || 0) + 1;
    log(s, `${PNAME[s.turn]} yerleştirdi: +${v}`);
    if (p.b.every(x => x !== null)) s.last = true;
    if (!s.hand.length || p.b.every(x => x !== null)) next(s);
  }
  function next(s) {
    s.hand = [];
    if (s.turn === 0) s.myTurns++;
    s.turn = 1 - s.turn;
    if (s.last && s.turn === 0) { const [a, b] = s.p.map(p => p.pts); s.over = a >= b ? `🏆 Kazandın! ${a} - ${b}` : `Bot Ada kazandı: ${b} - ${a}`; }
    if (!s.yard.length && s.trays.every(t => !t.length)) s.trays = range(3).map(fill);
  }
  const options = s => [...s.trays.map((t, i) => [i, t]), [-1, s.yard]].flatMap(([i, t]) => [...new Set(t)].map(c => [i, c, t.filter(x => x === c).length]));
  GAMES.push({
    id: 'cini', name: 'Çini Ustası', icon: '🔷', type: 'Karo ve desen',
    goal: '4×4 panonu çinilerle doldur, en yüksek puanı topla.',
    how: ['Bir tepsiden tek rengin tamamını al; tepsinin kalanı avluya düşer.', 'Aldığın çinileri panonda istediğin boş yerlere koy.', 'Her çini, bağlandığı aynı renk grubu kadar puan verir.', 'Dolan satır/sütun +3, dört rengi de varsa +6.'],
    init() { return { trays: range(3).map(fill), yard: [], hand: [], p: [0, 1].map(() => ({ b: Array(16).fill(null), pts: 0 })), last: false }; },
    actor: s => s.turn,
    bot(s) {
      const b = s.p[1].b, empty = range(16).filter(k => b[k] === null);
      if (s.hand.length) { const c = s.hand[s.hand.length - 1]; return put(s, best(empty, k => gain(b, k, c) + nb(k).filter(n => b[n] === c).length + Math.random())); }
      const [i, c] = best(options(s), ([, c, n]) => Math.min(n, empty.length) * 2 + b.filter(x => x === c).length * .3 + Math.random());
      take(s, i, c);
    },
    tip(s) {
      if (!s.hand.length) return ['Tepsilerden bir çiniye dokun: o tepsideki aynı desenlerin hepsini alırsın. Çok olan rengi seç.', options(s).map(([i, c]) => `o${i}_${c}`)];
      return ['Şimdi panonda boş bir kareye koy. Aynı renkleri yan yana dizersen daha çok puan alırsın.', 'cell'];
    },

    view(s) {
      const mine = !s.over && s.turn === 0;
      const tray = (t, i, name) => h('div', { class: 'tray', 'data-fid': i < 0 ? 'trayyard' : 'tray' + i }, h('small', {}, name), t.map(c => mine && !s.hand.length ? act(S[c], `o${i}_${c}`, () => take(s, i, c), 'tl c' + c) : tile(c)));
      const board = (p, who) => h('div', { class: 'wall' + (who ? ' mini' : '') }, p.b.map((c, k) => {
        if (c !== null) return h('span', { class: 'tl c' + c, 'data-fid': `w${who}_${k}`, 'data-from': who ? 'seat1' : 'hand0' }, S[c]);
        return !who && mine && s.hand.length ? act('+', 'cell', () => put(s, k), 'slot') : h('span', { class: 'slot' });
      }));
      return [scorebar(s, p => `${p.pts} puan`),
        h('div', { class: 'trays' }, s.trays.map((t, i) => tray(t, i, `Tepsi ${i + 1}`)), tray(s.yard, -1, 'Avlu')),
        s.hand.length ? h('div', { class: 'inhand' }, h('small', {}, 'Elinde'), s.hand.map((c, i) => h('span', { class: 'tl c' + c, 'data-fid': 'hand' + i, 'data-from': s.from }, S[c]))) : null,
        note('Senin panon'), board(s.p[0], 0), note('Bot Ada’nın panosu'), board(s.p[1], 1)];
    }
  });
})();
