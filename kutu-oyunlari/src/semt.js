// 1) Mülk ticareti
(() => {
  const BANDS = [['#8d6e63', ['Balat', 'Fener', 'Eyüp'], 100], ['#4fc3f7', ['Üsküdar', 'Kuzguncuk', 'Çengelköy'], 140],
    ['#f06292', ['Fatih', 'Sirkeci', 'Eminönü'], 180], ['#ffb74d', ['Kadıköy', 'Moda', 'Bostancı'], 220],
    ['#e57373', ['Beşiktaş', 'Ortaköy', 'Arnavutköy'], 280], ['#9575cd', ['Bebek', 'Nişantaşı', 'Galata'], 350]];
  const d = (b, i) => ({ t: 'semt', n: BANDS[b][1][i], g: b, price: BANDS[b][2] });
  const haber = { t: 'haber', n: 'Haber', ic: '📰' }, tax = { t: 'tax', n: 'Belediye', ic: '🏛️' };
  const util = n => ({ t: 'util', n, price: 200, ic: '🏪' });
  const SQ = [{ t: 'start', n: 'Başlangıç', ic: '🏁' }, d(0, 0), haber, d(0, 1), d(0, 2), util('Büfe'), d(1, 0), d(1, 1),
    { t: 'jam', n: 'Trafik', ic: '🚦' }, d(1, 2), tax, d(2, 0), d(2, 1), util('Fırın'), d(2, 2), haber,
    { t: 'sq', n: 'Meydan', ic: '⛲' }, d(3, 0), d(3, 1), util('Çay Bahçesi'), d(3, 2), haber, d(4, 0), d(4, 1),
    { t: 'pier', n: 'İskele', ic: '⛴️' }, d(4, 2), tax, d(5, 0), util('Otopark'), d(5, 1), haber, d(5, 2)];
  const CARDS = [['Miras kaldı: +150', (s, p) => p.money += 150], ['Fatura geldi: -100', (s, p) => pay(s, s.turn, 100, -1)],
    ['Jeton hediyesi: +2 jeton', (s, p) => p.jet = Math.min(5, p.jet + 2)],
    ['Komşu yardımı: herkesten 30', (s) => s.p.forEach((q, i) => { if (i !== s.turn && !q.out) pay(s, i, 30, s.turn); })],
    ['Kestirme: Başlangıç’a git, +200', (s, p) => { p.pos = 0; p.money += 200; }],
    ['Yol çalışması: Trafik’e git', (s, p) => { p.pos = 8; p.jam = true; }],
    ['Düğün: herkese 30 ver', (s) => s.p.forEach((q, i) => { if (i !== s.turn && !q.out) pay(s, s.turn, 30, i); })],
    ['Piyango: +200', (s, p) => p.money += 200]];
  const group = g => SQ.map((q, i) => q.g === g ? i : -1).filter(i => i >= 0);
  const full = (s, o, g) => group(g).every(i => s.own[i] === o);
  function rent(s, i, sum) {
    const q = SQ[i], o = s.own[i];
    if (q.t === 'util') return sum * 5 * SQ.filter((x, j) => x.t === 'util' && s.own[j] === o).length;
    const l = s.lv[i] || 0;
    return Math.round(q.price * (l ? [0, .4, .8, 1.3][l] : full(s, o, q.g) ? .2 : .1));
  }
  function pay(s, from, amt, to) {
    const p = s.p[from];
    while (p.money < amt) { // önce dükkân, sonra mülk yarı fiyata satılır
      const mine = Object.keys(s.own).map(Number).filter(i => s.own[i] === from);
      const built = mine.find(i => s.lv[i]);
      if (built !== undefined) { s.lv[built]--; p.money += SQ[built].price / 4; }
      else if (mine.length) { delete s.own[mine[0]]; p.money += SQ[mine[0]].price / 2; }
      else break;
    }
    const paid = Math.min(p.money, amt);
    p.money -= paid;
    if (to >= 0) s.p[to].money += paid; else s.pot += paid;
    if (paid < amt) { p.out = true; Object.keys(s.own).forEach(i => { if (s.own[i] === from) { delete s.own[i]; delete s.lv[i]; } }); log(s, `💥 ${PNAME[from]} iflas etti`); }
  }
  const worth = (s, i) => s.p[i].money + Object.keys(s.own).filter(k => s.own[k] === i).reduce((a, k) => a + SQ[k].price * (1 + (s.lv[k] || 0) / 2), 0);
  function roll(s) {
    const p = s.p[s.turn];
    s.rollId = (s.rollId || 0) + 1;
    s.dice = p.jam ? [1 + rnd(6)] : [1 + rnd(6), 1 + rnd(6)];
    p.jam = false;
    s.sum = s.dice.reduce((a, b) => a + b, 0);
    if (s.dice[0] === s.dice[1]) p.jet = Math.min(5, p.jet + 1);
    s.phase = 'move';
  }
  function move(s, delta) {
    const p = s.p[s.turn];
    if (delta) p.jet--;
    const n = s.sum + delta, to = p.pos + n;
    if (to >= 32) { p.money += 200; log(s, `${PNAME[s.turn]} Başlangıç’tan geçti: +200`); }
    p.pos = to % 32;
    land(s, n);
  }
  function land(s, sum) {
    const me = s.turn, p = s.p[me], q = SQ[p.pos];
    log(s, `${PNAME[me]} → ${q.n}`);
    s.phase = 'manage';
    if (q.price) {
      if (s.own[p.pos] === undefined) s.phase = 'buy';
      else if (s.own[p.pos] !== me) { const r = rent(s, p.pos, sum); log(s, `${PNAME[me]} → ${PNAME[s.own[p.pos]]}: ${r} kira`); pay(s, me, r, s.own[p.pos]); }
    } else if (q.t === 'haber') { const c = pick(CARDS); s.card = { id: (s.card ? s.card.id : 0) + 1, t: c[0], turn: s.turn }; log(s, '📰 ' + c[0]); c[1](s, p); }
    else if (q.t === 'tax') { pay(s, me, 150, -1); log(s, '150 belediye payı, Meydan kasasına'); }
    else if (q.t === 'sq') { p.money += s.pot; log(s, `Meydan kasası: +${s.pot}`); s.pot = 0; }
    else if (q.t === 'jam') p.jam = true;
    else if (q.t === 'pier') s.phase = 'pier';
    check(s);
  }
  function check(s) {
    const alive = s.p.map((p, i) => i).filter(i => !s.p[i].out);
    if (s.p[0].out) s.over = 'İflas ettin 😢';
    else if (alive.length === 1) s.over = '🏆 Kazandın!';
    for (const i of alive) if (range(6).filter(g => full(s, i, g)).length >= 3) s.over = i ? `${PNAME[i]} 3 bölgeyi topladı` : '🏆 3 bölge senin, kazandın!';
  }
  function startAuction(s) {
    s.auc = { sq: s.p[s.turn].pos, bid: 0, lead: -1, who: (s.turn + 1) % 3, in: s.p.map(p => !p.out) };
    s.phase = 'auction'; log(s, '🔨 Açık artırma: ' + SQ[s.auc.sq].n);
    settle(s);
  }
  function settle(s) {
    const a = s.auc, left = range(3).filter(i => a.in[i]);
    if (!left.length || (left.length === 1 && left[0] === a.lead)) {
      if (a.lead >= 0) { s.p[a.lead].money -= a.bid; s.own[a.sq] = a.lead; log(s, `${PNAME[a.lead]} ${SQ[a.sq].n} semtini ${a.bid}’e aldı`); }
      s.auc = null; s.phase = 'manage'; check(s); return;
    }
    while (!a.in[a.who] || a.who === a.lead) a.who = (a.who + 1) % 3;
  }
  function bid(s, inc) {
    const a = s.auc;
    if (inc) { a.bid += inc; a.lead = a.who; log(s, `${PNAME[a.who]}: ${a.bid}`); } else { a.in[a.who] = false; log(s, `${PNAME[a.who]} pas`); }
    a.who = (a.who + 1) % 3; settle(s);
  }
  const buildable = (s, i) => range(32).filter(k => {
    const q = SQ[k];
    return q.t === 'semt' && s.own[k] === i && full(s, i, q.g) && (s.lv[k] || 0) < 3 && s.p[i].money >= q.price / 2 && (s.lv[k] || 0) <= Math.min(...group(q.g).map(x => s.lv[x] || 0));
  });
  function build(s, k) { s.p[s.turn].money -= SQ[k].price / 2; s.lv[k] = (s.lv[k] || 0) + 1; log(s, `${PNAME[s.turn]} ${SQ[k].n}: ${s.lv[k]}. dükkân`); }
  function end(s) {
    if (s.turn === 0) s.myTurns++;
    do { s.turn = (s.turn + 1) % 3; if (s.turn === 0) s.round++; } while (s.p[s.turn].out);
    s.phase = 'roll';
    if (s.round > 20) { const w = best(range(3).filter(i => !s.p[i].out), i => worth(s, i)); s.over = w ? `20 tur bitti: ${PNAME[w]} kazandı` : '🏆 20 tur bitti, en zengin sensin!'; }
  }
  function buy(s) { const k = s.p[s.turn].pos; s.p[s.turn].money -= SQ[k].price; s.own[k] = s.turn; s.phase = 'manage'; log(s, `${PNAME[s.turn]} ${SQ[k].n} aldı`); check(s); }
  function sail(s, k) { s.p[s.turn].money -= 100; s.p[s.turn].pos = k; land(s, s.sum); }
  const xy = i => i <= 8 ? [9, 9 - i] : i <= 16 ? [9 - (i - 8), 1] : i <= 24 ? [1, 1 + (i - 16)] : [1 + (i - 24), 9];
  GAMES.push({
    id: 'semt', name: 'Semt Kapışması', icon: '🏙️', type: 'Mülk ticareti',
    goal: 'İstanbul semtlerini topla, kira al, rakipleri zor durumda bırak.',
    how: ['Zar at; istersen jetonla sonucu 1 oynat.', 'Sahipsiz semti al ya da açık artırmaya bırak.', 'Bir rengin 3 semtini toplayınca dükkân kur.', '3 rengi tamamlayan ya da 20 tur sonunda en zengin olan kazanır.'],
    init: () => ({ p: range(3).map(() => ({ money: 2000, pos: 0, jet: 3, jam: false, out: false })), own: {}, lv: {}, pot: 0, phase: 'roll', round: 1, dice: [], sum: 0, auc: null }),
    actor: s => s.phase === 'auction' ? s.auc.who : s.turn,
    bot(s) {
      const i = this.actor(s), p = s.p[i], keep = i === 1 ? 300 : 100;
      if (s.phase === 'auction') {
        const q = SQ[s.auc.sq], want = q.price * (i === 2 ? 1.1 : .9);
        return bid(s, s.auc.bid + 20 <= Math.min(want, p.money - keep) ? 20 : 0);
      }
      if (s.phase === 'roll') return roll(s);
      if (s.phase === 'move') {
        const opts = p.jet ? [0, -1, 1] : [0];
        return move(s, best(opts, dl => { const k = (p.pos + s.sum + dl) % 32, o = s.own[k]; return (o !== undefined && o !== i ? -rent(s, k, s.sum) : SQ[k].price && o === undefined ? 30 : 0) - Math.abs(dl) * 25; }));
      }
      if (s.phase === 'buy') return p.money - SQ[p.pos].price >= keep ? buy(s) : startAuction(s);
      if (s.phase === 'pier') { const k = range(32).find(k => SQ[k].price && s.own[k] === undefined); return k !== undefined && p.money > 600 ? sail(s, k) : void (s.phase = 'manage'); }
      const b = buildable(s, i).find(k => p.money - SQ[k].price / 2 >= keep);
      if (b !== undefined) return build(s, b);
      end(s);
    },
    tip(s) {
      if (s.phase === 'roll') return ['Sıra sende. Parlayan “Zar at” düğmesine dokun.', 'roll'];
      if (s.phase === 'move') return ['Zar toplamı kadar gideceksin. Jeton harcayıp 1 eksik ya da 1 fazla da gidebilirsin. Şimdilik “Aynen git” de.', 'm0'];
      if (s.phase === 'buy') return ['Bu yer sahipsiz. Alırsan üstüne gelen sana kira öder. “Satın al” iyi bir ilk hamle.', 'buy'];
      if (s.phase === 'auction') return ['Semt açık artırmada. Ucuza kalırsa al, pahalanırsa “Pas” de.', ['b10', 'pas']];
      if (s.phase === 'pier') return ['İskele: 100 ödeyip sahipsiz bir yere gidebilirsin. İstemezsen “Kal” de.', 'stay'];
      return ['Aynı renkten 3 semtin olunca burada dükkân kurarsın. Şimdi “Turu bitir” de ve botları izle.', 'end'];
    },

    view(s) {
      const me = s.p[0];
      const cells = SQ.map((q, i) => {
        const [r, c] = xy(i), o = s.own[i];
        return h('div', { class: 'sq ' + q.t + (o !== undefined ? ' owned' : ''), title: q.n, 'data-sq': i, style: `grid-area:${r}/${c};--g:${q.g !== undefined ? BANDS[q.g][0] : 'transparent'};--o:${PCOL[o] || 'transparent'}` },
          h('span', {}, q.ic || q.n.slice(0, 4)),
          s.lv[i] ? h('div', { class: 'built', 'data-fid': `lv${i}_${s.lv[i]}` }, range(s.lv[i]).map(() => house(PCOL[o], false))) : o !== undefined ? h('b', { class: 'flag', 'data-fid': `own${i}_${o}`, 'data-from': 'seat' + o }) : null);
      });
      const pawns = s.p.map((p, j) => {
        if (p.out) return null;
        const [r, c] = xy(p.pos);
        return pawn(PCOL[j], { 'data-fid': 'pawn' + j, 'data-pos': p.pos, 'data-ring': 32, style: `left:${(c - 1) * 100 / 9 + [1, 5, 3][j]}%;top:${(r - 1) * 100 / 9 + [0, 0, 3][j]}%` });
      });
      const card = s.card && s.card.turn === s.turn && s.phase === 'manage' ? h('div', { class: 'newscard', 'data-fid': 'card' + s.card.id }, h('b', {}, '📰 HABER'), s.card.t) : null;
      const here = SQ[me.pos];
      const board = h('div', { class: 'board' }, h('div', { class: 'ring' }, cells, h('div', { class: 'mid' },
        h('div', { class: 'logo' }, 'SEMT', h('br'), 'KAPIŞMASI'), h('small', {}, `Tur ${Math.min(s.round, 20)}/20 · Kasa ${s.pot}`),
        s.dice.length ? dice(s.dice, s.rollId) : null,
        card || h('div', { class: 'deed', style: `--g:${here.g !== undefined ? BANDS[here.g][0] : '#b9a77f'}` }, h('b', {}, here.n), here.price ? h('small', {}, `Fiyat ${here.price}`) : null)), pawns));
      let a = [];
      if (!s.over && this.actor(s) === 0) {
        if (s.phase === 'roll') a = [act('🎲 Zar at', 'roll', () => roll(s), 'big')];
        if (s.phase === 'move') a = [act(`Aynen git (${s.sum})`, 'm0', () => move(s, 0), 'big'), me.jet ? act(`−1 jeton (${s.sum - 1})`, 'm-', () => move(s, -1)) : null, me.jet ? act(`+1 jeton (${s.sum + 1})`, 'm+', () => move(s, 1)) : null];
        if (s.phase === 'buy') a = [me.money >= SQ[me.pos].price ? act(`Satın al: ${SQ[me.pos].n} (${SQ[me.pos].price})`, 'buy', () => buy(s), 'big') : null, act('Açık artırmaya bırak', 'auc', () => startAuction(s))];
        if (s.phase === 'auction') a = [note(`🔨 ${SQ[s.auc.sq].n} (değeri ${SQ[s.auc.sq].price}) · en yüksek teklif ${s.auc.bid}`), me.money >= s.auc.bid + 10 ? act('+10', 'b10', () => bid(s, 10), 'big') : null, me.money >= s.auc.bid + 50 ? act('+50', 'b50', () => bid(s, 50)) : null, act('Pas', 'pas', () => bid(s, 0))];
        if (s.phase === 'pier') a = [act('Kal', 'stay', () => s.phase = 'manage', 'big'), me.money >= 100 ? range(32).filter(k => SQ[k].price && s.own[k] === undefined).slice(0, 8).map(k => act(`⛴️ ${SQ[k].n}`, 'sail', () => sail(s, k))) : null];
        if (s.phase === 'manage') a = [buildable(s, 0).map(k => act(`🏗️ ${SQ[k].n} (${SQ[k].price / 2})`, 'build', () => build(s, k))), act('Turu bitir ➜', 'end', () => end(s), 'big')];
      }
      const mine = Object.keys(s.own).filter(k => s.own[k] === 0).map(k => h('span', { class: 'chip title', 'data-fid': 'title' + k, style: '--g:' + (SQ[k].g !== undefined ? BANDS[SQ[k].g][0] : '#999') }, SQ[k].n));
      return [scorebar(s, p => p.out ? 'iflas' : `${Math.round(p.money)} ₳ · ${p.jet}🪙`), board, row(a), row(mine)];
    }
  });
})();
