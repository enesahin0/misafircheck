// Arazi örtüsü, ot/buğday yay alanı ve fiziksel dev ağaç
const PATHS = [
  [[-4.6, -1.4], [-4.4, .6], [-2, 1.1], [-.8, .75]], [[2.3, .7], [4.6, 1.2], [7, .4], [9.4, .6]], [[-4.4, .6], [-3.6, 3.4], [-1.6, 5.6], [-.3, 7.2]], [[-4.4, .6], [-7, .9], [-9.8, -.6]], [[-3.6, 3.4], [-6.2, 5.4], [-7, 6.6]]
];
const FIELD = { x0: -12.3, x1: -6.6, z0: 6.6, z1: 12.3 }, GARDEN = { x0: -4.6, x1: -1, z0: 8.4, z1: 11.8 }, FIRE = { x: 10, z: .9 };
const inR = (r, x, z, p = 0) => x > r.x0 - p && x < r.x1 + p && z > r.z0 - p && z < r.z1 + p;
function pathW(x, z) {
  let d = 9; for (const L of PATHS) for (let i = 0; i < L.length - 1; i++) d = Math.min(d, segDist(x, z, ...L[i], ...L[i + 1])[0]);
  d = Math.min(d, Math.max(0, Math.hypot(x - FIRE.x, z - FIRE.z) - 1.1), Math.max(0, Math.hypot(x + 10, z + 2.2) - .7)); return 1 - sstep(.35, .95, d);
}
const GL_GROUND = `
vec3 grassC(vec2 p){float a=vn(p*.33)*.6+vn(p*.9+4.)*.4,b=vn(p*2.7+11.);float k=kad(a*.92+b*.08,4.);
  vec3 c=mix(${boyaGL('otKoyu')},${boyaGL('otAcik')},smoothstep(.2,.75,k)*.62+.24); c=mix(c,${boyaGL('kizil')},floor(smoothstep(.42,.68,vn(p*.21+41.)*.8+b*.2)*3.+.5)/3.*${boyaGL('ayar1')}.x); return mix(c,${boyaGL('otKuru')},kes(.72,vn(p*.5+20.))*.15);
  float hz=h21(floor(p*9.)),ag=1.-smoothstep(4.,9.8,length(p-vec2(${TREE.x},${TREE.z}))); vec2 yf=fract(p*9.)-.5; float ya=hz*40.; yf=mat2(cos(ya),sin(ya),-sin(ya),cos(ya))*yf; ag=abs(yf.x)*2.6+abs(yf.y)*1.5>.62?-9.:ag; return mix(c,uDok.rgb*(.72+.4*h21(floor(p*9.)+3.)),step(1.-uDok.w*(.1+.72*ag),hz)*.12); }`;

const streamW = (x, z) => { let d = 9; for (const L of [STREAM, OUT]) for (let i = 0; i < L.length - 1; i++) d = Math.min(d, segDist(x, z, L[i][0], L[i][1], L[i + 1][0], L[i + 1][1])[0]); const e = Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz); return Math.max(1 - sstep(1.5, 2.6, d), 1 - sstep(1.1, 1.4, e)); };
const arazi = { M: 4, L: 65, par: [], ince: [], kaba: [], sade(v) { for (const m of this.ince) m.visible = !v; for (const m of this.kaba) m.visible = v; }, // gölge ve yansıma için yarı sık örgü
  // zemin parça parça çizilir: görünmeyen parça atlanır. Yol ve toprak izi sonradan değişebilir
  boya(f) { for (const g of this.par) { const P = g.attributes.position.array, C = g.attributes.aCol; for (let i = 0; i < P.length / 3; i++) { const [a, b] = f(P[i * 3], P[i * 3 + 2]); C.array[i * 4] = a; C.array[i * 4 + 1] = b; } C.needsUpdate = true; } } };
