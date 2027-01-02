// Ortaçağ değirmen evi ve çevredeki her şey
const CO = { plaster: 0xe9d6b0, wood: 0x5b3b2b, wood2: 0x7a5138, plank: 0x9a6d45, light: 0xb98a58, stone: 0x958d86, stone2: 0x7c7678, stone3: 0xaaa095, roof: 0xa9472f, roof2: 0xbf5f38, roof3: 0x8c3a30, iron: 0x3d3d48, cloth: 0xe8e0cf, straw: 0xdcb45a, rope: 0xb29468, glass: 0xffc766, moss: 0x6f8243 };
const LINE = [[-12.1, 2.7], [-9.2, .3]];
const nav = { N: HALF * 4, blk: new Uint8Array((HALF * 4) ** 2), no(x, z) { return clamp(Math.floor((z + HALF) * 2), 0, this.N - 1) * this.N + clamp(Math.floor((x + HALF) * 2), 0, this.N - 1); }, acik(x, z) { return !this.blk[this.no(x, z)]; }, block(x0, x1, z0, z1, v = 1) { for (let j = Math.floor((z0 + HALF) * 2 + .3); j <= Math.floor((z1 + HALF) * 2 - .3); j++) for (let i = Math.floor((x0 + HALF) * 2 + .3); i <= Math.floor((x1 + HALF) * 2 - .3); i++) if (i >= 0 && j >= 0 && i < this.N && j < this.N) this.blk[j * this.N + i] = v; } };
const solidBox = (x0, y0, z0, x1, y1, z1, n = true) => { phys.boxes.push([x0, y0, z0, x1, y1, z1]); if (n) nav.block(x0, x1, z0, z1); };
const house = { cut: 0, cutT: 0, walls: {} };

function stoneRow(G, a, b, y0, y1, th, axis, c) { // düzensiz taş örgü
  let y = y0; while (y < y1 - .05) { const h = Math.min(rr(.22, .34), y1 - y); let u = a; while (u < b - .02) { const w = Math.min(rr(.3, .65), b - u); const col = pick([CO.stone, CO.stone2, CO.stone3, CO.stone]); const o = rr(-.03, .04); axis === 'x' ? G.box(u + w / 2, y + h / 2, c + o, w - .03, h - .03, th, col, { jit: .1 }) : G.box(c + o, y + h / 2, u + w / 2, th, h - .03, w - .03, col, { jit: .1 }); u += w; } y += h; }
}
function wall(G, axis, c, a, b, y0, y1, ops, out) { // ahşap karkas + sıva; ops: [u0,u1,v0,v1,tür]
  const bx = (u0, u1, v0, v1, d, col, th = .2, o) => axis === 'x' ? G.box((u0 + u1) / 2, (v0 + v1) / 2, c + d * out, u1 - u0, v1 - v0, th, col, o) : G.box(c + d * out, (v0 + v1) / 2, (u0 + u1) / 2, th, v1 - v0, u1 - u0, col, o);
  const cuts = [a, ...ops.flatMap(o => [o[0], o[1]]), b].sort((p, q) => p - q);
  for (let i = 0; i < cuts.length - 1; i++) { const m = (cuts[i] + cuts[i + 1]) / 2, o = ops.find(o => m > o[0] && m < o[1]); if (!o) bx(cuts[i], cuts[i + 1], y0, y1, 0, CO.plaster, .2, { jit: .03 }); else { if (o[2] > y0) bx(o[0], o[1], y0, o[2], 0, CO.plaster, .2, { jit: .03 }); if (o[3] < y1) bx(o[0], o[1], o[3], y1, 0, CO.plaster, .2, { jit: .03 }); } }
  const w = .2; bx(a - .05, b + .05, y0, y0 + w, .04, CO.wood, .26); bx(a - .05, b + .05, y1 - w, y1, .04, CO.wood, .26);
  const posts = [a + .1, b - .1, ...ops.flatMap(o => [o[0] - .08, o[1] + .08])].sort((p, q) => p - q); for (const p of posts) bx(p - .1, p + .1, y0, y1, .045, CO.wood, .26, { rz: rr(-.01, .01) });
  for (let i = 0; i < posts.length - 1; i++) { const s = posts[i + 1] - posts[i], m = (posts[i] + posts[i + 1]) / 2; if (ops.some(o => m > o[0] && m < o[1]) || s < .7) continue; const lo = [posts[i] + .1, y0 + .2], hi = [posts[i + 1] - .1, y1 - .2], f = i % 2, P = (u, v) => axis === 'x' ? [u, v, c + .05 * out] : [c + .05 * out, v, u]; G.beam(P(f ? lo[0] : hi[0], lo[1]), P(f ? hi[0] : lo[0], hi[1]), .13, CO.wood, { d: .2 }); if (s > 1.6) bx(posts[i], posts[i + 1], (y0 + y1) / 2 - .07, (y0 + y1) / 2 + .07, .045, CO.wood, .22); }
  for (const o of ops) if (o[4] === 'win') {
    bx(o[0], o[1], o[2], o[3], -.02, CO.glass, .06, { emi: .5, jit: 0 }); bx((o[0] + o[1]) / 2 - .035, (o[0] + o[1]) / 2 + .035, o[2], o[3], .04, CO.wood, .08); bx(o[0], o[1], (o[2] + o[3]) / 2 - .035, (o[2] + o[3]) / 2 + .035, .04, CO.wood, .08); bx(o[0] - .12, o[1] + .12, o[2] - .12, o[2], .12, CO.wood2, .32);
    for (const s of [-1, 1]) { const u = s < 0 ? o[0] - .3 : o[1] + .3; bx(u - .2, u + .2, o[2], o[3], .16, 0x4f7f78, .07, { jit: .1 }); bx(u - .2, u + .2, o[2] + .12, o[2] + .2, .2, 0x3d6661, .05); bx(u - .2, u + .2, o[3] - .2, o[3] - .12, .2, 0x3d6661, .05); }
    if (o[5]) { bx(o[0] - .1, o[1] + .1, o[2] - .36, o[2] - .12, .3, CO.wood2, .28); for (let k = 0; k < 9; k++) { const u = lerp(o[0], o[1], k / 8); axis === 'x' ? G.ball(u, o[2] - .02 + rr(0, .1), c + (.3 + rr(-.08, .08)) * out, .1, pick([0xd9554a, 0xf0d36a, 0xe88aa0, 0x5e8a45, 0x5e8a45]), { d: 0 }) : G.ball(c + (.3 + rr(-.08, .08)) * out, o[2] - .02 + rr(0, .1), u, .1, pick([0xd9554a, 0xf0d36a, 0xe88aa0, 0x5e8a45, 0x5e8a45]), { d: 0 }); } }
  }
}
// kesit görünümü için yükseklik kırpmalı malzeme
const cutMat = () => { const m = mat({ two: true, gd: '', uni: { uCut: { value: 99 } }, fd: 'uniform float uCut;', fb: `if(uPass!=1&&vW.y>uCut) discard; if(!gl_FrontFacing){C.rgb=vec3(.3,.2,.17);N=vec3(0,1,0);} else { float s=vn(vec2(vW.x+vW.z,vW.y)*3.4); if(C.r>.8&&C.a<.1) C.rgb*=s>.68?.92:1.; }` }); return m; };

