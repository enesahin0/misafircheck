// Konuşmalar ve gündelik işler: kim, kiminle, ne zaman konuşur; kim ne öğrenir; hangi iş sırada
const METIN = [], ISLER = [];
const KIM = { R: 'rustem', H: 'halime', T: 'temel', B: 'bekir', E: 'elif' }, HARF = Object.fromEntries(Object.entries(KIM).map(([a, b]) => [b, a]));
const YANINA = { R: 'Rüstem\'in', H: 'Halime\'nin', T: 'Temel\'in', B: 'Bekir\'in', E: 'Elif\'in' };
const saatte = (a, b) => time.hour >= a && time.hour < b;

const konusma = {
  liste: [], ada: {}, sira: [], simdi: null, konusan: null, bekle: 5, olay: null, ic: null,
  // ---- metni oku ----
  ayristir() {
    for (const blok of METIN.join('\n').split(/\n(?=@)/)) {
      const L = blok.trim().split('\n').map(s => s.trim()).filter(Boolean); if (!L[0]?.startsWith('@')) continue;
      const [bas, kos = ''] = L[0].slice(1).split('|').map(s => s.trim()), [id, ...kim] = bas.split(/\s+/), k = { id, kim, kos: kos.split(/\s+/).filter(Boolean), soz: [], akil: [], bag: [], sonra: [], olay: null };
      for (const t of k.kos) { if (t.startsWith('sonra:')) k.sonra = t.slice(6).split(','); else if (t.startsWith('olay:')) k.olay = t.slice(5); else k[t] = true; }
      let bek = []; for (const s of L.slice(1)) {
        let m; if ((m = s.match(/^([=>]) (.+)$/))) { const L = m[2].split(';').map(q => { const [kim, ad, ...a] = q.trim().split(/\s+/); return { kim: [...kim], ad, a }; }), son = k.soz.at(-1); if (m[1] === '>') bek.push(...L); else if (son) (son.is ??= []).push(...L); else console.error('sözden önce =', id); continue; }
        if ((m = s.match(/^~ ([RHTBE])-([RHTBE]) ([+-]\d+)$/))) k.bag.push([m[1] + m[2], +m[3]]); else if ((m = s.match(/^~ ([RHTBE]): (.+)$/))) k.akil.push([m[1], m[2]]);
        else if ((m = s.match(/^([RHTBE])([!~^_]?): (.+)$/))) { k.soz.push({ kim: m[1], hal: m[2], s: m[3], ...(bek.length ? { on: bek } : {}) }); bek = []; } else console.error('okunmayan satır', id, s);
      }
      k.son = bek.length ? bek : null; k.yer = k.kos.find(t => t.startsWith('yer:'))?.slice(4); k.disari = !!(k.dış || k.yer && !evdeMi(k.yer) || k.soz.some(s => [...(s.is || []), ...(s.on || [])].some(i => /^(git|koş)$/.test(i.ad) && i.a[0] in YER && !evdeMi(i.a[0]))));
      this.liste.push(k); this.ada[id] = k;
    }
  },
  kur(ui) { this.ui = ui; this.ayristir(); try { const s = JSON.parse(localStorage.getItem('degirmen-defter') || 'null'); if (s) { this.sira = s.sira.filter(x => this.ada[x[0]]); time.gun = s.gun || 1; } } catch { } },
  sakla() { try { localStorage.setItem('degirmen-defter', JSON.stringify({ sira: this.sira.slice(-1200), gun: time.gun })); } catch { } },
  gectiMi(id) { return this.sira.some(x => x[0] === id); },
  // iki kişinin arası: başlangıç + yaşananlar
  arasi(a, b) { const T = { RH: 6, HT: 5, HB: 3, EH: 9, RT: 3, RB: 3, ER: 8, TB: 3, ET: 8, EB: 6 }, u = a + b in T ? a + b : b + a; let v = T[u]; for (const [id] of this.sira) for (const [q, n] of this.ada[id].bag) if (q === a + b || q === b + a) v = clamp(v + n, -8, 12); return v; },
  aklinda(h) { const r = []; for (const [id, g] of this.sira) for (const [q, s] of this.ada[id].akil) if (q === h) { const i = r.findIndex(x => x[0] === s); if (i >= 0) r.splice(i, 1); r.push([s, g]); } return r.reverse(); },

  // ---- dünyada olanlar ----
  oldu(ad) { this.olay = { ad, t: 45 }; if (!this.simdi) this.bekle = Math.min(this.bekle, 2); },
  birakildi(g) { const i = g.ids[0], v = Math.hypot(phys.vx[i], phys.vy[i], phys.vz[i]); if (g.ad === 'kayık') this.oldu('kayık'); else if (g.ad === 'top') this.oldu('top'); else if (g.ad === 'elma') this.oldu('ağaç'); else if (['sandık', 'fıçı', 'balkabağı', 'odun'].includes(g.ad) && (v > 1 || Math.random() < .5)) this.oldu('firlat'); },
  kisi(h) { return folk.find(p => p.id === KIM[h]); },
  uyur(p) { return p.state === 'do' && p.act?.p === 'sleep'; },
  tenhaMi(x, z, r) { const e = this.kisi('E'); return this.uyur(e) || Math.hypot(e.x - x, e.z - z) > r; },

  uygun(k, tekrar) {
    const gordu = this.gectiMi(k.id); if (gordu && (k.tek || !tekrar)) return false;
    if (k.sonra.some(i => !this.gectiMi(i) || this.sira.slice(-3).some(x => x[0] === i))) return false;
    if (k.olay ? this.olay?.ad !== k.olay : false) return false;
    const h = iklim.hava, cam = k.olay === 'çamaşır', yagar = (h.yag || 0) > .1 && (cam || water.rain > .1); if ((k.yağmur || k.olay === 'yağmur') && !yagar || k.durdu && Math.abs(wheel.w) > .12) return false;
    if (k.kuru && (water.rain > 0 || iklim.kar > .15) || k.karsız && kar.ort > .04 || k.ılık && iklim.T < 14 || k.buzsuz && iklim.buz > .25 || k.karyağar && !((h.kar || 0) > .05) || k.disari && !cam && iklim.ortada()) return false;
    const P = k.kim.map(h => this.kisi(h)); if (P.some(p => p.eq?.length || p.gorevAd)) return false;
    if (k.yatak) return (time.hour > 22.4 || time.hour < 4) && P.every(p => this.uyur(p));
    if (P.some(p => this.uyur(p) || /kestir|yatıyor|yatmaya/.test(p.label))) return false;
    if (k.gün && !saatte(6, 18.2) || k.sabah && !saatte(5.8, 10) || k.akşam && !saatte(18.5, 22.1) || k.gece && !(time.hour > 22.4 || time.hour < 1.3)) return false;
    if (!k.gece && !saatte(5.8, 22.1)) return false;
    return true;
  },
  // kim yerinde kalır, kim yanına gider
  capa(k) {
    const P = k.kim.map(h => this.kisi(h)); if (P.some(p => p.yuksek)) return null; const at = P.filter(p => p.state === 'do' && !p.mount && p.act.p !== 'ise'); if (!at.length && !k.yer) return null;
    
    const kulak = (x, z) => folk.some(p => !P.includes(p) && !this.uyur(p) && Math.hypot(p.x - x, p.z - z) < 3.6);
    // yeri belli olan konuşma: herkes oraya gider
    if (k.yer) { if (P.some(p => p.mount && p.state !== 'do')) return null; const yer = []; for (let i = 0; i < P.length; i++) { let n = null; for (let q = i ? 1 : 0; q < 7 && !n; q++) { const Y = YER[k.yer], a = Math.atan2(Y[2] - Y[0], Y[3] - Y[1]), [u, v] = [[0, 0], [1, 0], [-1, 0], [.8, -.8], [-.8, -.8], [1.6, 0], [0, -1.1]][q], x = Y[0] + Math.cos(a) * u + Math.sin(a) * v, z = Y[1] - Math.sin(a) * u + Math.cos(a) * v; if (!nav.blk[Math.floor((z + HALF) * 2) * 52 + Math.floor((x + HALF) * 2)] && Math.max(Math.abs(x), Math.abs(z)) < 12.3 && !yer.some(y => Math.hypot(y[0] - x, y[1] - z) < .8) && !folk.some(p => !P.includes(p) && Math.hypot(p.x - x, p.z - z) < .55)) n = [x, z]; } if (!n || !findPath(P[i].x, P[i].z, ...n)) return null; yer.push(n); } if (k.tenha && kulak(...yer[0])) return null; return { oturan: [], giden: P, yer, x: yer[0][0], z: yer[0][1] }; }
    // sır konuşulacaksa başkasının kulağı dibinde olmaz: ikisi de kalkıp tenha bir yere gider
    if (k.tenha && iklim.ortada()) return null;
    if (k.tenha && !k.gece && at.length === P.length && kulak(at[0].x, at[0].z)) {
      const y = [[-6.4, 4.5], [1.9, 7.2], [.2, .7], [-9.6, -.4], [4.4, 3.2]].filter(([x, z]) => !kulak(x, z) && this.tenhaMi(x, z, 5)).sort((a, b) => Math.hypot(P[0].x - a[0], P[0].z - a[1]) - Math.hypot(P[0].x - b[0], P[0].z - b[1]))[0]; if (!y) return null;
      const yer = P.map((_, i) => [y[0] + (i === 1 ? 1 : 0), y[1] + (i === 2 ? 1 : 0)]); return P.every((p, i) => findPath(p.x, p.z, ...yer[i])) ? { oturan: [], giden: P, yer, x: y[0], z: y[1] } : null;
    }
    if (at.length === P.length && P.every(p => Math.hypot(p.x - FIRE.x, p.z - FIRE.z) < 3)) return { oturan: at, giden: [] };
    const c = at.sort((a, b) => (a.inside ? 9 : 0) - (b.inside ? 9 : 0) || Math.random() - .5)[0], giden = P.filter(p => p !== c), yer = []; if (giden.some(p => p.mount)) return null;
    for (const g of giden) {
      let iyi = null, en = 1e9; for (let i = 0; i < 16; i++) {
        const a = i / 16 * 6.283, r = c.act.p === 'chop' || c.act.p === 'scythe' || c.act.p === 'capa' || c.act.p === 'fish' ? 1.6 : 1.15, x = c.x + Math.sin(a) * r, z = c.z + Math.cos(a) * r, q = Math.floor((z + HALF) * 2) * 52 + Math.floor((x + HALF) * 2);
        if (Math.max(Math.abs(x), Math.abs(z)) > 12.3 || nav.blk[q] || walkY(x, z) < water.sample(x, z).y - .04 && water.sample(x, z).d > .06 || Math.abs(walkY(x, z) - walkY(c.x, c.z)) > .7 || yer.some(y => Math.hypot(y[0] - x, y[1] - z) < .8) || folk.some(p => !P.includes(p) && Math.hypot(p.x - x, p.z - z) < .6)) continue;
        const s = Math.hypot(g.x - x, g.z - z) * .4 + Math.abs(angDiff(c.tf ?? c.face, a)) * 1.6 + Math.random() * .5; if (s < en) { en = s; iyi = [x, z]; }
      }
      if (!iyi || !findPath(g.x, g.z, ...iyi)) return null; yer.push(iyi);
    }
    return { oturan: [c], giden, yer, c };
  },
  sec() {
    const n = this.sira.length, sonCift = this.sira.slice(-2).map(x => this.ada[x[0]].kim.slice().sort().join('')); let aday = this.liste.filter(k => this.uygun(k, false)); const olayli = aday.filter(k => k.olay);
    if (olayli.length) aday = olayli; else if (!aday.length) { // hepsi duyulduysa en eskiler, araya en az 60 konuşma girince
      aday = this.liste.filter(k => this.uygun(k, true) && n - 1 - this.sira.findLastIndex(x => x[0] === k.id) > 60);
    } else aday = aday.filter(k => !k.olay);
    const puan = k => Math.random() * (k.tek ? k.sonra.length ? 6 : 2 : 1) * (sonCift.includes(k.kim.slice().sort().join('')) ? .35 : 1) * (this.ui.sel && k.kim.includes(HARF[this.ui.sel.id]) ? 3 : 1) * (k.yağmur || k.durdu ? 3 : 1);
    for (const [k] of aday.map(k => [k, puan(k)]).sort((a, b) => b[1] - a[1]).slice(0, 14)) {
      if (k.yatak) return this.basla(k, { oturan: k.kim.map(h => this.kisi(h)), giden: [] });
      const y = this.capa(k); if (!y) continue; const m = y.c || y.oturan[0] || y; if (k.tenha && !this.tenhaMi(m.x, m.z, 5)) continue; return this.basla(k, y);
    }
    this.bekle = 2.5;
  },
  basla(k, y) {
    document.getElementById('hint')?.classList.add('off');
    const kisiler = k.kim.map(h => this.kisi(h)); this.simdi = { k, kisiler, y, i: -1, t: 0, faz: 'gel', sure: 0 }; this.ic = null;
    for (const p of kisiler) { const o = kisiler.filter(q => q !== p); p.es = o; p.kon = o.map(q => q.name).join(' ve ') + ' ile konuşuyor'; if (k.yatak) p.kon = 'karanlıkta fısıldaşıyor'; }
    y.giden.forEach((p, i) => { if (p.act?.off) p.act.off(p); const c = y.c; p.act = { n: 'konuşuyor', konus: 1, go: c ? `${YANINA[HARF[c.id]]} yanına gidiyor` : 'kenara çekiliyor', a: y.yer[i], to: c ? [c.x, c.z] : y.yer[i ? 0 : 1], p: 'konus', d: 0 }; p.t = 0; p.state = 'go'; p.use(null); p.path = findPath(p.x, p.z, ...y.yer[i]) || [y.yer[i]]; });
  },
  // olay anında, kimse yanına gitmeden, olduğu yerden başlar
  hemen(olay) { const L = this.liste.filter(k => k.olay === olay && this.uygun(k, false)); if (!L.length) return false; const k = pick(L); this.basla(k, { oturan: k.kim.map(h => this.kisi(h)), giden: [] }); for (const p of this.simdi.kisiler) { if (p.state === 'go') { p.path = null; p.state = 'do'; } eylem.ayril(p); } return true; },
  iptal() { const s = this.simdi; if (!s) return; this.simdi = this.konusan = null; eylem.zaman.length = 0; for (const p of s.kisiler) { p.kon = null; p.es = null; p.yer0 = null; eylem.temizle(p); if (p.act?.konus) { p.t = 1; p.act.d = 0; } else if (p.state === 'do') p.use(p.act.tool); } this.bekle = 4; },
  bitir() {
    const s = this.simdi, k = s.k; this.sira.push([k.id, time.gun]); if (k.olay) this.olay = null; this.sakla(); this.iptal(); this.bekle = 5 + Math.random() * 9;
    if (k.akil.length || k.bag.length) this.haber(k); this.defterYaz();
  },
  sure(s) { return clamp(1.5 + s.length * .056, 2.6, 13); },
  ileri() { const s = this.simdi; if (this.sayfalar && (s ? s.faz === 'konus' && this.konusan : this.ic)) { const [i, son] = this.sayfa(); if (i < this.sayfalar.length - 1) { if (s) s.t = Math.max(s.t, son); else this.ic.t = this.sure(this.ic.m) - son; return; } } if (s?.faz === 'konus') s.t = s.t >= s.sure ? 99 : s.sure; else if (this.ic) this.ic = null; },
  step(dt) {
    if (this.olay && (this.olay.t -= dt) < 0) this.olay = null; if (this.ic && (this.ic.t -= dt) < 0) this.ic = null;
    const s = this.simdi; if (!s) { this.konusan = null; if ((this.bekle -= dt) < 0) this.sec(); return; }
    s.t += dt;
    if (s.faz === 'gel') { if (s.kisiler.every(p => p.state === 'do')) { s.faz = 'konus'; s.t = 0; s.kisiler.forEach((p, i) => { p.yer0 = [p.x, p.z]; p.sira = i; }); this.satir(); } else if (s.t > 45) this.iptal(); return; }
    // çocuk yaklaşırsa büyükler susar
    if (s.k.tenha) { const m = s.kisiler[0], yakin = !this.tenhaMi(m.x, m.z, 3.4); if (yakin && !s.sus) { s.sus = 1; s.sus_t = 0; s.i--; s.t = 0; this.yaz(this.konusan, 'Sus, çocuk geliyor.', '~'); return; } if (s.sus === 1) { if ((s.sus_n = (s.sus_n || 0) + dt) > 28) return this.iptal(); s.sus_t += dt; s.t = 0; if (s.sus_t > 2.8 && this.tenhaMi(m.x, m.z, 4.2)) { s.sus = 0; this.satir(); } else if (s.sus_t > 9) { this.kisi('E').next(); s.sus_t = 3; } return; } }
    eylem.anda(s.t); if (s.t > s.sure && (s.t > s.en || s.bek.every(e => e.bitti))) { eylem.kes(s.bek); s.t = 0; this.satir(); }
  },
  // önce sözden önceki işler (">"), sonra söz; sözle birlikte yapılan iş ("=") bitmeden sıradaki söze geçilmez
  satir() {
    const s = this.simdi, n = s.i + 1, L = s.k.soz[n], on = L ? L.on : s.k.son; s.bek = []; eylem.zaman.length = 0; for (const p of s.kisiler) if (!p.eq?.length) p.bak = null;
    if (on && s.onceki !== n) { s.onceki = n; this.konusan = null; s.bek = eylem.baslat(on); s.sure = .2; s.en = 14; return; }
    if (!L) return this.bitir(); s.i = n; const p = this.kisi(L.kim); this.yaz(p, L.s, s.k.yatak ? '~' : L.hal); s.sure = this.sure(L.s); s.en = s.sure + 11; if (s.yapilan >= n) return; s.yapilan = n; if (L.is) s.bek = eylem.baslat(L.is); if (!L.is?.some(i => i.kim.includes(L.kim))) eylem.oto(p, L.s, L.hal, s.sure);
    for (const q of s.kisiler) if (q !== p && !q.eq?.length && Math.random() < .6) { const g = pick(KARSILIK[L.hal || ''] || []); if (g) eylem.zaman.push({ t: L.hal === '!' ? .5 : .8 + Math.random() * s.sure * .5, p: q, g: [g] }); }
  },
  yaz(p, m, hal) { this.konusan = p; this.hal = hal; this.metin = m; if (snd.on) { const f = { rustem: 150, halime: 260, temel: 120, bekir: 105, elif: 380 }[p.id], v = hal === '!' ? .07 : hal === '~' ? .015 : .035; for (let i = 0; i < Math.min(9, m.length / 9); i++) setTimeout(() => snd.tone(f * (.9 + Math.random() * .3), .07, v, 'triangle', f * .9), i * 120); } },
  dusun(p, m) { if (this.simdi || this.ic) return; this.ic = { p, m, t: this.sure(m) }; },
  // konuşurken el kol, dinlerken baş
  jest(p, P) {
    const s = this.simdi; if (!s || s.faz !== 'konus' || p.lie || !p.es) return; const o = this.konusan === p ? p.es[0] : this.konusan || p.es[0], w = angDiff(p.face, Math.atan2(o.x - p.x, o.z - p.z)); P.hw = clamp(w, -1.15, 1.15); P.hx = o.s < p.s ? .28 : p.s < o.s ? -.28 : 0;
    const serbest = ['konus', 'idle', 'warm', 'sit', 'drink', 'look', 'gokbak'].includes(p.act.p), h = this.hal, t = p.ph;
    if (this.konusan !== p) { P.hx += Math.max(0, Math.sin(t * 2.3)) * .07; if (serbest && h === '!') P.tx -= .06; return; }
    P.hx += Math.sin(t * 7) * .035; if (!serbest) return; const oturur = p.act.p !== 'konus' && p.act.p !== 'idle' && p.act.p !== 'look';
    if (h === '!') { P.rx = -1.5 + Math.sin(t * 9) * .4; P.re = -.5; P.lx = -.9 + Math.sin(t * 8 + 1) * .3; P.le = -.9; P.tx = .14; if (!oturur) P.hy = Math.abs(Math.sin(t * 9)) * .02; }
    else if (h === '_') { P.hx += .32; P.tx = .12; P.rx = P.lx = -.15; P.hw *= .35; } else if (h === '~') { P.tx = .16; P.rx = -1.9; P.re = -1.9; P.rz = -.1; }
    else if (h === '^') { P.tx = -.1 + Math.sin(t * 10) * .04; P.hx -= .15; P.rx = -.5; P.re = -1.2; P.lx = -.5; P.le = -1.2; } else { const g = Math.floor(t * .45) % 3; P.rx = -.75 + Math.sin(t * 3.1) * .22; P.re = -1 + Math.sin(t * 4.3) * .25; P.rz = .25; if (g === 1) { P.lx = -.7 + Math.sin(t * 2.7) * .2; P.le = -1; P.lz = .25; } else if (g === 2) { P.rx = -1.25 + Math.sin(t * 5) * .12; P.re = -.3; } }
  },

  // ---- söz şeridi: yazı altta durur, konuşanın başında yalnız üç nokta görünür. Uzun söz sayfa sayfa gelir ----
  bol(m) { const en = innerWidth <= 980 ? 100 : 165; if (m.length <= en) return [m]; const n = Math.ceil(m.length / en), hedef = m.length / n, L = []; let a = ''; for (const w of m.split(' ')) { if (a && L.length < n - 1 && (a.length + w.length + 1 > en || a.length > hedef * .55 && /[.!?]$/.test(a) || a.length > hedef * .85 && /[,;:]$/.test(a) || a.length >= hedef)) { L.push(a); a = w; } else a += (a ? ' ' : '') + w; } L.push(a); return L; },
  // [geçen süre, toplam süre]
  gecen() { const s = this.simdi; return s ? [s.t, s.sure] : this.ic ? [this.sure(this.ic.m) - this.ic.t, this.sure(this.ic.m)] : [0, 1]; },
  sayfa() { const L = this.sayfalar, [t, d] = this.gecen(), top = L.join('').length; let u = 0; for (let i = 0; i < L.length; i++) { u += L[i].length; if (t < u / top * d || i === L.length - 1) return [i, u / top * d]; } },
  gizle(v) { this.kapali = v; try { localStorage.setItem('degirmen-soz', v ? '0' : '1'); } catch { } },
  ciz() {
    const b = this.el, kutu = this.kutu, nk = this.nokta; if (!b) return; const s = this.simdi, ic = !s && this.ic, p = ic ? ic.p : s?.faz === 'konus' ? this.konusan : null; if (!p) { nk.hidden = true; this.bos ??= performance.now(); if (performance.now() - this.bos > 700) kutu.hidden = true; return; } this.bos = null;
    const m = ic ? ic.m : this.metin, c = ic ? 'ic' : this.hal === '!' ? 'bagir' : this.hal === '~' ? 'fisilti' : '', k = p.id + m + c; if (this.son !== k) { this.son = k; this.sayfalar = this.bol(m); this.sy = -1; kutu.className = c; b.children[0].textContent = p.name + (ic ? ', içinden' : '') + ':'; kutu.style.setProperty('--r', { rustem: '#9cc4e6', halime: '#ff9d86', temel: '#f2c25c', bekir: '#e8876f', elif: '#ffd98a' }[p.id]); nk.style.setProperty('--k', { rustem: '#3f6d93', halime: '#b0402f', temel: '#a8721a', bekir: '#7c2f2a', elif: '#8a5a12' }[p.id]); }
    const [i] = this.sayfa(); if (i !== this.sy) { this.sy = i; b.children[1].textContent = this.sayfalar[i] + (i < this.sayfalar.length - 1 ? ' …' : ''); } kutu.hidden = this.kapali; nk.classList.toggle('ac', !!this.kapali);
    const evde = p.inside && house.cut < .5, [x, y] = evde ? R.toScreen(_t.set(-4.6, HOUSE.eave + 1.6, -4.3)) : R.toScreen(_t.set(p.x, p.y + (p.lie ? .8 : (/^(topla|as)$/.test(p.eq?.[0]?.ad) ? 2.9 : 1.95) * p.s + (p.binek ? .6 : 0)), p.z)); nk.hidden = x < 0 || y < 0 || x > innerWidth || y > innerHeight; nk.style.transform = `translate(${Math.round(x - 22)}px,${Math.round(y - 48)}px)`;
  },
  haber(k) { const n = this.not; n.textContent = ''; for (const [h, s] of k.akil) { const d = document.createElement('div'), b = document.createElement('b'); b.textContent = this.kisi(h).name; d.append(b, ' ' + s); n.append(d); } n.classList.add('on'); clearTimeout(this.nt); this.nt = setTimeout(() => n.classList.remove('on'), 9000); },

  // ---- defter ----
  arayuz() {
    const $ = i => document.getElementById(i); this.el = $('balon'); this.kutu = $('soz'); this.nokta = $('nokta'); this.not = $('not'); try { this.kapali = localStorage.getItem('degirmen-soz') === '0'; } catch { } this.el.onclick = () => this.ileri(); $('sus').onclick = () => { this.gizle(true); this.ciz(); this.nokta.focus({ preventScroll: true }); }; this.nokta.onclick = () => { this.gizle(false); this.ciz(); this.el.focus({ preventScroll: true }); }; this.sekme = 'soz'; const d = $('defter');
    const ac = v => { d.hidden = !v; $('defterb').setAttribute('aria-pressed', v); if (v) this.defterYaz(); }; $('defterb').onclick = () => ac(d.hidden); $('kapat').onclick = () => { ac(false); $('defterb').focus(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) ac(false); });
    for (const b of d.querySelectorAll('[data-s]')) b.onclick = () => { this.sekme = b.dataset.s; this.defterYaz(); d.querySelector('.ic').scrollTop = 0; };
  },
  defterYaz() {
    const d = document.getElementById('defter'); if (!d || d.hidden) return; for (const b of d.querySelectorAll('[data-s]')) b.setAttribute('aria-pressed', b.dataset.s === this.sekme); const c = d.querySelector('.ic'), el = (t, s, k) => { const e = document.createElement(t); if (s !== undefined) e.textContent = s; if (k) e.className = k; return e; }; c.textContent = '';
    const duyulan = new Set(this.sira.map(x => x[0])).size; d.querySelector('.say').textContent = `${this.liste.length} konuşmanın ${duyulan} tanesi yaşandı`;
    if (this.sekme === 'soz') {
      if (!this.sira.length) c.append(el('p', 'Daha kimse konuşmadı. Birazdan biri birinin yanına gider.')); let g = 0;
      for (const [id, gun] of this.sira.slice(-40).reverse()) { if (gun !== g) { g = gun; c.append(el('h3', gun === time.gun ? 'Bugün' : gun === time.gun - 1 ? 'Dün' : `${time.gun - gun} gün önce`)); } const k = this.ada[id], D = el('details'), S = el('summary'); S.append(el('b', k.kim.map(h => this.kisi(h).name).join(', ')), el('span', k.soz[0].s)); D.append(S); for (const L of k.soz) { const p = el('p'); p.append(el('b', this.kisi(L.kim).name + ': '), L.s); D.append(p); } c.append(D); }
    } else for (const h of 'RHTBE') {
      c.append(el('h3', this.kisi(h).name)); const A = this.aklinda(h), bag = [...'RHTBE'].filter(q => q !== h).map(q => { const v = this.arasi(h, q); return `${this.kisi(q).name}: ${v >= 9 ? 'canı ciğeri' : v >= 6 ? 'yakın' : v >= 3 ? 'arası iyi' : v >= 0 ? 'idare ediyor' : v >= -3 ? 'soğuk' : 'küs'}`; }).join(', '); c.append(el('p', bag, 'bag'));
      if (!A.length) c.append(el('p', 'Şimdilik aklında yeni bir şey yok.')); const u = el('ul'); for (const [s] of A.slice(0, 12)) u.append(el('li', s)); if (A.length) c.append(u);
    }
  }
};