let izW = (x, z) => pathW(x, z); // yerdeki yol izi; insanlar yürüdükçe imar.js değiştirir
const toprakW = (x, z) => inR(FIELD, x, z, .1) || inR(GARDEN, x, z) ? 1 : 0;
function buildLand(scene) {
  const h = (x, z) => landH(clamp(x, -HALF, HALF), clamp(z, -HALF, HALF)), n = HALF * 10 + 1, H = new Float32Array((n + 2) ** 2); for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) H[(j + 1) * (n + 2) + i + 1] = h(-HALF + i * .2, -HALF + j * .2);
  const zemin = new THREE.Group; scene.add(zemin);
  for (let pj = 0; pj < arazi.M; pj++) for (let pi = 0; pi < arazi.M; pi++) {
    const P = [], N = [], C = [], I = [], L = arazi.L, m = L + 1; for (let b = 0; b <= L; b++) for (let a = 0; a <= L; a++) { const i = pi * L + a, j = pj * L + b, x = -HALF + i * .2, z = -HALF + j * .2, q = (j + 1) * (n + 2) + i + 1; P.push(x, H[q], z); const v = _t.set(H[q - 1] - H[q + 1], .4, H[q - n - 2] - H[q + n + 2]).normalize(); N.push(v.x, v.y, v.z); C.push(pathW(x, z), toprakW(x, z), streamW(x, z), 0); }
    for (let j = 0; j < L; j++) for (let i = 0; i < L; i++) { const k = j * m + i; I.push(k, k + m, k + 1, k + 1, k + m, k + m + 1); }
    const g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); arazi.par.push(g);
    const g2 = new THREE.BufferGeometry, K = [...Array((L + 1) / 2)].map((_, i) => i * 2).concat(L), I2 = []; for (const k of ['position', 'normal', 'aCol']) g2.setAttribute(k, g.attributes[k]); for (let j = 0; j < K.length - 1; j++) for (let i = 0; i < K.length - 1; i++) { const a = K[j] * m + K[i], b = K[j] * m + K[i + 1], c = K[j + 1] * m + K[i], d = K[j + 1] * m + K[i + 1]; I2.push(a, c, b, b, c, d); } g2.setIndex(I2); arazi.kaba.push(g2);
  }
  const zm = (mat({
    vb: `vec4 kt=karT(p.xz); wp.y+=kt.r; col.a=kt.r;`, kar: '', fd: GL_GROUND, fb: `vec2 q=vW.xz; float n1=vn(q*4.3),n2=vn(q*1.6+8.); vec3 c=grassC(q);
float pa=kes(.5,vC.r+(n1-.5)*.2); vec3 dirt=mix(${boyaGL('yol1')},${boyaGL('yol2')},kad(n2,3.)); float peb=kes(.8,vn(q*6.+3.))*.2; dirt=mix(dirt,${boyaGL('cakil')},peb*.25); c=mix(c,dirt,pa);
float so=kes(.5,vC.g+(n1-.5)*.4); vec3 soil=mix(${boyaGL('tarla1')},${boyaGL('tarla2')},step(.5,fract(q.x*1.25))); c=mix(c,soil,so);
float wl=vW.y-uWaterY-max(0.,(-q.y-1.)*.055); float sand=(1.-kes(.1,wl+(n1-.5)*.16))*kes(.35,vC.b+(n1-.5)*.4); vec3 sd=mix(${boyaGL('kum1')},${boyaGL('kum2')},kad(n2,3.)); sd=mix(sd,${boyaGL('kumTas')},step(.74,vn(q*3.4))*.8);
if(q.y<-9.) sd=mix(${boyaGL('kaynak1')},${boyaGL('kaynak2')},kad(n1,3.)); sd*=mix(.62,1.,smoothstep(-1.,-.05,wl)); c=mix(c,sd,sand);
if(N.y<.66) c=mix(c,mix(${boyaGL('kaya1')},${boyaGL('kaya2')},kad(n1,3.)),.8);
if(uCamur>.02) c=mix(c,c*${boyaGL('camur')},step(1.-uCamur*.75,max(pa,so)*.6+n2*.55));
c*=1.-uWet*.24; float duz=max(pa,so)*.16+n2*.8; float gl=step(1.02-max(uWet-.35,0.)*.42,duz)*step(.94,N.y)*step(.2,wl); if(gl>0.) c=mix(c*.55,min(uSky1,vec3(.8))*.62,.62);
c=mix(c,${boyaGL('kirac')},step(1.-uKir*.7,vn(q*5.)*.6+n2*.4)*.55);
float sn=vC.a; if(sn>.004){ float e=.2; vec4 k0=karT(q); vec2 g=vec2(karT(q+vec2(e,0.)).r-karT(q-vec2(e,0.)).r,karT(q+vec2(0.,e)).r-karT(q-vec2(0.,e)).r)/(2.*e); float ko=step(.018+n2*.035+n1*.012,sn); if(ko>0.){ c=${boyaGL('kar')}*(.95+.05*floor(vn(q*vec2(1.1,2.3))*3.)/2.)*(1.-k0.b*.13); N=normalize(vec3(N.x*.6-g.x,N.y,N.z*.6-g.y)); } }
C=vec4(c,0.); edge=.62;` })); arazi.ince = arazi.par.map(g => new THREE.Mesh(g, zm)); arazi.kaba = arazi.kaba.map(g => new THREE.Mesh(g, zm)); zemin.add(...arazi.ince, ...arazi.kaba); arazi.sade(false);
  // kesit: toprak katmanları ve altta sarkan kaya
  { const g2 = new THREE.BufferGeometry, p = [], nn = [], c = [], id = []; const kn = HALF * 5; for (const [ax, sg] of [[0, 1], [1, 1], [0, -1], [1, -1]]) for (let i = 0; i <= kn; i++) { const f = -HALF + i * .4, x = ax ? sg * HALF : f, z = ax ? f : sg * HALF, y = h(x, z), k = p.length / 3; for (const u of [0, 1]) { p.push(x, y - .03, z); nn.push(ax ? sg : 0, 0, ax ? 0 : sg); c.push(1, 1, 1, u); } if (i < kn) id.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    g2.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g2.setAttribute('aCol', new THREE.Float32BufferAttribute(c, 4)); g2.setIndex(id); const m2 = new THREE.Mesh(g2, mat({ two: true, kar: '', gd: 'if(vC.r<.014) discard;', vb: 'float kd=karT(p.xz).r; wp.y+=col.a*(kd+.03); col.r=kd;', fb: `if(vC.r<.014) discard; if(!gl_FrontFacing) N=-N; C=vec4(${boyaGL('kar')}*(vC.a>.72?1.04:.93),0.); edge=.5;` })); m2.frustumCulled = false; scene.add(m2); }
  const G = new Geo, ring = []; const M = 168, D = HALF * 2;
  for (let i = 0; i < M; i++) { const s = i / M * 4, k = s | 0, f = (s - k) * D - HALF; ring.push(k === 0 ? [f, HALF] : k === 1 ? [HALF, -f] : k === 2 ? [-f, -HALF] : [-HALF, f]); }
  const lv = [[0, 0, 1], [.5, 0, 1], [1.5, .1, .995], [2.8, .3, .975], [4.4, .8, .88], [7.2, 1.5, .7], [11, 2, .44], [15.5, 1.8, .13]];
  const pt = (i, l) => { const [x, z] = ring[i % M], [y, j, s] = lv[l], a = noise2(x * .5 + l * 9, z * .5 + 5) - .5, b = noise2(x * .23 + l * 5, z * .23) - .5; return [x * (s + a * .1 * j), (l < 3 ? h(x, z) * (1 - l * .5) : 0) - y + (a + b) * j * 1.3, z * (s + a * .1 * j)]; };
  const cols = [0x55703c, 0x7a5a3e, 0x6a4b38, 0x71655c, 0x625a58, 0x565057, 0x4a4650];
  for (let l = 0; l < lv.length - 1; l++) for (let i = 0; i < M; i++) G.quad(pt(i, l), pt(i, l + 1), pt(i + 1, l + 1), pt(i + 1, l), cols[l], { jit: l > 2 ? .1 : .03 });
  for (let i = 0; i < 150; i++) { const s = rr(0, 4), k = s | 0, f = rr(.4 - HALF, HALF - .4), y = -rr(.7, 2.4); const [x, z] = k === 0 ? [f, HALF] : k === 1 ? [HALF, f] : k === 2 ? [f, -HALF] : [-HALF, f]; G.ball(x, y, z, rr(.12, .42), pick([0x8d857a, 0x776f69, 0x9a8f7d]), { d: 0, sy: .7, ry: rr(0, 6) }); }
  for (let i = 0; i < 52; i++) { const s = rnd() < .5, f = rr(1 - HALF, HALF - 1), x = s ? f : HALF, z = s ? HALF : f, y = h(x, z) - .2; G.beam([x, y, z], [x + rr(-.3, .3), y - rr(.6, 1.7), z + rr(-.1, .1)], .07, 0x5d4632, { round: 1, seg: 4, w1: .02 }); }
  scene.add(new THREE.Mesh(G.build(), mat({ fb: `float n1=vn(vec2(vW.x+vW.z,vW.y*2.2)*2.6); C.rgb*=.86+.28*kad(n1,3.); if(vW.y>-.1&&vW.y<.9&&n1>.62) C.rgb*=1.;` })));
}