function buildHouse(scene, std) { house.parca = []; Geo.sakla = true; { const S0 = scene; scene = { add(m) { house.parca.push(m); S0.add(m); } }; } // evin parçaları: ev gidince hepsi birden gider
  const { x0, x1, z0, z1, floor: F, eave: E } = HOUSE, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, W = {};
  const B = new Geo; B.box(mx, F - .1, mz, x1 - x0, .2, z1 - z0, CO.plank);
  for (let i = 0; i < 17; i++) { const x = x0 + .2 + i * .4; B.box(x, F + .01, mz, .37, .05, z1 - z0 - .3, i % 3 ? CO.plank : CO.light, { jit: .1 }); }
  stoneRow(B, x0 - .12, x1 + .12, .1, F, .4, 'x', z1); stoneRow(B, x0 - .12, x1 + .12, .1, F, .4, 'x', z0); stoneRow(B, z0, z1, .1, F, .4, 'z', x0); stoneRow(B, z0, z1, -.3, F, .4, 'z', x1);
  B.box(-4.6, .5, z1 + .55, 1.7, .22, .9, CO.stone3); B.box(-4.6, .67, z1 + .35, 1.4, .2, .55, CO.stone);
  const mk = k => { const G = new Geo; W[k] = G; return G; };
  wall(mk('S'), 'x', z1, x0, x1, F, E, [[-5.15, -4.05, F, F + 2.05, 'door'], [-7.3, -6.3, F + .95, F + 1.9, 'win', 1], [-3.1, -2.1, F + .95, F + 1.9, 'win', 1]], 1);
  wall(mk('N'), 'x', z0, x0, x1, F, E, [[-3.4, -2.4, F + .95, F + 1.9, 'win']], -1);
  wall(mk('E'), 'z', x1, z0, z1, F, E, [[-2.9, -2.1, F + .95, F + 1.9, 'win', 0]], 1);
  wall(mk('W'), 'z', x0, z0, z1, F, E, [[-3.6, -2.7, F + .95, F + 1.9, 'win', 1]], -1);
  // baca kuzey duvarında: ocak içeride
  const H = W.N; stoneRow(H, -7, -5.4, F, F + 1.7, .9, 'x', z0 + .3); H.box(-6.2, F + .55, z0 + .8, .95, 1.05, .3, 0x2a2226); H.box(-6.2, F + 1.75, z0 + .5, 1.9, .16, 1, CO.wood); H.box(-6.2, F + .1, z0 + 1, 1.5, .14, .7, CO.stone2);
  for (let y = F + 1.7; y < 7.9; y += .3) { const s = y < 4 ? 1.1 : .95; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + (Math.round(y * 3) % 2) * .0; H.box(-6.2 + Math.cos(a) * s * .3, y + .15, z0 - .02 + Math.sin(a) * s * .3, s * .56, .28, s * .56, pick([CO.stone, CO.stone2, CO.stone3]), { jit: .1 }); } }
  H.box(-6.2, 8, z0 - .02, 1.25, .18, 1.25, CO.stone2); H.cyl(-6.2, 8.25, z0 - .02, .24, .2, .4, 0xa65a3c, { seg: 7 });
  for (const [k, G] of Object.entries(W)) { const m = new THREE.Mesh(G.build(), cutMat()); scene.add(m); house.walls[k] = m; }
  scene.add(new THREE.Mesh(B.build(), std));
  // kapı (menteşeli)
  const D = new Geo; for (let i = 0; i < 4; i++) D.box(.14 + i * .265, 1, 0, .25, 2, .09, i % 2 ? CO.wood2 : 0x86593b); D.box(.54, .45, .06, 1, .1, .05, CO.iron); D.box(.54, 1.55, .06, 1, .1, .05, CO.iron); D.ball(.95, 1, .1, .06, 0xd9a441);
  house.door = new THREE.Mesh(D.build(), std); house.door.position.set(-5.13, F, z1 + .02); scene.add(house.door);
  // çatı: sırt çizgisi hafif çökük, saçakta kıvrılan eğri; her kiremit ayrı parça
  const Rf = new Geo, hd = (z1 - z0) / 2 + .62, rh = 3.75, RX0 = x0 - .6, RX1 = x1 + .6;
  const rp = (u, v, s) => { const sag = .32 * (1 - (2 * u - 1) ** 2) * v + .1 * Math.sin(u * 9) * v * .5; return new V3(lerp(RX0, RX1, u), E - .42 + rh * Math.pow(v, 1.22) - sag, mz + s * hd * (1 - v)); };
  for (const s of [1, -1]) {
    const nr = 15, nc = 25;
    for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) {
      const v = (j + .5) / nr, u = clamp((i + .5 + (j % 2) * .5 - .25) / nc), a = rp(u, Math.max(0, v - .04), s), b = rp(u, Math.min(1, v + .04), s), d = b.clone().sub(a).normalize(), X = new V3(1, 0, 0), n = new V3().crossVectors(X, d).multiplyScalar(s > 0 ? -1 : 1).normalize(); if (n.y < 0) n.negate();
      const p = rp(u, v, s).addScaledVector(n, .07 + rr(0, .035)); const tilt = d.clone().addScaledVector(n, -.13).normalize(); const nn = new V3().crossVectors(X, tilt); if (nn.y < 0) nn.negate();
      const q = new Quat().setFromRotationMatrix(new M4().makeBasis(new V3().crossVectors(tilt, nn).normalize(), tilt, nn)); q.multiply(_q.setFromEuler(_e.set(0, 0, rr(-.05, .05))));
      const mossy = noise2(u * 6 + s * 3, v * 5) + (1 - v) * .28 > .86; Rf.box(p.x, p.y, p.z, .33, .45, .075, mossy ? CO.moss : pick([CO.roof, CO.roof, CO.roof2, CO.roof3]), { q, jit: .1 });
    }
    for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) { const q = (a, b) => rp(a / 12, b / 5, s).toArray(), A = q(i, j), Bb = q(i + 1, j), C = q(i + 1, j + 1), Dd = q(i, j + 1); s > 0 ? Rf.quad(A, Bb, C, Dd, 0x6b3a2c) : Rf.quad(Bb, A, Dd, C, 0x6b3a2c); s > 0 ? Rf.quad(Dd, C, Bb, A, CO.wood) : Rf.quad(C, Dd, A, Bb, CO.wood); }
  }
  for (let i = 0; i < 20; i++) { const p = rp((i + .5) / 20, 1, 1); Rf.cyl(p.x, p.y + .06, p.z, .17, .17, .42, i % 3 ? CO.roof3 : CO.roof2, { rz: Math.PI / 2, seg: 7 }); }
  for (const [x, o] of [[x0 + .02, -1], [x1 - .02, 1]]) { // üçgen alınlıklar
    const u = (x - RX0) / (RX1 - RX0); for (let k = 0; k < 10; k++) { const a = -1 + k / 5, b = a + .2, ya = rp(u, 1 - Math.abs(a) * .81, 1).y - .06, yb = rp(u, 1 - Math.abs(b) * .81, 1).y - .06, zz = t => mz + t * (z1 - z0) / 2, c = CO.plaster; const q = [[x, E - .05, zz(a)], [x, E - .05, zz(b)], [x, yb, zz(b)], [x, ya, zz(a)]]; o > 0 ? Rf.quad(q[1], q[0], q[3], q[2], c, { jit: .02 }) : Rf.quad(...q, c, { jit: .02 }); }
    const X = x + o * .06, top = rp(u, 1, 1).y; Rf.beam([X, E, mz], [X, top - .1, mz], .18, CO.wood); Rf.beam([X, E + 1.25, mz - 1.6], [X, E + 1.25, mz + 1.6], .16, CO.wood); Rf.beam([X, E, mz - 1.5], [X, E + 1.2, mz - .1], .13, CO.wood); Rf.beam([X, E, mz + 1.5], [X, E + 1.2, mz + .1], .13, CO.wood); Rf.box(X, E, mz, .22, .2, z1 - z0 + .2, CO.wood);
    for (const s of [1, -1]) for (let k = 0; k < 6; k++) { const xx = o > 0 ? 1 : 0, a = rp(xx, k / 6, s), b = rp(xx, (k + 1) / 6, s); Rf.beam([a.x + o * .03, a.y - .02, a.z], [b.x + o * .03, b.y - .02, b.z], .1, CO.wood2, { d: .26 }); }
    if (o > 0) { Rf.box(X + .02, E + .68, mz + .62, .06, .6, .52, CO.glass, { emi: .5, jit: 0 }); Rf.box(X + .05, E + .68, mz + .62, .06, .62, .07, CO.wood); }
  }
  // çatı penceresi
  const dx = -4.6, dz = z1 - .35; Rf.box(dx, E + 1, dz, 1.25, 1.35, 1.5, CO.plaster, { jit: .02 }); Rf.box(dx, E + 1, dz + .76, .62, .7, .05, CO.glass, { emi: .5, jit: 0 }); Rf.box(dx, E + 1, dz + .79, .06, .7, .05, CO.wood); Rf.box(dx, E + 1, dz + .79, .62, .06, .05, CO.wood); for (const s of [-1, 1]) { Rf.box(dx + s * .58, E + 1, dz + .74, .14, 1.35, .12, CO.wood); Rf.box(dx + s * .38, E + 1, dz + .79, .12, .74, .07, CO.wood); }
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) Rf.box(dx + s * (.92 - j * .24), E + 1.42 + j * .27, dz + .92 - i * .33, .36, .08, .31, pick([CO.roof, CO.roof2, CO.roof3]), { rz: -s * .84, jit: .1 }); Rf.box(dx, E + 2.38, dz + .1, .2, .14, 2, CO.roof3);
  Rf.tri([dx - .62, E + 1.65, dz + .75], [dx + .62, E + 1.65, dz + .75], [dx, E + 2.32, dz + .75], CO.plaster);
  house.roof = new THREE.Group; house.roof.add(new THREE.Mesh(Rf.build(), std)); scene.add(house.roof);
  { const Sk = new Geo, y0 = E - .4; for (const s of [1, -1]) for (let i = 0; i < 46; i++) { const a = hash2(i, s + 3), l = .16 + a * a * .62, x = lerp(RX0 + .1, RX1 - .1, (i + hash2(s, i) * .8) / 46); Sk.cyl(x, y0 - l / 2, mz + s * (hd - .03), .004, .032 + a * .035, l, 0xffffff, { seg: 5, jit: 0 }); } const m = new THREE.Mesh(Sk.build(), mat({ kar: '', gd: 'if(uSarkit<.06) discard;', vb: `p.y=${y0.toFixed(3)}+(p.y-${y0.toFixed(3)})*uSarkit; wp=modelMatrix*vec4(p,1.);`, fb: `if(uSarkit<.06) discard; C=vec4(mix(${boyaGL('buz')},${boyaGL('buz2')},step(.5,vn(vW.xz*9.+vW.y*5.))),0.); edge=.35;` })); house.roof.add(m); }
  // içerisi
  const I = new Geo, f = F + .03;
  I.box(-4.3, f + .02, -4.4, 2.6, .03, 1.9, 0x9c3f3c); I.box(-4.3, f + .03, -4.4, 2.3, .03, 1.6, 0xd6a75c); I.box(-4.3, f + .04, -4.4, 1.9, .03, 1.2, 0x8c3a44);
  I.box(-4.3, f + .8, -4.4, 1.7, .1, .95, CO.light); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) I.box(-4.3 + a * .7, f + .4, -4.4 + b * .35, .1, .78, .1, CO.wood2);
  I.cyl(-4.6, f + .92, -4.4, .1, .13, .14, 0xc27a45); I.cyl(-3.9, f + .9, -4.2, .12, .12, .08, 0xe5c58c); I.cyl(-4.1, f + .97, -4.65, .035, .035, .22, 0xf3ead2); I.ball(-4.1, f + 1.12, -4.65, .05, 0xffc04a, { emi: 1, d: 0 });
  for (const [a, b] of [[-5.5, -4.4], [-3.1, -4.4], [-4.3, -3.5]]) { I.cyl(a, f + .4, b, .24, .24, .08, CO.light); I.cyl(a, f + .2, b, .08, .12, .38, CO.wood2); }
  const bed = (x, z, c) => { I.box(x, f + .24, z, 1, .3, 2, CO.wood2); I.box(x, f + .45, z, .9, .16, 1.9, 0xeadfca); I.box(x, f + .5, z + .35, .96, .16, 1.25, c); I.box(x, f + .56, z - .75, .6, .14, .34, 0xfaf3e2); I.box(x, f + .55, z - 1.02, 1.04, 1, .1, CO.wood); }; bed(-1.95, -5.75, 0x4d7a86); bed(-3.25, -5.75, 0xb65a48); bed(-7.4, -2.9, 0xc99a4a);
  for (let k = 0; k < 3; k++) { I.box(-7.78, f + 1 + k * .5, -5, .3, .06, 1.5, CO.wood2); for (let i = 0; i < 5; i++) I.cyl(-7.75, f + 1.14 + k * .5, -5.6 + i * .3, .09, .07, rr(.12, .24), pick([0xb0563c, 0x5a8a88, 0xd8b26a, 0x8b6b4a])); }
  I.cyl(-6.2, f + .22, z0 + 1.0, .3, .36, .12, 0x2f2a2c); I.cyl(-6.2, f + .62, z0 + 1.02, .26, .3, .34, CO.iron, { seg: 9 });
  I.cyl(-2.1, f + .35, -2.75, .72, .72, .5, CO.stone, { seg: 14 }); I.cyl(-2.1, f + .02, -2.75, .8, .8, .3, CO.wood2, { seg: 12 });
  for (let i = 0; i < 4; i++) I.ball(-3.2 + i * .28, f + .22, -2.05 + (i % 2) * .16, .24, 0xd9c39a, { sy: 1.15 });
  house.ic = [new THREE.Mesh(I.build(), std)]; scene.add(house.ic[0]);
  const ms = new Geo; ms.cyl(0, 0, 0, .66, .66, .2, CO.stone3, { seg: 14 }); ms.box(.35, .16, 0, .5, .12, .12, CO.wood); ms.cyl(0, .5, 0, .07, .07, 1, CO.wood); for (let i = 0; i < 10; i++) ms.box(Math.cos(i * .628) * .42, .9, Math.sin(i * .628) * .42, .1, .16, .1, CO.wood2); ms.cyl(0, .95, 0, .4, .4, .08, CO.wood2, { seg: 10 });
  house.stone = new THREE.Mesh(ms.build(), std); house.stone.position.set(-2.1, f + .72, -2.75); scene.add(house.stone); house.ic.push(house.stone);
  const fl = new Geo; for (let i = 0; i < 4; i++) fl.beam([-.3 + i * .18, 0, -.1], [-.2 + i * .16, .06, .2], .11, 0x4a3024, { round: 1, seg: 5 }); fl.ball(0, .08, 0, .17, 0xff7a2e, { emi: 1, d: 0 }); const hf = new THREE.Mesh(fl.build(), std); hf.position.set(-6.2, f + .22, z0 + 1); scene.add(hf); house.ic.push(hf);
  // çarpışma ve yol engelleri
  const T = .16; solidBox(x0 - T, 0, z0 - T, x1 + T, E, z0 + T); solidBox(x0 - T, 0, z0, x0 + T, E, z1); solidBox(x1 - T, 0, z0, x1 + T, E, z1); solidBox(x0, 0, z1 - T, -5.15, E, z1 + T); solidBox(-4.05, 0, z1 - T, x1, E, z1 + T); solidBox(-5.15, F + 2.05, z1 - T, -4.05, E, z1 + T, false); phys.boxes.push([x0, 0, z0, x1, F, z1]);
  phys.boxes.push([-5.45, 0, z1, -3.75, .61, z1 + 1]); nav.block(-7, -5.4, z0, z0 + 1.2); nav.block(-5.1, -3.5, -4.9, -3.9); nav.block(-3.8, -1.2, -7, -4.7); nav.block(-8, -6.9, -4, -1.8); nav.block(-2.9, -1.3, -3.5, -1.8); nav.block(-5, -4.2, -3.2, 0, 0); Geo.sakla = false;
}
// ilk ev de badana olur: sıva, kiremit ve kapı yeni rengini alır
function evBoya(b) { const im = [b.s, b.r].join(); if (house.renk === im || b.s === undefined) return; house.renk = im; const R = DAMR[b.r % 9], C = new Map([[CO.plaster, BADANA[b.s % 12]], [CO.roof, R[0]], [CO.roof2, R[1]], [CO.roof3, R[2]]]); for (const o of house.parca) o.traverse(m => { const u = m.geometry?.userData; if (!u?.H || !u.H.some(h => C.has(h))) return; boya.sur(m.geometry.attributes.aCol, u.H.map(h => C.get(h) ?? h), u.J); m.geometry.attributes.aCol.needsUpdate = true; }); }

