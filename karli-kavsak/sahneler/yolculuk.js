// 9. Uzun yol: yağmurlu bozkır sabahı. Üç araba bitmeyen, kıvrılan bir yolda ard arda gider; dünya altlarından akar (motor/akis.js).
{
  const OT = [[126, 114, 84], [142, 130, 97], [155, 143, 108], [167, 156, 120], [181, 170, 134]], ZEY = [[112, 112, 84], [126, 127, 96], [139, 140, 107], [152, 152, 118], [166, 164, 130]], CAMUR = [[92, 80, 64], [104, 91, 73], [116, 102, 82], [128, 113, 92], [141, 126, 104]], TARLA = [[88, 74, 60], [101, 86, 70], [114, 98, 80], [126, 110, 90], [139, 122, 101]];
  const YAS = [[70, 74, 79], [79, 83, 88], [88, 92, 97], [98, 102, 106], [111, 115, 118]], GOV = rgb(70, 62, 58);
  const mr = X => 12 * Math.sin(X / 34) + 3 * Math.sin(X / 17.3 + 1.3), kot = X => 2.4 * Math.sin(X / 43) + 1.3 * Math.sin(X / 24 + 2);
  const ham = (X, y, e) => { const g = NO.n(X * .017 + 40, y * .02 + 9), k = NO.n(X * .045, y * .05 + 30), U = kot(X); return e > 0 ? U + smooth(5, 46, e) * (4 + 15 * g) + (k - .5) * 3.4 * smooth(5, 18, e) + sirt(X * .021 + 7, y * .028) * 5 * smooth(16, 48, e) : U - smooth(5, 34, -e) * (1.5 + 5 * g) + (k - .5) * 2.6 * smooth(5, 18, -e); };
  const yerZ = (X, y) => { const e = y - mr(X), k = (mr(X + .5) - mr(X - .5)), d = Math.abs(e) / Math.hypot(1, k), z = ham(X, y, e); return lerp(kot(X), z, smooth(3.1 + .6, 3.1 + 7, d)); };
  const tar = (X, y) => NO.n(X * .022 + 90, y * .03 + 50) > .77; // sürülmüş tarla
  // Yapraksız ağaç: gövde üçe dörde ayrılır, uçlar ince ince dağılır; yağmurda gövde koyu
  const ciplak = (m, L, h, r, o = {}) => {
    const G = o.govde || GOV, dal = (a, y, u, R, n) => { const b = [a[0] + y[0] * u, a[1] + y[1] * u, a[2] + y[2] * u]; m.beam(a, b, R, R * .62, TON(G, n > 1 ? 1 : 1.18)); if (!n) return; const k = n > 1 ? 3 : 2 + (r() < .5 ? 1 : 0); for (let i = 0; i < k; i++) { const q = r() * 6.283, s = .42 + r() * .5; dal(b, V.norm([y[0] + Math.cos(q) * s, y[1] + Math.sin(q) * s, y[2] * .9 + .12]), u * (.6 + r() * .22), R * .56, n - 1); } };
    if (o.kavak) { m.beam([0, 0, -.2], [0, 0, h], .15, .04, TON(G, 1.35)); for (let i = 0; i < 26; i++) { const z = h * (.18 + .78 * i / 26), q = i * 2.4 + r(), u = h * .11 * (1.15 - z / h) + .25; m.beam([0, 0, z], [Math.cos(q) * u * .55, Math.sin(q) * u * .55, z + u * 1.7], .05, .03, TON(G, 1.25)); } return; }
    dal([0, 0, -.2], V.norm([(r() - .5) * .2, (r() - .5) * .2, 1]), h * .36, h * .034, 3); };
  const surer = (e, a, b) => smooth(a, a + 3, e) * (1 - smooth(b - 3, b, e));
  const VS = { roof: -1, tint: [1, 1, 1], cloud: 0, vig: .34, yagR: [.62, .65, .67] };
  SAHNE.yolculuk = {
    baslik: 'Uzun yol', ipucu: 'Yağmurlu bir sabah, bitmeyen bozkır. Ön cam ve yan cam düğmeleri arabanın içine geçirir.', mode: 'yagmur', toz: rgb(150, 152, 150), bak: [0, 0, 0], yari: 3.1, banket: .6, sev: 7, serit: 1.55, tutus: .74, tutusDis: .46, sertYol: 1, esinti: .75, kamHiz: 6, lamba: [.4, .28, .12],
    vakit: {
      yagmur: { ad: 'Yağmurlu sabah', yagmur: .55, islak: .8, sis: [4, 40], e: { ...VS, sun: [-.3, -.4, .87], sunC: [.10, .10, .10], sky: [.93, .94, .93], gnd: [.60, .58, .55], lamp: .5, amb: 1, doy: .9, gok: [.66, .69, .70], sis: [.64, .665, .675, 1], sisA: [4, 40, -99, -98], far: 1 } },
      sis: { ad: 'Sis', yagmur: .12, islak: .7, sis: [-14, 22], e: { ...VS, sun: [-.3, -.4, .87], sunC: [.04, .04, .04], sky: [.90, .91, .91], gnd: [.62, .60, .58], lamp: .7, amb: 1, doy: .8, gok: [.64, .65, .65], sis: [.64, .655, .655, 1], sisA: [2, 30, -99, -98], far: .8 } },
      gece: { ad: 'Gece yolu', yagmur: 0, islak: 0, sis: [22, 58], e: { ...VS, sun: [-.4, .5, .77], sunC: [.05, .06, .09], sky: [.15, .175, .235], gnd: [.09, .095, .115], lamp: 1, amb: .2, doy: 1.02, gok: [.08, .1, .14], sis: [.035, .045, .065, 1], sisA: [22, 58, -99, -98], far: 1.5 } },
      kizil: { ad: 'Kuru ikindi', yagmur: 0, islak: 0, sis: [26, 62], e: { ...VS, sun: [-.72, .30, .40], sunC: [.86, .60, .34], sky: [.40, .42, .50], gnd: [.27, .25, .25], lamp: .2, amb: .7, doy: 1.02, gok: [.6, .56, .5], sis: [.66, .56, .46, .9], sisA: [26, 62, -99, -98], far: .5 } } },
    akis: {
      merkez: mr, kot, ham,
      boya(X, y, d, s, g, x) {
        const a = Math.abs(d), u = (X - y) * S2, v = (X + y) * S2; if (a < 3.1 + NO.n(s * .8, d > 0 ? 3 : 8) * .3) return a > 3 ? CAMUR[g * 4 | 0] : a < .13 && s % 7 < 3.4 && g < .8 ? [178, 178, 170] : a > 2.62 && a < 2.86 && NO.n(s * .3, 77) > .36 && g < .86 ? [164, 164, 157] : asfaltla(d, s, g, 3.1, { T: YAS, kenar: 0, orta: 0 });
        const n = NO.n(u * .13 + 5, v * .2 + 60); if (a < 3.9 + n * 1.5) return firca(CAMUR, u, v, g, .3, .8);
        if (a > 11 && tar(X, y)) { const i = Math.abs((X * .35 + y * .94 + NO.n(X * .1, y * .1) * 1.4) % 1.5); return i < .5 ? TARLA[g * 1.8 | 0] : TARLA[2 + (g * 2.6 | 0)]; }
        if (NO.n(u * .31 + 80, v * .5 + 20) + (g - .5) * .1 > .9) return firca(CAMUR, u, v, g, .3, .8); return firca(NO.n(u * .07 + 17, v * .09) + (g - .5) * .34 + (NO.n(u * .8, v * 1.4) - .5) * .3 > .55 ? ZEY : OT, u, v, g, .22, .7); },
      *dilim(S, X, r) { // x: 48..64 pencerede, X..X+16 dünyada
        const m = S.m, c = Math.round(X / 16), yer = e => mr(X + 8) + e, ko = (x, y) => UV(x, y), dX = x => X + x - 48, kir = NO.n(c * .13, 3.3), agacli = NO.n(c * .19 + 5, 9.1);
        if (!(c & 1)) { // elektrik hattı: her 32 metrede direk, tel bir sonraki direğe uzanır
          const H = 6.6, P = X1 => { const y = mr(X1) + 9.5; return [X1 - X + 48, y, yerZ(X1, y)]; }, A = P(X + 4), B = P(X + 36); m.id = 6; m.beam([A[0], A[1], A[2] - .6], [A[0], A[1], A[2] + H], .11, .09, rgb(96, 82, 70)); m.box(A[0] - .08, A[1] - .7, A[2] + H - .6, A[0] + .08, A[1] + .7, A[2] + H - .46, rgb(82, 70, 60)); for (const s of [-.6, .6]) m.box(A[0] - .07, A[1] + s - .07, A[2] + H - .46, A[0] + .07, A[1] + s + .07, A[2] + H - .28, rgb(190, 194, 190)); S.posts.push({ x: A[0], y: A[1], r: .16, h: A[2] + H }); m.id = 0;
          for (const s of [-.6, .6]) for (let k = 0; k < 14; k++) { const p = t => [lerp(A[0], B[0], t), lerp(A[1], B[1], t) + s, lerp(A[2], B[2], t) + H - .3 - Math.sin(t * Math.PI) * 1.3]; m.beam(p(k / 14), p((k + 1) / 14), .09, .09, rgb(66, 66, 70), { mat: MAT.GOLGESIZ }); } }
        // uzun aralıklarla bir şey: yalnız ev, kümbet, çeşme, sürü, saman
        const n = ((c % 60) + 60) % 60, uy = 56; if (n === 11 || n === 41) { const y = yer(15), z = groundH(uy, y); if (Math.abs(y) < 46) { const E = kerpicEv(S, uy - 3, y - 2.6, 6, 5.2, { duvar: rgb(150, 132, 108), isik: .6, id: 14, seed: c, baca: 1 }); if (E && !S.chimneys.length) S.chimneys.push([uy + 1, y + 1, (E.dam || z + 3) + 1]); } }
        if (n === 26) { const y = yer(22); if (y < 50) kumbet(S, uy, y, { id: 20 }); } if (n === 50) cesme(S, uy, yer(7.4), 24); yield;
        const suru = n === 18 ? 1 : n === 47 ? -1 : 0; if (suru) { const y = mr(X + 8) + suru * 14; S.boxes.push([49, y - 7, -9, 63, y + 7, 9]); } // sürünün yeri boş kalsın
        for (let i = 0; i < 620; i++) { const x = 48 + r() * 16, y = r() * 124 - 62, d = Math.abs(yolda(ARZ, x, y)[0]), e = y - mr(dX(x)); if (d < 3.7 || d > 11 && tar(dX(x), y)) continue; const n = NO.n(x * .5 + X, y * .5); if (d > 7 && n < .42) continue; const k = .76 + r() * .24, q = r() < .3 ? rgb(158, 144, 108) : n > .66 ? rgb(112, 110, 82) : rgb(136, 124, 92); leaf(S.leaves, [x, y, groundH(x, y)], groundN(x, y), q.map(c => c * k), r() < .8 ? 1 : 2, 8, .9, 1); } yield;
        for (let i = 0; i < 9; i++) { const x = 48.6 + r() * 14.8, y = r() * 116 - 58; if (S.bos(x, y, 1.4) && !tar(dX(x), y)) { const [u, v] = ko(x, y); S.cali(r() < .5 ? 'geven' : r() < .5 ? 'yavsan' : 'cal', u, v, .8 + r() * .5, c * 31 + i); } } yield;
        for (let i = 0; i < 4; i++) if (r() < .55) { const x = 49 + r() * 14, y = r() * 112 - 56; if (S.bos(x, y, 2)) S.kaya(...ko(x, y), .4 + r() * r() * 1.3, c * 17 + i, rgb(124, 121, 112)); }
        // yapraksız ağaçlar: tek tük, bazen küme; dere boyunda kavak sırası
        if (agacli > .58) for (let i = 0; i < 3; i++) { const x = 50 + i * 5 + r(), y = yer(-13 - 3 * Math.sin(c * .6) + r()); if (S.bos(x, y, 1.8)) S.agac(ciplak, ...ko(x, y), 7.5 + r() * 3.5, c * 7 + i, { kavak: 1, r: .2 }); yield; }
        else for (let i = 0; i < 3; i++) if (r() < .16 + (kir > .6 ? .4 : 0)) { const s = r() < .62 ? 1 : -1, x = 50 + r() * 12, y = yer(s * (9 + r() * 24)); if (Math.abs(y) < 58 && S.bos(x, y, 3.2) && !tar(dX(x), y)) S.agac(ciplak, ...ko(x, y), 4.6 + r() * 2.6, c * 11 + i, { r: .26 }); yield; }
        const kv = X1 => (mr(X1 + 4) - 2 * mr(X1) + mr(X1 - 4)) / 16; for (const x of [50, 58]) if (Math.abs(kv(dX(x))) > .011) { const s = kv(dX(x)) > 0 ? -1 : 1, y = mr(dX(x)) + s * 4.4, z = groundH(x, y); S.m.id = 0; m.box(x - .08, y - .08, z - .2, x + .08, y + .08, z + .8, rgb(206, 206, 200)); m.box(x - .09, y - .09, z + .5, x + .09, y + .09, z + .66, rgb(176, 48, 40)); }
        if (c % 19 === 4) S.nesne('viraj', ...ko(55, yer(-4.9)), -Math.PI / 4); if (c % 25 === 9) S.nesne('kilometre', ...ko(55, yer(-4.6)), -Math.PI / 4); yield;
        if (suru) S.boxes.pop(); if (suru) (S.canli = S.canli || []).push((g, dx) => { const s = suru, q = rng(c), y0 = mr(X + 8) + s * 14; for (let i = 0; i < 12; i++) { const a = i * 2.4, d = 1.3 + Math.sqrt(i) * 1.5; g.kisiEkle(...UV(56 + dx + Math.cos(a) * d, y0 + Math.sin(a) * d * .8), { k: i % 5 === 3 ? .72 : 1, yun: i % 4 ? rgb(196, 190, 176) : rgb(176, 170, 156), egik: q() < .7 ? 1 : 0 }, { rol: 1, tav: 1, h: q() * 6.28, r: .4, f: (t, o) => koyun(t, o) }); } g.kisiEkle(...UV(56 + dx - 4.6, y0 - s * 2), { ust: rgb(70, 64, 60), alt: rgb(58, 56, 60), kasket: 1, baston: 1 }, { h: -1.6 }); });
        if (n % 9 === 5) (S.canli = S.canli || []).push((g, dx) => g.yasam.kuslar(...UV(56 + dx, mr(X + 8) + 5.4), 5, { karga: 1, c: rgb(46, 46, 52), h: 8, R: 9 })); }
    },
    hizli: [['Dışarı', 0], ['Ön cam', 1], ['Yan cam', 2]].map(([ad, k]) => ({ ad, al: g => (g.icer || 0) === k, ver: g => { g.icer = k; } })),
    // Kafile: önde açık renk araba, ortada bizimki, arkada farı yanan cip
    basla(g) {
      const s = ARZ.s0 + 60, V = 14.6; g.player = g.araba('toros', s, 1, V, { hiz: V, renk: rgb(74, 98, 100), yas: 1 }); this.on = g.araba('sedan', s + 19, 1, V, { hiz: V, renk: rgb(214, 216, 215), yas: 1 }); this.ark = g.araba('cip', s - 17, 1, V, { hiz: V, yas: 1 }); for (const b of [g.player, this.on, this.ark]) { b.ai.yan = 5.4; b.ai.kafile = 1; } this.karsi = 5; this.gokT = 14; g.kt = g.kt || null; const v = SN.vakit[g.mode]; g.yagis = v.yagmur; g.islak = v.islak; g.yol0 = 0; this.kn = 0; },
    yeniden(g) { this.basla(g); },
    kamera(g) { const p = g.player; if (!g.auto || !p.v) return 0; const t = g.calm ? 0 : g.t; return [p.p[0] + p.v[0] * .30 + 2.4 + Math.sin(t * .07) * 2, p.p[1] + p.v[1] * .30 + 1.5 + Math.sin(t * .05) * 2, p.p[2] + .5]; },
    sesler(g, S) { const y = g.yagis || 0; S.ort('ruzgar', .22); if (y > .03) S.ort('yagmur', .5 * y); if (g.mode === 'gece') S.ort('gece', .12); if (g.mode === 'kizil') S.ort('kir_gunduz', .1); },
    yasa(g, dt) {
      const v = SN.vakit[g.mode], E = g.env, w = g.R.away, c = g.R.cam, a = c[0] * w[0] + c[1] * w[1], f = 1 - Math.exp(-dt * .8), L = this.sisL = this.sisL || v.sis.slice(); g.yagis = lerp(g.yagis || 0, v.yagmur, f); g.islak = lerp(g.islak || 0, v.islak, f * .6); for (const i of [0, 1]) { L[i] = lerp(L[i], v.sis[i], f); E.sisA[i] = a + L[i]; }
      // silecek saati: görüntü ve ses aynı andan beslenir
      if (g.yagis > .04 || g.silT < 1.6) { g.silP = g.yagis > .3 ? 2.6 : 5; if (g.silT === undefined || (g.silT += dt) >= g.silP) { g.silT = 0; if (g.icer && g.sound) g.sound.cal('silecek', { v: .55, gec: .2 }); } } else g.silT = 1.7;
      const P = g.player; if (g.auto) for (const [b, d] of [[this.on, 19], [this.ark, -17]]) if (b && b.ai && P.ai) b.ai.cruise = clamp(P.ai.cruise + (P.ai.s + d - b.ai.s) * .35, 4, 19); else if (this.on && this.on.ai && this.on.ai.s !== undefined) { const [d, s] = yolda(ARZ, P.p[0], P.p[1]); if (d < 90) this.on.ai.cruise = clamp(P.vehicle.speed + (17 - this.on.ai.s + s) * .5, 7, 24); } // direksiyon bizdeyken de öndeki kaçar, uzaklaşınca bekler
      for (const b of [this.on, this.ark]) if (b && b.gone && g.auto && P.ai && !(this.kn > 0)) { this.kn = 3; const on = b === this.on, n = g.araba(on ? 'sedan' : 'cip', on ? ARZ.s1 - 3 : ARZ.s0 + 3, 1, 13, { hiz: 13, renk: on ? rgb(214, 216, 215) : undefined, yas: 1 }); n.ai.yan = 5.4; n.ai.kafile = 1; if (on) this.on = n; else this.ark = n; } this.kn -= dt;
      // karşıdan tek tük araç
      if ((this.karsi -= dt) < 0) { this.karsi = 11 + g.rnd() * 17; const T = ['kamyon', 'eski', 'otobus', 'kamyonet', 'murat', 'pikap', 'dolmus', 'traktor', 'steysin'], k = T[(g.rnd() * T.length) | 0]; if (!g.phys.bodies.some(b => b.vehicle && b.ai && b.ai.s > ARZ.s1 - 14)) g.araba(k, ARZ.s1 - 2, -1, k === 'traktor' ? 5 : 11, { hiz: k === 'traktor' ? 5.5 : 11 + g.rnd() * 3, no: this.no = (this.no || 3) + 7 }); }
      // ıslak yolda teker arkasında su tozu
      if (g.islak > .3) for (const b of g.phys.bodies) { if (!b.vehicle) continue; const h = Math.hypot(b.v[0], b.v[1]); if (h < 5) continue; for (const s of [-1, 1]) if (g.rnd() < dt * h * 1.5) { const p = b.at([-b.dim.L / 2 + .3, s * b.dim.W * .4, -b.dim.com + .25]); g.soft.push({ k: 0, t: 0, c: [.80, .84, .86], a: .20, p, v: [b.v[0] * .45 + (g.rnd() - .5), b.v[1] * .45 + (g.rnd() - .5), .5 + g.rnd() * .6], s: .2, g: .75, l: .75, m: .75, r: g.rnd() * 99 | 0 }); } }
      if (g.yagis > .4) for (let i = 0; i < 2; i++) if (g.rnd() < dt * 16) { const x = c[0] + g.rnd() * 60 - 30, y = c[1] + g.rnd() * 60 - 30; if (Math.abs(x) < 60 && Math.abs(y) < 60) g.parts.push({ p: [x, y, groundH(x, y) + .1], v: [0, 0, 1.4], c: rgb(172, 184, 190), l: .22, s: .14, d: 0 }); }
      if (g.yagis > .6 && (this.gokT -= dt) < 0) { this.gokT = 25 + g.rnd() * 30; if (g.sound) g.sound.cal(['gok1', 'gok2'], { v: .4 }); } }
  };
}