// yarım birimlik yaylı ızgara: rüzgâr dalgası, basılan ot, fırlatılan taş; hepsi aynı alanı büker
const field = {
  N: HALF * 4, init() { const c = this.N ** 2; this.x = new Float32Array(c); this.z = new Float32Array(c); this.u = new Float32Array(c); this.w = new Float32Array(c); this.fx = new Float32Array(c); this.fz = new Float32Array(c); this.data = new Float32Array(c * 4); this.tex = new THREE.DataTexture(this.data, this.N, this.N, THREE.RGBAFormat, THREE.FloatType); },
  press(x, z, r, k, dx = 0, dz = 0) {
    const n = this.N, a = Math.max(0, Math.floor((x - r + HALF) * 2)), b = Math.min(n - 1, Math.ceil((x + r + HALF) * 2)), c = Math.max(0, Math.floor((z - r + HALF) * 2)), d = Math.min(n - 1, Math.ceil((z + r + HALF) * 2));
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const X = -HALF + (i + .5) * .5 - x, Z = -HALF + (j + .5) * .5 - z, l = Math.hypot(X, Z) + .001; if (l > r + .3) continue; const f = k * (1 - l / (r + .35)); this.fx[j * n + i] += (X / l + dx) * f; this.fz[j * n + i] += (Z / l + dz) * f; }
  },
  c: 0, step(dt) { // satırların yarısı bir adımda, öbür yarısı sonrakinde; rüzgâr dört adımda bir okunur
    const { N: n, x, z, u, w, fx, fz, data } = this, rz = this.rz ??= new Float32Array(n * n).fill(-1), c = this.c = (this.c + 1) % 4, h = dt * 2, dx = wind.dx, dz = wind.dz;
    for (let j = c & 1; j < n; j += 2) { const oku = ((j >> 1) & 1) === (c >> 1); for (let i = 0; i < n; i++) {
      const k = j * n + i; if (oku || rz[k] < 0) rz[k] = wind.at(-HALF + (i + .5) * .5, -HALF + (j + .5) * .5) * 4.2; const s = rz[k];
      u[k] += (s * dx - x[k] * 52 - u[k] * 5.2) * h + fx[k] * dt; w[k] += (s * dz - z[k] * 52 - w[k] * 5.2) * h + fz[k] * dt; x[k] += u[k] * h; z[k] += w[k] * h; fx[k] = fz[k] = 0;
      const l = x[k] * x[k] + z[k] * z[k]; if (l > 1.5625) { const q = 1.25 / Math.sqrt(l); x[k] *= q; z[k] *= q; }
      data[k * 4] = x[k]; data[k * 4 + 1] = z[k];
    } }
    this.tex.needsUpdate = true;
  }
};
// gölgede ve yansımada yaprakların yarısı, biraz daha iri çizilir; sıra karışık olduğu için taç her yerde eşit seyrelir
const yaprakM = new Set, yaprakSay = o => { for (const m of yaprakM) m.geometry.instanceCount = Math.ceil(m.userData.n * o); };
const yaprakKar = (n, ...L) => { const S = [...Array(n).keys()]; let s = 97; for (let i = n - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [S[i], S[j]] = [S[j], S[i]]; } return L.map(([a, k]) => { const r = new Float32Array(n * k); for (let i = 0; i < n; i++) for (let q = 0; q < k; q++) r[i * k + q] = a[S[i] * k + q]; return r; }); };
const YAPRAK_GD = 'if(abs(vL.x)*1.25+abs(vL.y)*.8>1.) discard;';
const GL_FIELD = `uniform highp sampler2D tField;
vec2 bend(vec2 p){vec2 q=clamp((p+${HALF}.)*2.-.5,0.,${HALF * 4 - 2}.99);ivec2 i=ivec2(q);vec2 f=fract(q);return mix(mix(texelFetch(tField,i,0).xy,texelFetch(tField,i+ivec2(1,0),0).xy,f.x),mix(texelFetch(tField,i+ivec2(0,1),0).xy,texelFetch(tField,i+ivec2(1,1),0).xy,f.x),f.y);}`;

