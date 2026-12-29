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
    goal: '12 bölgeli adada 8 bölgeyi ele geçir.',
    how: ['Tur başında takviye askerlerini kendi bölgelerine koy.', 'En az 2 askerli bölgenden komşu düşmana saldır: zarlar atılır, eşitlikte savunan kazanır. Kalabalık saldıran +1 alır.', 'Bir sıranın 3 bölgesini tutarsan +2 takviye.', '15 tur sonunda en çok bölgesi olan kazanır.'],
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
      const tap = k => () => {
        const t = s.t[k];
        if (s.phase === 'put') { if (t.o === 0) place(s, k); }
        else if (s.sel >= 0 && t.o !== 0 && adj(s.sel, k)) attack(s, s.sel, k);
        else s.sel = t.o === 0 && t.n > 1 ? k : -1;
      };
      const SCENE = ['❄️', '🌲', '🏔️', '⚓', '🌾', '🏞️', '🪨', '⛰️', '🏖️', '🍇', '🌵', '🗼'];
      const map = h('div', { class: 'war' }, s.t.map((t, k) => {
        const ok = mine && (s.phase === 'put' ? t.o === 0 : (t.o === 0 && t.n > 1 && targets(s, k).length) || (s.sel >= 0 && t.o !== 0 && adj(s.sel, k)));
        const inner = [h('i', {}, SCENE[k]), h('small', {}, N[k]),
          h('div', { class: 'army', 'data-fid': 'army' + k, 'data-val': t.n }, range(Math.min(t.n, 4)).map(() => pawn(PCOL[t.o])), h('b', {}, String(t.n)))];
        const cls = 'land l' + (k % 4) + (s.sel === k ? ' sel' : '') + (s.battle && s.battle.to === k ? ' hit' + (s.battle.id % 2) : ''), st = '--c:' + PCOL[t.o];
        return ok ? act(inner, 't' + k, tap(k), cls, st) : h('div', { class: cls, style: st, 'data-k': 't' + k }, inner);
      }));
      return [scorebar(s, (p, i) => `${range(12).filter(k => s.t[k].o === i).length} bölge`), note(`Tur ${Math.min(s.round, 15)}/15` + (s.phase === 'put' && mine ? ` · yerleştirilecek: ${s.left}` : '')), h('div', { class: 'board water' }, map),
        s.battle ? h('div', { class: 'duel' }, h('small', {}, 'saldıran'), dice([s.battle.x], s.battle.id, 'red'), h('small', {}, '⚔️'), dice([s.battle.y], s.battle.id, 'white'), h('small', {}, 'savunan')) : null,
        mine && s.phase === 'att' ? row(act('Turu bitir ➜', 'end', () => end(s), 'big')) : null];
    }
  });
  const g = GAMES[GAMES.length - 1], init = g.init;
  g.init = () => Object.assign(init(), { p: [{}, {}, {}] });
})();