// Su çarkı: sudan aldığı tork ile döner, kanatları suyu iter
const wheel = {
  x: .42, y: 1.88, z: -4.1, r: 1.6, a: 0, w: .4, build(scene, std) {
    house.carkP = []; { const S0 = scene; scene = { add(m) { house.carkP.push(m); S0.add(m); } }; } const G = new Geo, r = this.r; for (const s of [-.42, .42]) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, b = (i + 1) / 16 * 6.2832; G.beam([s, Math.sin(a) * r * .93, Math.cos(a) * r * .93], [s, Math.sin(b) * r * .93, Math.cos(b) * r * .93], .13, i % 2 ? CO.wood2 : CO.plank, { d: .2 }); if (i % 2 === 0) G.beam([s, 0, 0], [s, Math.sin(a) * r * .9, Math.cos(a) * r * .9], .1, CO.wood2); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; G.box(0, Math.sin(a) * r * .9, Math.cos(a) * r * .9, 1, .44, .07, i % 2 ? CO.light : CO.plank, { rx: -a + Math.PI / 2, jit: .1 }); }
    G.cyl(-.6, 0, 0, .15, .15, 2.6, CO.wood, { rz: Math.PI / 2 }); G.cyl(0, 0, 0, .28, .28, 1.05, CO.iron, { rz: Math.PI / 2 });
    this.mesh = new THREE.Mesh(G.build(), std); this.mesh.position.set(this.x, this.y, this.z); scene.add(this.mesh);
    const S = new Geo; for (const s of [-1, 1]) S.beam([1.32, landH(1.5, this.z + s * .7) - .2, this.z + s * .75], [1.22, this.y - .1, this.z + s * .08], .16, CO.wood); S.box(1.24, this.y - .14, this.z, .26, .2, .5, CO.wood2); scene.add(new THREE.Mesh(S.build(), std)); nav.block(-.6, 1.6, this.z - 1.6, this.z + 1.6);
  },
  step(dt) {
    if (!imar.asil('ev')) { this.w = 0; return; } let tq = 0; for (let i = 0; i < 12; i++) { const a = this.a + i / 12 * 6.2832, y = this.y + Math.sin(a) * this.r * .92, z = this.z + Math.cos(a) * this.r * .92, q = water.sample(this.x, z), s = clamp((q.y - y + .2) / .4) * (q.d > .03 ? 1 : 0); if (!s) continue; const pv = -Math.sin(a) * this.w * this.r, lev = -Math.sin(a), rel = q.vz * 1.6 - pv; tq += rel * Math.abs(rel) * s * lev * 2.6; const k = clamp(rel * s * .0006, -.004, .004); for (const o of [-.4, 0, .4]) water.push(this.x + o, z, 0, -k); if (s > .4 && Math.random() < Math.abs(this.w) * .03) { fx.spawn(1, this.x + rr2(.4), q.y + .05, z, rr2(.4), .8 + Math.random(), -.4 - Math.random() * .8, .5, .06); } if (y > this.y - .4 && Math.cos(a) < 0 && Math.random() < Math.abs(this.w) * .035) fx.spawn(1, this.x + rr2(.45), y, z, 0, -.3, 0, .8, .05); }
    this.w += (tq * .5 - this.w * .16 - Math.sign(this.w) * Math.min(Math.abs(this.w), .02)) * dt; this.a += this.w * dt; this.mesh.rotation.x = -this.a; house.stone.rotation.y -= this.w * dt * 1.7; if (iklim.buz > .4) this.w *= Math.exp(-dt * (iklim.buz - .4) * 5); if (U.uEvVar.value < .5) this.w *= Math.exp(-dt * 3); // evi çöken çark paslanır, dönmez
    if (house.stone && Math.abs(this.w) > .15 && Math.random() < .05 && house.cut > .5) fx.spawn(2, -2.1 + rr2(.7), 1.55, -2.75 + rr2(.7), rr2(.2), .3, rr2(.2), 1.2, .07, 0xf2e6cc);
  }
};
const rr2 = a => (Math.random() * 2 - 1) * a;