function buildGrass(scene) {
  field.init(); U.tField.value = field.tex;
  const root = [], dat = [], tint = []; // kök, [boy, en, faz, tür], renk
  const push = (x, z, h, w, t, c = [0, 0, 0], y = landH(x, z)) => { root.push(x, y - .03, z); dat.push(h, w, rnd() * 6.28, t); tint.push(...c); };
  const busy = (x, z) => Math.hypot(x - TREE.x, z - TREE.z) < 1.8; // evin, yolun, tarlanın yerinde de ot tohumu vardır; zemin.tex basılan yerde bitirmez, terk edilince çıkar
  for (let i = 0; i < 30000; i++) {
    const x = rr(-12.95, 12.95), z = rr(-12.95, 12.95), y = landH(x, z); if (busy(x, z)) continue;
    const wl = .3 + Math.max(0, (-z - 1) * .055); if (y < wl + .13 && streamW(x, z) > .3) continue;
    const den = noise2(x * .55 + 2, z * .55 + 9); if (rnd() > .42 + den * .6) continue;
    push(x, z, rr(.2, .36) + (den > .6 ? rr(0, .28) : 0) + (y < wl + .3 ? .15 : 0), rr(.055, .085), 0);
  }
  const FL = [[.96, .93, .86], [.98, .78, .3], [.86, .42, .44], [.62, .5, .82], [.95, .62, .7]];
  for (let k = 0; k < 46; k++) { const cx = rr(-12.4, 12.4), cz = rr(-12.4, 12.4), c = FL[rnd() * 5 | 0]; for (let i = 0; i < 9; i++) { const x = cx + rr(-.8, .8), z = cz + rr(-.8, .8); if (Math.abs(x) > 12.8 || Math.abs(z) > 12.8 || busy(x, z) || landH(x, z) < .5) continue; push(x, z, rr(.32, .5), .05, 1, c); } }
  for (let i = 0; i < 900; i++) { const a = rr(0, 6.28), e = rr(.86, 1.12), x = POND.x + Math.cos(a) * POND.rx * e, z = POND.z + Math.sin(a) * POND.rz * e, y = landH(x, z); if (y > .5 || y < -.1 || x < 1.4 && z > 5.8 && z < 8.6 || noise2(a * 2.2, 3) < .52) continue; push(x, z, rr(.7, 1.5), .07, rnd() < .16 ? 4 : 3); }
  // köyün dışındaki çayır
  for (let i = 0; i < 52000; i++) { const x = rr(.05 - HALF, HALF - .05), z = rr(.05 - HALF, HALF - .05); if (Math.max(Math.abs(x), Math.abs(z)) < 12.95) continue; const den = noise2(x * .4 + 2, z * .4 + 9); if (rnd() > .3 + den * .62) continue; const y = landH(x, z); if (streamW(x, z) > .45 && y < .42) continue; push(x, z, rr(.2, .38) + (den > .6 ? rr(0, .34) : 0), rr(.055, .085), 0, undefined, y); }
  for (let k = 0; k < 130; k++) { const cx = rr(.6 - HALF, HALF - .6), cz = rr(.6 - HALF, HALF - .6), c = FL[rnd() * 5 | 0]; if (Math.max(Math.abs(cx), Math.abs(cz)) < 13.5) continue; for (let i = 0; i < 9; i++) { const x = cx + rr(-.9, .9), z = cz + rr(-.9, .9); if (Math.max(Math.abs(x), Math.abs(z)) > HALF - .2 || streamW(x, z) > .5) continue; push(x, z, rr(.32, .5), .05, 1, c); } }
  for (let i = 0; i < 700; i++) { const o = 3 + rnd() * (OUT.length - 4) | 0, t = rnd(), x = lerp(OUT[o][0], OUT[o + 1][0], t) + rr(-1.6, 1.6), z = lerp(OUT[o][1], OUT[o + 1][1], t) + rr(-1.6, 1.6), y = landH(x, z); if (x < 13 || x > HALF - .2 || y > .34 || y < -.12 || noise2(x * .6, z * .6) < .5) continue; push(x, z, rr(.7, 1.4), .07, rnd() < .16 ? 4 : 3); }
  // otu seyrelt ve kalınlaştır: piksel dünyada sık ot karışık görünür
  const n0 = root.length / 3, A = [root.splice(0), dat.splice(0), tint.splice(0)];
  for (let i = 0; i < n0; i++) { const q = i * 4, ty = A[1][q + 3], ot = ty === 0; if (ot && saci(i, 4) > .15) continue; root.push(...A[0].slice(i * 3, i * 3 + 3)); dat.push(A[1][q], A[1][q + 1] * (ot || ty > 1 ? 1.3 : 1.04), A[1][q + 2] % 6.28, ty); tint.push(...A[2].slice(i * 3, i * 3 + 3)); }
  const g = new THREE.InstancedBufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -.85, .4, 0, .85, .4, 0, -.6, .75, 0, .6, .75, 0, -.25, 1, 0, .25, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6, 6, 5, 7]);
  g.setAttribute('aRoot', new THREE.InstancedBufferAttribute(new Float32Array(root), 3)); g.setAttribute('aDat', new THREE.InstancedBufferAttribute(new Float32Array(dat), 4)); g.setAttribute('aTint', new THREE.InstancedBufferAttribute(new Float32Array(tint), 3)); g.instanceCount = root.length / 3;
  const ot = mat({
    attr: false, two: true, bias: '.12',
    vd: GL_FIELD + `uniform highp sampler2D tYer; in vec3 aRoot,aTint; in vec4 aDat;`,
    kar: '', vb: `float t=p.y,H=aDat.x,ty=aDat.w; H*=ty<.5?uOt.x:ty<1.5?(.6+.4*uOt.x)*step(aDat.z/6.2832,uOt.y):ty<2.5?uOt.z:1.; float yk=ty<1.5?texelFetch(tYer,ivec2(clamp((aRoot.xz+${HALF}.)*5.+.5,0.,${HALF * 10}.)),0).r:0.,ol=step(yk,.28+.3*fract(aDat.z*3.71)); H*=ol; vec2 b=bend(aRoot.xz)*(ty>1.5?.62:.85); float fl=sin(uTime*(3.+aDat.z)+aDat.z*9.)*.09*uWind.w; b+=vec2(fl,-fl)+vec2(cos(aDat.z*7.),sin(aDat.z*7.))*.16;
float l=length(b),an=min(l,1.35); vec2 dir=l>1e-4?b/l:vec2(0.); float w=aDat.y*(ty>.5&&ty<1.5?(t>.7?1.35:.4):ty>1.5&&ty<2.5?(t>.62?1.:.5):ty>3.5?(t>.6&&t<.9?1.15:.35):1.);
w=max(w,uUpp*(ty>.5&&t>.7?.95:.52))*ol; float th=an*t; vec3 q=aRoot+vec3(dir.x*sin(th)*t*H,cos(th)*t*H,dir.y*sin(th)*t*H)+uRight*(p.x*w);
wp=vec4(q,1.); wn=vec3(dir.x*l*.22,1.,dir.y*l*.22); vR=aRoot; col=vec4(aTint,ty+.1); p=vec3(p.x,t,aDat.z);`,
    fd: GL_GROUND, fb: `int ty=int(vC.a); float t=vL.y; vec3 g=grassC(vR.xz); C.a=0.;
if(ty==0) C.rgb=g*(.97+.09*t);
else if(ty==1) C.rgb=t>.7?mix(vC.rgb,${boyaGL('cicek')},${boyaGL('ayar1')}.y):g*.95;
else if(ty==2){ C.rgb=t>.6?vC.rgb*${boyaGL('basak')}*(fract(t*9.)>.5?1.:.86):mix(${boyaGL('sap1')},${boyaGL('sap2')},t); }
else if(ty==3) C.rgb=mix(${boyaGL('saz1')},${boyaGL('saz2')},t);
else C.rgb=t>.6&&t<.9?${boyaGL('kamis')}:${boyaGL('kamisSap')};
if(ty==2) C.rgb=mix(C.rgb,${boyaGL('ekin')}*(.86+.16*t+.08*h21(floor(vR.xz*7.)))*.95,uOt.w);
{ float hz=h21(floor(vR.xz*7.)); C.rgb=mix(C.rgb,${boyaGL('kirac')},uKir*step(.5,t)*step(.5,hz)*.85); C.rgb=mix(C.rgb,${boyaGL('kar')},step(.05,karT(vR.xz).r)*step(1.-uKar*.6,hz)*step(.45,t)*.9); }
P=vR+vec3(0.,ty>1?t*.8:.12,0.); N=normalize(N); edge=0.;`
  }), g2 = new THREE.InstancedBufferGeometry; g2.setAttribute('position', g.attributes.position); g2.setIndex(g.index); g2.instanceCount = 0; // başaklar ayrı: tarla yer değiştirir
  for (const [q, ad] of [[g, 'grass'], [g2, 'ekin']]) { const m = new THREE.Mesh(q, ot); m.frustumCulled = false; scene.add(m); R.noRefl.push(m); R.golgesiz.push(m); m.name = ad; if (ad === 'ekin') { m.visible = false; ekin.m = m; } }
}

