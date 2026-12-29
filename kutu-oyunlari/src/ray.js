// 2) Rota kurma
(() => {
  const CITY = [['Edirne', 20, 30], ['İstanbul', 75, 40], ['İzmir', 45, 160], ['Ankara', 170, 85], ['Antalya', 130, 205],
    ['Konya', 180, 155], ['Samsun', 240, 35], ['Adana', 240, 195], ['Trabzon', 325, 45], ['Diyarbakır', 320, 160]];
  const R = [[0, 1, 2, 0], [1, 2, 3, 1], [1, 3, 3, 2], [2, 3, 4, 3], [2, 4, 3, 0], [4, 5, 2, 1], [3, 5, 2, 3], [5, 7, 3, 2],
    [4, 7, 4, 3], [3, 6, 3, 0], [1, 6, 4, 1], [6, 8, 2, 2], [6, 9, 4, 3], [7, 9, 3, 0], [8, 9, 2, 1], [3, 7, 4, 1], [2, 5, 4, 2]];
  const COL = ['#d64545', '#2f7fd1', '#2a9d5c', '#e0a100'], CN = ['kırmızı', 'mavi', 'yeşil', 'sarı', 'joker'], IC = ['🟥', '🟦', '🟩', '🟨', '🌈'];
  const PTS = [0, 1, 2, 4, 7], TICKETS = [[1, 9], [0, 7], [2, 6], [1, 4], [2, 8], [4, 8], [0, 5], [6, 7]];
  const card = () => rnd(9) === 8 ? 4 : rnd(4);
  const cost = (s, i, k) => { const [, , len, c] = R[k], h = s.p[i].h; return h[c] + h[4] >= len && s.p[i].trains >= len && s.own[k] === undefined; };
  function connected(s, i, a, b) {
    const seen = new Set([a]), st = [a];
    while (st.length) { const x = st.pop(); R.forEach(([u, v], k) => { if (s.own[k] !== i) return; const y = u === x ? v : v === x ? u : -1; if (y >= 0 && !seen.has(y)) { seen.add(y); st.push(y); } }); }
    return seen.has(b);
  }
  const total = (s, i) => s.p[i].pts + s.p[i].t.reduce((a, [x, y]) => a + (connected(s, i, x, y) ? 6 : -3), 0);
  function path(s, i, a, b) { // hedefe en ucuz yoldaki rota numaraları
    const dist = CITY.map(() => 1e9), prev = []; dist[a] = 0; const todo = new Set(range(CITY.length));
    while (todo.size) {
      const x = best([...todo], c => -dist[c]); todo.delete(x);
      R.forEach(([u, v, len], k) => {
        if (s.own[k] !== undefined && s.own[k] !== i) return;
        const y = u === x ? v : v === x ? u : -1, w = dist[x] + (s.own[k] === i ? 0 : len);
        if (y >= 0 && w < dist[y]) { dist[y] = w; prev[y] = [x, k]; }
      });
    }
    const out = []; for (let c = b; c !== a && prev[c]; c = prev[c][0]) if (s.own[prev[c][1]] === undefined) out.push(prev[c][1]);
    return dist[b] < 1e9 ? out : [];
  }
  function next(s) {
    if (s.turn === 0) { s.myTurns++; s.round++; }
    s.turn = 1 - s.turn;
    if ((s.last && s.turn === 0) || s.round > 30) {
      const a = total(s, 0), b = total(s, 1);
      s.over = a >= b ? `🏆 Kazandın! ${a} - ${b}` : `Bot Ada kazandı: ${b} - ${a}`;
    }
  }
  function draw(s) { const a = card(), b = card(); s.p[s.turn].h[a]++; s.p[s.turn].h[b]++; log(s, s.turn ? 'Bot Ada 2 kart çekti' : `Çektin: ${IC[a]} ${IC[b]}`); next(s); }
  function claim(s, k) {
    const p = s.p[s.turn], [a, b, len, c] = R[k], use = Math.min(p.h[c], len);
    p.h[c] -= use; p.h[4] -= len - use; p.trains -= len; p.pts += PTS[len]; s.own[k] = s.turn;
    log(s, `${PNAME[s.turn]}: ${CITY[a][0]}–${CITY[b][0]} hattı (+${PTS[len]})`);
    if (p.trains <= 3 && !s.last) { s.last = true; log(s, '🚨 Son tur!'); }
    next(s);
  }
  GAMES.push({
    id: 'ray', name: 'Demir Ağlar', icon: '🚂', type: 'Rota kurma',
    goal: 'Şehirleri rayla bağla, gizli hedeflerini tamamla.',
    how: ['Her turda ya 2 kart çekersin ya da 1 hat kurarsın.', 'Hat kurmak için o renkten uzunluğu kadar kart gerekir. 🌈 her renk yerine geçer.', 'Hedef tutarsa +6, tutmazsa −3.', 'Birinin treni 3 veya altına inince son tur oynanır.'],
    init() {
      const t = shuffle(TICKETS.slice()), p = range(2).map(i => ({ h: [0, 0, 0, 0, 0], trains: 18, pts: 0, t: t.slice(i * 2, i * 2 + 2) }));
      p.forEach(q => range(4).forEach(() => q.h[card()]++));
      return { p, own: {}, round: 1, last: false };
    },
    actor: s => s.turn,
    bot(s) {
      const p = s.p[1];
      let want = p.t.filter(([a, b]) => !connected(s, 1, a, b)).flatMap(([a, b]) => path(s, 1, a, b));
      const can = want.find(k => cost(s, 1, k));
      if (can !== undefined) return claim(s, can);
      const any = best(range(R.length).filter(k => cost(s, 1, k)), k => R[k][2]);
      if (any !== null && (!want.length || p.h.reduce((a, b) => a + b) > 10)) return claim(s, any);
      draw(s);
    },
    tip(s) {
      const k = range(R.length).find(k => cost(s, 0, k));
      return [`Altta hedeflerin yazıyor. ${k !== undefined ? 'Elin yetiyorsa parlayan hattı kurabilir ya da kart çekebilirsin.' : 'Henüz hat kuracak kartın yok: “2 kart çek” de.'} Haritadaki kesik çizgiler boş hatlar.`, k !== undefined ? ['r' + k, 'draw'] : 'draw'];
    },

    view(s) {
      const me = s.p[0];
      const map = h('svg', { viewBox: '0 0 350 230', class: 'map' },
        h('rect', { x: 0, y: 0, width: 350, height: 230, class: 'sea' }),
        Object.assign(h('g', {}), { innerHTML: '<path class="shore" d="M4 24Q40 6 78 26T170 30Q230 8 300 28L346 40L342 178Q300 206 250 210T130 224Q80 214 40 196T10 120Z"/>' }),
        R.map(([a, b, len, c], k) => {
          const [, x1, y1] = CITY[a], [, x2, y2] = CITY[b], o = s.own[k];
          const d = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, step = (d - 18) / len;
          return h('g', {}, range(len).map(j => {
            const t = (9 + step * (j + .5)) / d, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
            return h('g', { transform: `translate(${x},${y}) rotate(${ang})` },
              o === undefined ? h('rect', { x: -step / 2 + 1.5, y: -3.5, width: step - 3, height: 7, rx: 1.5, fill: COL[c], class: 'slotr' })
                : h('g', { 'data-fid': `wagon${k}_${j}`, 'data-from': 'seat' + o }, h('rect', { x: -step / 2 + 1, y: -5.5, width: step - 2, height: 11, rx: 3, fill: PCOL[o], class: 'wagon' }), h('rect', { x: -step / 2 + 4, y: -3, width: Math.max(2, step - 8), height: 3, fill: '#fff8' })));
          }));
        }),
        CITY.map(([n, x, y], i) => h('g', {}, h('circle', { cx: x, cy: y, r: 7, class: me.t.flat().includes(i) ? 'city goal' : 'city' }), h('circle', { cx: x, cy: y, r: 2.5, fill: '#5a3a1a' }), h('text', { x, y: y - 10 }, n))));
      const mine = !s.over && s.turn === 0;
      const tickets = h('div', { class: 'hand' }, me.t.map(([a, b]) => h('div', { class: 'ticket' + (connected(s, 0, a, b) ? ' done' : '') }, h('small', {}, connected(s, 0, a, b) ? 'TAMAM ✔' : 'HEDEF +6'), h('b', {}, `${CITY[a][0]} – ${CITY[b][0]}`))));
      const hand = h('div', { class: 'fan' }, me.h.map((n, c) => n ? h('div', { class: 'train c' + c, 'data-fid': 'tr' + c, 'data-from': 'seat0' }, h('span', {}, c === 4 ? '🌈' : '🚃'), h('b', {}, String(n))) : null));
      return [scorebar(s, p => `${p.pts} puan · ${p.trains} 🚃`), h('div', { class: 'board' }, map), tickets, hand,
        mine ? row(act('🃏 2 kart çek', 'draw', () => draw(s), 'big'), range(R.length).filter(k => cost(s, 0, k)).map(k =>
          act(`${IC[R[k][3]]} ${CITY[R[k][0]][0]}–${CITY[R[k][1]][0]} (${R[k][2]})`, 'r' + k, () => claim(s, k)))) : null];
    }
  });
})();