function buildProps(scene, std) {
  const G = new Geo, h = landH;
  // kaynak kayalıkları ve kapak
  for (const [x, z, r, y] of [[.2, -12.4, 1, 2.2], [2.9, -12.5, 1.1, 2.3], [.4, -11.3, .6, 1.6], [2.7, -11.2, .7, 1.7], [-.5, -11.8, .7, 1.7], [3.6, -11.6, .6, 1.7], [1.5, -13, .8, 2.9], [.1, -10.2, .45, 1], [2.1, -9.9, .5, 1], [-.9, -8.8, .4, .8]]) for (let k = 0; k < 2; k++) G.ball(x + rr(-.3, .3) * k, y - k * .4, z + rr(-.2, .2) * k, r * (1 - k * .25), pick([CO.stone, CO.stone2, 0x86837f]), { d: 0, sy: .8, ry: rr(0, 6), rx: rr(0, 6) });
  for (const x of [-.45, 1.45]) G.box(x, 1, -9, .2, 1.7, .24, CO.wood); G.box(.5, 1.85, -9, 2.3, .18, .28, CO.wood);
  // köprü
  const by = x => .78 + .42 * (1 - ((x - .8) / 1.75) ** 2); house.by = by;
  for (let i = 0; i < 13; i++) { const x = -.85 + i * .275, y = by(x); G.box(x, y, .7, .25, .1, 1.5, i % 2 ? CO.plank : CO.light, { jit: .1, rz: -(x - .8) * .27 }); }
  for (const s of [-.72, .72]) { for (const x of [-.8, .8, 2.4]) G.box(x, by(x) + .35, .7 + s, .13, .95, .13, CO.wood); for (let i = 0; i < 6; i++) { const a = -.8 + i * .533, b = a + .533; G.beam([a, by(a) + .72, .7 + s], [b, by(b) + .72, .7 + s], .1, CO.wood2); G.beam([a, by(a) - .1, .7 + s], [b, by(b) - .1, .7 + s], .16, CO.wood); } }
  for (let i = 0; i < 12; i++) { const x = -.95 + i * .29; phys.boxes.push([x, by(x) - .3, -.05, x + .3, by(x) + .05, 1.45]); }
  // iskele
  for (let i = 0; i < 11; i++) G.box(-.1 + i * .3, .72, 7.2, .27, .09, 1.35, i % 3 ? CO.plank : CO.light, { jit: .1 }); for (const [x, z] of [[.2, 6.6], [.2, 7.8], [1.6, 6.6], [1.6, 7.8], [2.95, 6.6], [2.95, 7.8]]) G.cyl(x, .05, z, .1, .1, 2 + (x > 2 ? .4 : 0), CO.wood, { seg: 6 }); phys.boxes.push([-.3, .6, 6.5, 3.1, .77, 7.9]);
  // kuyu
  const wx = -6.4, wz = 2.9, wy = h(wx, wz); for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) { const a = (i + j * .5) / 10 * 6.2832; G.box(wx + Math.cos(a) * .62, wy + .15 + j * .27, wz + Math.sin(a) * .62, .24, .25, .4, pick([CO.stone, CO.stone2, CO.stone3]), { ry: -a, jit: .1 }); } G.cyl(wx, wy + .5, wz, .52, .52, .02, 0x1f3d4d, { seg: 10 });
  for (const s of [-1, 1]) G.box(wx + s * .72, wy + 1.1, wz, .13, 2.2, .13, CO.wood); G.cyl(wx, wy + 1.75, wz, .09, .09, 1.6, CO.wood2, { rz: Math.PI / 2 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) G.box(wx - .84 + i * .42, wy + 2.35, wz + s * .38, .4, .07, .95, pick([CO.roof, CO.roof2, CO.roof3]), { rx: s * .72, jit: .1 }); phys.posts.push({ x: wx, z: wz, r: .78, y0: 0, y1: wy + .9 }); nav.block(wx - 1, wx + 1, wz - .9, wz + .9);
  // odun yığını, kütük
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7 - j; i++) { const z = -6.3 + i * .36 + j * .18, y = h(-8.8, z) + .18 + j * .31; G.cyl(-8.75, y, z, .17, .17, 1, 0x6e4a33, { rz: Math.PI / 2, seg: 7 }); G.cyl(-9.26, y, z, .14, .14, .03, 0xd8b07a, { rz: Math.PI / 2, seg: 7 }); } solidBox(-9.3, 0, -6.5, -8.2, 1.7, -3.9);
  G.cyl(-10.1, h(-10.1, -2) + .24, -2, .4, .36, .5, 0x74503a, { seg: 9 }); G.cyl(-10.1, h(-10.1, -2) + .5, -2, .34, .34, .02, 0xd9b27c, { seg: 9 }); phys.posts.push({ x: -10.1, z: -2, r: .4, y0: 0, y1: h(-10.1, -2) + .47 }); phys.boxes.push([-10.4, 0, -2.3, -9.8, h(-10.1, -2) + .5, -1.7]); nav.block(-10.4, -9.8, -2.4, -1.6);
  // çamaşır direkleri
  for (const [x, z] of [[LINE[0][0], LINE[0][1]], [LINE[1][0], LINE[1][1]]]) { const y = h(x, z); G.cyl(x, y + 1.2, z, .09, .07, 2.5, CO.wood2, { seg: 6 }); G.beam([x - .25, y + 2.25, z], [x + .25, y + 2.25, z], .09, CO.wood); phys.posts.push({ x, z, r: .1, y0: 0, y1: y + 2.4 }); }
  // tarla ve bahçe çitleri
  const GA = G, fence = (a, b, G = GA) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 1.1); let pv; for (let i = 0; i <= n; i++) { const x = lerp(a[0], b[0], i / n), z = lerp(a[1], b[1], i / n), y = h(x, z), t = y + rr(.68, .8); G.box(x, y + .36, z, .11, .86, .11, CO.wood2, { rz: rr(-.07, .07), rx: rr(-.07, .07), jit: .1 }); if (pv) for (const d of [.12, .4]) G.beam([pv[0], pv[1] - d, pv[2]], [x, t - d + rr(-.04, .04), z], .07, CO.plank, { jit: .1 }); pv = [x, t, z]; } };
  fence([GARDEN.x0, GARDEN.z0], [-3.5, GARDEN.z0]); fence([-2.2, GARDEN.z0], [GARDEN.x1, GARDEN.z0]); { const C = new Geo; fence([GARDEN.x0, GARDEN.z0], [GARDEN.x0, GARDEN.z1], C); house.cit = new THREE.Mesh(C.build(), std); scene.add(house.cit); } fence([GARDEN.x1, GARDEN.z0], [GARDEN.x1, GARDEN.z1]); fence([GARDEN.x0, GARDEN.z1], [GARDEN.x1, GARDEN.z1]);
  nav.block(GARDEN.x0 - .1, GARDEN.x0 + .2, GARDEN.z0, GARDEN.z1); nav.block(GARDEN.x1 - .2, GARDEN.x1 + .1, GARDEN.z0, GARDEN.z1);
  { const G = new Geo; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const x = -4 + j * 1.2, z = 9 + i * .58, y = h(x, z); if (j === 1) { for (let k = 0; k < 6; k++) { const a = k * 1.05; G.ball(x + Math.cos(a) * .13, y + .12, z + Math.sin(a) * .13, .14, k % 2 ? 0x7fae57 : 0x9ac46a, { d: 0, sy: .8 }); } G.ball(x, y + .18, z, .14, 0xc3dc8f, { d: 0 }); } else if (j === 0) { G.cyl(x, y + .22, z, .03, .16, .4, 0x5f9440, { seg: 5 }); G.cyl(x, y + .03, z, .05, .09, .1, 0xe07b36, { seg: 5 }); } else { G.ball(x, y + .16, z, .2, 0xe08a35, { sy: .75 }); G.cyl(x, y + .34, z, .035, .03, .1, 0x5b7a38); } }
  house.bahce = new THREE.Mesh(G.build(), std); scene.add(house.bahce); }
  // Elif'in kardan adamı
  { const A = new Geo, k = 0xf4f6f8; A.ball(0, .36, 0, .46, k, { d: 1, sy: .9, jit: .02 }); A.ball(0, .98, 0, .33, k, { d: 1, jit: .02 }); A.ball(0, 1.42, 0, .24, k, { d: 1, jit: .02 }); for (const s of [-1, 1]) { A.box(-.21, 1.47, s * .08, .05, .05, .05, 0x2a1c22); A.beam([0, 1.05, s * .3], [-.1, 1.3, s * .78], .045, CO.wood); } A.beam([-.22, 1.4, 0], [-.46, 1.37, 0], .07, 0xe07b36, { w1: .02, round: 1, seg: 5 }); A.cyl(0, 1.2, 0, .26, .27, .09, 0xb8443a, { seg: 9 }); A.cyl(0, 1.62, 0, .3, .29, .04, CO.wood, { seg: 9 }); A.cyl(0, 1.74, 0, .19, .17, .22, CO.wood, { seg: 8 }); kar.adamM = new THREE.Mesh(A.build(), mat({ kar: '' })); kar.adamM.position.set(8.1, h(8.1, 2.9), 2.9); kar.adamM.visible = false; scene.add(kar.adamM); }
  // korkuluk
  { const x = -9.6, z = 9.4, y = h(x, z); G.cyl(x, y + 1, z, .06, .06, 2, CO.wood2); G.beam([x - .7, y + 1.45, z + .1], [x + .7, y + 1.5, z - .1], .08, CO.wood2); G.cyl(x, y + 1.25, z, .3, .22, .75, 0x7c5a7e, { seg: 7 }); G.ball(x, y + 1.88, z, .22, CO.straw, { d: 1 }); G.cyl(x, y + 2.03, z, .4, .38, .04, 0x8a6239, { seg: 8 }); G.cyl(x, y + 2.2, z, .2, .1, .32, 0x8a6239, { seg: 7 }); }
  // kamp ateşi ve kütük oturaklar
  { const { x, z } = FIRE, y = h(x, z); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; G.ball(x + Math.cos(a) * .52, y + .06, z + Math.sin(a) * .52, .16, pick([CO.stone, CO.stone2]), { d: 0 }); } for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; G.beam([x + Math.cos(a) * .36, y + .04, z + Math.sin(a) * .36], [x - Math.cos(a) * .06, y + .42, z - Math.sin(a) * .06], .11, 0x4a3126, { round: 1, seg: 5 }); } nav.block(x - .6, x + .6, z - .6, z + .6); phys.posts.push({ x, z, r: .5, y0: 0, y1: y + .3 }); for (const [a, l] of [[.6, 1.5], [2.7, 1.3], [4.5, 1.5]]) { const cx = x + Math.cos(a) * 1.65, cz = z + Math.sin(a) * 1.65; G.beam([cx - Math.sin(a) * l / 2, h(cx, cz) + .2, cz + Math.cos(a) * l / 2], [cx + Math.sin(a) * l / 2, h(cx, cz) + .2, cz - Math.cos(a) * l / 2], .42, 0x73503a, { round: 1, seg: 8 }); } }
  // el arabası + saman
  { const x = -11.2, z = 5.2, y = h(x, z); G.box(x, y + .55, z, 1.7, .1, 1, CO.plank); for (const s of [-1, 1]) { G.box(x, y + .72, z + s * .5, 1.7, .28, .07, CO.wood2); G.cyl(x + .15, y + .4, z + s * .62, .4, .4, .09, CO.wood, { rx: Math.PI / 2, seg: 12 }); G.cyl(x + .15, y + .4, z + s * .67, .3, .3, .04, CO.light, { rx: Math.PI / 2, seg: 12 }); G.beam([x + .8, y + .55, z + s * .35], [x + 1.9, y + .25, z + s * .3], .08, CO.wood2); } for (let i = 0; i < 9; i++) G.ball(x + rr(-.6, .6), y + .8 + rr(0, .22), z + rr(-.3, .3), rr(.25, .36), CO.straw, { d: 0, jit: .12 }); solidBox(x - .9, 0, z - .6, x + .9, y + 1, z + .6); }
  // arı kovanları, mantar, taş, sunak fener
  for (const [x, z] of [[11.4, 10.4], [12.1, 11.2]]) { const y = h(x, z); G.box(x, y + .25, z, .6, .08, .6, CO.wood2); for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) G.box(x + a * .22, y + .1, z + b * .22, .07, .32, .07, CO.wood); for (let k = 0; k < 4; k++) G.cyl(x, y + .38 + k * .17, z, .33 - k * .05 - (k === 3 ? .06 : 0), .31 - k * .06 - (k === 3 ? .08 : 0), .17, k % 2 ? 0xd3a34d : 0xe2b75f, { seg: 9 }); nav.block(x - .4, x + .4, z - .4, z + .4); }
  for (let i = 0; i < 16; i++) { const a = rr(0, 6.28), r = rr(2.4, 4.2), x = TREE.x + Math.cos(a) * r, z = TREE.z + Math.sin(a) * r, y = h(x, z), s = rr(.6, 1.2); G.cyl(x, y + .07 * s, z, .04 * s, .035 * s, .16 * s, 0xf0e4cd, { seg: 5 }); G.ball(x, y + .16 * s, z, .11 * s, i % 3 ? 0xc94a3c : 0xc98a50, { d: 0, sy: .65 }); }
  for (let i = 0; i < 46; i++) { const x = rr(-12.6, 12.6), z = rr(-12.6, 12.6); if (inR(HOUSE, x, z, .5) || inR(FIELD, x, z, .3) || pathW(x, z) > .5) continue; const y = h(x, z), r = rr(.08, .3); G.ball(x, y + r * .2, z, r, pick([CO.stone, CO.stone2, CO.stone3]), { d: 0, sy: .7, ry: rr(0, 6) }); }
  for (let i = 0; i < 26; i++) { const a = rr(0, 6.28), e = rr(.8, 1), x = POND.x + Math.cos(a) * POND.rx * e, z = POND.z + Math.sin(a) * POND.rz * e; G.ball(x, h(x, z), z, rr(.12, .34), pick([0x7f8583, 0x6d7575, 0x959a92]), { d: 0, sy: .65, ry: rr(0, 6) }); }
  // fener direkleri + tabela kolu
  for (const [x, z] of [[-2.5, 2.1], [3.6, 2.3]]) { const y = h(x, z); G.cyl(x, y + 1.3, z, .08, .06, 2.6, CO.wood, { seg: 6 }); G.beam([x, y + 2.5, z], [x + .5, y + 2.6, z], .07, CO.wood); }
  G.beam([-5.7, 3.35, HOUSE.z1], [-5.7, 3.35, HOUSE.z1 + 1.15], .1, CO.wood); G.beam([-5.7, 2.9, HOUSE.z1 + .1], [-5.7, 3.3, HOUSE.z1 + .6], .07, CO.wood); G.beam([-3.55, 3.2, HOUSE.z1], [-3.55, 3.2, HOUSE.z1 + .7], .08, CO.wood);
  // bank
  G.box(-2.6, 1.02, HOUSE.z1 + .55, 1.5, .08, .4, CO.light); for (const s of [-.6, .6]) G.box(-2.6 + s, .8, HOUSE.z1 + .55, .1, .45, .34, CO.wood2);
  asilar.bol(scene, G, std);
  const g = new Geo; for (let i = 0; i < 5; i++) g.box(-.68 + i * .34, .5, 0, .32, 1, .09, i % 2 ? CO.plank : CO.light); g.box(0, 1.05, 0, .12, .9, .1, CO.wood); wheel.gate = new THREE.Mesh(g.build(), std); wheel.gate.position.set(.5, .9, -9); scene.add(wheel.gate);
  // yol engelleri: su, ağaç, kaya, çalı
  for (let j = 0; j < nav.N; j++) for (let i = 0; i < nav.N; i++) { const x = -HALF + (i + .5) * .5, z = -HALF + (j + .5) * .5, k = j * nav.N + i; if (Math.max(Math.abs(x), Math.abs(z)) > 12.9) { const y = h(x, z); if (water.sample(x, z).d > .04 || Math.max(Math.abs(x), Math.abs(z)) > HALF - .7 || Math.hypot(h(x + .25, z) - h(x - .25, z), h(x, z + .25) - h(x, z - .25)) > .62) nav.blk[k] = 1; continue; } const wl = .32 + Math.max(0, (-z - 1) * .055); if (h(x, z) < wl + .03 || h(x, z) > 1.7 || z < -12.4 && x > -3 && x < 6) nav.blk[k] = 1; if (Math.hypot(x - TREE.x, z - TREE.z) < 1.8) nav.blk[k] = 1; for (const b of BUSH) if (Math.hypot(x - b[0], z - b[1]) < b[2]) nav.blk[k] = 1; if (inR(FIELD, x, z)) nav.blk[k] = nav.blk[k] || 0; }
  nav.block(-1.4, 3, .2, 1.2, 0); nav.block(-.7, 3, 6.7, 7.7, 0); phys.posts.push({ x: TREE.x, z: TREE.z, r: 1.3, y0: 0, y1: 6 });
}
// bir çatının altı mı
const asilIc = (x, z) => U.uEvVar.value > .5 && inR(HOUSE, x, z), icMi = (x, z) => asilIc(x, z) || !!insa.icEv(x, z);
// basılabilir mi: evin duvarı ve eşyası yola kapalıdır, ama içinde durulur
const basilir = (x, z) => { if (!nav.blk[nav.no(x, z)]) return true; const e = insa.icEv(x, z); return !!e && imar.ic(e.b, x, z, -.4); };
// yürünen zemin
function walkY(x, z) {
  if (x > -1 && x < 2.6 && z > -.1 && z < 1.5) return Math.max(house.by(x) + .05, landH(x, z)); if (x > -.4 && x < 3.1 && z > 6.4 && z < 8) return Math.max(.77, landH(x, z));
  const e = insa.icEv(x, z); if (e) return e.F + e.f + .04; if (U.uEvVar.value < .5) return landH(x, z) + kar.at(x, z) * .5;
  if (inR(HOUSE, x, z)) return HOUSE.floor + .04; if (x > -5.5 && x < -3.7 && z > HOUSE.z1 - .1 && z < HOUSE.z1 + 1.1) return z < HOUSE.z1 + .62 ? .77 : .61; return landH(x, z) + kar.at(x, z) * .5;
}
