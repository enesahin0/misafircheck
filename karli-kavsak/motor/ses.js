// Ses motoru: hiçbir ses kodla üretilmez, hepsi gerçek kayıttır (ses/*.mp3, kaynak ve izinler: ses/KAYNAKLAR.md).
// Tarayıcı kuralı: ses ancak bir tıklamayla başlar (g.sesAc(true)). Kayıtlar o anda yüklenir.
// S.cal(ad, {v, x, hiz, gec}) tek ses; S.don(anahtar, ad, v, {x, hiz}) döngü: her karede yeniden istenir, istenmeyen susar.
// Sahne kendi ortamını SN.sesler(g, S) içinde kurar: S.ort(ad, v), S.nokta(ad, v, x), S.ara(ad ya da liste, saniye, x, v).
const SESLER = 'agac_ruzgar circir bocek sohbet catal sunger damla neon otoyol nefes motor_benzin motor_dizel motor_kamyon motor_delik yol_asfalt yol_toprak ates cesme dalga ruzgar kir_gunduz kus_aksam gece kalabalik tavuk alev siren yagmur cark oyun florasan direk_ruzgar hortum loko ray deniz deniz_sakin marti gemi pat_pat kaynak taslama saat havalandirma kizartma yagmur_sac soba gicirti horultu salon korna1 korna2 korna3 korna_kamyon fren1 fren2 fren3 kapi_ac kapi_kapa mars mars_zor carpma1 carpma2 tak1 tak2 tak3 tahta cam patlama su_buyuk su_kucuk karga1 karga2 kanat kopek1 kopek2 kopek3 horoz tavuk_kac koyun1 koyun2 koyun3 at saskin cocuk adam1 adam2 adam3 gok1 gok2 zar1 zar2 top1 top2 kedi1 kedi2 supurge kepenk can bisiklet ordek ors bardak silecek hava_fren adim1 adim2 adim3 adim4 cakmak oksuruk1 oksuruk2 para sifon tren_duduk tren_buhar tren_buhar2 tren_kapi vapur_dudugu sis_dudugu ambulans cekic bijon kepenk_in anons dukkan_can korna_otobus zincir bavul iskele geri_bip bip oto_kapi fis bebek kaynak_kisa oksuruk3 halat cay_doldur karistir1 karistir2 karistir3 neon_tik kopek_uzak bardak_koy yuru1 yuru2 yuru3 yuru4 yuru5 yuru6 hava_kapi havla1 havla2 havla3 havla4 havla5'.split(' ');
const DONGU = new Set(SESLER.slice(0, 50)), AGIR = new Set(['kamyon', 'otobus', 'tanker', 'itfaiye']), DIZEL = new Set(['eski', 'burunlu', 'dolmus', 'panelvan', 'cip', 'pikap', 'kamyonet', 'traktor', 'suv']), VITES = [0, 5, 10, 16, 23, 40];
// Mekânın içinden gelen müzik: ses/muzik/<sahne>.mp3. Dosyalar depoya girmez (telif); burada adı yazan sahnede varsa çalar, yoksa sessiz kalır.
const MUZIK = new Set([]);
class Ses {
  constructor(g, klasor = 'ses/') {
    const A = this.a = new (window.AudioContext || window.webkitAudioContext)(), k = A.createDynamicsCompressor(); this.g = g; this.out = A.createGain(); const son = A.createGain(); this.out.gain.value = 1.9; k.threshold.value = -20; k.ratio.value = 9; k.attack.value = .002; k.release.value = .3; son.gain.value = .72; this.out.connect(k).connect(son).connect(A.destination); this.son = son;
    this.B = {}; this.D = new Map(); this.sonra = {}; this.son1 = {}; this.kac = 0; this.hata = 0; this.yol = klasor;
    this.hazir = Promise.all(SESLER.map(ad => fetch(klasor + ad + '.mp3').then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => A.decodeAudioData(b)).then(b => { this.B[ad] = DONGU.has(ad) ? this.dik(b) : b; this.kac++; }).catch(() => { this.hata++; }))).then(() => { this.duz = !this.kac; });
  }
  // Döngü dikişi: kaydın sonu başına eşit güçle karıştırılır, dönüş duyulmaz
  dik(b) { const h = b.sampleRate, p = b.getChannelData(0), a = Math.round(.06 * h), n = p.length - 2 * a, x = Math.round(Math.min(.8, n / h * .22) * h), N = n - x, o = this.a.createBuffer(1, N, h), q = o.getChannelData(0); for (let i = 0; i < N; i++) { const s = p[a + i]; if (i < x) { const t = i / x * Math.PI / 2; q[i] = s * Math.sin(t) + p[a + N + i] * Math.cos(t); } else q[i] = s; } return o; }
  // Dinleyici kameradır: uzak ses kısılır, ekranın solundaki soldan gelir
  yer(x) { if (!x) return [1, 0]; const g = this.g, c = g.R.cam, d = [x[0] - c[0], x[1] - c[1]], r = g.R.right, w = g.R.away, u = d[0] * r[0] + d[1] * r[1], v = d[0] * w[0] + d[1] * w[1], l = Math.hypot(u, v) / 17; return [1 / (1 + l * l * (l > 1 ? l * .7 : .7)), clamp(u / 26, -.85, .85)]; }
  get yavas() { return this.g.slow < 1 ? lerp(.55, 1, this.g.slow) : 1; }
  cal(ad, o = {}) {
    if (Array.isArray(ad)) ad = ad[(Math.random() * ad.length) | 0]; if (this.duz) return void this.duzCal(ad, o); const b = this.B[ad]; if (!b || this.a.state !== 'running') return; const [k, p] = this.yer(o.x), v = (o.v === undefined ? 1 : o.v) * k; if (v < .012) return; const t = this.a.currentTime + (o.gec || 0); if (this.son1[ad] > this.a.currentTime - .05) return; this.son1[ad] = this.a.currentTime;
    const s = this.a.createBufferSource(), g = this.a.createGain(), n = this.a.createStereoPanner(); s.buffer = b; s.playbackRate.value = (o.hiz || 1) * (.95 + Math.random() * .1) * this.yavas; g.gain.value = v; n.pan.value = p; let c = s.connect(g); if (k < .4) { const f = this.a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900 + k * 16000; c = c.connect(f); } c.connect(n).connect(this.out); s.start(t, o.bas || 0); if (o.sure) { g.gain.setTargetAtTime(0, t + o.sure, .06); s.stop(t + o.sure + .4); } return s;
  }
  // Dosyaya çift tıklanarak açılan sayfada (file://) kayıt belleğe alınamaz; o zaman düz ses öğesiyle çalınır
  duzCal(ad, o, key) { const v = clamp((o.v === undefined ? 1 : o.v) * this.yer(o.x)[0], 0, 1); let d = key && this.D.get(key); if (d) { d.e.volume = v; d.iste = this.no; d.e.playbackRate = clamp(o.hiz || 1, .5, 2); return; } if (v < .02 || this.a.state !== 'running') return; const e = new Audio(this.yol + ad + '.mp3'); e.volume = v; e.playbackRate = clamp(o.hiz || 1, .5, 2); e.play().catch(() => { }); if (key) { e.loop = true; this.D.set(key, { e, ad, iste: this.no }); } }
  don(key, ad, v, o = {}) {
    if (this.duz) return void this.duzCal(ad, { ...o, v }, key); const b = this.B[ad]; if (!b) return; let [k, p] = this.yer(o.x); if (o.pan !== undefined) p = o.pan; v *= k; let d = this.D.get(key); const t = this.a.currentTime; if (d && d.ad !== ad) { d.v = 0; d.g.gain.setTargetAtTime(0, t, .15); d.s.stop(t + 1); this.D.delete(key); d = null; } if (!d) { if (v < .008) return; const s = this.a.createBufferSource(), g = this.a.createGain(), n = this.a.createStereoPanner(); s.buffer = b; s.loop = true; g.gain.value = 0; let c = s, f = null; if (o.boga) { f = this.a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.boga; c = s.connect(f); } c.connect(g).connect(n).connect(this.out); s.start(0, Math.random() * b.duration); this.D.set(key, d = { s, g, n, ad, f }); } if (d.f && o.boga) d.f.frequency.setTargetAtTime(o.boga, t, .5);
    d.v = v; d.iste = this.no; d.g.gain.setTargetAtTime(v, t, o.ani || .18); d.n.pan.setTargetAtTime(p, t, .1); d.s.playbackRate.setTargetAtTime((o.hiz || 1) * this.yavas, t, .07);
  }
  // boga: duvarın arkasından gelirken kısık ve boğuk, yanına varınca açık (Hz)
  muzik(sahne, v, x, boga) { if (!MUZIK.has(sahne)) return; const ad = 'muzik/' + sahne; if (this.duz === undefined) return; if (!this.duz && this.B[ad] === undefined) { this.B[ad] = null; fetch(this.yol + ad + '.mp3').then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => this.a.decodeAudioData(b)).then(b => { this.B[ad] = b; }).catch(() => { }); } this.don('muzik', ad, v, { x, boga, ani: .5 }); }
  // Ortam iki ayrı yerinden çalınır, biri sola biri sağa yatık: geniş duyulur. v aynı kalır
  ort(ad, v) { if (this.duz) return this.don('o_' + ad, ad, v); for (const s of [-1, 1]) this.don('o_' + ad + s, ad, v * .75, { ani: 1.2, pan: s * .6, hiz: 1 + s * .015 }); }
  nokta(ad, v, x, ek = '') { this.don('n_' + ad + ek, ad, v, { x }); }
  ara(ad, sn, x, v = .5) { const k = String(ad) + sn; this.sonra[k] = this.sonra[k] === undefined ? sn * (.2 + Math.random() * .6) : this.sonra[k] - this.dt; if (this.sonra[k] < 0) { this.sonra[k] = sn * (.5 + Math.random()); this.cal(ad, { x, v, hiz: .94 + Math.random() * .12 }); } }
  // Kare başına: motorlar, yol, fren, kapılar, ateş, siren, ortam
  adim(dt) {
    if (this.a.state !== 'running') return; const g = this.g; this.dt = dt; this.no = (this.no || 0) + 1; const kar = g.snow || g.mode === 'kar', T = [];
    for (const b of g.phys.bodies) { const c = b.vehicle; if (!c) continue; const k = this.yer(b.p)[0]; T.push([k, b, c]);
      const du = b.park || c.stalled || b.soot > .4 || b.hp < .12 || b.suT !== undefined; if (b.sesDu === undefined) b.sesDu = du; if (b.sesDu && !du) { this.cal(b.yas > 1 ? 'mars_zor' : 'mars', { x: b.p, v: .5 }); b.sesG = b.yas > 1 ? 3.6 : .9; } b.sesDu = du; b.sesG = Math.max(0, (b.sesG || 0) - dt);
      if (b.pan) for (const n of ['sag', 'sol', 'bagaj']) { const P = b.pan[n], a = P.a > .06; if (P.ses !== undefined && a !== P.ses && !(b.vurT > b.age - 2)) this.cal(a ? 'kapi_ac' : 'kapi_kapa', { x: b.p, v: .6 }); P.ses = a; } }
    T.sort((a, b) => b[0] - a[0]); T.forEach(([k, b, c], i) => {
      if (k < .05) return; const v = Math.hypot(b.v[0], b.v[1]), th = Math.abs(c.throttle || 0); let s = 0; for (const w of c.wheels) if (!w.off) s = Math.max(s, w.slip || 0);
      if (i < 5 && !b.sesDu && !b.sesG) { let q = 0; while (q < 4 && v > VITES[q + 1]) q++; const f = clamp((v - VITES[q]) / (VITES[q + 1] - VITES[q]), 0, 1), agir = AGIR.has(b.kind), h = (v < .5 ? .92 : .95 + f * .5 + q * .04) + th * .22, ad = b.yas > 1 && !agir && b.kind !== 'traktor' ? 'motor_delik' : agir ? 'motor_kamyon' : DIZEL.has(b.kind) ? 'motor_dizel' : 'motor_benzin'; b.sesR = lerp(b.sesR || h, h, Math.min(1, dt * 5)); this.don('m' + b.id, ad, (.13 + th * .22 + Math.min(v, 22) * .007) * (b === g.player ? 1.25 : 1) * (agir ? 1.7 : 1), { x: b.p, hiz: b.sesR * (b.kind === 'traktor' ? .62 : b.kind === 'kutu' ? 1.25 : b.kind === 'spor' ? 1.18 : 1) }); }
      const yer = c.grounded === undefined || c.grounded > 1; if (i < 3 && v > 2 && yer) this.don('y' + b.id, g.sertYol ? 'yol_asfalt' : 'yol_toprak', Math.min(.5, v * (g.sertYol ? .016 : .024)) * (kar ? .6 : 1), { x: b.p, hiz: .7 + Math.min(.7, v * .028) });
      if (v > 4 && s > .5 && yer && !b.L && !((b.sesF || 0) > this.a.currentTime)) { b.sesF = this.a.currentTime + 1.7; if (g.sertYol && !kar) this.cal(['fren1', 'fren2', 'fren3'], { x: b.p, v: Math.min(.8, .25 + v * .03) * (AGIR.has(b.kind) ? .5 : 1), hiz: AGIR.has(b.kind) ? .6 : 1 }); } if (v > 4 && s > .5 && yer && !b.L && !(g.sertYol && !kar)) this.don('k' + b.id, 'yol_toprak', Math.min(.7, v * .05), { x: b.p, hiz: 1.25, ani: .08 });
      if (b.kind === 'itfaiye' && b.lights && b.ai) this.nokta('siren', .55, b.p); });
    let a = 0, ax = null; const at = (p, k) => { const q = k * this.yer(p)[0]; if (q > a) { a = q; ax = p; } }; for (const b of g.phys.bodies) if (b.fire > .1) at(b.p, .3 + b.fire * .6); for (const f of g.scene.fires || []) at(f.p, .35); for (const e of g.etki || []) for (const h of e.havuz || []) at(h.p, Math.min(1.1, .4 + (h.s || h.fire || 0) * .3)); if (g.t - (this.atT || -9) < .3) at(this.atX, this.atK); if (ax) this.nokta('ates', a / this.yer(ax)[0] * 1.7, ax);
    if (g.sesler) g.sesler(this); this.sus(); }
  // Bu karede istenmeyen döngü susar
  sus() { for (const [k, d] of this.D) if (d.iste !== this.no) { if (d.e) { d.e.pause(); this.D.delete(k); continue; } d.g.gain.setTargetAtTime(0, this.a.currentTime, .25); if (d.v !== -1) { d.v = -1; d.s.stop(this.a.currentTime + 1.6); } this.D.delete(k); }
  }
  // Darbe katmanları: hafif eşya tıkırdar, araç saca vurur, sert darbede cam da iner
  carp(dv, x, soft) {
    if (soft === 'su') { this.cal('su_buyuk', { x, v: Math.min(1.1, .3 + dv * .1), hiz: dv > 4 ? .92 : 1.25 }); return; } const t = this.a.currentTime; if (t - (this.carT || 0) < (dv < 2.4 ? .17 : dv > (this.carV || 0) + 2 ? .05 : .24)) return; this.carT = t; this.carV = dv;
    if (dv < 1.1) return void this.cal(['tak1', 'tak2', 'tak3', 'tahta'], { x, v: .12 + dv * .3 }); if (dv < 2.4) return void this.cal(['tak3', 'tak1', 'tak2'], { x, v: .3 + dv * .16, hiz: .85 }); this.cal(['carpma1', 'carpma2'], { x, v: Math.min(.85, .25 + dv * .08), hiz: 1.12 - Math.min(.27, dv * .03) }); if (dv > 4) this.cal('cam', { x, v: Math.min(.7, dv * .08), gec: .06 });
  }
}
Object.assign(Game.prototype, {
  sesAc(v) { if (!this.sound) { if (!v || !(window.AudioContext || window.webkitAudioContext)) return; this.startSound(); } this.sesAcik = v; if (v) this.sound.a.resume(); else { this.sound.a.suspend(); for (const [k, d] of this.sound.D) if (d.e) { d.e.pause(); this.sound.D.delete(k); } } },
  startSound() { if (this.sound) return; this.sound = new Ses(this); document.addEventListener('visibilitychange', () => { if (document.hidden) this.sound.a.suspend(); else if (this.sesAcik) this.sound.a.resume(); }); }, // sekme gizlenince susar
  crash(dv, x, soft) { this.flash = Math.max(this.flash, Math.min(.05, dv * .012)); if (this.sound) this.sound.carp(dv, x, soft); },
  beep(b, f, l) { const s = this.sound; if (!s || !b.p) return; const agir = AGIR.has(b.kind); s.cal(agir ? 'korna_kamyon' : l > .3 ? b.id & 1 ? 'korna1' : 'korna3' : 'korna2', { x: b.p, v: .5, hiz: b.yas > 1 && !agir ? .9 : 1, sure: agir || l > .3 ? Math.max(.5, l) : 0 }); },
  bum(k) { const s = this.sound; if (s) s.cal('patlama', { v: Math.min(.9, .4 + k * .22), hiz: k > 2 ? .9 : 1.05 }); }
});