// ---- Ağaç: her boğum kendi yayı olan bir eklem; ebeveynin dönüşü çocuğa geçer ----
const tree = {
  nodes: [], shake: 0,
  node(par, x, y, z, r) { const p = this.nodes[par], n = { par, rest: new V3(x, y, z), off: new V3(x, y, z), r, bx: 0, bz: 0, vx: 0, vz: 0, tx: 0, tz: 0, exp: 0, pos: new V3(x, y, z), q: new Quat, lq: new Quat }; if (p) n.off.sub(p.rest); this.nodes.push(n); return this.nodes.length - 1; },
  build(scene) {
    const B = new V3(TREE.x, landH(TREE.x, TREE.z) - .1, TREE.z), G = { P: [], N: [], C: [], B: [] }, clusters = [];
    this.node(-1, B.x, B.y, B.z, 1.2);
    const chain = (from, dir, len, seg, r0, r1, up, wob) => { const ids = [from]; const p = this.nodes[from].rest.clone(), d = dir.clone().normalize(); for (let i = 1; i <= seg; i++) { d.x += rr(-wob, wob); d.z += rr(-wob, wob); d.y += up; d.normalize(); p.addScaledVector(d, len / seg); ids.push(this.node(ids[i - 1], p.x, p.y, p.z, lerp(r0, r1, i / seg))); } return ids; };
    const trunk = this.govdeB = chain(0, new V3(-.05, 1, .03), 7.8, 8, 1.1, .62, .02, .045);
    const mains = [];
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + rr(-.2, .2) + .5, ev = Math.abs(angDiff(a, .67)) < .6, up = ev ? 1.15 : k % 2 ? .95 : .5; mains.push(chain(trunk[ev ? 8 : k % 2 ? 7 : 6], new V3(Math.cos(a), up, Math.sin(a)), rr(5.1, 6.5), 5, .52, .18, .03, .12)); }
    mains.push(chain(trunk[8], new V3(.1, 1, -.1), 4.6, 5, .52, .18, .02, .1), chain(trunk[8], new V3(-.7, 1, .3), 4.4, 5, .46, .17, .02, .1));
    this.swing = chain(trunk[4], new V3(-.04, .1, 1), 5.4, 5, .44, .2, .012, .02);
    // ağaç evi taşıyan dal ve kuş yuvasının dalı
    AGEV.y = this.nodes[trunk[4]].rest.y + .62; this.evDal = chain(trunk[4], new V3(AGEV.x - B.x, .16, AGEV.z - B.z), 3.7, 3, .44, .3, .01, .01); this.evAlt = chain(trunk[3], new V3(AGEV.x - B.x, 1.05, AGEV.z - B.z + .9), 2.6, 2, .26, .2, 0, 0);
    this.yuva = chain(trunk[4], new V3(-.85, .32, .62), 3.1, 4, .32, .13, .01, .03); clusters.push([this.yuva[4], 1.15]);   // salıncak dalı
    mains.push(this.swing);
    for (const m of mains) for (let s = 0; s < 4; s++) { const f = m[m === this.swing ? 2 + s : 2 + s % 4], a = rr(0, 6.28); if (m === this.swing && s < 3) continue; const n = this.nodes[f], out = n.rest.clone().sub(new V3(B.x, B.y + 7.4, B.z)).normalize(); const t = chain(f, new V3(out.x + Math.cos(a) * .8, out.y + .35, out.z + Math.sin(a) * .8), rr(1.6, 2.5), 2, .17, .07, .05, .12); clusters.push([t[2], rr(1.3, 1.85)]); }
    for (const m of mains) if (m !== this.swing) clusters.push([m[5], rr(1.4, 1.9)], [m[4], rr(1.15, 1.5)], [m[3], rr(.9, 1.2)]); clusters.push([this.swing[5], 1.2], [this.swing[4], .85]);
    // ağaç evin, yuvanın ve sincap kovuğunun önü açık kalsın: yaprak kümesi bakış yolunu kapatıyorsa konmaz
    { this.yuvaD = this.swing[2]; const yn = this.nodes[this.yuvaD].rest, kv = this.kovuk = { h: 2, a: 1.75 }, g = this.govde(B.y + kv.h), pk = new V3(g[0] + Math.cos(kv.a) * g[2], B.y + kv.h, g[1] + Math.sin(kv.a) * g[2]), bak = new V3(.6, .53, .6).normalize(), T = [[new V3(AGEV.x + .1, AGEV.y + 1, AGEV.z), 1.5], [yn, .8], [pk, .4]];
      for (let i = clusters.length - 1; i >= 0; i--) { const c = this.nodes[clusters[i][0]].rest, r = clusters[i][1]; if (T.some(([p, R]) => { const v = c.clone().sub(p), t = Math.max(0, v.dot(bak)); return v.addScaledVector(bak, -t).length() < R + r * .72; })) clusters.splice(i, 1); } }
    // boru yüzeyi: her halka kendi boğumuna bağlı
    const ringN = 9, bark = [.40, .30, .24];
    this.nodes.forEach((n, i) => {
      if (n.par < 0) return; const p = this.nodes[n.par], ax = n.rest.clone().sub(p.rest).normalize(), u = new V3(1, 0, 0).cross(ax).normalize(), v = ax.clone().cross(u); const thick = n.par === 0 ? 1.15 : 1;
      const ring = (q, r, f) => [...Array(ringN + 1)].map((_, k) => { const a = k / ringN * 6.2832, fl = f ? 1 + .5 * Math.max(0, Math.sin(a * 2.5 + 1)) : 1 + .08 * Math.sin(a * 3); return [q.x + (u.x * Math.cos(a) + v.x * Math.sin(a)) * r * fl, q.y + (u.y * Math.cos(a) + v.y * Math.sin(a)) * r * fl, q.z + (u.z * Math.cos(a) + v.z * Math.sin(a)) * r * fl]; });
      const pr = n.par === 0 ? 1.2 : Math.min(p.r, n.r * 1.35), a = ring(p.rest, pr * thick, n.par === 0), b = ring(n.rest, n.r, false), j = 1 + rr(-.05, .05);
      for (let k = 0; k < ringN; k++) { const V = [[a[k], n.par, p], [b[k], i, n], [b[k + 1], i, n], [a[k], n.par, p], [b[k + 1], i, n], [a[k + 1], n.par, p]]; const nn = new V3(...b[k]).add(new V3(...b[k + 1])).multiplyScalar(.5).sub(n.rest).normalize(); for (const [q, id, o] of V) { G.P.push(q[0] - o.rest.x, q[1] - o.rest.y, q[2] - o.rest.z); G.N.push(nn.x, nn.y, nn.z); G.C.push(bark[0] * j, bark[1] * j, bark[2] * j, 0); G.B.push(id); } }
    });
    this.dalSon = G.P.length;
    // yaprak dökülünce görünen ince dallar; kendi sayacıyla üretilir ki adanın geri kalanı yerinde kalsın
    { let sd = 777; const q1 = () => (sd = (sd * 16807) % 2147483647) / 2147483647, q2 = (a, b) => a + q1() * (b - a), cu = (a, b, r0, r1, id, o) => { const ax = b.clone().sub(a).normalize(), u = new V3(.31, .2, .93).cross(ax).normalize(), v = ax.clone().cross(u), rg = (c, r) => [0, 1, 2, 3].map(k => { const t = k * 2.0944; return c.clone().addScaledVector(u, Math.cos(t) * r).addScaledVector(v, Math.sin(t) * r); }), A = rg(a, r0), D = rg(b, r1); for (let k = 0; k < 3; k++) { const nn = D[k].clone().add(D[k + 1]).multiplyScalar(.5).sub(b).normalize(), j = q2(.85, 1.05); for (const w of [A[k], D[k + 1], D[k], A[k], A[k + 1], D[k + 1]]) { G.P.push(w.x - o.x, w.y - o.y, w.z - o.z); G.N.push(nn.x, nn.y, nn.z); G.C.push(bark[0] * j * .9, bark[1] * j * .9, bark[2] * j * .9, .1); G.B.push(id); } } };
      for (const [id, r] of clusters) { const o = this.nodes[id].rest, dis = o.clone().sub(new V3(B.x, B.y + 7.6, B.z)).normalize(); for (let t = 0; t < 9; t++) { const d = new V3(q2(-1, 1), q2(-.35, 1), q2(-1, 1)).normalize().addScaledVector(dis, .55).normalize(), m = o.clone().addScaledVector(d, r * q2(.4, .6)); cu(o, m, .055, .042, id, o); for (let s = 0; s < 3; s++) { const e = m.clone().addScaledVector(new V3(d.x + q2(-.75, .75), d.y + q2(-.35, .75), d.z + q2(-.75, .75)).normalize(), r * q2(.35, .6)); cu(m, e, .042, .026, id, o); } } } }
    const dalSon = this.dalSon; const n = this.nodes.length; this.data = new Float32Array(n * 3 * 4); this.tex = new THREE.DataTexture(this.data, 3, n, THREE.RGBAFormat, THREE.FloatType);
    const tN = { tNode: { value: this.tex } }, vd = `uniform highp sampler2D tNode; mat4x3 nodeM(int i){vec4 a=texelFetch(tNode,ivec2(0,i),0),b=texelFetch(tNode,ivec2(1,i),0),c=texelFetch(tNode,ivec2(2,i),0);return mat4x3(a.xyz,b.xyz,c.xyz,vec3(a.w,b.w,c.w));}`;
    const g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute(G.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(G.N, 3)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(G.C, 4)); g.setAttribute('aB', new THREE.Float32BufferAttribute(G.B, 1));
    const tm = new THREE.Mesh(g, mat({ uni: tN, vd: vd + 'in float aB;', vb: `mat4x3 m=nodeM(int(aB+.5)); wp=vec4(m*vec4(p,1.),1.); wn=mat3(m)*n; p=wp.xyz;`, fb: `float a=atan(vW.z-(${TREE.z}.0),vW.x-${TREE.x}); float s=vn(vec2(a*7.+vn(vW.xz)*1.5,vW.y*.9)); C.rgb*=${boyaGL('kabuk')}*(.8+.42*kad(s,3.)*1.5); C.rgb=mix(C.rgb,${boyaGL('yosun')},step(.68,vn(vW.xz*2.+vW.y*1.3))*step(vW.y,3.4)*.8);`.replace('-5.6.0', '-5.6') }));
    this.govdeG = g; tm.frustumCulled = false; scene.add(tm);
    // yapraklar: küme küresinin normaliyle ışıklanan küçük kartlar
    const off = [], nor = [], dat = [];
    const cen = new V3(B.x, B.y + 10, B.z);
    for (const [id, r] of clusters) { this.nodes[id].exp += r; const cnt = Math.round(132 * r * r), c = this.nodes[id].rest; for (let i = 0; i < cnt; i++) { const v = new V3(rr(-1, 1), rr(-1, 1), rr(-1, 1)); if (v.lengthSq() > 1 || v.lengthSq() < .16) { i--; continue; } const l = v.length(); v.multiplyScalar(1 / l); const o = v.clone().multiplyScalar(r * Math.pow(l, .5)); o.y *= .78; off.push(o.x, o.y, o.z); const w = c.clone().add(o).sub(cen).normalize(); v.lerp(w, .4).normalize(); nor.push(v.x, v.y, v.z); dat.push(id, rr(.18, .32), rnd() * 6.28, rnd()); } }
    this.clusters = clusters;
    this.leafMesh(scene, off, nor, dat, tN, vd, 0); this.tN = tN; this.vd = vd;
    // sarmaşık ve çalılar: sabit boğuma bağlı aynı yaprak sistemi
    const s = [], sn = [], sd = [], still = (cx, cy, cz, r, cnt, sy = 1, flat) => { for (let i = 0; i < cnt; i++) { const v = new V3(rr(-1, 1), rr(-.6, 1), rr(-1, 1)).normalize(), k = Math.pow(rnd(), .35) * r; s.push(cx + v.x * k * (flat === 'x' ? .12 : 1), cy + v.y * k * sy, cz + v.z * k * (flat === 'z' ? .12 : 1)); if (flat) v.set(flat === 'x' ? 1 : v.x * .4, v.y * .4 + .2, flat === 'z' ? 1 : v.z * .4).normalize(); sn.push(v.x, v.y, v.z); sd.push(-1, rr(.12, .2), rnd() * 6.28, rnd()); } };
    for (const [x, z, r] of BUSH) still(x, landH(x, z) + r * .35, z, r, 230 * r * r | 0, .85);
    for (let i = 0; i < 26; i++) { const t = i / 26; still(-8.1 + rr(0, 1.5) * (1 - t * .3), .8 + t * 3, HOUSE.z1 + .14, .42, 13, 1, 'z'); }
    for (let i = 0; i < 16; i++) { const t = i / 16; still(HOUSE.x1 + .12, .8 + t * 4.2, HOUSE.z0 + .3 + rr(0, 1) * (1 - t * .5), .4, 12, 1, 'x'); }
    this.leafMesh(scene, s, sn, sd, tN, vd, 1);
    for (const n of this.nodes) { const k = clamp(1 - n.r / 1.1); n.om = lerp(2.4, 6.5, k); n.gain = lerp(.0022, .05, k * k) * (1 + n.exp * .5); }
    this.nodes[0].gain = 0; for (const i of [...trunk.slice(0, 6), ...this.evDal, ...this.evAlt]) { this.nodes[i].gain = 0; this.nodes[i].sabit = true; } this.step(.016);
  },
  leafMesh(scene, off, nor, dat, tN, vd, still) {
    { const o = [], n = [], d = []; for (let i = 0; i < dat.length / 4; i++) if (saci(i, 8) < .36) { o.push(...off.slice(i * 3, i * 3 + 3)); n.push(...nor.slice(i * 3, i * 3 + 3)); d.push(dat[i * 4], dat[i * 4 + 1] * 2.05, dat[i * 4 + 2], .3 + dat[i * 4 + 3] * .6); } [off, nor, dat] = yaprakKar(d.length / 4, [o, 3], [n, 3], [d, 4]); } // yaprak iri ve seyrek
    const g = new THREE.InstancedBufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    g.setAttribute('aOff', new THREE.InstancedBufferAttribute(new Float32Array(off), 3)); g.setAttribute('aNor', new THREE.InstancedBufferAttribute(new Float32Array(nor), 3)); g.setAttribute('aDat', new THREE.InstancedBufferAttribute(new Float32Array(dat), 4)); g.instanceCount = off.length / 3;
    const m = new THREE.Mesh(g, mat({
      attr: false, two: true, gd: YAPRAK_GD, bias: still ? '.12' : '.34', kar: still ? 'uKar' : 'uKar*.85', uni: tN, vd: vd + 'in vec3 aOff,aNor; in vec4 aDat;',
      vb: `vec3 c=aOff; wn=aNor; ${still ? '' : 'mat4x3 m=nodeM(int(aDat.x+.5)); c=m*vec4(aOff,1.); wn=mat3(m)*aNor;'}
float s=uTime*(2.2+aDat.w*2.)+aDat.z+dot(c.xz,uWind.xy)*.7; vec3 fl=vec3(sin(s)*uWind.x,sin(s*1.7+1.)*.6,sin(s+.6)*uWind.y)*(.03+.13*uWind.w)*${still ? '.5' : '1.'}; c+=fl;
float hs=fract(aDat.z*7.313+aDat.w*3.71),va=${still ? 'max(uYap.x,.34)' : 'uYap.x'},vv=clamp((va*1.14-hs)/.14,0.,1.)*mix(.55,1.,va),cc=${still ? '0.' : 'step(hs,uYap.y*.62-.14)*(.45+.4*uYap.y)'}; float an=aDat.z+sin(s*1.3)*.35*uWind.w; vec2 r=vec2(p.x*cos(an)-p.y*sin(an),p.x*sin(an)+p.y*cos(an))*aDat.y*max(vv,cc)*(uPass==0?1.:1.36); wp=vec4(c+uRight*r.x+uUp*r.y,1.); vR=c; col=vec4(aDat.w,${still}.,step(.01,cc),0.);`,
      fb: `vec2 q=vL.xy; if(abs(q.x)*1.25+abs(q.y)*.8>1.) discard;
if(uFocus.w>.5&&uPass==0){ vec2 d=gl_FragCoord.xy-uFocus.xy; if(gl_FragCoord.z*149.<uFocus.z&&length(d)*uUpp<2.6+vn(vR.xz*2.)*.9) discard; }
float k=vC.r; vec3 a=vC.g>.5?${boyaGL('cali1')}:${boyaGL('yaprak1')},b2=vC.g>.5?${boyaGL('cali2')}:${boyaGL('yaprak2')}; C=vec4(mix(a,b2,k<.45?.4:.62),0.); if(vC.g<.5) C.rgb=mix(C.rgb,${boyaGL('yaprakSari')},uYap.z*.42); if(vC.g>.5&&k>.95) C.rgb=${boyaGL('caliCicek')}; if(vC.b>.5) C.rgb=${boyaGL('cicekli')}*(k<.3?1.12:k<.55?1.3:1.42); P=vR;  edge=.24;`
    })); m.frustumCulled = false; scene.add(m); this[still ? 'ivy' : 'leaves'] = m; m.userData.n = g.instanceCount; yaprakM.add(m);
  },
  // gövdenin y yüksekliğindeki ortası ve kalınlığı: [x, z, r]
  govde(y) { const T = this.govdeB; let i = 1; while (i < 8 && this.nodes[T[i]].rest.y < y) i++; const a = this.nodes[T[i - 1]], b = this.nodes[T[i]], t = clamp((y - a.rest.y) / (b.rest.y - a.rest.y)); return [lerp(a.rest.x, b.rest.x, t), lerp(a.rest.z, b.rest.z, t), lerp(i === 1 ? 1.75 : a.r, b.r, Math.sqrt(t))]; },
  step(dt) {
    this.govdeG.setDrawRange(0, U.uYap.value.x > .5 ? this.dalSon / 3 : Infinity); // yaprak varken ince dallar çizilmez
    const d = this.data, T = time.t; this.shake = Math.max(0, this.shake - dt);
    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i], p = this.nodes[n.par], s0 = wind.at(n.pos.x, n.pos.z), s = s0 / (1 + s0 * .11) * (1 + .12 * n.exp);
      let ax = wind.dz * s * n.gain, az = -wind.dx * s * n.gain; if (this.shake) { ax += Math.sin(T * 31 + i) * n.gain * 9 * this.shake; az += Math.cos(T * 27 + i * 2) * n.gain * 9 * this.shake; }
      const w2 = n.om * n.om; n.vx += (w2 * (ax + n.tx - n.bx) - 2 * .13 * n.om * n.vx) * dt; n.vz += (w2 * (az + n.tz - n.bz) - 2 * .13 * n.om * n.vz) * dt; n.bx += n.vx * dt; n.bz += n.vz * dt; n.tx = n.tz = 0;
      n.lq.set(n.bx / 2, 0, n.bz / 2, 1).normalize();
      if (p) { n.pos.copy(n.off).applyQuaternion(p.q).add(p.pos); n.q.multiplyQuaternions(p.q, n.lq); } else n.q.copy(n.lq);
      const R = qmat(n.q), k = i * 12; d[k] = R[0]; d[k + 1] = R[3]; d[k + 2] = R[6]; d[k + 3] = n.pos.x; d[k + 4] = R[1]; d[k + 5] = R[4]; d[k + 6] = R[7]; d[k + 7] = n.pos.y; d[k + 8] = R[2]; d[k + 9] = R[5]; d[k + 10] = R[8]; d[k + 11] = n.pos.z;
    }
    this.tex.needsUpdate = true;
  },
  // boğuma dünya kuvveti uygula (salıncak ipi dalı aşağı çeker)
  pull(id, fx, fy, fz, k = .004) { let i = id, n = 0; while (i > 0 && n++ < 5) { const o = this.nodes[i]; if (o.sabit) break; const p = this.nodes[o.par], lx = this.nodes[id].pos.x - p.pos.x, lz = this.nodes[id].pos.z - p.pos.z; o.tx += -fy * lz * k * .5 + fz * .002; o.tz += fy * lx * k * .5 - fx * .002; i = o.par; } }
};
const BUSH = [[-12, -3.5, .8], [-11.4, -4.4, .55], [4.4, -10.8, .9], [5.4, -11.5, .65], [-1.4, -9.6, .7], [6.3, -12.1, .8], [12.2, -6.6, .6], [12.1, 9.6, .7], [9.9, 11.9, .85], [10.9, 12.2, .55], [3.6, 11.9, .6], [-5.8, 12.2, .5], [12, 3.4, .6], [-12.3, -.9, .5], [3.6, -2.6, .55], [-9.3, -7.6, .75], [-9.9, -8.5, .5]];
