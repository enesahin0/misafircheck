// Konuşmalar ve gündelik işler: kim, kiminle, ne zaman konuşur; kim ne öğrenir; hangi iş sırada
const METIN = [], ISLER = [];
const KIM = { R: 'rustem', H: 'halime', T: 'temel', B: 'bekir', E: 'elif' }, HARF = Object.fromEntries(Object.entries(KIM).map(([a, b]) => [b, a]));
// metinde adı geçen: ölmüşse ya da büyümüşse o konuşma artık yapılmaz
const ANAN = [['R', /Rüstem|\b[Aa]bi(?:m|n|si)\b/], ['H', /Halime|[Yy]enge/], ['T', /Temel|[Dd]ede|[Bb]aban|[Bb]abam/], ['B', /Bekir/], ['E', /Elif|çocu[kğ]/]];
// 1, 2, 3 diye yazılan konuşmalarda o yere kim geçebilir. h: aday, b: yerleşenler, o: anılan olay
const O_ = () => omur, ROL = {
  yetişkin: h => O_().yas(h) >= 18, olgun: h => O_().yas(h) >= 25, yaşlı: h => O_().yas(h) >= 58, orta: h => O_().yas(h) >= 30 && O_().yas(h) < 60, delikanlı: h => O_().yas(h) >= 18 && O_().yas(h) < 30, genç: h => O_().yas(h) >= 13 && O_().yas(h) < 18, çocuk: h => O_().yas(h) >= 5.5 && O_().yas(h) < 13, kadın: h => O_().k(h).c === 'k', erkek: h => O_().k(h).c === 'e', evli: h => !!O_().k(h).es, bekar: h => !O_().k(h).es, dul: h => !O_().k(h).es && O_().k(h).eski.length > 0, yeni: h => h.length === 1 && !(h in KOK) && O_().yil() - O_().k(h).gel < .6,
  konuk: (h, b, o, a) => O_().k(h).yer === 'konuk' && (!a || O_().k(h).tur === a), hasta: h => O_().hasta(h), gebe: h => !!O_().k(h).gebe, iş: (h, b, o, a) => O_().k(h).is === a, eş: (h, b, o, a) => O_().es(h, b[a]), ebeveyn: (h, b, o, a) => O_().ebeveyn(b[a], h), çocuğu: (h, b, o, a) => O_().ebeveyn(h, b[a]), torunu: (h, b, o, a) => O_().iliski(b[a], h) === 'torun', kardeş: (h, b, o, a) => O_().kardes(h, b[a]), kaynana: (h, b, o, a) => /kaynana|kayınbaba/.test(O_().iliski(b[a], h)), yakın: (h, b, o, a) => O_().arasi(h, b[a]) >= 4, elti: (h, b, o, a) => !O_().iliski(h, b[a]), küs: (h, b, o, a) => !!O_().kusMu(h, b[a]), sevda: (h, b, o, a) => O_().S.sevda.some(q => q.a === h && q.b === b[a] || q.b === h && q.a === b[a]), o: (h, b, o, a) => o?.kim[a - 1] === h, dışında: (h, b, o) => !o?.kim.includes(h), borçlu: h => O_().S.vade.some(v => v.ne === 'borç' && v.b === h), akraba: (h, b, o, a) => O_().akraba(h, a === 'o1' ? o.kim[0] : b[a])
};
const KOK = { R: 1, H: 1, T: 1, B: 1, E: 1 };
const saatte = (a, b) => time.hour >= a && time.hour < b;

