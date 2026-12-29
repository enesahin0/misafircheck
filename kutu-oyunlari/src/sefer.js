// 4) Alan hâkimiyeti
(() => {
  const N = ['Buz Burnu', 'Kuzey Ormanı', 'Kartal Dağı', 'Gümüş Koy', 'Batı Ovası', 'Orta Vadi', 'Taş Geçit', 'Doğu Yaylası', 'Kum Sahili', 'Güney Bağları', 'Kızıl Çöl', 'Fener Adası'];
  const adj = (a, b) => Math.abs(a % 3 - b % 3) + Math.abs(((a / 3) | 0) - ((b / 3) | 0)) === 1;
  const owned = (s, i) => range(12).filter(k => s.t[k].o === i);
  const income = (s, i) => Math.max(3, owned(s, i).length >> 1) + [0, 1, 2, 3].filter(r => [0, 1, 2].every(c => s.t[r * 3 + c].o === i)).length * 2;
  const targets = (s, a) => range(12).filter(b => adj(a, b) && s.t[b].o !== s.t[a].o);
  function attack(s, a, b) {
    const A = s.t[a], B = s.t[b], x = 1 + rnd(6) + (A.n > B.n ? 1 : 0), y = 1 + rnd(6), win = x > y;
    s.battle = { id: (s.battle ? s.battle.id : 0) + 1, x: Math.min(6, x - (A.n > B.n ? 1 : 0)), y, to: b };
    if (win) B.n--; else A.n--;
    log(s, `⚔️ ${N[a]} → ${N[b]}: ${x}-${y} ${win ? 'saldıran kazandı' : 'savunan kazandı'}`);
    if (B.n <= 0) { log(s, `🚩 ${PNAME[A.o]} ${N[b]} bölgesini aldı`); B.o = A.o; B.n = A.n - 1; A.n = 1; s.sel = -1; }
    if (A.n < 2) s.sel = -1;
    const i = s.turn;
    if (owned(s, i).length >= 8) s.over = i ? `${PNAME[i]} adanın hâkimi oldu` : '🏆 8 bölge senin, kazandın!';
    else if (!owned(s, 0).length) s.over = 'Tüm bölgelerini kaybettin';
  }
  function place(s, k) { s.t[k].n++; if (--s.left === 0) s.phase = 'att'; }
  function end(s) {
    if (s.turn === 0) s.myTurns++;
    do { s.turn = (s.turn + 1) % 3; if (s.turn === 0) s.round++; } while (!owned(s, s.turn).length);
    s.phase = 'put'; s.left = income(s, s.turn); s.sel = -1;
    if (s.round > 15) { const w = best([0, 1, 2], i => owned(s, i).length); s.over = w ? `15 tur bitti: ${PNAME[w]} kazandı` : '🏆 En çok bölge sende!'; }
  }
  GAMES.push({
    id: 'sefer', name: 'Ada Seferi', icon: '⚔️', type: 'Alan hâkimiyeti',
    orient: 'land', coach: 'left:110px;bottom:5px;width:400px', toast: 'left:300px;top:4px',
    goal: '12 bölgeli adada 8 bölgeyi ele geçir.',
    how: ['Tur başında takviye askerlerini kendi bölgelerine koy.', 'En az 2 askerli bölgenden komşu düşmana saldır: zarlar atılır, eşitlikte savunan kazanır. Kalabalık saldıran +1 alır.', 'Bir sütunun 3 bölgesini tutarsan +2 takviye.', '15 tur sonunda en çok bölgesi olan kazanır.'],
    init() { const o = shuffle(range(12).map(i => i % 3)); return { t: o.map(o => ({ o, n: 2 })), phase: 'put', left: 4, sel: -1, round: 1 }; },
    actor: s => s.turn,
    bot(s) {
      const i = s.turn, front = owned(s, i).filter(k => targets(s, k).length);
      if (s.phase === 'put') return place(s, best(front, k => s.t[k].n + Math.random()));
      const moves = front.flatMap(a => s.t[a].n >= 2 ? targets(s, a).map(b => [a, b]) : []).filter(([a, b]) => s.t[a].n > s.t[b].n);
      if (moves.length) return attack(s, ...best(moves, ([a, b]) => s.t[a].n - s.t[b].n));
      end(s);
    },
    tip(s) {
      const mine = owned(s, 0);
      if (s.phase === 'put') return [`${s.left} takviye askerin var. Turuncu (senin) bölgelere dokunup yerleştir. Düşmana komşu olanları güçlendir.`, mine.filter(k => targets(s, k).length).map(k => 't' + k)];
      if (s.sel < 0) return ['Saldırmak için önce en az 2 askerli bir bölgeni seç. İstemezsen “Turu bitir” de.', [...mine.filter(k => s.t[k].n > 1 && targets(s, k).length).map(k => 't' + k), 'end']];
      return ['Şimdi parlayan komşu düşman bölgesine dokun: zarlar atılır.', targets(s, s.sel).map(k => 't' + k)];
    },

    view(s) {
      const mine = !s.over && s.turn === 0;
      const tapT = k => () => {
        const t = s.t[k];
        if (s.phase === 'put') { if (t.o === 0) place(s, k); }
        else if (s.sel >= 0 && t.o !== 0 && adj(s.sel, k)) attack(s, s.sel, k);
        else s.sel = t.o === 0 && t.n > 1 ? k : -1;
      };
      // ekranda sütun = k/3, satır = k%3 (komşuluk aynen korunur)
      const V = (i, j) => [34 + i * 133 + ((i * 7 + j * 13) % 5 - 2) * 7 * (i % 4 ? 1 : .6), 30 + j * 105 + ((i * 11 + j * 5) % 5 - 2) * 7 * (j % 3 ? 1 : .6)];
      const wig = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1]; const [p, q] = a[0] + a[1] < b[0] + b[1] ? [1, -1] : [-1, 1]; return `Q${m[0] - dy * .09 * p} ${m[1] + dx * .09 * p} ${b[0]} ${b[1]}`; };
      const scen = [peak(0, 0, .8), pine(0, 0, 1) + pine(16, 6, .7), peak(0, 0, 1), `<g transform="translate(-16 -16) scale(.7)">${ferry}</g>`, wheat(0, 0, .9) + wheat(14, 4, .8), pine(-6, 0, .8) + wheat(12, 4, .7), peak(0, 4, .6) + peak(14, 8, .5), peak(0, 0, .8), L('M-18 6q9-10 18 0t18 0', '#fff8', 3), [0, 9, 18].map(x => C(x - 9, 0, 5, '#6a3a8a') + C(x - 5, 7, 5, '#7d4aa0')).join(''), L('M0 12V-12M0-2q-10 0-10-10M0 3q10 0 10-10', '#3f7a3a', 6), `<g transform="translate(-16 -20) scale(.7)">${galata}</g>`];
      const map = h('svg', { viewBox: '0 0 600 375', class: 'warmap' }, h('rect', { x: 0, y: 0, width: 600, height: 375, class: 'ocean' }),
        Object.assign(h('g', {}), { innerHTML: range(10).map(i => L(`M${(i * 173) % 560} ${i % 2 ? 14 : 364}q10-7 20 0t20 0`, '#ffffff50', 2)).join('') }),
        s.t.map((t, k) => {
          const i = (k / 3) | 0, j = k % 3, c = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
          const d = `M${c[0][0]} ${c[0][1]}` + [1, 2, 3, 0].map((n, m) => wig(c[m], c[n])).join('') + 'Z';
          const cx = c.reduce((a, p) => a + p[0], 0) / 4, cy = c.reduce((a, p) => a + p[1], 0) / 4;
          const ok = mine && (s.phase === 'put' ? t.o === 0 : (t.o === 0 && t.n > 1 && targets(s, k).length) || (s.sel >= 0 && t.o !== 0 && adj(s.sel, k)));
          const g = h('g', { class: 'terr' + (s.sel === k ? ' sel' : '') + (s.battle && s.battle.to === k ? ' hit' + (s.battle.id % 2) : '') },
            h('path', { d, fill: PCOL[t.o], class: 'coast' }), h('path', { d, class: 'shade' }),
            Object.assign(h('g', { transform: `translate(${cx - 30},${cy - 18})`, class: 'scen' }), { innerHTML: scen[k] }),
            h('text', { x: cx, y: cy - 28, class: 'tname' }, N[k]),
            h('g', { 'data-fid': 'army' + k, 'data-val': t.n }, range(Math.min(t.n, 5)).map(n => h('g', { transform: `translate(${cx - 14 + n * 9 - Math.min(t.n, 5) * 3},${cy - 8 + (n % 2) * 6})` },
              h('path', { d: 'M2 30c0-7 4-8 5-13h6c1 5 5 6 5 13z', fill: PCOL[t.o], class: 'man' }), h('circle', { cx: 10, cy: 11, r: 6.5, fill: PCOL[t.o], class: 'man' }))),
              h('circle', { cx: cx + 34, cy: cy + 18, r: 14, class: 'badge' }), h('text', { x: cx + 34, y: cy + 24, class: 'count' }, String(t.n))));
          if (ok) tap(g, 't' + k, tapT(k)); else g.dataset.k = 't' + k;
          return g;
        }));
      return [box(0, 0, 600, 375, 'mapbox', map),
        box(608, 40, 166, 150, 'col', [0, 1, 2].map(i => panel(s, i, `${range(12).filter(k => s.t[k].o === i).length} bölge`, range(12).filter(k => s.t[k].o === i).length))),
        box(608, 196, 166, 30, 'status', `Tur ${Math.min(s.round, 15)}/15` + (s.phase === 'put' && mine ? ` · ${s.left} asker` : '')),
        box(608, 230, 166, 66, 'duel', s.battle ? [dice([s.battle.x], s.battle.id, 'red'), h('small', {}, 'vs'), dice([s.battle.y], s.battle.id, 'white')] : null),
        box(608, 304, 166, 64, 'actions', mine && s.phase === 'att' ? act('Turu bitir ➜', 'end', () => end(s), 'go') : h('p', { class: 'bidnow' }, mine ? 'Askerlerini yerleştir' : 'Düşman hamlesi…'))];
    }
  });
  const g = GAMES[GAMES.length - 1], init = g.init;
  g.init = () => Object.assign(init(), { p: [{}, {}, {}] });
})();
