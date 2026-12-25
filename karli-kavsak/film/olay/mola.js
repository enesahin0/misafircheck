// Film olayı "mola": tesise ikinci otobüs girer, köpek yanında koşar, bir araba tuvalet molası verir. Yalnız filmde açılır, oyunda yoktur.
{
  const PI = Math.PI, T0 = SAHNE.tesis, B2T = 21.5, ARABA_T = 43;
  const Y2 = [ // ikinci otobüsten inenler
    { o: { ust: [150, 156, 166], alt: [44, 46, 58], bas: [44, 38, 34] }, muavin: 1, hiz: 1.4, soz: 'İhtiyaç molası, yirmi dakika!', is: () => [{ git: [2.9, -17.1], h: 2.6, sn: 5, poz: 'goster' }, { git: [3.6, -16.6], h: 2.4, sn: 400, poz: 'ovus' }] },
    { o: { ust: [212, 96, 60], alt: [58, 70, 104], bas: [58, 42, 34] }, cocuk: 1, hiz: 2.3, is: () => [{ git: [9.6, -13.4], h: 2.6, sn: 3.4, poz: 'el' }, { git: [9.4, -4.2], h: -1.9, sn: 3, poz: 'cep' }, { git: [3, 2.2], h: PI / 2, sn: 2 }, { git: [3.2, 10.2], h: PI / 2, sn: 200, poz: 'isin' }] },
    { o: { etek: 1, yazma: 1, ust: [122, 78, 110], alt: [64, 58, 74], bas: [216, 204, 178], canta: [120, 84, 54] }, hiz: 1.35, soz: 'Koşma oğlum, yer buz!', is: () => [{ git: [9, -12.6], h: 1.9, sn: 1 }, { git: [8.7, -4.6], h: 1.6, sn: 1.5 }, { git: [2.4, 1.8], h: PI / 2, sn: .5 }, { git: [2.2, 10], h: PI / 2, sn: 200, poz: 'kucak' }] },
    { o: { ust: [92, 74, 58], alt: [62, 58, 58], bas: [150, 146, 142], kasket: 1, sakal: [178, 174, 168] }, hiz: .95, is: () => [{ git: [8.4, -15.2], h: .4, sn: 3, poz: 'bel' }, { git: [10.4, -14.6], h: 2.7, sn: 200, poz: 'sigara', esya: 'sigara' }] },
    { o: { ust: [70, 118, 128], alt: [48, 52, 66], bas: [46, 38, 36], canta: [170, 128, 60] }, hiz: 1.5, is: () => [{ git: [11.6, -11.6], h: 2.4, sn: 13, poz: 'ovus' }, { git: [15.2, .9], h: 0, sn: 200, poz: 'isin' }] },
    { o: { ust: [178, 166, 142], alt: [54, 54, 62], bas: [60, 48, 42] }, hiz: 1.25, is: () => [{ git: [7.8, -13], h: 2, sn: 2, poz: 'bel' }, { git: [9.2, -8.2], h: -2.4, sn: 200, poz: 'cep' }] },
    { o: { etek: 1, ust: [184, 178, 190], alt: [52, 52, 66], bas: [70, 48, 38] }, hiz: 1.2, is: () => [{ git: [12.4, -13.4], h: 2.4, sn: 200, poz: 'telefon', esya: 'telefon' }] }
  ];
  const sesl = (g, ad, x, v, o) => { if (g.sound) g.sound.cal(ad, { x, v, ...o }); };
  // köpek aracın sağında, gövdesine değmeden koşar
  const yanda = (g, p, b, dt, E, yan, ileri = 1.6) => { p.ak.gun = 99; p.sap = [0, 0]; p.ak.hal = ''; p.ak.vx = p.ak.vy = 0; const sg = Math.sign(yan), q = b.at([ileri, -yan, 0]), dx = q[0] - p.x, dy = q[1] - p.y, l = Math.hypot(dx, dy), v = Math.min(7.2, l * 2.2 + b.vk * .8); E.dv += clamp((l < .4 ? b.vk : v) - E.dv, -9 * dt, 7 * dt); if (l > .1) { TS.don(p, Math.atan2(dy, dx), dt, 9); p.x += dx / l * Math.min(l, E.dv * dt); p.y += dy / l * Math.min(l, E.dv * dt); } const k = b.inv([p.x - b.p[0], p.y - b.p[1], 0]), W = b.dim.W / 2 + .75, H = b.dim.L / 2 + .6; if (Math.abs(k[0]) < H && Math.abs(k[1]) < W) { const e = b.at([k[0], -W * sg, 0]); p.x = lerp(p.x, e[0], .3); p.y = lerp(p.y, e[1], .3); } if ((E.hv = (E.hv || 0) - dt) < 0) { E.hv = .45 + g.rnd() * .7; g.yasam.ses([p.x, p.y], 'hav', p.ak.no); p.ak.hop = .06; } };
  const ikinci = (g, D, E, dt) => {
    if (!E.b && g.t > B2T) {
      const L = YAYA.iz([44, -25.4], [[-14.6, -25.4], [-14.6, -19.9, 5.5, -PI / 2, -PI], [-14.6, -19.85, 5.5, -PI, -PI * 1.5], [-3, -14.35]]);
      const b = E.b = YAYA.arac(g, 'otobus', 44, -25.4, PI, { a: rgb(214, 216, 208), b: rgb(44, 104, 112), no: 2, isik: 1 }); b.far = [1, 1]; YAYA.sur(g, b, L, { v: 11, v0: 11, son: b => { b.park = 1; b.sinyal = 0; E.t0 = g.t; sesl(g, 'hava_fren', b.p, .7); } });
      E.D = { hal: 'gelis', binen: 0, yk: { kir: Array(11).fill(.12), kop: Array(11).fill(0), su: Array(11).fill(0), arka: [.3, 0, 0], uyan: {} } };
      E.y = Y2.map(y => { const p = TS.kisi(g, 0, -40, y.o, { gizli: 1, hiz: y.hiz, tip: y, ...(y.cocuk ? { cocuk: 1, f: kucukF(.74) } : {}) }); D.yolcu.push(p); return p; }); E.n = 0; E.inT = 0;
    }
    const b = E.b; if (!b) return; if (b.L) { b.sinyal = b.p[0] < 14 && b.L.boy - b.sK > 8 ? 2 : 0; if (b.p[1] > -24.9) b.vm = 5.2; }
    const w = E.t0 ? clamp((g.t - E.t0 - .8) * 4, 0, 1) * (g.t - E.t0 < 1.3 && NOH(Math.floor(g.t * 14), 1) < .4 ? .3 : 1) : 0; b.icR = [lerp(.30, .86, w), lerp(.42, .80, w), lerp(1, .72, w), lerp(.34, .62, w)];
    if (E.t0) { E.D.hal = 'park'; b.lights = g.t < E.t0 + 2.5; if (E.n < E.y.length && g.t > E.t0 + 1.7 && (E.inT -= dt) < 0) { const p = E.y[E.n++], k = TS.KAPI(b); E.inT = E.n === 1 ? 2.2 : 1.45; p.gizli = 0; p.x = k[0]; p.y = k[1] + .35; p.h = -PI / 2; p.sap = [0, 0]; Object.assign(p.ak.c, { x: p.x, y: p.y, h: p.h, v: 0 }); p.indi = 1; if (p.tip.soz) (g.sozM ? D.sonra.push([g.t + 2.6, () => g.soz(p.tip.soz)]) : g.soz(p.tip.soz)); p.isL = [{ git: [k[0] + .3 + (E.n % 3) * .5, k[1] - .85], sn: .2 }, ...p.tip.is()]; } }
    // peron görevlisi onu da el işaretiyle alır
    if (!E.t0 && b.p[0] < 10 && !D.valeM) D.valeM = (p, dt) => { const v = !E.t0; if (!v && g.t > E.t0 + 1.6) { D.valeM = null; return; } TS.gitdur(g, p, 5, -16.7, PI - .1, dt, 1.9, { poz: v ? (b.p[1] > -23 ? 'gel' : 'ovus') : 'durr' }); };
    // köpek: otobüs dönerken yanına takılır, havlayarak koşar
    const it = D.it, a = it.ak; if (E.kov !== 3) { a.dinT = 99; it.o.yat = 0; } if (!E.kov) { it.takip = { x: -9.4, y: -18.6 }; if (b.p[0] < -14 && b.p[1] > -24.4) { const [x, y] = g.yasam.yer(it); it.x = x; it.y = y; it.sap = [0, 0]; it.takip = null; E.kov = 1; E.dv = 0; } }
    else if (E.kov === 1) yanda(g, it, b, dt, E, b.p[1] > -16.6 ? 5.1 : 2.6); if (E.kov === 1 && !b.L) E.kov = 2; if (E.kov === 2 && E.n > 1) { E.kov = 3; it.takip = E.y[1]; }
  };
  const PARK = [-11.6, -3.3], araba = (g, D, E, dt) => {
    if (!E.o && g.t > ARABA_T) {
      const o = E.o = YAYA.arac(g, 'toros', 44, -25.4, PI, { no: 12, yas: 1, isik: 1, renk: rgb(214, 206, 184) }); o.far = [1, 1];
      YAYA.sur(g, o, YAYA.yol([[44, -25.4], [-20.8, -25.4, 7], [-20.8, -3.3, 6.5], PARK]), { v: 13, v0: 13, son: b => { b.park = 1; b.lights = true; b.sinyal = 0; E.op = g.t; } });
      E.a = TS.kisi(g, 0, -40, { ust: [196, 74, 58], alt: [54, 60, 80], bas: [48, 40, 36] }, { gizli: 1, hiz: 2.1 });
    }
    const o = E.o, p = E.a; if (!o) return; if (o.L && !E.git) { o.sinyal = o.p[1] < -24.5 && o.p[0] > -8 ? 2 : 0; if (o.p[0] < 6) o.vm = 5.6; }
    for (const W of D.wc) if (p.wcH === 'sira' && W.sira.includes(p)) { if (W.ic && W.ic.wcT > g.t + .5 && W.ic.wcH === 'ic') W.ic.wcT = g.t + .5; const i = W.sira.indexOf(p); if (i > 0 && (E.sk = (E.sk || 0) + dt) > 1) { W.sira.splice(i, 1); W.sira.unshift(p); } } // sırada kısa bekleyiş
    if (p.wcH === 'kol') p.wcT = Math.min(p.wcT, g.t + .01); if (p.wcH === 'ode' && p.wcT) p.wcT = Math.min(p.wcT, g.t + 1);
    const K = q => { const e = o.at([.35, -o.dim.W / 2 - q, 0]); return [e[0], e[1]]; };
    if (E.op && !E.in && g.t > E.op + 1.1) { E.in = g.t; sesl(g, 'oto_kapi', o.p, .5); }
    if (E.in && !E.ind && g.t > E.in + .6) { const k = K(.45); E.ind = 1; p.gizli = 0; p.x = k[0]; p.y = k[1]; p.h = -PI / 2; Object.assign(p.ak.c, { x: p.x, y: p.y, h: p.h, v: 0 }); g.soz('Çalıştır dursun, iki dakika!'); p.isL = [{ git: K(1.15), sn: .25 }, { git: [-14.8, -4.6], sn: 0 }, { wc: 1, sn: 5.5 }, { git: K(1.1), h: PI / 2, sn: .5, hiz: 2.5, f: () => { E.bin = g.t; sesl(g, 'oto_kapi', o.p, .35); } }, { git: K(.45), hiz: .9, sn: .15, f: () => { p.gizli = 1; p.isL = null; E.bit = g.t; } }]; }
    const ac = E.bin ? (E.bit ? clamp(1 - (g.t - E.bit - .2) * 3.2, 0, 1) : clamp((g.t - E.bin) * 3, 0, 1)) : E.in ? clamp((g.t - E.in) * 3, 0, 1) * clamp(1 - (g.t - E.in - 2.1) * 3, 0, 1) : 0; if (o.pan && o.pan.sag) { o.pan.sag.a = ac * 1.05; o.pan.sag.v = 0; o.pan.sag.h = ac * 1.05; }
    if (o.park && (E.eg = (E.eg || 0) - dt) < 0) { E.eg = .16; g.soft.push({ k: 0, p: o.at([-o.dim.L / 2 - .15, -.4, -.25]), v: [-.45, -.12, .28], c: [.50, .52, .58], s: .12, g: .34, a: .34, l: 1.6, m: 1.8, r: 3 }); }
    if (E.bit && !E.git && g.t > E.bit + 1.3) { E.git = g.t; o.sinyal = 0; g.soz('Oh be. Bas gidelim.'); YAYA.sur(g, o, YAYA.yol([PARK, [22.6, -3.3, 6.5], [22.6, -25.4, 7], [-62, -25.4]]), { v: 6.4, son: b => { b.dead = true; } }); }
    if (E.git) { o.sinyal = 0; if (o.p[1] < -24.5) o.vm = 14; const it = D.it, a = it.ak; if (!E.kov2 && g.t > E.git + 1.2) { E.kov2 = 1; it.takip = null; const [x, y] = g.yasam.yer(it); it.x = x; it.y = y; it.sap = [0, 0]; it.o.yat = 0; E.dv = 0; } if (E.kov2 === 1) { if (o.p[1] < -23.6 || o.dead) { E.kov2 = 2; a.dinT = 999; a.gun = 99; } else yanda(g, it, o, dt, E, o.p[0] < 1.5 ? -2 : o.p[0] < 15.5 && o.p[1] > -4 ? -.25 : -2.6, o.p[0] > 1.5 && o.p[0] < 15.5 && o.p[1] > -4 ? -3.8 : .2); } }
  };
  const basla = T0.basla, yasa = T0.yasa, izin = T0.trafik.izin; T0.trafik.izin = (g, dir) => FILM.olay === 'mola' && dir < 0 && g.t > 14 ? false : izin(g, dir);
  T0.basla = function (g) { basla.call(this, g); if (FILM.olay !== 'mola') return; const D = SN.D, E = D.ek = {}; E.ciz = (g, m, soft, L, T, lamp) => { if (E.b) TS.otobusUstu(g, m, E.b, E.D, T, lamp); if (E.t0) L.push({ p: [1, -16.9, 2.8], c: V.mul([.44, .38, .28], lamp * clamp((T - E.t0 - .8) * 3, 0, 1)), r: 7.5, near: 1.2 }, { p: [5.6, -16.2, 3], c: V.mul([.34, .35, .36], lamp), r: 7.5, near: 1.2 }); if (E.op && (E.bin && !(E.bit && T > E.bit + .5) || T < E.in + 2.4)) L.push({ p: E.o.at([.2, -1, .5]), c: [.5, .40, .22], r: 3, near: .7 }); }; };
  T0.yasa = function (g, dt) { yasa.call(this, g, dt); if (FILM.olay !== 'mola' || !SN.D.ek) return; const D = SN.D, E = D.ek; ikinci(g, D, E, dt); araba(g, D, E, dt); };
  FILM.OLAY.mola = { ad: 'Kalabalık mola', sahne: 'tesis', not: '15 otobüs iner, 23 çaycı, 24 ikinci otobüs ve köpek, 43 araba, 59 WC, 90 araba gider' };
}
