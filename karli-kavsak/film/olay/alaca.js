// Film olayı "alaca": çeşme başına alacakaranlıkta üç araç iner, farlar yanık kalır, ekip çeşmeye yürür. Yalnız filmde açılır, oyunda yoktur.
// Zaman, dışarıdan verilen sesin saniyesidir (z). Benzetim ON saniye önce başlar: çekimde an = ON yazılır.
{
  const ON = 4, S0 = SAHNE.cesme, F = [-6.5, -4], fu = (a, b) => [F[0] + a, F[1] + b], yon = d => { const r = d * Math.PI / 180, p = XY(Math.cos(r), Math.sin(r)); return Math.atan2(p[1], p[0]); };
  const KOYU = (a, b = [30, 32, 40], c = [28, 24, 26]) => ({ ust: rgb(...a), alt: rgb(...b), bas: rgb(...c) }), ASK = { ust: rgb(86, 92, 62), alt: rgb(74, 78, 56), bas: rgb(66, 74, 50), kasket: 1 };
  // [araç, durduğu yer (çeşmeye göre), kaç metre geriden, hız, yola girdiği saniye]
  const ARAC = { B: ['toros', [13.2, 5.2], 82, 7.8, -ON], A: ['murat', [5.6, 10.4], 80, 6.8, .4], C: ['cip', [.9, 14.2], 80, 6.6, 1.9] };
  // Kapılar: [araç, yan, açılır, çarpar]. Çarpma anları sesten okundu.
  const KAPI = [['A', 'sag', 15.7, 18], ['A', 'sol', 16.6, 22.2], ['B', 'sol', 16.7, 20.3], ['C', 'sol', 17.3, 23.1], ['C', 'sag', 18.8, 24.2], ['B', 'sol', 21.2, 23.5], ['A', 'sag', 30.4, 34.6]];
  // Kişiler. in: indiği saniye, yan: 1 bize uzak taraf, -1 yakın taraf. yol: [saniye, yer, hız, bakış (0 sağ, 90 uzağa, -90 bize), duruş, ek]. Yer {b, i, s} ise araca göre: i ileri, s yana
  const KIM = [
    // öndeki arabadan inenler, arabanın arkasında bekleşir
    { b: 'B', in: 17, yan: 1, o: { ...KOYU([46, 48, 62]), kasket: 1 }, yol: [[17.5, { b: 'B', i: .9, s: 1.5 }, .8, -95, 'yasla']] },
    { b: 'B', in: 20.8, yan: 1, ic: -.9, o: KOYU([62, 50, 44], [44, 44, 54]), yol: [[21.4, { b: 'B', i: -1.5, s: 1.55 }, .8, 170, 'bel'], [26.6, { b: 'B', i: -2.7, s: 1.1 }, .9, 200, 'sigara']] },
    { b: 'B', in: 22.6, yan: 1, ic: -.9, o: KOYU([40, 42, 48], [36, 36, 44], [58, 54, 52]), yol: [[23.2, { b: 'B', i: -2.2, s: 2 }, .9, 215, 'kucak'], [37, { b: 'B', i: -3.4, s: .3 }, .8, 200, 'arkada']] },
    // ortadaki araba: önde yürüyen
    { b: 'A', in: 16.1, yan: -1, o: { ...KOYU([38, 42, 58]), kasket: 1 }, ad: 'bas', yol: [[16.8, { b: 'A', i: -.9, s: -1.45 }, 1, 200, 'bel'], [19.6, { b: 'A', i: -1.3, s: -1.6 }, .7, 150, 'el'], [21.4, 0, 0, 120, 'goster'], [23.9, 0, 0, 140, 'k2'], [26.8, [2.4, 6.4], 1.3], [29.2, [2.2, -.7], 1.35, 172, 'bel'], [34, 0, 0, 25, 'goster'], [36.2, 0, 0, 20, 'k1'], [39.4, 0, 0, 12, 'k2'], [41.6, 0, 0, 10, 'sarkik'], [43.6, 0, 0, 10, 'k3'], [45.5, 0, 0, 12, 'goster'], [47.2, 0, 0, 15, 'k2'], [48.8, [1.9, -1.3], .8, 150, 'bel'], [51, 0, 0, 30, 'k1']] },
    // iki yanında yürüyenler: arkadan dolanıp gelirler
    { b: 'A', in: 20.2, yan: 1, ic: -.9, o: KOYU([58, 44, 40], [40, 38, 46], [38, 32, 30]), yol: [[20.8, { b: 'A', i: -2.9, s: 1.1 }, .9, 200, 'diz'], [24.6, { b: 'A', i: -3, s: -1.5 }, 1, -120, 'diz'], [27.4, [2.9, 5.6], 1.15], [30.2, [3.6, -.5], 1.05, 175, 'diz', { eg: .1 }], [42.4, 0, 0, 150, 'diz'], [44.6, 0, 0, 205, 'diz', { eg: .16 }], [48.2, [3.3, -.75], .5, 178, 'diz', { eg: .1 }]] },
    { b: 'A', in: 21.4, yan: 1, ic: -.9, o: KOYU([44, 46, 54], [34, 36, 46]), yol: [[22, { b: 'A', i: -3.4, s: 1.6 }, .9, 200, 'bel'], [24.4, { b: 'A', i: -2.6, s: -2.4 }, 1.25, -100, 'bel'], [27.3, [4, 5.5], 1.15], [30.2, [4.7, -.7], 1.05, 172, 'omuz'], [40.3, 0, 0, 172, 'k1'], [42, 0, 0, 172, 'omuz'], [48, 0, 0, 178, 'k2'], [50, 0, 0, 175, 'omuz']] },
    // önce sağ önde bekler, sonra ağacın yanına inip yere bakar
    { b: 'A', in: 17.2, yan: 1, o: KOYU([50, 52, 56], [42, 44, 54], [92, 88, 86]), yol: [[17.8, { b: 'A', i: 1.2, s: 1.5 }, .8, -60, 'sarkik'], [22.6, { b: 'A', i: 3, s: .5 }, .9, -70, 'bel'], [32.6, [7.3, 4.4], .8, -90, 'arkada'], [36.6, [6.5, -.9], .9, -80, 'arkada', { eg: .2 }], [42.6, [6.2, -1.9], .6, -100, 'bel', { eg: .34 }], [47.6, [5.9, -1.2], .7, 172, 'bel']] },
    { b: 'A', in: 31.4, yan: -1, o: KOYU([66, 58, 50], [48, 46, 54]), yol: [[32.2, { b: 'A', i: -.7, s: -1.35 }, .8, -150, 'yasla'], [37.4, 0, 0, -130, 'sigara'], [46.4, { b: 'A', i: -1.8, s: -1.7 }, .7, -140, 'bel']] },
    // cipten inen askerler
    { b: 'C', in: 18.6, yan: 1, o: ASK, tf: 1, yol: [[19.2, { b: 'C', i: 1.7, s: 1.75 }, 1, -50, '']] },
    { b: 'C', in: 19.4, yan: -1, o: ASK, tf: 1, yol: [[20, { b: 'C', i: 1.8, s: -1.55 }, 1, -90, '']] },
    { b: 'C', in: 20.4, yan: -1, ic: -.8, o: ASK, tf: 1, yol: [[21, { b: 'C', i: -2.5, s: -1.3 }, 1, -100, '']] },
    { b: 'C', in: 21.6, yan: -1, ic: -.8, o: { ...ASK, ust: rgb(74, 82, 58) }, yol: [[22.2, { b: 'C', i: -3.3, s: -1.9 }, 1, -75, 'arkada']] },
    { b: 'C', in: 22.8, yan: -1, ic: -.8, o: ASK, tf: 1, yol: [[23.4, { b: 'C', i: -.9, s: -1.7 }, .9, -95, '']] }
  ];
  const kur = (T, g) => {
    T.sure = 999; T.ar = {}; T.d = -1; T.td = 0; T.ekip = []; T.bek = []; T.coban = T.kopek = null; T.koyun = []; g.dogAt = [1e9, 1e9];
    T.gir = k => { const [ad, yer, pay, hiz] = ARAC[k], dur = T.sBul(...fu(...yer)), b = g.araba(ad, dur - pay, 1, hiz, { hiz, serit: -.7 }); b.ai.dur = dur; b.ai.run = b.ai.sabit = 1; b.indi = 1; b.park = 1; const f = b.dir([1, 0, 0]), a = Math.atan2(f[1], f[0]) / 2, e = Math.atan2(groundH(b.p[0] - f[0], b.p[1] - f[1]) - groundH(b.p[0] + f[0], b.p[1] + f[1]), 2) / 2, S = Math.sin, C = Math.cos; b.q = [-S(a) * S(e), C(a) * S(e), S(a) * C(e), C(a) * C(e)]; b.rot(); b.v = V.mul(b.dir([1, 0, 0]), hiz); T.ar[k] = b; for (const u of [2.6, 6]) T.havuz.push({ b, u, p: [0, 0, 0], f: 0 }); };
    T.havuz = []; T.gir('B'); g.player = T.ar.B; T.toz = []; govde(g, .03); T.al = KIM.map(k => ({ k, i: -1 })); T.kapi = KAPI.map(k => k.slice()); T.dur = {};
    g.etki.push({ get havuz() { return T.havuz.map(h => ({ p: h.p, fire: h.f, guc: 3.4, s: -9 })); }, ciz() { }, adim() { } }); // havalanan tozu farlar aydınlatır
  };
  const yer = (T, q) => Array.isArray(q) ? XY(...fu(...q)) : T.ar[q.b].at([q.i, q.s , 0]);
  const adim = (T, g, dt) => {
    const z = g.t - ON, Y = g.yasam; for (const k in ARAC) if (!T.ar[k] && z >= ARAC[k][4]) T.gir(k); for (const k in T.ar) { const b = T.ar[k]; b.lights = true; b.park = 1; if (T.dur[k] === undefined && z > ARAC[k][4] + 5 && Math.abs(b.vehicle.speed) < .08) T.dur[k] = +z.toFixed(2); }
    for (const h of T.havuz) { h.p = h.b.at([h.b.dim.L / 2 + h.u, 0, .1]); h.f = .62; }
    for (const k of T.kapi) { const P = T.ar[k[0]] && T.ar[k[0]].pan && T.ar[k[0]].pan[k[1]]; if (!P) continue; if (!k[4] && z > k[2]) { k[4] = 1; P.acik = 1; P.h = 1; } if (k[4] === 1 && z > k[3] - .16) { k[4] = 2; P.acik = 0; P.v -= 4; } }
    for (const a of T.al) {
      const k = a.k; if (!a.p) { if (z < k.in) continue; const b = T.ar[k.b], q = b.at([k.ic === undefined ? .3 : k.ic, k.yan * (b.dim.W / 2 + .42), 0]), p = a.p = { x: q[0], y: q[1], o: { ...k.o }, sus: 1, rol: 1, miz: 'sakin', sap: [0, 0], esya: k.tf ? 'tufek' : '' }; g.kisi.push(p); Y.dogur(p); p.h = Math.atan2(b.M[3], b.M[0]) + k.yan * 1.57; p.ak.c.h = p.h; }
      const p = a.p; while (a.i + 1 < k.yol.length && z >= k.yol[a.i + 1][0]) { a.i++; if (k.yol[a.i][1]) { a.v = 0; a.q = k.yol[a.i]; } } const n = k.yol[a.i]; if (!n) continue; const [, q, hz] = a.q, [, , , bak, pz, ek] = n;
      if (q && !a.v) { const [x, y] = yer(T, q), l = Math.hypot(x - p.x, y - p.y); p.pz = ''; if (l > .16) { const th = Math.atan2(y - p.y, x - p.x), v = Math.min(hz, .35 + l * 1.6); p.h += clamp(ACI(th - p.h), -5 * dt, 5 * dt); const m = Math.max(0, Math.cos(ACI(th - p.h))); p.x += Math.cos(th) * v * m * dt; p.y += Math.sin(th) * v * m * dt; continue; } a.v = 1; }
      if (bak !== undefined) p.h += clamp(ACI(yon(bak) - p.h), -2.6 * dt, 2.6 * dt); p.pz = pz || ''; p.pegil = ek && ek.eg || 0; p.pcok = 0;
    }
  };
  // Bir noktaya vuran far ışığı: aracın önünde açılan koni
  const vuran = (T, q, haric) => { let k = 0; for (const n in T.ar) { const b = T.ar[n], l = b.inv(V.sub(q, b.p)), x = l[0] - b.dim.L / 2; if (x < -.4 || x > 24 || l[2] > 1.2 + x * .3) continue; const e = 1 + x * .36; k += Math.max(0, 1 - Math.pow(Math.abs(l[1]) / e, 2)) * (1 - x / 24); } return Math.min(1, k); };
  // Toprak yolun tozu: tekerin arkasında kalkar, ağır ağır dağılır, arkadan gelenin farında altına döner
  const toz = (T, g, dt) => {
    T.toz = T.toz.filter(p => p.l > 0); for (const n in T.ar) { const b = T.ar[n], v = Math.hypot(b.v[0], b.v[1]); if (v < 1.2) continue; b.tz = (b.tz || 0) + dt * v * 2.7; while (b.tz > 1) { b.tz--; const s = g.rnd() * 2.2 - 1.1, m = 3 + g.rnd() * 4, p = { k: 0, p: b.at([-b.dim.L * .36 - g.rnd() * .8, s, -b.dim.com + .25 + g.rnd() * .3]), v: [b.v[0] * .16 + g.rnd() * .5 - .25, b.v[1] * .16 + g.rnd() * .5 - .25, .12 + g.rnd() * .34], c: [.1, .1, .1], s: .34 + g.rnd() * .3, g: .36, a: .15, l: m, m, r: g.rnd() * 6 }; T.toz.push(p); g.soft.push(p); } }
    for (const p of T.toz) { const k = vuran(T, p.p); p.c = [.13 + k * .95, .125 + k * .60, .115 + k * .16]; p.a = (.05 + k * .10) * Math.min(1, (p.m - p.l) * 2.2); }
  };
  // Far camının parlaması, arkadan vuran ışıkla dolan camlar
  const isik = (T, g, soft, L) => {
    const ppm = g.R.ppm, S = (p, r, c, a) => soft.push(...p, ...c, a, Math.round(r * ppm) | 1, 2, 0), bize = V.mul(g.R.away, -1);
    for (const n in T.ar) {
      const b = T.ar[n], h = b.dim.L / 2, d = V.norm(b.dir([1, 0, -.09])), on = clamp(.62 + (d[0] * bize[0] + d[1] * bize[1]) * .5, .25, 1); L.push({ p: b.at([h + .1, 0, .15]), d, o: .60, i: .92, c: [.62, .40, .10], r: 26, near: 1 });
      for (const s of [1, -1]) { const p = V.add(b.at([h + .25, s * b.dim.W * .36, .1]), V.mul(bize, .3)); S(p, 1.7, [1, .86, .42], .42 * on); S(p, 4.6, [1, .66, .16], .16 * on); }
      const k = vuran({ ar: Object.fromEntries(Object.entries(T.ar).filter(e => e[1] !== b)) }, b.p); if (k > .1) S(b.at([.35, 0, b.dim.com * .9]), 1.9, [1, .74, .24], .30 * k);
    }
  };
  // Kavağın gövdesi gündüz için hafif parlar; karanlıkta sönük olmalı
  const govde = (g, v) => { const m = g.scene.m, e = m.govdeE || (m.govdeE = (() => { const o = []; for (let i = 0; i < m.a.length; i += STRIDE) if (Math.abs(m.a[i + 10] - .34) < 1e-4) o.push(i + 10); return o; })()); if (m.govdeV === v || m.govdeV === undefined && v === .34) return; m.govdeV = v; for (const i of e) m.a[i] = v; g.R.setStatic(m); };
  const basla = S0.basla, yasa = S0.yasa, folk = S0.folk, acik = () => FILM.olay === 'alaca';
  S0.basla = function (g) { if (!acik()) { govde(g, .34); return basla.call(this, g); } kur(this, g); };
  S0.yasa = function (g, dt) { yasa.call(this, g, dt); if (acik() && this.al) { adim(this, g, dt); toz(this, g, dt); g.tracks.length = 0; } };
  S0.folk = function (g, m, soft, L) { folk.call(this, g, m, soft, L); if (acik() && this.al) isik(this, g, soft, L); };
  FILM.OLAY.alaca = { ad: 'Alacakaranlıkta çeşme', sahne: 'cesme', not: `an ${ON} = sesin 0. saniyesi. 9 öndeki araba, 15 ikincisi, 17 cip durur; 27 çeşmeye yürürler, 38 varırlar` };
}