const konusma = {
  liste: [], ada: {}, sira: [], simdi: null, konusan: null, bekle: 5, olay: null, ic: null,
  // ---- metni oku ----
  ayristir() {
    for (const blok of METIN.join('\n').split(/\n(?=@)/)) {
      const L = blok.trim().split('\n').map(s => s.trim()).filter(Boolean); if (!L[0]?.startsWith('@')) continue;
      const [bas, , yerler = ''] = L[0].slice(1).split('|').map(s => s.trim()), [id, ...kim] = bas.split(/\s+/), k = { id, kim, kos: (L[0].split('|')[1] || '').trim().split(/\s+/).filter(Boolean), soz: [], akil: [], bag: [], sonra: [], olay: null };
      for (const t of k.kos) { if (t.startsWith('sonra:')) k.sonra = t.slice(6).split(','); else if (t.startsWith('olay:')) k.olay = t.slice(5); else if (/^(anı|hatıra|el|sonuç):/.test(t)) k[t.split(':')[0]] = t.slice(t.indexOf(':') + 1).split(','); else k[t] = true; }
      if (kim.some(q => /\d/.test(q))) { k.rol = {}; for (const y of yerler.split(/\s+/).filter(Boolean)) { const [n, c = ''] = y.split('='); k.rol[n] = c.split(',').filter(Boolean).map(c => c.split(':')); } if (Object.values(k.rol).flat().some(c => c[0] === 'küs')) k.küslü = true; }
      let bek = []; for (const s of L.slice(1)) {
        let m; if ((m = s.match(/^([=>]) (.+)$/))) { const L = m[2].split(';').map(q => { const [kim, ad, ...a] = q.trim().split(/\s+/); return { kim: [...kim], ad, a }; }), son = k.soz.at(-1); if (m[1] === '>') bek.push(...L); else if (son) (son.is ??= []).push(...L); else console.error('sözden önce =', id); continue; }
        if ((m = s.match(/^~ ([RHTBE1-4])-([RHTBE1-4]) ([+-]\d+)$/))) k.bag.push([m[1] + m[2], +m[3]]); else if ((m = s.match(/^~ ([RHTBE1-4]): (.+)$/))) k.akil.push([m[1], m[2]]);
        else if ((m = s.match(/^([RHTBE1-4])([!~^_]?): (.+)$/))) { k.soz.push({ kim: m[1], hal: m[2], s: m[3], ...(bek.length ? { on: bek } : {}) }); bek = []; } else console.error('okunmayan satır', id, s);
      }
      k.son = bek.length ? bek : null; k.yer = k.kos.find(t => t.startsWith('yer:'))?.slice(4); k.disari = !!(k.dış || k.yer && !evdeMi(k.yer) || k.soz.some(s => [...(s.is || []), ...(s.on || [])].some(i => /^(git|koş)$/.test(i.ad) && i.a[0] in YER && !evdeMi(i.a[0]))));
      if (!k.rol) { const m = k.soz.map(s => s.s).join(' '); k.anan = ANAN.filter(([h, r]) => r.test(m) && !kim.includes(h)).map(x => x[0]); }
      this.liste.push(k); this.ada[id] = k;
    }
  },
  kur(ui) { this.ui = ui; this.ayristir(); try { const s = JSON.parse(localStorage.getItem('degirmen-defter') || 'null'); if (s) { this.sira = s.sira.filter(x => this.ada[x[0]]); time.gun = s.gun || 1; if (!s.o) { const f = omur.gun() - time.gun; for (const x of this.sira) x[1] += f; } } } catch { } time.gun = omur.gun(); },
  sakla() { if (omur.yedek) return; try { localStorage.setItem('degirmen-defter', JSON.stringify({ sira: this.sira.slice(-1200), gun: time.gun, o: 1 })); } catch { } },
  gectiMi(id) { return this.sira.some(x => x[0] === id); },
  // ---- kime ne düşer: rol yazılı konuşmayı adadaki insanlara dağıtır ----
  olayi(k) { const S = omur.S, sur = o => { const h = o.kim[0]; return o.tur === 'küs' ? omur.kusMu(h, o.kim[1]) : o.tur === 'hasta' ? omur.hasta(h) : o.tur === 'gidiş' ? omur.k(h)?.yer === 'gitti' : o.tur === 'gebe' ? omur.k(h)?.gebe : true; }; if (k.anı) return pick(S.olay.filter(o => sur(o) && S.t - o.t < 1.5 * 864e5 && k.anı.includes(o.tur) && !this.sira.some(x => x[0] === k.id && x[3] === o.t))); return pick(S.olay.filter(o => o.an && (o.tur !== 'gidiş' || sur(o)) && S.t - o.t > .28 * YIL && o.k > 1 && (k.hatıra[0] === 'hepsi' || k.hatıra.includes(o.tur)) && !this.sira.some(x => x[0] === k.id && x[3] === o.t))); },
  dagit(k) {
    let o = null; if (k.anı || k.hatıra) { o = this.olayi(k); if (!o) return null; } if (k.el && !(this.elNe && (k.el[0] === 'hepsi' || k.el.includes(this.elNe.tur)))) return null; if (!k.el && this.elNe || k.el && k.sonuç && !k.sonuç.includes(this.elNe.son)) return null;
    for (let d = 0; d < 5; d++) { const b = {}; let ok = true; for (const n of k.kim) { if (!/\d/.test(n)) { if (!omur.k(n) || omur.k(n).yer !== 'ada') return null; b[n] = n; continue; } const R = k.rol[n] || [], kucuk = R.some(c => /^(çocuk|genç)$/.test(c[0])), kon = R.some(c => c[0] === 'konuk'), hs = R.some(c => c[0] === 'hasta'); const A = folk.map(p => p.h).filter(h => !Object.values(b).includes(h) && (kucuk || omur.yas(h) >= 18) && (omur.k(h).yer === 'konuk') === kon && (hs || !omur.hasta(h)) && R.every(([c, a]) => ROL[c]?.(h, b, o, a))); if (!A.length) { ok = false; break; } b[n] = n === '1' && k.el && A.includes(this.elNe?.bakan) ? this.elNe.bakan : pick(A); } if (ok) return this.kisile(k, b, o, this.elNe && { el: ELLER[this.elNe.tur] }); } return null;
  },
  kisile(k, b, o, ekstra) {
    const M = q => b[q] || q, D = (s, kim) => s.replace(/\{(\w+)(?::(\w+))?\}/g, (_, t, e, i) => { let m, x = '?'; if ((m = t.match(/^([hbo]?o?)(\d)$/))) { const h = /o/.test(m[1]) ? o?.kim[m[2] - 1] : b[m[2]]; x = !h ? 'o' : m[1][0] === 'h' ? omur.hitap(kim, h) : m[1][0] === 'b' ? omur.benim(kim, h) : omur.ad(h); } else if (t === 'an') x = o?.an || 'o gün'; else if (t === 'zaman') x = o ? omur.once(o.t) : 'geçenlerde'; else if (t === 'el') x = ekstra?.el || 'şey'; else if (t === 'yas') x = SAYI[Math.floor(omur.yas(kim))] || Math.floor(omur.yas(kim)); if (e) x = ek[e](x); return !i || /[.!?]\s*$/.test(s.slice(0, i)) ? buyukHarf(String(x)) : x; }), I = L => L?.map(i => ({ ...i, kim: i.kim.map(M), a: i.a.map(M) }));
    return { ...k, kim: k.kim.map(M), b, olayT: o?.t, elNe: this.elNe, soz: k.soz.map(s => ({ ...s, kim: M(s.kim), s: D(s.s, M(s.kim)), is: I(s.is), on: I(s.on) })), son: I(k.son), akil: k.akil.map(([h, s]) => [M(h), buyukHarf(D(s, M(h)))]), bag: k.bag.map(([q, n]) => [M(q[0]) + M(q[1]), n]) };
  },
  // defterdeki kaydı sahibiyle birlikte geri kurar
  _c: new WeakMap, coz(x) { if (!x[2]) return this.ada[x[0]]; let k = this._c.get(x); if (!k) { k = this.kisile(this.ada[x[0]], x[2], x[3] && (omur.S.olay.find(o => o.t === x[3]) || { t: x[3], kim: [] }), x[4] && { el: ELLER[x[4]] }); this._c.set(x, k); } return k; },
  // iki kişinin arası: başlangıç + yaşananlar
  arasi(a, b) { const T = { RH: 6, HT: 5, HB: 3, EH: 9, RT: 3, RB: 3, ER: 8, TB: 3, ET: 8, EB: 6 }, u = a + b in T ? a + b : b + a; const q0 = omur.S.bag[omur.anahtar(a, b)] || 0; let v = (T[u] ?? omur.kok(a, b)) + q0; for (const x of this.sira) for (const [q, n] of this.coz(x).bag) if (q === a + b || q === b + a) v = clamp(v + n, -8, 12); return v; },
  aklinda(h) { const r = []; for (const x of this.sira) for (const [q, s] of this.coz(x).akil) if (q === h) { const g = x[1]; const i = r.findIndex(x => x[0] === s); if (i >= 0) r.splice(i, 1); r.push([s, g]); } return r.reverse(); },

  // ---- dünyada olanlar ----
  oldu(ad) { this.olay = { ad, t: 45 }; if (!this.simdi) this.bekle = Math.min(this.bekle, 2); },
  birakildi(g) { const i = g.ids[0], v = Math.hypot(phys.vx[i], phys.vy[i], phys.vz[i]); if (g.ad === 'kayık') this.oldu('kayık'); else if (g.ad === 'top') this.oldu('top'); else if (g.ad === 'elma') this.oldu('ağaç'); else if (['sandık', 'fıçı', 'balkabağı', 'odun'].includes(g.ad) && (v > 1 || Math.random() < .5)) this.oldu('firlat'); },
  kisi(h) { return folk.find(p => p.h === h); },
  uyur(p) { return p.state === 'do' && (p.act?.p === 'sleep' || !!p.evde); },
  tenhaMi(x, z, r) { return folk.every(e => omur.yas(e.h) >= 18 || this.uyur(e) || e.evde || Math.hypot(e.x - x, e.z - z) > r); },

  uygun(k, tekrar) {
    const gordu = k.b ? this.sira.slice(-45).some(x => x[0] === k.id) || this.sira.some(x => x[0] === k.id && JSON.stringify(x[2]) === JSON.stringify(k.b) && x[3] === k.olayT) : this.gectiMi(k.id); if (gordu && (k.tek || !tekrar)) return false;
    if (!k.b) { if (k.kim.some(h => omur.k(h).yer !== 'ada' || omur.hasta(h)) || k.anan.some(h => omur.k(h).yer !== 'ada') || (k.kim.includes('E') || k.anan.includes('E')) && omur.yas('E') > 12.5) return false; } if (!k.küslü) for (const a of k.kim) for (const b of k.kim) if (a < b && omur.kusMu(a, b)) return false;
    if (k.sonra.some(i => !this.gectiMi(i) || this.sira.slice(-3).some(x => x[0] === i))) return false;
    if (k.olay ? this.olay?.ad !== k.olay : false) return false;
    const h = iklim.hava, cam = k.olay === 'çamaşır', yagar = (h.yag || 0) > .1 && (cam || water.rain > .1); if ((k.yağmur || k.olay === 'yağmur') && !yagar || k.durdu && Math.abs(wheel.w) > .12) return false;
    if (k.kuru && (water.rain > 0 || iklim.kar > .15) || k.karsız && kar.ort > .04 || k.ılık && iklim.T < 14 || k.buzsuz && iklim.buz > .25 || k.karyağar && !((h.kar || 0) > .05) || k.disari && !cam && iklim.ortada()) return false;
    const P = k.kim.map(h => this.kisi(h)); if (P.some(p => !p || p.eq?.length || p.gorevAd || p.evde || p.mount?.kayik || p.gidiyor || p.mesgul)) return false;
    { const a = iklim.no; if (k.kar && !(kar.ort > .04) || k.sıcak && !(iklim.T > 24) || k.ayaz && !(iklim.T < -1) || k.hasat && !(a === 6 || a === 7) || k.yaprak && !(a === 9 || a === 10) || k.çiçek && !(a === 3 || a === 4) || k.yapı && !omur.S.yapi) return false; }
    if (k.yatak) return (time.hour > 22.4 || time.hour < 4) && P.every(p => this.uyur(p));
    if (P.some(p => this.uyur(p) || /kestir|yatıyor|yatmaya/.test(p.label))) return false;
    if (k.gün && !saatte(6, 18.2) || k.sabah && !saatte(5.8, 10) || k.akşam && !saatte(18.5, 22.1) || k.gece && !(time.hour > 22.4 || time.hour < 4.6)) return false;
    if (!k.gece && !saatte(5.8, 22.1)) return false;
    return true;
  },
  // kim yerinde kalır, kim yanına gider
  capa(k) {
    const P = k.kim.map(h => this.kisi(h)); if (P.some(p => p.yuksek)) return null; const at = P.filter(p => p.state === 'do' && !p.mount && p.act.p !== 'ise'); if (!at.length && !k.yer) return null;
    
    const kulak = (x, z) => folk.some(p => !P.includes(p) && !this.uyur(p) && Math.hypot(p.x - x, p.z - z) < 3.6);
    // yeri belli olan konuşma: herkes oraya gider
    if (k.yer) { if (P.some(p => p.mount && p.state !== 'do')) return null; const yer = []; for (let i = 0; i < P.length; i++) { let n = null; for (let q = i ? 1 : 0; q < 7 && !n; q++) { const Y = mekan.yer(P[0], YER[k.yer]), a = Math.atan2(Y[2] - Y[0], Y[3] - Y[1]), [u, v] = [[0, 0], [1, 0], [-1, 0], [.8, -.8], [-.8, -.8], [1.6, 0], [0, -1.1]][q], x = Y[0] + Math.cos(a) * u + Math.sin(a) * v, z = Y[1] - Math.sin(a) * u + Math.cos(a) * v; if (basilir(x, z) && Math.max(Math.abs(x), Math.abs(z)) < HALF - .7 && !yer.some(y => Math.hypot(y[0] - x, y[1] - z) < .8) && !folk.some(p => !P.includes(p) && Math.hypot(p.x - x, p.z - z) < .55)) n = [x, z]; } if (!n || !mekan.yol(P[i], ...n)) return null; yer.push(n); } if (k.tenha && kulak(...yer[0])) return null; return { oturan: [], giden: P, yer, x: yer[0][0], z: yer[0][1] }; }
    // sır konuşulacaksa başkasının kulağı dibinde olmaz: ikisi de kalkıp tenha bir yere gider
    if (k.tenha && iklim.ortada()) return null;
    if (k.tenha && !k.gece && at.length === P.length && kulak(at[0].x, at[0].z)) {
      const y = [[-6.4, 4.5], [1.9, 7.2], [.2, .7], [-9.6, -.4], [4.4, 3.2]].map(q => mekan.yer(P[0], [...q, q[0], q[1] + 1])).filter(([x, z]) => !nav.blk[nav.no(x, z)] && !kulak(x, z) && this.tenhaMi(x, z, 5)).sort((a, b) => Math.hypot(P[0].x - a[0], P[0].z - a[1]) - Math.hypot(P[0].x - b[0], P[0].z - b[1]))[0]; if (!y) return null;
      const yer = P.map((_, i) => [y[0] + (i === 1 ? 1 : 0), y[1] + (i === 2 ? 1 : 0)]); return P.every((p, i) => mekan.yol(p, ...yer[i])) ? { oturan: [], giden: P, yer, x: y[0], z: y[1] } : null;
    }
    if (at.length === P.length && P.every(p => Math.hypot(p.x - FIRE.x, p.z - FIRE.z) < 3)) return { oturan: at, giden: [] };
    const c = at.sort((a, b) => k.elNe ? (b.h === k.elNe.bakan) - (a.h === k.elNe.bakan) : (a.inside ? 9 : 0) - (b.inside ? 9 : 0) || Math.random() - .5)[0], giden = P.filter(p => p !== c), yer = []; if (giden.some(p => p.mount)) return null;
    for (const g of giden) {
      let iyi = null, en = 1e9; for (let i = 0; i < 16; i++) {
        const a = i / 16 * 6.283, r = c.act.p === 'chop' || c.act.p === 'scythe' || c.act.p === 'capa' || c.act.p === 'fish' ? 1.6 : 1.15, x = c.x + Math.sin(a) * r, z = c.z + Math.cos(a) * r, q = nav.no(x, z);
        if (Math.max(Math.abs(x), Math.abs(z)) > HALF - .7 || !basilir(x, z) || walkY(x, z) < water.sample(x, z).y - .04 && water.sample(x, z).d > .06 || Math.abs(walkY(x, z) - walkY(c.x, c.z)) > .7 || yer.some(y => Math.hypot(y[0] - x, y[1] - z) < .8) || folk.some(p => !P.includes(p) && Math.hypot(p.x - x, p.z - z) < .6)) continue;
        const s = Math.hypot(g.x - x, g.z - z) * .4 + Math.abs(angDiff(c.tf ?? c.face, a)) * 1.6 + Math.random() * .5; if (s < en) { en = s; iyi = [x, z]; }
      }
      if (!iyi || !findPath(g.x, g.z, ...iyi)) return null; yer.push(iyi);
    }
    return { oturan: [c], giden, yer, c };
  },
  sec() {
    const n = this.sira.length, sonCift = this.sira.slice(-2).map(x => this.coz(x).kim.slice().sort().join('')); const L0 = this.liste.map(k => k.rol ? this.dagit(k) : this.elNe ? null : k).filter(Boolean); let aday = L0.filter(k => this.uygun(k, false)); const olayli = aday.filter(k => k.olay);
    if (olayli.length) aday = olayli; else if (!aday.length) { // hepsi duyulduysa en eskiler, araya en az 60 konuşma girince
      aday = L0.filter(k => this.uygun(k, true) && n - 1 - this.sira.findLastIndex(x => x[0] === k.id) > 60);
    } else aday = aday.filter(k => !k.olay);
    const puan = k => Math.random() * (k.tek ? k.sonra.length ? 6 : 2 : 1) * (sonCift.includes(k.kim.slice().sort().join('')) ? .35 : 1) * (this.ui.sel?.h && k.kim.includes(this.ui.sel.h) ? 3 : 1) * (k.anı ? 5 : k.hatıra ? 1.3 : k.el ? 9 : 1) * (k.b && k.kim.some(h => omur.konukMu(h)) ? 6 : 1) * (k.kar || k.sıcak || k.hasat || k.yaprak || k.çiçek || k.ayaz || k.yapı ? 2.4 : 1) * (k.yağmur || k.durdu ? 3 : 1);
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
    y.giden.forEach((p, i) => { if (p.act?.off) p.act.off(p); const c = y.c; p.act = { n: 'konuşuyor', konus: 1, go: c ? `${ek.nin(c.name)} yanına gidiyor` : 'kenara çekiliyor', a: y.yer[i], to: c ? [c.x, c.z] : y.yer[i ? 0 : 1], p: 'konus', d: 0 }; p.t = 0; p.state = 'go'; p.use(null); p.path = findPath(p.x, p.z, ...y.yer[i]) || [y.yer[i]]; });
  },
  // olay anında, kimse yanına gitmeden, olduğu yerden başlar
  hemen(olay) { const L = this.liste.filter(k => k.olay === olay && this.uygun(k, false)); if (!L.length) return false; const k = pick(L); this.basla(k, { oturan: k.kim.map(h => this.kisi(h)), giden: [] }); for (const p of this.simdi.kisiler) { if (p.state === 'go') { p.path = null; p.state = 'do'; } eylem.ayril(p); } return true; },
  iptal() { const s = this.simdi; if (!s) return; this.simdi = this.konusan = null; eylem.zaman.length = 0; for (const p of s.kisiler) { p.kon = null; p.es = null; p.yer0 = null; eylem.temizle(p); if (p.act?.konus) { p.t = 1; p.act.d = 0; } else if (p.state === 'do') p.use(p.act.tool); } this.bekle = 4; },
  bitir() {
    const s = this.simdi, k = s.k; this.sira.push(k.b ? [k.id, time.gun, k.b, k.olayT || 0, k.elNe?.tur || 0] : [k.id, time.gun]); for (const [q, n] of k.bag) if (n <= -2 && !omur.kusMu(q[0], q[1]) && Math.random() < .6) { omur.kusur(q[0], q[1], 'aralarında geçen o konuşma için', .4 + Math.random() * 1.6); omur.vade(.5 + Math.random() * 1.6, 'barış', { a: q[0], b: q[1] }); omur.yaz('küs', [q[0], q[1]], `${ek.le(omur.ad(q[0]))} ${omur.ad(q[1])} küstü. ${pick(['Biri sözünü tamamlamadan öteki kapıyı bulmuştu.', 'İkisi de haklı olduğunu söylüyor, ikisi de ayrı ayrı doğru söylüyor.', 'Söylenen söz geri alınmadı, ortada duruyor.'])}`, `${ek.le(omur.ad(q[0]))} ${ek.nin(omur.ad(q[1]))} birbirine girdiği gün`, 3); } if (k.olay) this.olay = null; this.sakla(); this.iptal(); this.bekle = 5 + Math.random() * 9; k.elNe && el.karar(k.elNe, k);
    if (k.küslü) { const q = omur.S.kus.find(q => k.kim.includes(q.a) && k.kim.includes(q.b)); if (q) omur.barisalar(q, `${ek.le(omur.ad(k.kim[0]))} ${omur.ad(k.kim[1])} oturup konuştu, barıştı. Sen de oradaydın.`); }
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
    if (s.k.tenha) { const m = s.kisiler[0], yakin = !this.tenhaMi(m.x, m.z, 3.4); if (yakin && !s.sus) { s.sus = 1; s.sus_t = 0; s.i--; s.t = 0; this.yaz(this.konusan, 'Sus, çocuk geliyor.', '~'); return; } if (s.sus === 1) { if ((s.sus_n = (s.sus_n || 0) + dt) > 28) return this.iptal(); s.sus_t += dt; s.t = 0; if (s.sus_t > 2.8 && this.tenhaMi(m.x, m.z, 4.2)) { s.sus = 0; this.satir(); } else if (s.sus_t > 9) { folk.filter(e => omur.yas(e.h) < 18).sort((a, b) => Math.hypot(a.x - m.x, a.z - m.z) - Math.hypot(b.x - m.x, b.z - m.z))[0]?.next(); s.sus_t = 3; } return; } }
    eylem.anda(s.t); if (s.t > s.sure && (s.t > s.en || s.bek.every(e => e.bitti))) { eylem.kes(s.bek); s.t = 0; this.satir(); }
  },
  // önce sözden önceki işler (">"), sonra söz; sözle birlikte yapılan iş ("=") bitmeden sıradaki söze geçilmez
  satir() {
    const s = this.simdi, n = s.i + 1, L = s.k.soz[n], on = L ? L.on : s.k.son; s.bek = []; eylem.zaman.length = 0; for (const p of s.kisiler) if (!p.eq?.length) p.bak = null;
    if (on && s.onceki !== n) { s.onceki = n; this.konusan = null; s.bek = eylem.baslat(on); s.sure = .2; s.en = 14; return; }
    if (!L) return this.bitir(); s.i = n; const p = this.kisi(L.kim); this.yaz(p, L.s, s.k.yatak ? '~' : L.hal); s.sure = this.sure(L.s); s.en = s.sure + 11; if (s.yapilan >= n) return; s.yapilan = n; if (L.is) s.bek = eylem.baslat(L.is); if (!L.is?.some(i => i.kim.includes(L.kim))) eylem.oto(p, L.s, L.hal, s.sure);
    for (const q of s.kisiler) if (q !== p && !q.eq?.length && Math.random() < .6) { const g = pick(KARSILIK[L.hal || ''] || []); if (g) eylem.zaman.push({ t: L.hal === '!' ? .5 : .8 + Math.random() * s.sure * .5, p: q, g: [g] }); }
  },
  yaz(p, m, hal) { this.konusan = p; this.hal = hal; this.metin = m; if (snd.on) { const f = { rustem: 150, halime: 260, temel: 120, bekir: 105 }[p.id] ?? (omur.yas(p.h) < 13 ? 380 : (omur.k(p.h).c === 'k' ? 235 : 110) + (omur.k(p.h).tohum % 40 || 0)), v = hal === '!' ? .07 : hal === '~' ? .015 : .035; for (let i = 0; i < Math.min(9, m.length / 9); i++) setTimeout(() => snd.tone(f * (.9 + Math.random() * .3), .07, v, 'triangle', f * .9), i * 120); } },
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
    const m = ic ? ic.m : this.metin, c = ic ? 'ic' : this.hal === '!' ? 'bagir' : this.hal === '~' ? 'fisilti' : '', k = p.id + m + c; if (this.son !== k) { this.son = k; this.sayfalar = this.bol(m); this.sy = -1; kutu.className = c; b.children[0].textContent = p.name + (ic ? ', içinden' : '') + ':'; kutu.style.setProperty('--r', p.renk[0]); nk.style.setProperty('--k', p.renk[1]); }
    const [i] = this.sayfa(); if (i !== this.sy) { this.sy = i; b.children[1].textContent = this.sayfalar[i] + (i < this.sayfalar.length - 1 ? ' …' : ''); } kutu.hidden = this.kapali; nk.classList.toggle('ac', !!this.kapali);
    const evde = p.icB ? p.icB.cut < .5 : p.icA && house.cut < .5, [x, y] = evde ? R.toScreen(p.icB ? _t.set(p.icB.b.x, p.icB.F + p.icB.E + 1.4, p.icB.b.z) : _t.set(-4.6, HOUSE.eave + 1.6, -4.3)) : R.toScreen(_t.set(p.x, p.y + (p.lie ? .8 : (/^(topla|as)$/.test(p.eq?.[0]?.ad) ? 2.9 : 1.95) * p.s + (p.binek ? .6 : 0)), p.z)); nk.hidden = x < 0 || y < 0 || x > innerWidth || y > innerHeight; nk.style.transform = `translate(${Math.round(x - 22)}px,${Math.round(y - 48)}px)`;
  },
  haber(k) { const n = this.not; n.textContent = ''; for (const [h, s] of k.akil) { const d = document.createElement('div'), b = document.createElement('b'); b.textContent = omur.ad(h); d.append(b, ' ' + s); n.append(d); } n.classList.add('on'); clearTimeout(this.nt); this.nt = setTimeout(() => n.classList.remove('on'), 9000); },

  // ---- defter ----
  arayuz() {
    const $ = i => document.getElementById(i); this.el = $('balon'); this.kutu = $('soz'); this.nokta = $('nokta'); this.not = $('not'); try { this.kapali = localStorage.getItem('degirmen-soz') === '0'; } catch { } this.el.onclick = () => this.ileri(); $('sus').onclick = () => { this.gizle(true); this.ciz(); this.nokta.focus({ preventScroll: true }); }; this.nokta.onclick = () => { this.gizle(false); this.ciz(); this.el.focus({ preventScroll: true }); }; this.sekme = 'soz'; const d = $('defter');
    const ac = v => { d.hidden = !v; $('defterb').setAttribute('aria-pressed', v); if (v) this.defterYaz(); }; $('defterb').onclick = () => ac(d.hidden); $('kapat').onclick = () => { ac(false); $('defterb').focus(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) ac(false); });
    for (const b of d.querySelectorAll('[data-s]')) b.onclick = () => { this.sekme = b.dataset.s; this.defterYaz(); d.querySelector('.ic').scrollTop = 0; };
  },
  defterYaz() {
    const d = document.getElementById('defter'); if (!d || d.hidden) return; for (const b of d.querySelectorAll('[data-s]')) b.setAttribute('aria-pressed', b.dataset.s === this.sekme); const c = d.querySelector('.ic'), el = (t, s, k) => { const e = document.createElement(t); if (s !== undefined) e.textContent = s; if (k) e.className = k; return e; }; c.textContent = '';
    d.querySelector('.say').textContent = this.sekme === 'soz' ? `${this.liste.length} konuşmanın ${new Set(this.sira.map(x => x[0])).size} tanesi yaşandı` : this.sekme === 'olan' ? `Adada ${omur.gun()}. gün. Bir ay burada bir yıl.` : `Adada ${omur.adada().length} kişi yaşıyor`;
    if (this.sekme === 'soz') {
      if (!this.sira.length) c.append(el('p', 'Daha kimse konuşmadı. Birazdan biri birinin yanına gider.')); let g = 0;
      for (const x of this.sira.slice(-40).reverse()) { const gun = x[1]; if (gun !== g) { g = gun; c.append(el('h3', gun >= time.gun ? 'Bugün' : gun === time.gun - 1 ? 'Dün' : `${time.gun - gun} gün önce`)); } const k = this.coz(x), D = el('details'), S = el('summary'); S.append(el('b', k.kim.map(h => omur.ad(h)).join(', ')), el('span', k.soz[0].s)); D.append(S); for (const L of k.soz) { const p = el('p'); p.append(el('b', omur.ad(L.kim) + ': '), L.s); D.append(p); } c.append(D); }
    } else if (this.sekme === 'olan') {
      const L = omur.S.olay.filter(o => o.k > 1).slice(-90).reverse(); if (!L.length) c.append(el('p', 'Şimdilik büyük bir şey olmadı. Sen yokken de hayat sürecek, olanlar buraya yazılır.')); let g = ''; for (const o of L) { const z = buyukHarf(omur.once(o.t)); if (z !== g) { g = z; c.append(el('h3', z)); } c.append(el('p', o.m)); }
    } else {
      const A = omur.adada().sort((a, b) => omur.yas(b) - omur.yas(a)), kon = omur.S.konuk.map(z => z.h);
      for (const h of [...kon, ...A]) {
        const k = omur.k(h), y = Math.floor(omur.yas(h)); c.append(el('h3', k.ad + (y ? `, ${y}` : ', bebek'))); const yk = [k.yer === 'konuk' ? 'konuk' : k.is, k.es ? `eşi ${omur.ad(k.es)}` : k.esi ? `eşi ${ek.i(omur.ad(k.esi))} kaybetti` : '', k.ana || omur.k(k.baba) ? `${[k.ana, k.baba].filter(q => omur.k(q)).map(q => omur.ad(q)).join(' ve ').replace(/(\S+)$/, s => ek.nin(s))} ${k.c === 'k' ? 'kızı' : 'oğlu'}` : '', omur.hasta(h) ? 'hasta yatıyor' : '', k.gebe ? 'bebek bekliyor' : ''].filter(Boolean).join(', '); c.append(el('p', buyukHarf(yk || 'adalı') + '.', 'bag')); if (!y) continue;
        for (const q of omur.S.kus) if (q.a === h || q.b === h) c.append(el('p', `${ek.le(omur.ad(q.a === h ? q.b : q.a))} küs: ${q.ned}.`));
        const B = A.filter(q => q !== h && omur.yas(q) > 3).map(q => { const v = this.arasi(h, q); return `${omur.ad(q)}: ${omur.kusMu(h, q) ? 'küs' : v >= 9 ? 'canı ciğeri' : v >= 6 ? 'yakın' : v >= 3 ? 'arası iyi' : v >= 0 ? 'idare ediyor' : 'soğuk'}`; }).join(', '); if (B && k.yer !== 'konuk') c.append(el('p', B, 'bag')); const K = this.aklinda(h), u = el('ul'); for (const [s] of K.slice(0, 10)) u.append(el('li', s)); if (K.length) c.append(u);
      }
      if (omur.S.mezar.length) { c.append(el('h3', 'Ağacın altında yatanlar')); for (const m of omur.S.mezar.slice().reverse()) c.append(el('p', `${m.ad}, ${m.y} yaşında, ${omur.once(m.t)}.`)); }
    }
  }
};

