// 1. Karlı geçit: iki dağın arasından kıvrılan yol, akşam kızıllığı
{
  const KR = [[150, 158, 184], [163, 170, 194], [174, 180, 202], [184, 189, 208], [194, 197, 212]], KY = [[66, 66, 78], [78, 77, 89], [91, 88, 100], [104, 100, 110], [118, 112, 120]];
  const YOLK = [[52, 52, 60], [60, 60, 68], [70, 70, 78], [82, 83, 92], [98, 100, 110]], eks = v => lerp(-3, 9, smooth(10, 46, v)) + Math.sin(v * .12) * 3;
  const ZIRVE = [[-36, 14, 17, 19], [-22, 30, 21, 18], [-50, 0, 15, 17], [31, 17, 17, 18], [25, 35, 23, 19], [46, 4, 14, 16], [-4, 52, 22, 17], [44, 34, 20, 20], [-42, 34, 22, 20], [34, -8, 6, 10]];
  const DIREK = rgb(214, 96, 44);
  SAHNE.gecit = {
    baslik: 'Karlı geçit', ipucu: 'Akşam kızıllığı dağlara vurmuş, köyün ışıkları yanıyor.', mode: 'kizil', toz: rgb(196, 202, 218), bak: [-1, 6, 7], yari: 3.5, serit: 1.75, tutus: .62, tutusDis: .4, esinti: .35, lamba: [.40, .26, .11],
    vakit: { kizil: { ad: 'Kızıllık', e: { sun: [-.80, .46, .30], sunC: [1.18, .52, .27], sky: [.37, .37, .53], gnd: [.27, .24, .33], lamp: .85, roof: 1, tint: [1, 1, 1], amb: .55, doy: 1.05, cloud: .15, sis: [.50, .33, .40, .55], sisA: [26, 74, -99, -98] } },
      gece: { ad: 'Gece, kar', kar: 1, e: { sun: [-.5, .5, .7], sunC: [.10, .13, .20], sky: [.24, .28, .42], gnd: [.15, .17, .26], lamp: 1, roof: 1, tint: [1, 1, 1], amb: .32, doy: 1, cloud: 0, sis: [.12, .14, .22, .6], sisA: [24, 66, -99, -98] } } },
    yol: [[-66, -26, 0], [-44, -24, .2], [-26, -23, .8], [-6, -21.5, 1.8], [9, -20, 2.8], [19, -14, 4], [21.5, -5, 5.2], [15, 2.5, 6.4], [3, 5.5, 7.6], [-7, 10, 9], [-10, 18.5, 10.6], [-4, 26, 12.2], [5, 33, 14], [10, 44, 16], [11, 76, 17]],
    ham(u, v) { const b = Math.max(-.5, .25 * (v + 24)) * (v > 40 ? 40 / v * 1.1 : 1) + NO.n(u * .12, v * .12) * 1.4 - .6; let z = 0; // dağlar: sırtları ve olukları olan tek tek doruklar
      ZIRVE.forEach(([a, c, h, R], i) => { const x = u - a, y = v - c, l = Math.hypot(x, y); if (l > R * 1.3) return; const q = Math.atan2(y, x), k = R * (.80 + .26 * Math.abs(Math.sin(q * 2.5 + i * 1.7 + l * .05)) + .16 * Math.abs(Math.sin(q * 5.5 + i))); z = Math.max(z, h * Math.pow(Math.max(0, 1 - l / k), 1.12)); });
      return b * (1 - smooth(4, 20, z) * .35) + z + (sirt(u * .2, v * .2) * 2.2 + sirt(u * .5, v * .5) * .8) * smooth(1, 6, z); },
    son(z, u, v, d) { if (d > 5) z = lerp(z, 5, (1 - smooth(.85, 1.5, Math.hypot((u + 20) / 14, (v + 3) / 11))) * smooth(5, 9, d)); return z + .95 * smooth(3.7, 4.5, d) * (1 - smooth(4.9, 6.6, d)) * (.5 + .8 * NO.n(u * .5, v * .5)); },
    duz(x, y) { return Math.abs(yolda(ARZ, x, y)[0]) < 8 ? 0 : clamp((EGIM(x, y) - .45) * 1.6, 0, .85); },
    boya(u, v, x, y, d, s, g) { const a = Math.abs(d); if (a < 3.6 + NO.n(s * .7, 3) * .5 - .25) { const iz = Math.min(Math.abs(a - .95), Math.abs(a - 2.55)); if (iz < .42 + NO.n(s * .5, d) * .2) return asfaltla(d, s, g, 3.5, { T: YOLK, kenar: 0, orta: 0 }); return firca([[112, 116, 132], [126, 131, 148], [140, 146, 164], [152, 158, 176], [164, 170, 188]], u, v, g, .5, 1); }
      const z = groundH(x, y), e = EGIM(x, y) + (NO.n(u * .33 + z * .2, z * .9) - .5) * 1.1 + (NO.n(u * 1.1, z * 2.6) - .5) * .5; if (e > 1.16) return firca(KY, u, v, g, .3, .9); return firca(KR, u, v, g); },
    kur(S) {
      const r = rng(71), m = S.m, SNW = rgb(188, 193, 210), ek = (u, v, w, d, o) => { const [x, y] = XY(u, v); return (o.t || kerpicEv)(S, x - w / 2, y - d / 2, w, d, { dam: SNW, kar: SNW, duvar: rgb(140, 122, 106), isik: .8, ...o }); };
      ek(-27.5, -1, 8, 6.2, { t: konak, duvar: KIREC, id: 10, seed: 4, baca: 1 }); const E = this.ev = ek(-13, -4, 5, 5, { id: 14, seed: 9, baca: 1 }); ek(-20.5, -9.6, 7, 5.4, { t: tasEv, duvar: KIREC, id: 18, seed: 12, baca: 1 }); ek(-31.5, -10, 4.4, 4.4, { id: 22, seed: 21 }); const [cx, cy] = XY(-17.5, 5.5); cami(S, cx, cy, { id: 30, H: 12, w: 3.8, kar: SNW });
      for (let s = 5; s < ARZ.L - 4; s += 7.5) for (const e of [-1, 1]) { const q = yolP(ARZ, s + (e > 0 ? 3 : 0), e * 4.3), z = groundH(q.x, q.y); S.takimXY('kardiregi', q.x, q.y, 0, [0, 1, 2, 3, 4, 5].map(k => [-.1, -.1, -.2 + k * .4, .1, .1, .2 + k * .4, k & 1 ? rgb(34, 32, 38) : DIREK]), { m: 9, pinned: true, breakV: 700, mu: .5 }); }
      for (let i = 0, n = 0; i < 900 && n < 62; i++) { const u = r() * 96 - 48, v = r() * 92 - 40, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) > 61 || !S.bos(x, y, 3.6) || EGIM(x, y) > .95 || NO.n(u * .09 + 9, v * .09) < .46 || Math.hypot(u + 18, v + 5) < 13 || S.posts.some(p => Math.hypot(p.x - x, p.y - y) < 2)) continue; n++; S.agac(ladin, u, v, 4 + r() * 4.2, 300 + i, { kar: .42, r: .25 }); }
      for (let i = 0; i < 46; i++) { const u = r() * 90 - 45, v = r() * 84 - 36, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) < 60 && S.bos(x, y, 1.8) && !(Math.abs(u + 8.3) < 2.5 && v > -16 && v < 3)) S.kaya(u, v, .5 + r() * r() * 2, 20 + i, rgb(112, 102, 104)); }
      for (const [s, e, a] of [[34, -5, 'viraj'], [86, 5.2, 'uyari']]) { const q = yolP(ARZ, s, e), [u, v] = UV(q.x, q.y); S.nesne(a, u, v, -Math.PI / 4); }
      S.ot(900, (u, v, d, r) => d > 4.4 && d < 30 && NO.n(u * .3, v * .3) > .66 && [rgb(120, 98, 70), 1]);
    },
    trafik: { tur: ['eski', 'sahin', 'steysin', 'dogan', 'suv', 'sedan', 'pikap', 'kamyonet', 'murat', 'panelvan'], en: 5, hiz: 8.6, ara: 6 },
    sesler(g, S) { S.ort('ruzgar', .5); S.ara(['karga1', 'karga2'], 34, XY(-14, 18), .35); },
    basla(g) {
      g.araba('eski', 46, 1, 6, { hiz: 7 }); g.araba('otobus', 176, 1, 5, { hiz: 7 }); g.araba('eski', 88, -1, 6, { hiz: 7.5 }); g.player = g.araba('dogan', 24, 1, 7, { hiz: 8.5 }); g.dogAt = [9, 4];
      const E = this.ev; g.kisi.push({ x: E.x0 + 2, y: E.y0 + 1.6, z: E.dam, h: -1.2, o: { ust: rgb(70, 84, 104), bas: rgb(120, 44, 40) }, kur: 1 });
      this.kizak = g.kisiEkle(-8.5, 1, { otur: 1, ust: rgb(196, 70, 54), bas: rgb(58, 92, 116) }, { rol: 1, f: (t, o, p) => { t.id = 0; if (p.in) { t.box(-.7, -.3, .05, .8, .3, .2, rgb(150, 98, 56)); t.at(-.2, 0, -.2, 0, q => insan(q, o)); } else { insan(t, o); t.box(-1.9, -.3, .05, -.7, .3, .22, rgb(150, 98, 56)); } } });
      g.kisiEkle(-14, -14, { etek: 1, ust: rgb(120, 60, 86), alt: rgb(60, 52, 78), yazma: 1, bas: rgb(214, 206, 196) }, { P: [[-14, -14.5, 3], [-27, -14.5, 5]], hiz: .9 }); g.kisiEkle(-14.5, -9.8, { ust: rgb(60, 62, 74), kasket: 1 }, { h: -.8 });
      this.top = [[-23.4, -16.2, rgb(214, 150, 52), rgb(70, 92, 128)], [-18.6, -16.9, rgb(82, 128, 96), rgb(178, 62, 54)]].map(([u, v, ust, bas], i) => g.kisiEkle(u, v, { ust, alt: rgb(52, 52, 66), bas }, { cocuk: 1, f: kucukF(.76), h: i ? 2.4 : -.8 })); this.topT = 3; this.sira = 0;
      const Y = g.yasam; Y.kopek(-16.4, -12.4, { c: rgb(150, 128, 104) }); Y.kuslar(-22, -5, 7, { c: rgb(44, 42, 52), h: 8, R: 8 });
    },
    yasa(g, dt) {
      for (const p of g.kisi) { if (p.kur) { const a = Math.sin(g.t * 2.2); p.o.adim = 0; p.o.kol = a > 0 ? .5 : .1; if (a > .96 && g.rnd() < .4) g.burst([p.x, p.y - 1, p.z + .7], [0, -2.5, 0], 2, [KAR], 1.6, .1); } else if (p.P) g.gezdir(p, dt); }
      // kartopu: biri atar, öteki eğilir ya da yer
      if ((this.topT -= dt) < 0) { const a = this.top[this.sira], b = this.top[1 - this.sira]; this.topT = 1.5 + g.rnd() * 1.6; this.sira = 1 - this.sira; if (a.ak && b.ak && !a.ak.hal && !b.ak.hal && !(a.kacis > 0)) { a.h = Math.atan2(b.y - a.y, b.x - a.x); a.at = .5; const T = .62, z = groundH(a.x, a.y) + 1.2, r = () => (g.rnd() - .5) * 1; g.parts.push({ p: [a.x, a.y, z], v: [(b.x - a.x + r()) / T, (b.y - a.y + r()) / T, (groundH(b.x, b.y) + .8 - z) / T + 4.9 * T], c: rgb(232, 236, 246), l: T, s: .3, d: 0 }); b.vur = T; } }
      for (const p of this.top) { p.at = Math.max(0, (p.at || 0) - dt); p.o.kol = p.at > .2 ? 1 : 0; if (p.vur > 0 && (p.vur -= dt) <= 0) { const z = groundH(p.x, p.y); g.burst([p.x, p.y, z + .8], [0, 0, 0], 7, [rgb(226, 230, 242), KAR], 1.8, .12); p.sar = .5; } if (p.sar > 0) { p.sar -= dt; p.o.kol = .5; } }
      const k = this.kizak; if (k.in) { const [x, y] = XY(-8, -14); k.o.otur = 1; k.v = Math.min(5, (k.v || 0) + dt * 1.6); if (g.rnd() < dt * 20) g.puff([k.x, k.y, groundH(k.x, k.y) + .1], 1, KAR, .22, .4, .5, .6); if (g.yuru(k, x, y, k.v, dt)) { k.in = 0; k.v = 0; } } else { k.o.otur = 0; const [x, y] = XY(-8.5, 1); if (g.yuru(k, x, y, 1.1, dt)) { k.in = 1; k.h = -1.3; } }
      if (g.rnd() < dt * 5) { const u = (g.rnd() < .5 ? -1 : 1) * (22 + g.rnd() * 16), v = 14 + g.rnd() * 26, [x, y] = XY(u, v), z = groundH(x, y); if (z > 15) for (let i = 0; i < 3; i++) g.soft.push({ k: 0, p: [x, y, z + .3], v: [2.2 + g.rnd(), -1.9 - g.rnd(), .5], c: KAR, s: .3, g: .5, a: .3, l: 2.2, m: 2.6, r: 0 }); }
    }
  };
}
