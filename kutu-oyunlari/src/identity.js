'use strict';
// Her oyunun kendi kimliği: açılış ekranı, anlatıcısı, sözleri ve sesi.
const who = (skin, hair, shirt, extra) => art('0 0 48 48', C(24, 24, 23, '#fff6e0') + face_(skin, hair, shirt, extra), 'ava');
const hat = c => P('M10 13h28l-4-8H14z', c) + R(8, 12, 32, 3, c, 1.5);
const ID = {
  semt: { tag: 'Semtin yeni ağası kim olacak?', guide: 'Muhtar Hüsnü', face: () => h('img', { class: 'ava', src: IMG.card1, alt: '' }), play: 'Mahalleye gir', again: 'Bir el daha', win: 'Semt senin!', lose: 'Semt elden gitti' },
  ray: { tag: 'Raylar Anadolu’yu bağlıyor', guide: 'Makinist Hasan', face: () => who('#d9a27a', '#2a2018', '#27465a', hat('#1d3344')), play: 'Sefere çık', again: 'Yeni sefer', win: 'Hat tamam, makinist!', lose: 'Tren kaçtı' },
  koloni: { tag: 'Boş bir ada, koca bir gelecek', guide: 'Kaptan Deniz', face: () => who('#c98d63', '#5a3418', '#2f86b0', hat('#f7f3ea')), play: 'Adaya çık', again: 'Yeni ada', win: 'Ada senin yuvan!', lose: 'Komşular öne geçti' },
  sefer: { tag: 'On iki bölge, tek hâkim', guide: 'Komutan Alp', face: () => who('#d9a27a', '#171310', '#6a2a22', P('M9 18q2-15 15-15t15 15l-6-3H15z', '#8a96a5') + R(22, 0, 4, 7, '#c0392b')), play: 'Sefere başla', again: 'Yeni sefer', win: 'ZAFER!', lose: 'Ordu geri çekildi' },
  carsi: { tag: 'Gece çarşısında servet kur', guide: 'Kethüda Zeynep', face: () => who('#eebd99', '#3a1a2a', '#8a3b6a', P('M10 20q0-17 14-17t14 17q-6-9-14-9t-14 9z', '#b0306a')), play: 'Kepenkleri aç', again: 'Yeni pazar', win: 'Çarşının ustası sensin!', lose: 'Kese boş kaldı' },
  cini: { tag: 'Ateşte pişen desenler', guide: 'Usta Nakkaş', face: () => who('#e3ad85', '#ddd', '#1d5fa8', P('M15 28q9 16 18 0q-4 5-9 5t-9-5z', '#eee')), play: 'Atölyeye gir', again: 'Yeni pano', win: 'Şaheser!', lose: 'Fırından çatlak çıktı' },
  renk: { tag: 'Gökten kart yağıyor', guide: 'Damla', face: () => art('0 0 48 48', C(24, 24, 23, '#fff6e0') + P('M24 4q17 20 17 28a17 14 0 0 1-34 0q0-8 17-28z', '#4aa8e8') + C(18, 30, 2.500, '#123') + C(30, 30, 2.500, '#123') + L('M18 36q6 5 12 0', '#123', 2), 'ava'), play: 'Yağmura çık', again: 'Bir daha yağsın', win: 'Gökkuşağı senin!', lose: 'Sırılsıklam kaldın' },
  konak: { tag: 'Yadigâr yüzük kayıp. Herkes şüpheli.', guide: 'Komiser Nevzat', face: () => who('#e8b48c', '#444', '#4a3f35', hat('#3a3026') + L('M17 27q7-3 14 0', '#333', 2.500)), play: 'Dosyayı aç', again: 'Yeni vaka', win: 'VAKA ÇÖZÜLDÜ', lose: 'Fail kaçtı' }
};

// ---- ses: dosya yok, hepsi tarayıcıda üretilir ----
let audio = null, muted = false;
try { muted = localStorage.getItem('kk-mute') === '1'; } catch (e) { }
function tone(f, t, dur, type = 'sine', vol = .12, to) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur + .02);
}
function noise(t, dur, freq, vol = .2) {
  const b = audio.createBuffer(1, audio.sampleRate * dur, audio.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f).connect(g).connect(audio.destination); s.start(t);
}
const SOUND = {
  semt: t => { tone(988, t, .08, 'square', .05); tone(1319, t + .07, .22, 'square', .05); },               // kasa
  ray: t => { tone(440, t, .35, 'sawtooth', .04, 415); tone(554, t, .35, 'sawtooth', .035, 523); },        // düdük
  koloni: t => { tone(523, t, .14, 'triangle'); tone(784, t + .1, .2, 'triangle'); },                       // marimba
  sefer: t => { tone(120, t, .25, 'sine', .3, 55); noise(t, .12, 300); },                                  // davul
  carsi: t => [1568, 2093, 2637].forEach((f, i) => tone(f, t + i * .05, .18, 'sine', .06)),                 // mücevher
  cini: t => { tone(2200, t, .09, 'triangle', .1); tone(3300, t + .02, .07, 'sine', .05); },                // seramik
  renk: t => tone(900, t, .12, 'sine', .14, 1700),                                                          // damla
  konak: t => { tone(196, t, .6, 'sine', .14); tone(233, t, .6, 'sine', .08); }                             // karanlık çan
};
function sfx(kind) {
  if (muted || !cur || window.SPEED !== undefined) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime, major = [523, 659, 784, 1047];
    if (kind === 'dice') range(7).forEach(i => noise(t + i * .07, .05, 1500 + rnd(1500), .25));
    else if (kind === 'card') noise(t, .1, 2500, .25);
    else if (kind === 'win') major.forEach((f, i) => tone(f, t + i * .13, .35, 'triangle'));
    else if (kind === 'lose') [392, 330, 262].forEach((f, i) => tone(f, t + i * .2, .4, 'triangle'));
    else SOUND[cur.g.id](t);
  } catch (e) { }
}
function toggleMute() { muted = !muted; try { localStorage.setItem('kk-mute', muted ? '1' : '0'); } catch (e) { } }

// ---- oyuna özel açılış ekranı ----
function splash(g) {
  clear(); busyUntil = 0; document.body.className = 'playing';
  cur = { g, s: null };
  const d = ID[g.id];
  const show = page => {
    const st = h('div', { id: 'stage', class: 'g-' + g.id + ' splash ' + g.orient });
    st.append(
      h('div', { class: 'hero' }, g.id === 'semt' ? h('img', { src: IMG.city, alt: '' }) : cover(g.id)),
      h('div', { class: 'front' }, h('h1', {}, g.name), h('p', { class: 'tag' }, d.tag),
        page ? h('ol', {}, g.how.map(x => h('li', {}, x))) : null,
        page ? h('button', { class: 'go', on: () => show(false) }, 'Tamam') : [
          h('button', { class: 'go act', 'data-k': 'basla', on: () => { sfx('tap'); start(g); } }, d.play),
          h('button', { class: 'go2', on: () => show(true) }, 'Nasıl oynanır?')],
        h('div', { class: 'hello' }, d.face(), h('span', {}, h('b', {}, d.guide), ' ilk turda sana yol gösterecek.'))),
      h('div', { class: 'tools' }, GAMES.length > 1 ? h('button', { on: menu, title: 'Dolap' }, '✕') : null));
    document.getElementById('app').replaceChildren(st); fit();
  };
  show(false);
  cur.s = null;
}