// ---- sıradaki iş: eski işlerle yenileri bir arada, en uzun süredir yapılmayan öne geçer ----
const ISLAK = /çamaşırları|suluyor|süpürüyor|biçiyor/;
function olurTik(ad) {
  const yer = (p, u) => [p.x + Math.sin(p.face) * u, p.z + Math.cos(p.face) * u];
  return { damla: (p, dt) => { if (Math.random() < dt * 9) { const [x, z] = yer(p, .55); fx.spawn(1, x, p.y + .4, z, rr2(.9), 1 + Math.random(), rr2(.9), .8, .05); if (Math.random() < .3) water.splash(clamp(x + .5, -12, 12), z, .25, .03); } }, kirinti: (p, dt) => { if (Math.random() < dt * 1.5) fx.spawn(5, p.x, p.y + .9, p.z + .3, rr2(.4), .3, .3, 1.5, .04, 0xe8c58a); }, saman: (p, dt) => { if (Math.random() < dt * 4) { const [x, z] = yer(p, .45); fx.spawn(5, x, p.y + .7, z, rr2(.7), .8, rr2(.7), 1.2, .04, 0xd9c05c); } }, un: (p, dt) => { if (Math.random() < dt * 6) { const [x, z] = yer(p, .35); fx.spawn(2, x, p.y + .9, z, 0, .1, 0, .9, .08, 0xfff4dc); } }, toz: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(2, x, p.y + .8, z, 0, .1, 0, .8, .1, 0xc9ad84); } }, toprak: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(5, x, p.y + .15, z, rr2(1), 1.2, rr2(1), 1, .06, 0x6b4a34); } }, talas: (p, dt) => { if (Math.random() < dt * 4) fx.spawn(5, p.x, p.y + .85, p.z + .35, rr2(.6), .5, .4, 1.4, .05, 0xe0ba85); }, kivilcim: (p, dt) => { if (Math.random() < dt * 5) { const [x, z] = yer(p, .7); fx.spawn(3, x, p.y + .7, z, rr2(.8), 1, rr2(.8), .5, .05); } }, buhar: (p, dt) => { if (Math.random() < dt * 5) fx.spawn(2, -6.2, HOUSE.floor + 1, -5.9, 0, .4, 0, 1.4, .1); }, uyku: (p, dt) => { if (Math.random() < dt * .8) fx.spawn(7, p.x, p.y + .7, p.z, 0, .3, 0, 1.6, .1, 0xcfd8ff); },
    sektir: (p, dt) => { const k = Math.floor(p.ph / 2.4); if (p.ph % 2.4 > 1.3 && p.sk !== k) { p.sk = k; p.sek = { n: 1 + Math.random() * 5 | 0, i: 0, t: .15 }; } const q = p.sek; if (q && q.i <= q.n && (q.t -= dt) < 0) { const [x, z] = yer(p, 1.3 + q.i * .8), w = water.sample(clamp(x, -12, 12), clamp(z, -12, 12)); if (w.d > .1) { water.splash(x, z, .28, .06); fx.splash(x, w.y, z, 1); } q.i++; q.t = .24; } } }[ad];
}
// mevsimine uymayan iş yapılmaz: ocakta biçilmez, buzda çamaşır yıkanmaz, fırtınada dışarı çıkılmaz
function mevsimlik(o) {
  const n = o.n, v = iklim.v, ic = o.yerli ? icMi(o.a[0], o.a[1]) : inR(HOUSE, o.a[0], o.a[1]); if (/çamaşırları asıyor/.test(n)) return camasir.olur() && camasir.evde() === 4 && !camasir.kotu() && kar.ort < .06 && iklim.T > 3 && saatte(7, 13.5); if (/ocağın başında/.test(n) && iklim.T > 17) return false; if (iklim.ortada()) return ic; if (/biçiyor|başak/.test(n)) return [5, 6].includes(iklim.no); if (/çiçek topluyor|çiçekten/.test(n)) return v.otc > .4; if (/elma arıyor/.test(n)) return v.elma > .7;
  if (/suluyor|ot yoluyor|çapalıyor/.test(n)) return v.bah > .4 && kar.ort < .02; if (/derede|taş sektiriyor|kanalından|ayaklarını/.test(n)) return iklim.buz < .3 && (iklim.T > 6 || /yüzünü|kanal/.test(n)); if (/yorganı/.test(n)) return iklim.kar < .1 && iklim.T > 2; if (/böceği|gölgesinde/.test(n)) return iklim.T > 14; if (/solucan|kazığı|süpürüyor|kümesin/.test(n)) return kar.ort < .03; if (/bez bebeğine|yontuyor|patates soyuyor|yamıyor|onarıyor|ekmek peynir|ayran|soluklanıyor|dereyi dinliyor/.test(n) && !ic) return iklim.T > 2; return true;
}
function isSec(p, eski) {
  const ac = el.acil(p); if (ac) return ac;
  if (eski[0]?.kesin) return eski[0];
  eski = eski.filter(o => !/çamaşırları asıyor/.test(o.n) || mevsimlik(o));
  if (iklim.ortada() && !/yat|uyu|kestir/.test(eski[0]?.n)) eski = eski.filter(o => inR(HOUSE, o.a[0], o.a[1]));
  if (eski.length === 1 && !aksamMi() && p.h !== 'T') return eski[0]; if (eski[0] && /yat|uyu|kestir/.test(eski[0].n)) return eski[0]; const vk = halk.vekil(p), yagar = water.rain > 0;
  const ev = iklim.ortada(), T = iklim.T, kosul = { gün: isDay(), sabah: saatte(5.8, 10.5), öğle: saatte(11, 15.5), akşam: aksamMi(), yağmur: yagar, kuru: !yagar && iklim.kar < .15, karlı: kar.ort > .05 && !ev, soğuk: T < 5 && !ev, sıcak: T > 27, donuk: iklim.sarkit > .4 && !ev, çiçekli: iklim.v.cic > .4 && !yagar, yaprak: iklim.v.dok > .55 && !yagar && kar.ort < .03, ekim: [9, 10].includes(iklim.no) && !yagar, fide: [3, 4].includes(iklim.no) && !yagar, elma: iklim.v.elma > .85 && !yagar, kötü: ev }, H = p.hafiza ??= new Map, n = p.isSay = (p.isSay || 0) + 1, dolu = a => folk.some(q => q !== p && q.act?.a && Math.hypot(q.act.a[0] - a[0], q.act.a[1] - a[1]) < .45);
  const yeni = ISLER.filter(i => [...vk].some(h => i.kim.includes(h)) && i.kos.split(' ').every(k => kosul[k])).map(i => { const o = { ...i, ...(i.a ? null : fireSeat(p.ates, p.atesR)) }; o.a = o.a.slice(); const tik = i.olur && olurTik(i.olur); o.tick = (q, dt, P) => { tik?.(q, dt); i.tik?.(q, dt, P); if (o.soz && !q.kon && q.t > 1.5) { konusma.dusun(q, o.soz); o.soz = null; } }; if (Math.random() < .5) o.soz = pick(i.ic.filter(s => !ANAN.some(([h, r]) => r.test(s) && (!(p.h in KOK) || omur.k(h).yer !== 'ada')))); return o; }).concat(el.isler(p));
  const hepsi = eski.filter(o => !(yagar && ISLAK.test(o.n))).concat(yeni).filter(o => !dolu(o.a) && mevsimlik(o)); let en = null, ep = -1;
  for (const o of hepsi) { const s = Math.min(30, n - (H.get(o.n) ?? -9)), w = Math.random() * s * (o.n === 'çamaşırları asıyor' ? 9 : /balık tutuyor|ağaç evde|ineği sağıyor/.test(o.n) ? 2.5 : /karlı|sıcak|yaprak|çiçekli|donuk|fide|elma/.test(o.kos || '') ? 2.2 : o.agirlik || 1); if (o.n !== p.last && w > ep) { ep = w; en = o; } } en ??= hepsi[0] || yeni.find(o => inR(HOUSE, o.a[0], o.a[1])) || eski[0] || { n: 'evde bekliyor', a: [-4.3 + rr2(1), -2.8], p: 'idle', d: 8 }; H.set(en.n, n); return en;
}