// ---- sıradaki iş: eski işlerle yenileri bir arada, en uzun süredir yapılmayan öne geçer ----
const ISLAK = /çamaşırları|suluyor|süpürüyor|biçiyor/, OTUR = { R: 2.7, H: .4, T: .95, B: 4.5 };
function olurTik(ad) {
  const yer = (p, u) => [p.x + Math.sin(p.face) * u, p.z + Math.cos(p.face) * u];
  return { damla: (p, dt) => { if (Math.random() < dt * 9) { const [x, z] = yer(p, .55); fx.spawn(1, x, p.y + .4, z, rr2(.9), 1 + Math.random(), rr2(.9), .8, .05); if (Math.random() < .3) water.splash(clamp(x + .5, -12, 12), z, .25, .03); } }, kirinti: (p, dt) => { if (Math.random() < dt * 1.5) fx.spawn(5, p.x, p.y + .9, p.z + .3, rr2(.4), .3, .3, 1.5, .04, 0xe8c58a); }, saman: (p, dt) => { if (Math.random() < dt * 4) { const [x, z] = yer(p, .45); fx.spawn(5, x, p.y + .7, z, rr2(.7), .8, rr2(.7), 1.2, .04, 0xd9c05c); } }, un: (p, dt) => { if (Math.random() < dt * 6) { const [x, z] = yer(p, .35); fx.spawn(2, x, p.y + .9, z, 0, .1, 0, .9, .08, 0xfff4dc); } }, toz: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(2, x, p.y + .8, z, 0, .1, 0, .8, .1, 0xc9ad84); } }, toprak: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(5, x, p.y + .15, z, rr2(1), 1.2, rr2(1), 1, .06, 0x6b4a34); } }, talas: (p, dt) => { if (Math.random() < dt * 4) fx.spawn(5, p.x, p.y + .85, p.z + .35, rr2(.6), .5, .4, 1.4, .05, 0xe0ba85); }, kivilcim: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(3, x, p.y + .7, z, rr2(.8), 1, rr2(.8), .5, .05); } }, buhar: (p, dt) => { if (Math.random() < dt * 5) fx.spawn(2, -6.2, HOUSE.floor + 1, -5.9, 0, .4, 0, 1.4, .1); }, uyku: (p, dt) => { if (Math.random() < dt * .8) fx.spawn(7, p.x, p.y + .7, p.z, 0, .3, 0, 1.6, .1, 0xcfd8ff); },
    sektir: (p, dt) => { const k = Math.floor(p.ph / 2.4); if (p.ph % 2.4 > 1.3 && p.sk !== k) { p.sk = k; p.sek = { n: 1 + Math.random() * 5 | 0, i: 0, t: .15 }; } const q = p.sek; if (q && q.i <= q.n && (q.t -= dt) < 0) { const [x, z] = yer(p, 1.3 + q.i * .8), w = water.sample(clamp(x, -12, 12), clamp(z, -12, 12)); if (w.d > .1) { water.splash(x, z, .28, .06); fx.splash(x, w.y, z, 1); } q.i++; q.t = .24; } } }[ad];
}
// mevsimine uymayan iş yapılmaz: ocakta biçilmez, buzda çamaşır yıkanmaz, fırtınada dışarı çıkılmaz
function mevsimlik(o) {
  const n = o.n, v = iklim.v, ic = inR(HOUSE, o.a[0], o.a[1]); if (/çamaşırları asıyor/.test(n)) return camasir.evde() === 4 && !camasir.kotu() && kar.ort < .06 && iklim.T > 3 && saatte(7, 13.5); if (/ocağın başında/.test(n) && iklim.T > 17) return false; if (iklim.ortada()) return ic; if (/biçiyor|başak/.test(n)) return [5, 6].includes(iklim.no); if (/çiçek topluyor|çiçekten/.test(n)) return v.otc > .4; if (/elma arıyor/.test(n)) return v.elma > .7;
  if (/suluyor|ot yoluyor|çapalıyor/.test(n)) return v.bah > .4 && kar.ort < .02; if (/derede|taş sektiriyor|kanalından|ayaklarını/.test(n)) return iklim.buz < .3 && (iklim.T > 6 || /yüzünü|kanal/.test(n)); if (/yorganı/.test(n)) return iklim.kar < .1 && iklim.T > 2; if (/böceği|gölgesinde/.test(n)) return iklim.T > 14; if (/solucan|kazığı|süpürüyor|kümesin/.test(n)) return kar.ort < .03; if (/bez bebeğine|yontuyor|patates soyuyor|yamıyor|onarıyor|ekmek peynir|ayran|soluklanıyor|dereyi dinliyor/.test(n) && !ic) return iklim.T > 2; return true;
}
function isSec(p, eski) {
  eski = eski.filter(o => !/çamaşırları asıyor/.test(o.n) || mevsimlik(o));
  if (iklim.ortada() && !/yat|uyu|kestir/.test(eski[0]?.n)) eski = eski.filter(o => inR(HOUSE, o.a[0], o.a[1]));
  if (eski.length === 1 && !aksamMi() && p.id !== 'temel') return eski[0]; if (eski[0] && /yat|uyu|kestir/.test(eski[0].n)) return eski[0]; const h = HARF[p.id], yagar = water.rain > 0;
  const ev = iklim.ortada(), T = iklim.T, kosul = { gün: isDay(), sabah: saatte(5.8, 10.5), öğle: saatte(11, 15.5), akşam: aksamMi(), yağmur: yagar, kuru: !yagar && iklim.kar < .15, karlı: kar.ort > .05 && !ev, soğuk: T < 5 && !ev, sıcak: T > 27, donuk: iklim.sarkit > .4 && !ev, çiçekli: iklim.v.cic > .4 && !yagar, yaprak: iklim.v.dok > .55 && !yagar && kar.ort < .03, ekim: [9, 10].includes(iklim.no) && !yagar, fide: [3, 4].includes(iklim.no) && !yagar, elma: iklim.v.elma > .85 && !yagar, kötü: ev }, H = p.hafiza ??= new Map, n = p.isSay = (p.isSay || 0) + 1, dolu = a => folk.some(q => q !== p && q.act?.a && Math.hypot(q.act.a[0] - a[0], q.act.a[1] - a[1]) < .45);
  const yeni = ISLER.filter(i => i.kim.includes(h) && i.kos.split(' ').every(k => kosul[k])).map(i => { const o = { ...i, ...(i.a ? null : fireSeat(OTUR[h])) }; o.a = o.a.slice(); const tik = i.olur && olurTik(i.olur); o.tick = (q, dt, P) => { tik?.(q, dt); i.tik?.(q, dt, P); if (o.soz && !q.kon && q.t > 1.5) { konusma.dusun(q, o.soz); o.soz = null; } }; if (Math.random() < .5) o.soz = pick(i.ic); return o; });
  const hepsi = eski.filter(o => !(yagar && ISLAK.test(o.n))).concat(yeni).filter(o => !dolu(o.a) && mevsimlik(o)); let en = null, ep = -1;
  for (const o of hepsi) { const s = Math.min(30, n - (H.get(o.n) ?? -9)), w = Math.random() * s * (o.n === 'çamaşırları asıyor' ? 9 : /balık tutuyor|ağaç evde|ineği sağıyor/.test(o.n) ? 2.5 : /karlı|sıcak|yaprak|çiçekli|donuk|fide|elma/.test(o.kos || '') ? 2.2 : 1); if (o.n !== p.last && w > ep) { ep = w; en = o; } } en ??= hepsi[0] || yeni.find(o => inR(HOUSE, o.a[0], o.a[1])) || eski[0] || { n: 'evde bekliyor', a: [-4.3 + rr2(1), -2.8], p: 'idle', d: 8 }; H.set(en.n, n); return en;
}
