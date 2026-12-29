// 8) Dedektiflik
(() => {
  const CAT = [['Kim?', ['👩‍🍳 Aşçı Nermin', '🧔 Bahçıvan Rıza', '👵 Teyze Saadet', '🧑‍🎨 Ressam Kaan', '🕴️ Kâhya Selim']],
    ['Neyle?', ['🗝️ Yedek anahtar', '📎 Firkete', '🔨 Keski', '🧲 Mıknatıs']],
    ['Nereden?', ['📚 Kütüphane', '🍽️ Mutfak', '🌿 Sera', '🎹 Salon']]];
  const ALL = CAT.flatMap(c => c[1]), OFF = [0, 5, 9], catIds = i => CAT[i][1].map((_, j) => OFF[i] + j);
  const open = (s, i, cat) => catIds(cat).filter(c => !s.p[i].seen.includes(c));
  function solved(s, i, cat) { const p = s.p[i]; if (p.sure[cat] !== null) return p.sure[cat]; const o = open(s, i, cat); return o.length === 1 ? o[0] : null; }
  function ask(s, q) {
    const me = s.turn, p = s.p[me];
    log(s, `❓ ${PNAME[me]}: ${q.map(c => ALL[c]).join(' · ')}`);
    for (const step of [1, 2]) {
      const j = (me + step) % 3, have = q.filter(c => s.p[j].h.includes(c));
      if (have.length) {
        const c = pick(have);
        if (!p.seen.includes(c)) p.seen.push(c);
        if (me === 0) s.shown = { id: (s.shown ? s.shown.id : 0) + 1, c, who: j };
        log(s, me === 0 ? `👀 ${PNAME[j]} sana gösterdi: ${ALL[c]}` : j === 0 ? `Sen ${PNAME[me]} botuna bir kart gösterdin` : `${PNAME[j]} gizlice bir kart gösterdi`);
        return next(s);
      }
      log(s, `${PNAME[j]}: bende yok`);
    }
    q.forEach((c, i) => { if (!p.h.includes(c)) p.sure[i] = c; });
    next(s);
  }
  function next(s) { if (s.turn === 0) { s.myTurns++; s.q = [null, null, null]; s.acc = false; } s.turn = (s.turn + 1) % 3; }
  function accuse(s, q) {
    const right = q.every((c, i) => c === s.env[i]), truth = s.env.map(c => ALL[c]).join(' · ');
    s.over = s.turn === 0 ? (right ? '🏆 Vakayı çözdün! ' + truth : 'Yanlış suçlama. Doğrusu: ' + truth) : `${PNAME[s.turn]} vakayı çözdü: ${truth}`;
  }
  GAMES.push({
    id: 'konak', name: 'Konak Sırrı', icon: '🕵️', type: 'Dedektiflik',
    goal: 'Yadigâr yüzük kayboldu! Kim, neyle, nereden aldı?',
    how: ['Her soruda bir cevap zarfta saklı; kalan kartlar oyunculara dağıtıldı.', 'Sırayla “kim, neyle, nereden” diye sor. Elinde bunlardan biri olan sana gizlice gösterir.', 'Gördüğün kartlar zarfta olamaz; defterin bunları kendisi çizer.', 'Emin olunca suçla. Yanlışsa kaybedersin.'],
    init() {
      const env = OFF.map((_, i) => pick(catIds(i))), rest = shuffle(range(ALL.length).filter(c => !env.includes(c)));
      const p = [0, 1, 2].map(i => { const hand = rest.filter((_, k) => k % 3 === i); return { h: hand, seen: hand.slice(), sure: [null, null, null] }; });
      return { env, p, q: [null, null, null], acc: false };
    },
    actor: s => s.turn,
    bot(s) {
      const i = s.turn, sol = [0, 1, 2].map(c => solved(s, i, c));
      if (sol.every(x => x !== null)) return accuse(s, sol);
      ask(s, sol.map((x, c) => x ?? pick(open(s, i, c))));
    },
    tip(s) {
      const i = s.q.findIndex(x => x === null);
      if (i >= 0) return [`Deftere bak: üstü çizililer elendi. “${CAT[i][0]}” satırından çizilmemiş birini seç.`, open(s, 0, i).map(c => 'k' + c)];
      return ['Harika. “Sor” de; botlardan biri elinde varsa kart gösterecek. Emin olmadan “Suçla” deme.', 'ask'];
    },

    view(s) {
      const me = s.p[0], mine = !s.over && s.turn === 0, ready = s.q.every(x => x !== null);
      const icon = c => ALL[c].split(' ')[0], name = c => ALL[c].split(' ').slice(1).join(' ');
      const pcard = (c, cls, attrs) => h('div', Object.assign({ class: 'clue ' + cls }, attrs), h('i', {}, icon(c)), h('small', {}, name(c)));
      const table = h('div', { class: 'board felt' },
        h('div', { class: 'spread' }, h('div', { class: 'envelope', 'data-fid': 'env' }, '✉️', h('small', {}, 'Zarf')),
          s.shown ? pcard(s.shown.c, 'shown', { 'data-fid': 'shown' + s.shown.id, 'data-from': 'seat' + s.shown.who }) : null),
        h('div', { class: 'spread' }, me.h.map(c => pcard(c, 'own', { 'data-fid': 'own' + c, 'data-from': 'env' }))));
      const sheet = h('div', { class: 'notebook' }, CAT.map(([t, list], i) => h('div', {}, h('h4', {}, t + (me.sure[i] !== null ? `  → ${ALL[me.sure[i]]}` : '')), row(catIds(i).map(c => {
        const cls = 'opt' + (me.h.includes(c) ? ' mineC' : me.seen.includes(c) ? ' out' : '') + (s.q[i] === c ? ' sel' : '');
        return mine ? act(ALL[c], 'k' + c, () => s.q[i] = c, cls) : h('span', { class: cls }, ALL[c]);
      })))));
      return [scorebar(s, (p, i) => `${p.h.length} kart`), table, note('Mavi çerçeve: senin elindeki. Üstü çizili: elendi.'), sheet,
        mine && ready ? row(act('❓ Sor', 'ask', () => ask(s, s.q), 'big'), act(s.acc ? 'Vazgeç' : '⚖️ Suçla', 'accbtn', () => s.acc = !s.acc)) : null,
        mine && ready && s.acc ? row(note('Yanlışsan oyun biter. Emin misin?'), act('Evet, suçlamamı açıkla', 'accyes', () => accuse(s, s.q))) : null];
    }
  });
})();
