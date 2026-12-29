// 3) Kaynak toplama
(() => {
  const RES = ['🪵', '🪨', '🌾', '🐟'], NAME = ['odun', 'taş', 'tahıl', 'balık'];
  const W = 5; // 5x5 köşe, 4x4 arazi
  const tilesOf = v => { const x = v % W, y = (v / W) | 0, out = []; for (const dy of [-1, 0]) for (const dx of [-1, 0]) { const a = x + dx, b = y + dy; if (a >= 0 && a < 4 && b >= 0 && b < 4) out.push(b * 4 + a); } return out; };
  const dist = (a, b) => Math.abs(a % W - b % W) + Math.abs(((a / W) | 0) - ((b / W) | 0));
  const free = (s, v) => s.camp[v] === undefined && Object.keys(s.camp).every(u => dist(+u, v) > 1);
  const spots = (s, i) => range(25).filter(v => free(s, v) && Object.keys(s.camp).some(u => s.camp[u].o === i && dist(+u, v) <= 2));
  const value = (s, v) => tilesOf(v).reduce((a, t) => a + 6 - Math.abs(7 - s.tiles[t].n), 0) + new Set(tilesOf(v).map(t => s.tiles[t].r)).size * 2;
  const canCamp = p => p.h.every(n => n >= 1), canCity = p => p.h[1] >= 2 && p.h[2] >= 2;
  const points = (s, i) => Object.values(s.camp).filter(c => c.o === i).reduce((a, c) => a + c.lv, 0);
  function roll(s) {
    const d = 2 + rnd(6) + rnd(6); s.dice = d; s.d2 = [Math.min(6, Math.max(1, d - 1 - rnd(6))), 0]; s.d2[1] = d - s.d2[0]; if (s.d2[1] > 6) s.d2 = [d - 6, 6]; if (s.d2[1] < 1) s.d2 = [d - 1, 1]; s.rollId = (s.rollId || 0) + 1; s.phase = 'act';
    if (d === 7) {
      s.p.forEach((p, i) => { let n = p.h.reduce((a, b) => a + b); if (n > 7) { log(s, `⛈️ ${PNAME[i]} kaynağının yarısını kaybetti`); for (let k = n >> 1; k > 0; k--) p.h[p.h.indexOf(Math.max(...p.h))]--; } });
      log(s, `${PNAME[s.turn]}: 7, fırtına (üretim yok)`);
    } else {
      const got = [0, 1, 2].map(() => '');
      Object.entries(s.camp).forEach(([v, c]) => tilesOf(+v).forEach(t => { if (s.tiles[t].n === d) { s.p[c.o].h[s.tiles[t].r] += c.lv; got[c.o] += RES[s.tiles[t].r].repeat(c.lv); } }));
      log(s, `${PNAME[s.turn]} attı: ${d}. ${got.map((g, i) => g ? PNAME[i] + ' ' + g : '').join(' ') || 'Kimse üretmedi'}`);
    }
  }
  function check(s) { const i = s.turn; if (points(s, i) >= 6) s.over = i ? `${PNAME[i]} 6 puana ulaştı` : '🏆 6 puan, kazandın!'; }
  function camp(s, v) { s.p[s.turn].h = s.p[s.turn].h.map(n => n - 1); s.camp[v] = { o: s.turn, lv: 1 }; log(s, `${PNAME[s.turn]} köy kurdu`); s.pick = false; check(s); }
  function city(s, v) { const p = s.p[s.turn]; p.h[1] -= 2; p.h[2] -= 2; s.camp[v].lv = 2; log(s, `${PNAME[s.turn]} köyünü şehir yaptı`); check(s); }
  function swap(s, a, b) { const p = s.p[s.turn]; p.h[a] -= 3; p.h[b]++; log(s, `${PNAME[s.turn]}: 3${RES[a]} → 1${RES[b]}`); }
  function end(s) {
    if (s.turn === 0) s.myTurns++;
    s.turn = (s.turn + 1) % 3; s.phase = 'roll'; s.pick = false;
    if (s.turn === 0 && ++s.round > 40) { const w = best([0, 1, 2], i => points(s, i)); s.over = w ? `${PNAME[w]} en çok puanla kazandı` : '🏆 En çok puan sende!'; }
  }
  GAMES.push({
    id: 'koloni', name: 'Yeni Ada', icon: '🏝️', type: 'Kaynak toplama ve takas',
    orient: 'port', coach: 'left:14px;bottom:78px;width:362px', toast: 'left:195px;top:488px',
    goal: 'Köyler kur, kaynak topla, 6 puana ilk sen ulaş.',
    how: ['Zar atılınca o sayılı araziye komşu her köy 1, şehir 2 kaynak alır (herkes için).', 'Köy: 🪵🪨🌾🐟 birer tane (1 puan). Şehir: 2🪨 + 2🌾 (2 puan).', 'Eksik kaynağı bankadan 3’e 1 takas et.', '7 gelirse 7’den çok kaynağı olan yarısını kaybeder.'],
    init() {
      const nums = shuffle([2, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 12]), res = shuffle(range(16).map(i => i % 4));
      const s = { tiles: range(16).map(i => ({ r: res[i], n: nums[i] })), camp: {}, p: [0, 1, 2].map(() => ({ h: [1, 1, 1, 1] })), phase: 'roll', dice: 0, round: 1, pick: false };
      [0, 1, 2, 2, 1, 0].forEach(i => { const v = best(range(25).filter(v => free(s, v)), v => value(s, v) + Math.random() * 3); s.camp[v] = { o: i, lv: 1 }; });
      return s;
    },
    actor: s => s.turn,
    bot(s) {
      if (s.phase === 'roll') return roll(s);
      const i = s.turn, p = s.p[i];
      const mine = Object.keys(s.camp).map(Number).filter(v => s.camp[v].o === i && s.camp[v].lv === 1);
      if (canCity(p) && mine.length) return city(s, best(mine, v => value(s, v)));
      const sp = spots(s, i);
      if (canCamp(p) && sp.length) return camp(s, best(sp, v => value(s, v)));
      const need = p.h.findIndex(n => n === 0), rich = p.h.findIndex(n => n >= 4);
      if (need >= 0 && rich >= 0) return swap(s, rich, need);
      end(s);
    },
    tip(s) {
      if (s.phase === 'roll') return ['Turuncu evler senin köylerin. Zar at: çıkan sayılı araziye komşu köyler kaynak toplar.', 'roll'];
      if (canCamp(s.p[0])) return ['4 kaynağın da var! “Köy kur” de, sonra parlayan noktalardan birini seç.', s.pick ? 'spot' : 'camp'];
      return ['Kaynakların alt satırda. Yeterince birikince köy ya da şehir kurarsın. Şimdilik “Turu bitir” de.', 'end'];
    },

    view(s) {
      const me = s.p[0], mine = !s.over && s.turn === 0, sp = spots(s, 0);
      const scene = r => [pine(20, 30, 1) + pine(70, 26, .8) + pine(76, 68, 1.1) + pine(22, 72, .8) + pine(38, 20, .6), peak(30, 34, 1.1) + peak(64, 70, 1) + peak(70, 28, .7), [14, 28, 72, 84].map(x => wheat(x, 30, .9) + wheat(x, 72, .9)).join(''), L('M8 22q8-6 16 0t16 0M52 80q8-6 16 0t16 0', '#fff', 2.5) + fishy(72, 24, .8) + fishy(26, 76, .8)][r];
      const bg = ['#6fa94a', '#a9a49c', '#e6c04a', '#4ba9cc'];
      const land = h('div', { class: 'isle' }, s.tiles.map((t, i) => h('div', { class: 'tile' + (s.dice === t.n ? ' lit' : ''), style: `left:${(i % 4) * 25}%;top:${((i / 4) | 0) * 25}%` },
          art('0 0 100 100', R(0, 0, 100, 100, bg[t.r], 14) + scene(t.r)), h('b', { class: 'token' + (t.n === 6 || t.n === 8 ? ' hot' : '') }, String(t.n), resIcon(t.r)))),
        range(25).map(v => {
          const c = s.camp[v], pos = `left:${(v % W) * 25}%;top:${((v / W) | 0) * 25}%`;
          if (c) {
            const e = h('div', { class: 'vtx', 'data-fid': `camp${v}_${c.lv}`, 'data-from': 'seat' + c.o, style: pos }, house(PCOL[c.o], c.lv === 2));
            if (mine && s.phase === 'act' && c.o === 0 && c.lv === 1 && canCity(me)) tap(e, 'city', () => city(s, v));
            return e;
          }
          if (mine && s.pick && sp.includes(v)) return act('+', 'spot', () => camp(s, v), 'vtx spot', pos);
          return null;
        }));
      let a = [], b = [];
      if (mine && s.phase === 'roll') b = [act('Zar at', 'roll', () => roll(s), 'go')];
      else if (mine) {
        a = [canCamp(me) && sp.length ? act(s.pick ? 'Vazgeç' : 'Köy kur', 'camp', () => s.pick = !s.pick, 'go2') : null,
          me.h.map((n, i) => n >= 3 ? me.h.map((m, j) => i !== j && m === 0 ? tap(h('button', { class: 'swapb' }, '3', resIcon(i), '➜', resIcon(j)), 'swap', () => swap(s, i, j)) : null) : null)];
        b = [canCity(me) ? h('p', { class: 'bidnow' }, 'Köyüne dokun: şehre yükselt') : null, act('Turu bitir ➜', 'end', () => end(s), 'go')];
      }
      return [box(0, 0, 390, 760, 'seascape', art('0 0 390 760', range(14).map(i => L(`M${(i * 97) % 340} ${90 + i * 47}q12-8 24 0t24 0`, '#ffffff40', 3)).join(''))),
        box(8, 44, 374, 46, 'trio', [0, 1, 2].map(i => panel(s, i, `${points(s, i)}/6 puan`, points(s, i)))),
        box(10, 108, 370, 370, 'water', land),
        box(8, 484, 374, 44, 'mid-dice', s.d2 ? dice(s.d2, s.rollId) : null),
        box(8, 536, 374, 92, 'fan', me.h.map((n, i) => h('div', { class: 'res r' + i, 'data-fid': 'res' + i, 'data-val': n }, resIcon(i), h('b', {}, String(n)), h('small', {}, NAME[i])))),
        box(8, 634, 374, 50, 'row', a), box(8, 688, 374, 66, 'actions', b)];
    }
  });
})();
