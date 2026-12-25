// 6. Tanker: gece dağ yolunda freni boşalan tanker devrilir, sızan yakıt tutuşur, alev ize yürür, tank patlar. Ardından itfaiye gelir.
{
  const OT = [[58, 62, 46], [66, 71, 50], [75, 80, 55], [85, 88, 60], [97, 96, 66]], KY = [[60, 58, 62], [73, 70, 72], [87, 83, 83], [101, 96, 94], [116, 110, 106]], CK = [[84, 78, 72], [95, 88, 80], [106, 98, 89], [117, 108, 98], [128, 119, 108]];
  const CEP = [20, -1.5, 10.5, 9], cep = (u, v) => Math.hypot((u - CEP[0]) / CEP[2], (v - CEP[1]) / CEP[3]);
  SAHNE.tanker = {
    baslik: 'Tanker', ipucu: 'Freni boşalan bir akaryakıt tankeri iniyor. Virajın sonunu bekle.', sertYol: 1, mode: 'gece', toz: rgb(132, 122, 112), bak: [8, 2, 7], yari: 3.4, serit: 1.65, tutus: .8, tutusDis: .55, esinti: .4, kamHiz: 1.3, sure: 58, lamba: [.62, .38, .13], don: 73, yeniS: 74,
    vakit: { gece: { ad: 'Gece', e: { sun: [-.5, .5, .7], sunC: [.10, .13, .20], sky: [.27, .32, .46], gnd: [.13, .15, .24], lamp: 1, roof: -1, tint: [1, 1, 1], amb: .34, doy: 1.02, cloud: 0, sis: [.08, .10, .17, .7], sisA: [26, 66, -12, 0] } },
      safak: { ad: 'Şafak', e: { sun: [-.62, .34, .52], sunC: [.86, .52, .36], sky: [.60, .57, .68], gnd: [.40, .37, .43], lamp: .35, roof: -1, tint: [1, 1, 1], amb: .5, doy: 1.03, cloud: .2, sis: [.60, .44, .46, .6], sisA: [26, 72, -12, 0] } } },
    yol: [[-74, 49, 17], [-52, 42, 15.8], [-34, 34, 13.8], [-18, 25, 11.7], [-4, 16.2, 9.6], [7.5, 8, 8], [14, -.5, 7], [12.6, -9.5, 6.1], [3, -15, 5], [-13, -18.5, 3.7], [-32, -23, 2.2], [-52, -30, .8], [-76, -40, -1]],
    ham(u, v) { return 6.6 + .2 * (v + 3) - .035 * u + NO.n(u * .1, v * .1) * 2 - 1 + smooth(17, 34, v + Math.max(0, u - 4) * .4) * (7 + sirt(u * .06, v * .06) * 11) + sirt(u * .22, v * .22) * 1.8 * smooth(12, 26, v) - smooth(-23, -42, v) * 11 - smooth(29, 46, u) * 15 * (1 - smooth(6, 20, v)); },
    son(z, u, v, d) { return lerp(z, 7, (1 - smooth(.86, 1.22, cep(u, v))) * smooth(2.8, 6.5, d)); },
    duz(x, y) { return Math.abs(yolda(ARZ, x, y)[0]) < 8 ? 0 : clamp((EGIM(x, y) - .5) * 1.6, 0, .85); },
    boya(u, v, x, y, d, s, g) { const a = Math.abs(d); if (a < 3.4) return asfaltla(d, s, g, 3.4, { orta: 1 }); const z = groundH(x, y), e = EGIM(x, y) + (NO.n(u * .33, z * .9) - .5) * .7; if (cep(u, v) < 1 + NO.n(u * .4, v * .4) * .12 || a < 4.1 + NO.n(s * .6, 1) * .5) return firca(CK, u, v, g, .4, 1); return e > .85 ? firca(KY, u, v, g, .3, .9) : firca(OT, u, v, g); },
    kur(S) {
      const r = rng(23), m = S.m, ev1 = (u, v, w, d, o) => { const [x, y] = XY(u, v); return tasEv(S, x - w / 2, y - d / 2, w, d, o); };
      const E = this.ev = ev1(-14, 3.5, 7.4, 5.4, { id: 14, seed: 6, isik: 1, baca: 1, duvar: rgb(168, 154, 136) }); { const [x, y] = XY(-11.5, -2.6), z = groundH(x, y); this.masa = [x, y, z]; m.id = 0; m.box(x - .5, y - .5, z, x + .5, y + .5, z + .72, rgb(128, 88, 56)); m.box(x - .1, y - .1, z + .72, x + .1, y + .1, z + .95, rgb(206, 112, 50)); S.boxes.push([x - .5, y - .5, z - 1, x + .5, y + .5, z + .72]); }
      { const [x, y] = XY(-9, .2), z = groundH(x, y); m.box(x - .07, y - .07, z - .3, x + .07, y + .07, z + 3, rgb(92, 70, 52)); S.lights.push({ p: [x, y, z + 2.9], c: [.78, .5, .2], r: 9, near: .5 }); m.box(x - .14, y - .14, z + 2.9, x + .14, y + .14, z + 3.15, rgb(255, 220, 150), { emis: 1, mat: MAT.GOLGESIZ }); S.halos.push([x, y, z + 3, 2, .5]); S.posts.push({ x, y, r: .12, h: z + 3 }); }
      for (let i = 0, n = 0; i < 2600 && n < 84; i++) { const u = r() * 112 - 56, v = r() * 100 - 44, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) > 61 || !S.bos(x, y, 3) || EGIM(x, y) > 1.1 || cep(u, v) < 1.35 || Math.hypot(u + 12, v + 1) < 10 || NO.n(u * .08 + 5, v * .08) < .42 || u > -14 && u < 14 && v > -14 && v < 8 && r() < .7 || S.posts.some(p => Math.hypot(p.x - x, p.y - y) < 2.4)) continue; n++; S.agac(r() < .7 ? ladin : saricam, u, v, 5 + r() * 4.5, 500 + i); }
      for (let i = 0; i < 90; i++) { const u = r() * 100 - 50, v = r() * 90 - 40, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) < 60 && S.bos(x, y, 1.6) && cep(u, v) > 1.2 && Math.hypot(u + 12, v + 1) > 8) S.kaya(u, v, .4 + r() * r() * (v > 14 ? 2.4 : 1.1), 40 + i, rgb(108, 103, 102)); }
      for (let i = 0; i < 260; i++) { const u = r() * 100 - 50, v = r() * 86 - 40, [x, y] = XY(u, v); if (Math.max(Math.abs(x), Math.abs(y)) < 60 && S.bos(x, y, 1) && cep(u, v) > 1.1 && EGIM(x, y) < .9 && r() < .55) S.cali(['cali', 'surunen', 'bodur', 'katirtirnagi'][i & 3], u, v, .7 + r() * .5, i); }
      S.ot(5200, (u, v, d, r) => d > 4.2 && cep(u, v) > 1.02 && NO.n(u * .2, v * .2) > .36 && [r() < .3 ? rgb(118, 112, 74) : rgb(76, 86, 54)]);
      for (const [s, e, a] of [[74, -4.6, 'viraj'], [60, -4.6, 'uyari']]) { const q = yolP(ARZ, s, e), [u, v] = UV(q.x, q.y); S.nesne(a, u, v, -Math.PI / 4); }
      this.bar = []; for (let s = 40; s < 76; s += 2.5) this.bar.push(s); for (let s = 119; s < 160; s += 2.5) this.bar.push(s);
    },
    sesler(g, S) { S.ort('gece', this.d === 4 ? .08 : .3); S.ort('ruzgar', .16); },
    basla(g) {
      for (const s of this.bar) { const q = yolP(ARZ, s, 3.8), S = new Shape(), a = Math.atan2(q.ty, q.tx); S.box(-1.25, -.08, .42, 1.25, .08, .78, rgb(172, 176, 180)); S.box(-1.2, -.1, 0, -1, .1, .7, rgb(96, 98, 104)); g.esya('bariyer', q.x, q.y, S, { a, m: 45, size: [2.5, .3, .8], sph: [[-1, 0, .55, .25], [0, 0, .55, .25], [1, 0, .55, .25]], pinned: true, breakV: 7000, cizgi: 0, mu: .5, rest: .3 }); }
      for (let i = -4; i < 6; i++) { const a = -.25 + i * .3, [x, y] = XY(CEP[0] + Math.cos(a) * 9.4, CEP[1] + Math.sin(a) * 8.2), [x2, y2] = XY(CEP[0] + Math.cos(a + .1) * 9.4, CEP[1] + Math.sin(a + .1) * 8.2); if (a > 1.1) continue; g.phys.bodies.push(betonBariyer(x, y, Math.atan2(y2 - y, x2 - x), 2.5, groundH(x, y))); }
      this.direk = [[-13, 26.8], (q => UV(q.x, q.y))(yolP(ARZ, 89, 3.7)), [18.5, -9.6], [-6, -21.6], [-31, -27]].map(([u, v]) => { const [x, y] = XY(u, v), b = sokakLambasi(x, y); b.p = [x, y, groundH(x, y) + .2]; const [d, s] = yolda(ARZ, x, y); if (Math.abs(d) < 13) { const q = yolP(ARZ, s); b.yaw(Math.atan2(q.y - y, q.x - x) + Math.PI / 2); } g.phys.bodies.push(b); return b; });
      const T = this.T = g.player = g.araba('tanker', 37, 1, 14); T.p[2] += .25; T.indi = 1; T.ai.run = 1; T.ai.f = b => this.sur(g, b); this.d = 0; this.td = 0; this.iz = []; this.yan = null; this.ark = 0; this.it = null; this.er = null; this.sis = 0; this.islak = 0;
      const A = g.araba('steysin', 178, -1, 7, { hiz: 7, serit: 2.35 }); A.ai.dur = 131; this.A = A; this.B = null;
      const [x, y] = this.masa, K = this.kahve = [[-.95, .1, rgb(126, 60, 52), rgb(60, 54, 52)], [.2, .95, rgb(74, 88, 108), rgb(188, 186, 178)]].map(([a, b, ust, bas], i) => { const [u, v] = UV(x + a, y + b); return g.kisiEkle(u, v, { otur: 1, ust, bas, kasket: i }, { h: Math.atan2(-b, -a), ev: [u, v], rol: 1 }); }); K.push(g.kisiEkle(-8.6, 1.5, { ust: rgb(222, 218, 208), alt: rgb(52, 52, 62) }, { h: -2, rol: 1 }));
      this.sofor = null; g.dogAt = [1e9, 1e9];
    },
    // Tankerin sürücüsü: fren tutmaz, hız artar; viraja sığmaz ve sol yanına devrilir
    sur(g, b) {
      const c = b.vehicle, a = b.ai, f = a.f; a.f = null; a.cruise = 17; a.yan = 99; a.lane = lerp(-1.65, 1.1, smooth(48, 72, a.s || 0)); g.think(b, 1 / 120); a.f = f; c.brake = 0; c.throttle = c.speed < 16.5 ? .5 : 0; b.fren = 1;
      if (a.s > this.don) { // ağırlık dışa kayar: sağ tekerler kalkar, gövde boyuna ekseninde sola yatar
        c.throttle = 0; c.steer = -.25; b.dev = (b.dev || 0) + 1 / 120; b.mu = .42; const e = b.dir([1, 0, 0]), l = b.dir([0, 1, 0]), w = V.dot(b.w, e), h = -Math.min(2.3, .5 + b.dev * 4); if (b.dir([0, 0, 1])[2] > .2 && b.dev < 1.8) { b.w = V.add(b.w, V.mul(e, (h - w) * .2)); if (b.dev < .55) b.v = V.add(b.v, [-e[1] * 5 / 120, e[0] * 5 / 120, 4.5 / 120]); }
      }
    },
    agir(g) { const t = g.t - this.td; return this.d === 4 ? t < .12 ? .5 : t < 1.1 ? .42 : t < 1.6 ? .7 : 1 : this.d === 0 && this.T.dev ? .6 : 1; },
    kamera(g) { if (!g.auto) return 0; const [u, v] = UV(this.T.p[0], this.T.p[1]), D = g.dar, t = g.t - this.td, s = Math.sin(g.t * .07) * 1.2; if (this.d < 2) return [...XY(clamp(u + 9 - D * .3, -14, 9 + D * .4) + s, clamp(v - 3, 1, 12)), 8]; if (this.d >= 4) return [...XY(8 + D * .35 + s, 3), t < 5 ? 11 : t < 16 ? 10 : 7]; return [...XY(8 + D * .3 + s, 2), 7]; },
    gec(g, d) { this.d = d; this.td = g.t; },
    yasa(g, dt) {
      const T = this.T, up = T.dir([0, 0, 1])[2], t = g.t - this.td, r = g.rnd, hiz = Math.hypot(T.v[0], T.v[1]);
      if (this.d === 0) {
        if (T.fren && hiz > 4) { for (const w of T.vehicle.wheels) if (w.x < 0 && w.touch && r() < dt * 9) g.puff([w.c[0], w.c[1], w.c[2] + .3], 1, rgb(176, 172, 170), .4, .9, .5, 1.2); if (r() < dt * 26) { const w = T.vehicle.wheels[2 + (r() * 4 | 0)]; if (w.touch) g.sac(w.c, V.mul(T.v, .5), KIVILCIM, 1, 1.4, 1); } } if (T.fren && (this.kor = (this.kor || 0) - dt) < 0) { this.kor = 1.7; g.beep(T, 170, .9); }
        if (up < .35 || !g.auto && T.vur && T.vur.dv > 4.5) { this.gec(g, 1); T.ai = null; T.vehicle.throttle = 0; T.vehicle.stalled = T.vehicle.yatik = true; T.vehicle.wreck = 1; T.hp = Math.min(T.hp, .39); T.sinyal = 0; }
      }
      if (!this.B && g.t > 5) { this.B = g.araba('sahin', ARZ.s0 + 1, 1, 8, { hiz: 8 }); this.B.ai.dur = 63; } // arkadan gelen durup dörtlüleri yakar
      if (this.d >= 1 && this.d < 4) { // yakıt izi: ıslak, koyu, yer yer yanardöner
        const p = T.at([-2.2, 0, 0]), z = groundH(p[0], p[1]), n = this.iz.length, q = this.iz[n - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > .5) { const w = .35 + NO.n(n * .6, 3) * .5; if (q) g.track(q, p, w, [.035, .04, .06, .82]); for (let i = 0; i < 2; i++) this.damla(g, [p[0] + (r() - .5) * 2.2, p[1] + (r() - .5) * 2.2]); this.iz.push([p[0], p[1], z]); }
        if (this.d > 1) { const R = Math.min(4.2, 1 + t * .5); for (let i = 0; i < 2; i++) if (r() < dt * 34) { const a = r() * 6.283, d = Math.sqrt(r()) * R * (.75 + .3 * Math.sin(a * 3 + 1)); this.damla(g, [p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d], .3 + r() * .3); } }
        if (hiz > 2 && up < .6 && r() < dt * 70) { const s = T.sph[(r() * T.sph.length) | 0], x = T.at(s); if (x[2] - groundH(x[0], x[1]) < .9) g.sac([x[0], x[1], groundH(x[0], x[1])], V.mul(T.v, .7), KIVILCIM, 2, 2.4, 1); if (r() < .3) g.puff([x[0], x[1], groundH(x[0], x[1]) + .2], 1, KAR, .5, .6, .45, 1); }
      }
      if (this.d === 1 && g.auto) { // yan yatan tank cebe kadar sürünür: kalan yola göre yavaşlar, boyuna dönüşü söner
        const [x, y] = XY(18.5, 0), kal = Math.max(.6, Math.hypot(x - T.p[0], y - T.p[1])), a = clamp(hiz * hiz / 2 / kal, 2, 11), k = Math.max(0, 1 - a * dt / Math.max(.01, hiz)); T.v[0] *= k; T.v[1] *= k; T.w[2] += (hiz > 5 ? .45 - T.w[2] : -T.w[2]) * dt * 2;
      }
      if (this.d >= 1 && this.d < 4 && g.auto) { const e = T.dir([1, 0, 0]), w = V.dot(T.w, e), h = clamp((up - .04) * -4, -2, 2); if (Math.abs(up) > .1 || Math.abs(w) > .1) T.w = V.add(T.w, V.mul(e, (h - w) * Math.min(1, dt * 14))); } // oval tank yuvarlanıp doğrulmaz
      if (this.d === 1 && (this.sis = hiz < .5 ? this.sis + dt : 0) > .5) this.gec(g, 2);
      if (this.d >= 2 && !this.sofor && t > 1) { const [u, v] = UV(...T.at([3.4, -1.9, 0])); this.sofor = g.kisiEkle(u, v, { ust: rgb(224, 170, 60), alt: rgb(52, 58, 84), kasket: 1 }, { P: [[8, -4], [0, -3.4], [-7, -4.4]], h: 2, hizli: 6, rol: 1 }); }
      const D = this.direk.find(b => b.yik); if (D && this.d < 3 && this.d > 0 && (this.ark -= dt) < 0) { this.ark = .35 + r() * .9; D.ark = .35; } // kopan direğin dibinde kısa devre
      if (this.d === 2 && t > 6) { // tutuşma: kıvılcıma en yakın iz noktasından
        const K = D ? D.home : this.iz[0]; let k = 0, m = 1e9; this.iz.forEach((p, i) => { const l = Math.hypot(p[0] - K[0], p[1] - K[1]); if (l < m) { m = l; k = i; } }); this.on = k; this.bas = k; this.gec(g, 3); (g.etki = g.etki || []).push(this.yan = new Yangin(g)); this.yan.bekle = 1; g.burst(this.iz[k], [0, 0, 0], 14, KIVILCIM, 4, .6, 1); if (D) D.ark = 1.2;
      }
      if (this.d === 3) { // alev izi izler
        const a = this.on, b = Math.min(this.iz.length - 1, a + dt * (3.4 + t * 1.5) / .5); for (let i = Math.ceil(a); i <= b; i++) if (i > a || i === this.bas) { const p = this.iz[i], j = [(r() - .5) * .5, (r() - .5) * .5]; this.yan.yak([p[0] + j[0], p[1] + j[1]], .42 + r() * .3, 9 + r() * 4, 0, { yog: .5, isik: i % 5 === 0 ? 1 : 0 }); } this.on = b + 1e-6;
        const son = b >= this.iz.length - 1; if (son) { if (!this.son1) { this.son1 = g.t; const p = this.iz[this.iz.length - 1]; for (let i = 0; i < 5; i++) this.yan.yak([p[0] + (r() - .5) * 5, p[1] + (r() - .5) * 5], .8 + r() * .5, 8, i ? 0 : .5, { isik: i < 2 ? 1 : 0 }); } if (g.t - this.son1 > 1.5) { this.son1 = 0; this.patlat(g); } }
      }
      if (this.d === 4 && t > 2.6) for (const b of [this.A, this.B]) if (b && !b.indi && Math.abs(b.vehicle.speed) < .3) { b.indi = 1; for (const p of g.yasam.indir(b, 2)) { const e = g.yasam.olay.find(e => e.tur === 'patlama') || { p: this.T.p, guc: 7, on: 5, tur: 'patlama', yer: [], b: null }; p.ak.ev = e; p.ak.on = 5; if (e.kim) e.kim.add(p); g.yasam.gir(p, 'cok', .4 + g.yasam.r() * .5, 'bak'); } } // duran arabalardakiler iner, bakar
      this.insanlar(g, dt, t); if (this.d === 4) this.sonra(g, dt, t);
    },
    damla(g, p, w = .2 + g.rnd() * .3) { const k = g.rnd(); g.track([p[0] - w, p[1]], [p[0] + w, p[1]], w * .8, k < .05 ? [.30, .22, .40, .5] : k < .1 ? [.16, .34, .38, .5] : [.035, .04, .06, .7]); },
    patlat(g) {
      const T = this.T, p = T.p.slice(); this.gec(g, 4); this.yan.bekle = 0; for (const h of this.yan.havuz) h.sure = Math.min(h.sure, h.t + .5 + g.rnd() * 3); const e = this.e = g.patla([p[0], p[1], p[2] + .3], 2.5); paramparca(g, T, 6); e.yak(p, 2.5, 60, 1, { govde: T, l: [-.8, 0, .7] }); e.yak(p, 1.3, 40, .3, { govde: T, l: [-3, 0, .8] }); e.yak(p, .9, 30, 0, { govde: T, l: [2.8, 0, .6] });
      for (let i = 0; i < 9; i++) { const a = i * .7 + g.rnd() * .5, d = 3.4 + g.rnd() * 4.6; e.yak([p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d], .5 + g.rnd() * .7, 10 + g.rnd() * 14, 0, { isik: i % 3 === 0 ? 1 : 0 }); }
      const E = this.ev; for (let i = 0; i < 16; i++) g.parts.push({ p: [E.x0 + g.rnd() * 7, E.y0 - .2, groundH(E.x0, E.y0) + 1.4 + g.rnd() * .6], v: [g.rnd() - .5, -1.5 - g.rnd() * 2, g.rnd()], c: rgb(206, 220, 226), l: 6 + g.rnd() * 5, s: .15, d: .3 }); // camlar iner
      for (const b of [this.A, this.B]) if (b) b.sinyal = 3;
    },
    insanlar(g, dt, t) {
      const S = this.sofor, d = this.d, bak = p => p.h = Math.atan2(this.T.p[1] - p.y, this.T.p[0] - p.x), cok = d === 4 && t > .25 && t < 2.6;
      if (S) { S.o.otur = cok ? 1 : 0; if (cok) bak(S); else { const n = S.P[S.k = S.k || 0]; if (n) { S.o.kol = .75 + .25 * Math.sin(g.t * 9); const [x, y] = XY(n[0], n[1]); if (g.yuru(S, x, y, 3.6, dt)) S.k++; } else { S.o.kol = 0; bak(S); } } }
      this.kahve.forEach((p, i) => { if (d < 1) return; if (cok) { p.o.otur = 1; p.o.kol = .9; bak(p); return; } p.o.otur = 0; if (d > 2) { const [u, v] = [[-15.5, -3.6], [-13.4, -5], [-11, .9]][i], [x, y] = XY(u, v); if (d === 3 || t > 3) { if (g.yuru(p, x, y, d === 3 ? 2.6 : 1.2, dt)) { bak(p); p.o.kol = i === 1 && d === 4 ? .9 : 0; } } else bak(p); } else bak(p); });
    },
    // İtfaiye: tepe lambaları vadiyi mavi kırmızı tarar, su yayı alevi söndürür, kara duman beyaz buhara döner
    sonra(g, dt, t) {
      const T = this.T, r = g.rnd; if (!g.auto && g.player === T && t > 5) { g.auto = true; g.devral(); }
      if (!this.it && t > 7) { this.it = g.araba('itfaiye', ARZ.s1, -1, 11, { hiz: 12, serit: -1.7 }); this.it.ai.dur = 116; this.it.ai.yan = 2.2; this.dud = 0; }
      const F = this.it; if (!F) return; // sireni ses motoru çalar
      if (!this.er && Math.abs(F.vehicle.speed) < .4 && t > 9) { this.er = [-1, 1].map((s, i) => { const [u, v] = UV(...F.at([2.6, s * 1.9, 0])); return g.kisiEkle(u, v, { ust: rgb(196, 150, 44), alt: rgb(48, 50, 60), bas: rgb(206, 46, 40) }, { i, rol: 1 }); }); this.er.t = g.t; }
      if (this.er) { let hazir = 0; const q = V.norm([F.p[0] - T.p[0], F.p[1] - T.p[1], 0]); for (const p of this.er) { const x = T.p[0] + q[0] * 10.5 - q[1] * (p.i * 2.4 - 1.2), y = T.p[1] + q[1] * 10.5 + q[0] * (p.i * 2.4 - 1.2); if (g.yuru(p, x, y, 2.8, dt)) { hazir++; p.h = Math.atan2(T.p[1] - p.y, T.p[0] - p.x); p.o.kol = .45; } }
        if (hazir) { this.islak += dt; for (const p of this.er) for (let n = dt * 46; n > r(); n--) { const z0 = groundH(p.x, p.y) + 1.3, dx = T.p[0] - p.x + (r() - .5) * 3, dy = T.p[1] - p.y + (r() - .5) * 3, T0 = 1.05; g.parts.push({ p: [p.x, p.y, z0], v: [dx / T0, dy / T0, (T.p[2] + .4 - z0) / T0 + 4.9 * T0], c: [rgb(188, 208, 220), rgb(150, 176, 194), rgb(222, 234, 240)][r() * 3 | 0], l: T0 * (.9 + r() * .15), s: r() < .3 ? .25 : .15, d: 0 }); }
          if (this.islak > 1) { if (r() < dt * 9) g.puff([T.p[0] + (r() - .5) * 4, T.p[1] + (r() - .5) * 4, T.p[2] + .5], 1, rgb(196, 200, 206), .9, 2.6, .6, 2.6); for (const h of this.e.havuz) { h.sure -= dt * 3.2; if (h.s > 1.2) h.s -= dt * .12; } } } }
    },
    folk(g, m, soft, L) {
      const T = this.T, F = this.it; if (F && F.lights) { const f = Math.sin(g.t * 11), lz = Math.max(.35, g.env.lamp); for (const s of [-1, 1]) { const on = s * f > 0, p = F.at([2.6, s * .7, 1.85]), C = s < 0 ? [1.5, .16, .12] : [.2, .5, 1.9]; m.id = 0; m.at(p[0], p[1], p[2] - .12, 0, q => q.box(-.22, -.22, 0, .22, .22, .24, s < 0 ? rgb(236, 48, 40) : rgb(60, 120, 250), { emis: on ? 1 : .1, mat: MAT.GOLGESIZ })); if (on) { L.push({ p: [p[0], p[1], p[2] + .5], c: V.mul(C, .8 * lz), r: 15, near: 1 }); soft.push(p[0], p[1], p[2] + .1, C[0] * .5, C[1] * .5, C[2] * .5, .8, 13, 2, 0); } } }
      if (this.er && this.er.length) for (const p of this.er) { m.id = 0; const a = [p.x, p.y, groundH(p.x, p.y) + .06], b = F.at([-1, p.i ? 1.3 : -1.3, -.6]); let e = a; for (let i = 1; i <= 14; i++) { const k = i / 14, q = [lerp(a[0], b[0], k) + Math.sin(k * 9 + p.i) * .5 * (1 - k), lerp(a[1], b[1], k) + Math.cos(k * 7 + p.i) * .5 * (1 - k), 0]; q[2] = Math.max(groundH(q[0], q[1]) + .08, k > .9 ? b[2] * (k - .9) * 10 : -99); m.beam(e, q, .08, .08, rgb(206, 190, 150)); e = q; } }
    },
    devral(g) { if (this.T === g.player && this.T.ai) this.T.ai = null; }
  };
}
