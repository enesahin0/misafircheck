/* Dünya: Blender'da ışığı pişirilmiş arazi, gerçek gökyüzü, ıslak/toprak yol, ot denizi, ağaç ve kayalar.
   1 birim = 1 metre. Haritalar tools/ altındaki betiklerle üretilir. */
'use strict';
const ROAD_HALF = 6.5, WALL = ROAD_HALF + 7;

/* güneş açıları tools/bake.py ile aynı olmalı; skyCol = gökyüzü fotoğrafındaki güneş sütunu (0..360) */
const THEMES = {
  kir: { name: 'Yüksek Kırlar', rain: 0, dirt: false, wet: .25, sun: [-70, 14], skyCol: 220, sunCol: [4.2, 3.0, 1.7], amb: [.5, .58, .72], fog: '#9ba7b4', fogSun: '#d9bc8f', fogDen: .00017, cloud: [.4, .56], exposure: 1.14, skyGain: .95,
    grass: '#565a24', grass2: '#7b6a2c', dry: '#a5813a', heath: '#6b3f26', rock: '#6f6a60', tint: [1.03, 1, .95] },
  vadi: { name: 'Glen Vadisi', rain: .2, dirt: false, wet: .6, sun: [65, 27], skyCol: 170, sunCol: [1.9, 1.85, 1.6], amb: [.56, .62, .66], fog: '#8d999e', fogSun: '#b9c0bc', fogDen: .00022, cloud: [.4, .62], exposure: 1.15, skyGain: .92,
    grass: '#2c4218', grass2: '#566522', dry: '#77702f', heath: '#3a3420', rock: '#4a4a45', tint: [.96, 1.01, 1.0] },
  orman: { name: 'Rannoch Patikası', rain: 0, dirt: true, wet: .3, sun: [-80, 16], skyCol: 217, sunCol: [4.3, 3.1, 1.6], amb: [.36, .44, .6], fog: '#76879a', fogSun: '#cbb38a', fogDen: .0002, cloud: [.41, .56], exposure: 1.1, skyGain: .8,
    grass: '#46461c', grass2: '#6e5522', dry: '#8d6228', heath: '#4a2e1a', rock: '#54524e', tint: [1.02, .99, .95] },
  kiyi: { name: 'Skye Kıyısı', rain: 0, dirt: false, wet: .35, sun: [75, 13], skyCol: 216, sunCol: [4.2, 2.8, 1.5], amb: [.46, .5, .64], fog: '#8d8a93', fogSun: '#dcae76', fogDen: .00016, cloud: [.4, .57], exposure: 1.12, skyGain: .8,
    grass: '#59571a', grass2: '#8c6c1e', dry: '#98701f', heath: '#6e2a17', rock: '#56504a', tint: [1.04, .99, .94] },
  gecit: { name: 'Sligachan Yolu', rain: 0, dirt: false, wet: .8, sun: [-55, 24], skyCol: 90, sunCol: [3.4, 3.0, 2.3], amb: [.55, .64, .8], fog: '#94a6bd', fogSun: '#cfd3d4', fogDen: .0002, cloud: [.39, .58], exposure: 1.1, skyGain: .95,
    grass: '#4c4a1e', grass2: '#7a5a24', dry: '#96702c', heath: '#4f2e1d', rock: '#5a5a5c', tint: [.99, 1, 1.02] }
};

function seeded(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const linear = hex => new THREE.Color(hex).convertSRGBToLinear();

/* ---------- varlıklar ---------- */
function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const b64 = s => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
const ASSETS = {}, REGION_CACHE = {};
function loadTex(url, { srgb = false, repeat = true, mip = true } = {}) {
  return new Promise((ok, fail) => new THREE.TextureLoader().load(url, t => {
    t.flipY = false; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (!mip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
    if (srgb) t.encoding = THREE.sRGBEncoding;
    ok(t);
  }, undefined, () => fail(new Error(url + ' yüklenemedi'))));
}
function meanColor(tex) {                          // doğrusal uzayda ortalama: doku ayrıntısını renkten ayırmak için
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); g.drawImage(tex.image, 0, 0, 64, 64);
  const d = g.getImageData(0, 0, 64, 64).data, m = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) m[k] += Math.pow(d[i + k] / 255, 2.2) / 4096;
  return new THREE.Vector3(...m);
}
function noiseTexture() {                          // döşenebilir fbm: bulut gölgesi, su, ıslaklık
  const N = 256, data = new Uint8Array(N * N * 4), rand = seeded(1234);
  const lattice = f => { const a = Float32Array.from({ length: f * f }, rand); return (x, y) => { const xi = x | 0, yi = y | 0, fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), g = (i, j) => a[(j % f) * f + (i % f)]; return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v; }; };
  const oct = [4, 8, 16, 32, 64].map(f => [f, lattice(f)]);
  const raw = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (const [f, n] of oct) { s += n(x * f / N, y * f / N) * a; a *= .55; } raw[y * N + x] = s; }
  for (let i = 0; i < N * N; i++) { data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = Math.max(0, Math.min(255, raw[i] * 255)); data[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  t.userData = { raw, n: N };
  return t;
}
async function loadCommon() {
  if (ASSETS.ready) return ASSETS.ready;
  return (ASSETS.ready = (async () => {
    const names = ['grass', 'cliff', 'soil', 'asphalt', 'gravel', 'rock'];
    const tex = await Promise.all(names.map(n => loadTex(`assets/${n}.jpg`)));
    names.forEach((n, i) => { ASSETS[n] = tex[i]; ASSETS[n + 'Mean'] = meanColor(tex[i]); });
    ASSETS.veg = await loadTex('assets/veg.png', { repeat: false });
    ASSETS.models = await (await fetch('data/models.json')).json();
    ASSETS.noise = noiseTexture();
  })());
}
function loadRegion(key) {
  return REGION_CACHE[key] || (REGION_CACHE[key] = (async () => {
    await loadCommon();
    const [data, mask, light, sky] = await Promise.all([
      fetch(`data/${key}.json`).then(r => r.json()),
      loadTex(`data/${key}_m.png`, { repeat: false }), loadTex(`data/${key}_l.jpg`, { repeat: false }),
      loadTex(`assets/sky_${key}.jpg`, { repeat: false, mip: false })
    ]);
    sky.wrapS = THREE.RepeatWrapping;
    const q = new Uint16Array(b64(data.h)), H = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) H[i] = data.lo + q[i] / 65535 * (data.hi - data.lo);
    const height = new THREE.DataTexture(H, data.n, data.n, THREE.RedFormat, THREE.FloatType);
    height.needsUpdate = true;
    const veg = {};
    for (const k in data.veg) veg[k] = new Float32Array(b64(data.veg[k]));
    return { key, data, H, veg, mask, light, sky, height };
  })().catch(e => { delete REGION_CACHE[key]; throw e; }));
}

/* ---------- pist ---------- */
function makeTrack(data, reverse) {
  const T = data.track, N = T.length / 3, ds = data.ds, S = [];
  const P = i => { const j = reverse ? (N - i) % N : i; return new THREE.Vector3(T[j * 3], T[j * 3 + 1], T[j * 3 + 2]); };
  for (let i = 0; i < N; i++) {
    const p = P(i), a = P((i + N - 1) % N), b = P((i + 1) % N);
    const l = Math.hypot(b.x - a.x, b.z - a.z), tx = (b.x - a.x) / l, tz = (b.z - a.z) / l;
    S.push({ p, tx, tz, rx: -tz, rz: tx, slope: (b.y - a.y) / l });
  }
  for (let i = 0; i < N; i++) {                  // + sağa viraj
    const a = S[(i - 2 + N) % N], b = S[(i + 2) % N];
    S[i].k = ((b.tx - a.tx) * S[i].rx + (b.tz - a.tz) * S[i].rz) / (4 * ds);
  }
  const length = N * ds;
  return {
    length, N, ds, S,
    at(s, d = 0) {
      const u = (((s % length) + length) % length) / ds, i = u | 0, f = u - i, A = S[i % N], B = S[(i + 1) % N];
      const tx = A.tx + (B.tx - A.tx) * f, tz = A.tz + (B.tz - A.tz) * f, l = Math.hypot(tx, tz);
      return { x: A.p.x + (B.p.x - A.p.x) * f - tz / l * d, y: A.p.y + (B.p.y - A.p.y) * f, z: A.p.z + (B.p.z - A.p.z) * f + tx / l * d, tx: tx / l, tz: tz / l, k: A.k + (B.k - A.k) * f, slope: A.slope };
    },
    /* verilen noktanın pist üstündeki karşılığı; hint: önceki örnek */
    locate(x, z, hint) {
      let best = hint, bd = 1e18;
      for (let j = -12; j <= 12; j++) { const i = (hint + j + N) % N, q = S[i].p, d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; best = i; } }
      const q = S[best], dx = x - q.p.x, dz = z - q.p.z, along = dx * q.tx + dz * q.tz;
      return { i: best, s: best * ds + along, d: dx * q.rx + dz * q.rz };
    }
  };
}

/* ---------- arazi verisi ---------- */
function terrainOf(R) {
  const { n, a, k, q } = R.data, H = R.H;
  const warp = t => { const at = Math.abs(t), d = Math.max(at - a, 0); return Math.sign(t) * (k * at + q * d * d); };
  const unwarp = x => { const ax = Math.abs(x); return Math.sign(x) * (ax <= k * a ? ax / k : a + (-k + Math.sqrt(k * k + 4 * q * (ax - k * a))) / (2 * q)); };
  return {
    n, warp, unwarp, waterY: R.data.sea ?? -200,
    height(x, z) {
      const gx = warp2(x), gz = warp2(z), i = Math.min(n - 2, gx | 0), j = Math.min(n - 2, gz | 0), fu = gx - i, fv = gz - j;
      /* ağın üçgenlemesiyle aynı: köşegen (i,j+1)-(i+1,j) */
      const A = H[j * n + i], B = H[j * n + i + 1], C = H[(j + 1) * n + i], D = H[(j + 1) * n + i + 1];
      return fu + fv <= 1 ? A + (B - A) * fu + (C - A) * fv : D + (C - D) * (1 - fu) + (B - D) * (1 - fv);
    }
  };
  function warp2(x) { return Math.max(0, Math.min(n - 1, (unwarp(x) + 1) / 2 * (n - 1))); }
}

/* ---------- ortak gölgelendirici parçaları ---------- */
const COMMON = `
uniform float uTime, uFogDen, uCloudLo, uCloudHi;
uniform vec3 uSunDir, uSunCol, uAmb, uFogCol, uFogSun;
uniform sampler2D uNoise, uLight;
uniform vec3 uWarp; // a, k, q
float unwarp1(float x){ float ax=abs(x), ka=uWarp.y*uWarp.x;
  float u = ax<=ka ? ax/uWarp.y : uWarp.x+(-uWarp.y+sqrt(uWarp.y*uWarp.y+4.*uWarp.z*max(ax-ka,0.)))/(2.*uWarp.z);
  return sign(x)*u; }
vec2 mapUV(vec2 p){ return vec2(unwarp1(p.x),unwarp1(p.y))*.5+.5; }
float cloudSun(vec2 p){
  vec2 q=p/1100.+uTime*vec2(.0045,.0017);
  float n=texture2D(uNoise,q).r*.72+texture2D(uNoise,q*2.9+.37).r*.28;
  return mix(.16,1.,smoothstep(uCloudLo,uCloudHi,n));
}
vec2 baked(vec2 p){ vec2 l=texture2D(uLight,mapUV(p)).rg; return l*l; }
vec3 haze(vec3 col, vec3 wp){
  vec3 v=wp-cameraPosition; float d=length(v); vec3 dir=v/d;
  float low=exp(-max(wp.y,0.)/420.);
  float f=1.-exp(-d*uFogDen*(.4+.6*low));
  float s=pow(max(dot(dir,uSunDir),0.),3.);
  return mix(col, mix(uFogCol,uFogSun,s), f*.93);
}`;

const TERRAIN_V = `
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vW=position; vN=normal; vUv=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const TERRAIN_F = COMMON + `
uniform sampler2D uMask, uGrass, uCliff, uSoil;
uniform vec3 uGrassM, uCliffM, uSoilM, cGrass, cGrass2, cDry, cHeath, cRock;
uniform float uSnow, uSea;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
vec3 det(sampler2D t, vec2 uv, vec3 m){ return pow(texture2D(t,uv).rgb,vec3(2.2))/m; }
void main(){
  vec3 n=normalize(vN);
  vec3 m=texture2D(uMask,vUv).rgb;
  vec2 p=vW.xz;
  float n1=texture2D(uNoise,p/310.).r, n2=texture2D(uNoise,p/57.+.21).r, n3=texture2D(uNoise,p/13.+.6).r;
  vec3 g1=det(uGrass,p/6.5,uGrassM), g2=det(uSoil,p/31.,uSoilM), g3=det(uGrass,p/83.,uGrassM);
  float dist=length(vW-cameraPosition);
  vec3 col=mix(cGrass,cGrass2,smoothstep(.42,.62,n1+(n2-.5)*.6));
  col=mix(col,cDry,smoothstep(.2,.75,m.r+(n3-.5)*.55));
  col=mix(col,cHeath,smoothstep(.25,.7,m.b+(n2-.5)*.8+(n3-.5)*.4)*.92);
  col*=mix(vec3(1.),clamp(g1,0.,2.6),.75*(1.-smoothstep(40.,260.,dist)));
  col*=mix(vec3(1.),g2,.55)*mix(vec3(1.),g3,.5);
  col*=.7+.6*texture2D(uNoise,p/140.+.5).r;
  /* kaya: üç yönden döşeme, sarp yüzde yatay katman */
  vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z;
  vec3 r = det(uCliff,vW.zy/34.,uCliffM)*w.x + det(uCliff,vW.xz/34.,uCliffM)*w.y + det(uCliff,vW.xy/34.,uCliffM)*w.z;
  vec3 rb= det(uCliff,vW.zy/170.,uCliffM)*w.x + det(uCliff,vW.xz/170.,uCliffM)*w.y + det(uCliff,vW.xy/170.,uCliffM)*w.z;
  float strata=texture2D(uNoise,vec2((vW.x+vW.z)/900., vW.y/46.)).r;
  float steep=1.-smoothstep(.58,.8,n.y+(n2-.5)*.34);
  float rk=clamp(max(m.g,steep)+(lum(rb)-1.)*.35,0.,1.);
  rk=smoothstep(.3,.68,rk);
  vec3 rock=cRock*mix(vec3(1.),r,.7)*mix(vec3(1.),rb,.75)*(.45+1.1*strata);
  rock=mix(rock, col*.8, smoothstep(.55,.8,texture2D(uNoise,p/90.+.11).r)*smoothstep(.55,.75,n.y));   // çatlaklarda yosun
  col=mix(col,rock,rk);
  float snow=smoothstep(uSnow,uSnow+90.,vW.y+(n1-.5)*260.+(n2-.5)*120.)*smoothstep(.45,.75,n.y);
  col=mix(col,vec3(.72,.76,.8),snow);
  float shore=1.-smoothstep(uSea+.3,uSea+3.,vW.y);
  col*=1.-shore*.45;
  vec2 L=baked(p);
  float sun=L.r*cloudSun(p);
  float rough=mix(1.,clamp(.45+lum(r)*.6,0.,1.7),rk);
  vec3 c=col*(uAmb*L.g*(.72+.28*n.y) + uSunCol*sun*rough*.62);
  gl_FragColor=vec4(haze(c,vW),1.);
}`;

const SKY_V = `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; }`;
const SKY_F = `
uniform sampler2D uSky; uniform float uU0, uAz, uGain, uTime; uniform vec3 uSunDir, uFogCol, uFogSun; uniform sampler2D uNoise; varying vec3 vD;
void main(){
  vec3 d=normalize(vD);
  float u=uU0 + (uAz-atan(d.x,d.z))/6.2831853 + uTime*.00035;
  float v=acos(clamp(max(d.y,0.004),-1.,1.))/3.14159265/0.5625;
  vec3 c=pow(texture2D(uSky,vec2(u,v)).rgb,vec3(2.2))*uGain;
  c*=1.+(c-.35)*.35;                                  // bulut karşıtlığı
  float s=pow(max(dot(d,uSunDir),0.),3.);
  c=mix(c, mix(uFogCol,uFogSun,s), (1.-smoothstep(.0,.11,d.y))*.85);
  gl_FragColor=vec4(max(c,0.),1.);
}`;

const ROAD_V = `
attribute vec2 road; varying vec2 vR; varying vec3 vW;
void main(){ vR=road; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const ROAD_F = COMMON + `
uniform sampler2D uTex, uSky; uniform vec3 uTexM, cShoulder; uniform float uDirt, uWet, uU0, uAz, uGain;
varying vec2 vR; varying vec3 vW;
void main(){
  float x=vR.x, s=vR.y, ax=abs(x);                    // x: merkezden metre
  vec2 p=vW.xz;
  float n=texture2D(uNoise,p/19.).r, n2=texture2D(uNoise,p/4.3+.3).r, n3=texture2D(uNoise,p/63.+.7).r;
  vec3 t=pow(texture2D(uTex,vec2(x,s)/3.6).rgb,vec3(2.2))/uTexM;
  float edge=ax+(n2-.5)*1.3+(n-.5)*.9;
  if(edge>8.1) discard;
  vec3 col; float wet=0.; vec3 nrm=vec3(0.,1.,0.);
  if(uDirt<.5){
    col=vec3(.052,.055,.06)*mix(vec3(1.),t,.8)*(.85+.3*n3);
    float track=exp(-pow((abs(ax-3.25)-1.)/.55,2.));
    col*=1.-.28*track;
    float line=smoothstep(.09,.06,abs(ax-6.05)) + smoothstep(.09,.06,ax)*step(fract(s/9.),.4);
    col=mix(col,vec3(.5,.49,.45)*(.7+.3*t.g),clamp(line,0.,1.)*(.75+.25*n2));
    wet=clamp(uWet*(.55+smoothstep(.45,.62,n3)+track*.35),0.,1.);
    float sh=smoothstep(6.35,6.65,ax+(n2-.5)*.35);
    col=mix(col,cShoulder*mix(vec3(1.),t,.9)*(.8+.5*n),sh); wet*=1.-sh;
  } else {
    col=vec3(.15,.095,.052)*mix(vec3(1.),t,.85)*(.75+.5*n);
    float rut=exp(-pow((abs(ax-2.6)-.0)/.75,2.));
    float mid=smoothstep(1.35,.5,ax+(n2-.5)*1.4);
    col*=1.-.3*rut;
    float grassy=clamp(mid+smoothstep(4.6,6.2,ax+(n-.5)*2.6),0.,1.);
    col=mix(col,cShoulder*mix(vec3(1.),t,.5)*(.55+1.1*n2),grassy);
    float puddle=smoothstep(.58,.66,n3*.6+rut*.2+n*.2)*(1.-grassy);
    col*=1.-.55*puddle; wet=puddle;
  }
  vec3 V=normalize(cameraPosition-vW);
  nrm=normalize(vec3((t.r-1.)*.05*(1.-wet),1.,(t.g-1.)*.05*(1.-wet)));
  vec2 L=baked(p);
  float sun=L.r*cloudSun(p);
  vec3 c=col*(uAmb*L.g+uSunCol*sun*max(uSunDir.y,.12)*1.2);
  /* ıslak yüzey: gökyüzü yansıması ve güneş parıltısı */
  vec3 R=reflect(-V,nrm); R.y=abs(R.y);
  float u=uU0+(uAz-atan(R.x,R.z))/6.2831853;
  float v=acos(clamp(R.y,0.02,1.))/3.14159265/0.5625;
  vec3 sky=pow(texture2D(uSky,vec2(u,v)).rgb,vec3(2.2))*uGain;
  float fres=.02+.98*pow(1.-max(dot(V,nrm),0.),5.);
  c=mix(c,sky,clamp(fres*mix(.16,.95,wet),0.,.8));
  c+=uSunCol*sun*pow(max(dot(R,uSunDir),0.),mix(18.,220.,wet))*mix(.04,.5,wet);
  gl_FragColor=vec4(haze(c,vW),1.);
}`;

/* ---------- bitki kartları (ağaç, çalı, ot) ---------- */
const PLANT_F = COMMON + `
uniform sampler2D uVeg; uniform float uCut;
varying vec2 vUv; varying vec3 vW; varying vec3 vTint; varying float vH; varying float vKeep;
void main(){
  vec4 t=texture2D(uVeg,vUv);
  vec2 tx=vUv*vec2(2048.,1024.); float lod=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx)))));
  if(t.a*(1.+lod*.55)<uCut) discard;                  // uzakta yapraklar incelip kaybolmasın
  vec2 L=baked(vW.xz);
  float sun=L.r*cloudSun(vW.xz);
  vec3 V=normalize(vW-cameraPosition);
  float back=pow(max(dot(V,uSunDir),0.),4.);
  vec3 alb=pow(t.rgb,vec3(2.2))*vTint;
  vec3 c=alb*(uAmb*mix(.5,1.15,vH)*(.35+.65*L.g) + uSunCol*sun*mix(.12,.75,vH)*(1.+back*1.6));
  gl_FragColor=vec4(haze(c,vW),1.);
}`;
/* sabit yerleşimli bitkiler */
const PLANT_V = `
attribute vec3 iPos; attribute vec4 iRect; attribute vec3 iSize; attribute vec3 iTint;
uniform float uTime; uniform sampler2D uNoise;
varying vec2 vUv; varying vec3 vW; varying vec3 vTint; varying float vH; varying float vKeep;
void main(){
  float a=iSize.z, c=cos(a), s=sin(a);
  vec3 p=vec3(position.x*iSize.x*c - position.z*iSize.x*s, position.y*iSize.y, position.x*iSize.x*s + position.z*iSize.x*c);
  float sway=(texture2D(uNoise,iPos.xz/40.+uTime*.045).r-.5)*position.y*position.y;
  p.x+=sway*iSize.y*.07; p+=iPos;
  vUv=iRect.xy+vec2(uv.x,uv.y)*iRect.zw; vW=p; vTint=iTint; vH=position.y; vKeep=1.;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
/* kameranın çevresinde dolaşan ot halkası */
const RING_V = COMMON + `
uniform float uBlade;
attribute vec2 iCell;
uniform sampler2D uHeight, uMask, uRoad;
uniform vec2 uCenter; uniform float uSpacing, uCount, uN, uSea, uScale, uRoadSize;
uniform vec4 uRect[3]; uniform vec3 uAsp; uniform vec3 cGrass, cGrass2, cDry, cHeath;
varying vec2 vUv; varying vec3 vW; varying vec3 vTint; varying float vH; varying float vKeep;
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float H(vec2 ij){ return texture2D(uHeight,(ij+.5)/uN).r; }
float ground(vec2 p){
  vec2 g=clamp(mapUV(p)*(uN-1.),0.,uN-1.001), i=floor(g), f=g-i;
  float A=H(i), B=H(i+vec2(1,0)), C=H(i+vec2(0,1)), D=H(i+vec2(1,1));
  return f.x+f.y<=1. ? A+(B-A)*f.x+(C-A)*f.y : D+(C-D)*(1.-f.x)+(B-D)*(1.-f.y);
}
void main(){
  float size=uSpacing*uCount;
  vec2 base=iCell*uSpacing;
  base+=floor((uCenter-base)/size+.5)*size;
  vec2 id=floor(base/uSpacing+.5);
  vec2 p=base+(vec2(hash(id),hash(id+7.1))-.5)*uSpacing*1.3;
  vec3 m=texture2D(uMask,mapUV(p)).rgb;
  float patchN=texture2D(uNoise,p/21.).r, pn=texture2D(uNoise,p/57.+.21).r;
  float road=texture2D(uRoad,p/uRoadSize+.5).r*40.;
  float y=ground(p);
  float h1=hash(id+3.3), h2=hash(id+9.9);
  int type = h1<m.b*1.1-.12 ? 2 : (m.r+(patchN-.5)*1.1>.42 ? 0 : 1);
  float hgt; vec4 rect; vec3 tint; float asp;
  vec3 ground0=mix(cGrass,cGrass2,smoothstep(.42,.62,texture2D(uNoise,p/310.).r+(pn-.5)*.6));
  if(type==0){ rect=uRect[0]; asp=uAsp.x; hgt=.95; tint=mix(ground0,cDry,.8)*4.6; }
  else if(type==1){ rect=uRect[1]; asp=uAsp.y; hgt=.55; tint=ground0*8.5; }
  else { rect=uRect[2]; asp=uAsp.z; hgt=.7; tint=cHeath*9.; }
  if(uBlade>.5){ tint = type==2 ? cHeath*2.3 : type==0 ? mix(ground0,cDry,.8)*1.2 : ground0*1.5; asp=1.; hgt = type==0 ? .78 : type==2 ? .46 : .4; }
  float d=length(p-uCenter)/(size*.5);
  float keep=(1.-smoothstep(.72,.98,d))*step(7.1+h2*.9,road)*(1.-step(.5,m.g))*step(uSea+.6,y)*step(.3+h2*.14,patchN+.12);
  hgt*=keep*uScale*(.6+h2*.8)*(.6+patchN*.9);
  float a=h1*6.283, c=cos(a), s=sin(a);
  vec3 q=vec3(position.x*c-position.z*s, position.y, position.x*s+position.z*c)*vec3(hgt*asp,hgt,hgt*asp);
  q.y-=position.y*position.y*hgt*.12;
  float wind=texture2D(uNoise,p/34.+uTime*vec2(.07,.03)).r-.5;
  q.xz+=vec2(wind,wind*.5)*position.y*position.y*hgt*.9;
  vec3 w=vec3(p.x,y-.04,p.y)+q;
  vUv=rect.xy+uv*rect.zw; vW=w; vTint=tint*(.75+h2*.5); vH=uBlade>.5?uv.y:position.y; vKeep=keep;
  gl_Position = hgt<=0. ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*vec4(w,1.);
}`;

const BLADE_F = COMMON + `
varying vec2 vUv; varying vec3 vW; varying vec3 vTint; varying float vH; varying float vKeep;
void main(){
  vec2 L=baked(vW.xz);
  float sun=L.r*cloudSun(vW.xz);
  vec3 V=normalize(vW-cameraPosition);
  float back=pow(max(dot(V,uSunDir),0.),4.);
  vec3 alb=vTint*mix(.55,1.45,vH)*mix(vec3(1.),vec3(1.25,1.08,.7),vH*vH);
  vec3 c=alb*(uAmb*mix(.55,1.1,vH)*(.35+.65*L.g) + uSunCol*sun*mix(.18,.8,vH)*(1.+back*1.8));
  gl_FragColor=vec4(haze(c,vW),1.);
}`;
/* bir öbek: n adet bükük, sivri yaprak */
function bladeClump(n, wide = 1) {
  const rand = seeded(77), pos = [], uv = [], idx = [];
  for (let i = 0; i < n; i++) {
    const a = rand() * 6.283, r = Math.sqrt(rand()) * .55, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const face = rand() * 6.283, fx = Math.cos(face), fz = Math.sin(face), h = .55 + rand() * .55, lean = .12 + rand() * .45, w = (.028 + rand() * .022) * wide, o = pos.length / 3;
    const lx = x + Math.cos(a) * lean, lz = z + Math.sin(a) * lean;
    const mx = x + (lx - x) * .35, mz = z + (lz - z) * .35;
    pos.push(x - fx * w, 0, z - fz * w, x + fx * w, 0, z + fz * w, mx - fx * w * .7, h * .62, mz - fz * w * .7, mx + fx * w * .7, h * .62, mz + fz * w * .7, lx, h, lz);
    uv.push(0, 0, 1, 0, 0, .62, 1, .62, .5, 1);
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4);
  }
  return { pos: new THREE.Float32BufferAttribute(pos, 3), uv: new THREE.Float32BufferAttribute(uv, 2), idx };
}

/* kaya, direk, taş yapı: dokulu ve pişirilmiş ışıklı */
const SOLID_V = `
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying vec3 vC;
void main(){
  mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
    M=M*instanceMatrix;
  #endif
  vec4 w=M*vec4(position,1.);
  vW=w.xyz; vN=normalize(mat3(M)*normal); vUv=uv;
  #ifdef USE_COLOR
    vC=color;
  #else
    vC=vec3(1.);
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const SOLID_F = COMMON + `
uniform sampler2D uTex; uniform vec3 uTexM, uColor, cMoss; uniform float uTri, uMoss;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying vec3 vC;
void main(){
  vec3 n=normalize(vN);
  vec3 t;
  if(uTri>.5){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z;
    t=pow(texture2D(uTex,vW.zy/5.).rgb,vec3(2.2))*w.x+pow(texture2D(uTex,vW.xz/5.).rgb,vec3(2.2))*w.y+pow(texture2D(uTex,vW.xy/5.).rgb,vec3(2.2))*w.z;
  } else t=pow(texture2D(uTex,vUv).rgb,vec3(2.2));
  t/=uTexM;
  if(uTri>.5) t=vec3(dot(t,vec3(.3,.59,.11)));
  vec3 col=uColor*vC*mix(vec3(1.),t,.85);
  col=mix(col,cMoss*t,uMoss*smoothstep(.45,.85,n.y+(texture2D(uNoise,vW.xz/3.).r-.5)));
  vec2 L=baked(vW.xz);
  float sun=L.r*cloudSun(vW.xz);
  vec3 c=col*(uAmb*(.4+.6*(n.y*.5+.5))*(.4+.6*L.g) + uSunCol*sun*max(dot(n,uSunDir),0.)*.8);
  gl_FragColor=vec4(haze(c,vW),1.);
}`;

const WATER_V = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const WATER_F = COMMON + `
uniform sampler2D uSky; uniform float uU0, uAz, uGain; varying vec3 vW;
void main(){
  vec2 p=vW.xz;
  vec2 a=p/47.+uTime*vec2(.012,.007), b=p/13.-uTime*vec2(.02,.015);
  float e=1./256.;
  vec2 g=vec2(texture2D(uNoise,a+vec2(e,0)).r-texture2D(uNoise,a-vec2(e,0)).r, texture2D(uNoise,a+vec2(0,e)).r-texture2D(uNoise,a-vec2(0,e)).r)*1.6
        +vec2(texture2D(uNoise,b+vec2(e,0)).r-texture2D(uNoise,b-vec2(e,0)).r, texture2D(uNoise,b+vec2(0,e)).r-texture2D(uNoise,b-vec2(0,e)).r)*.9;
  float d=length(vW-cameraPosition);
  g*=1./(1.+d*.004);
  vec3 n=normalize(vec3(-g.x,1.,-g.y));
  vec3 V=normalize(cameraPosition-vW), R=reflect(-V,n); R.y=abs(R.y);
  float u=uU0+(uAz-atan(R.x,R.z))/6.2831853, v=acos(clamp(R.y,0.02,1.))/3.14159265/0.5625;
  vec3 sky=pow(texture2D(uSky,vec2(u,v)).rgb,vec3(2.2))*uGain;
  float fres=.04+.96*pow(1.-max(dot(V,n),0.),4.);
  float sun=cloudSun(p);
  vec3 c=mix(vec3(.008,.02,.026),sky*.85,fres)+uSunCol*sun*pow(max(dot(R,uSunDir),0.),160.)*.9;
  gl_FragColor=vec4(haze(c,vW),1.);
}`;

function uniformsFor(R, th) {
  const az = th.sun[0] * Math.PI / 180, el = th.sun[1] * Math.PI / 180;
  const v = x => ({ value: x });
  return {
    uTime: v(0), uFogDen: v(th.fogDen), uCloudLo: v(th.cloud[0]), uCloudHi: v(th.cloud[1]),
    uSunDir: v(new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az))),
    uSunCol: v(new THREE.Vector3(...th.sunCol)), uAmb: v(new THREE.Vector3(...th.amb)), uFogCol: v(linear(th.fog)), uFogSun: v(linear(th.fogSun)),
    uNoise: v(ASSETS.noise), uLight: v(R.light), uWarp: v(new THREE.Vector3(R.data.a, R.data.k, R.data.q)),
    uSky: v(R.sky), uU0: v(th.skyCol / 360), uAz: v(az), uGain: v(th.skyGain),
    uMask: v(R.mask), uHeight: v(R.height), uN: v(R.data.n), uSea: v(R.data.sea ?? -200),
    cGrass: v(linear(th.grass)), cGrass2: v(linear(th.grass2)), cDry: v(linear(th.dry)), cHeath: v(linear(th.heath)), cRock: v(linear(th.rock))
  };
}
function shader(U, vs, fs, extra = {}, opts = {}) {
  const uniforms = {};
  for (const k in U) uniforms[k] = U[k];
  for (const k in extra) uniforms[k] = { value: extra[k] };
  return new THREE.ShaderMaterial({ uniforms, vertexShader: vs, fragmentShader: fs, extensions: { derivatives: true }, ...opts });
}

/* ---------- ağlar ---------- */
function terrainMeshes(R, terr, mat, group) {
  const n = terr.n, H = R.H, X = new Float32Array(n);
  for (let i = 0; i < n; i++) X[i] = terr.warp(i / (n - 1) * 2 - 1);
  const nrm = new Float32Array(n * n * 3);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(n - 1, j + 1);
    const gx = (H[j * n + i1] - H[j * n + i0]) / (X[i1] - X[i0]), gz = (H[j1 * n + i] - H[j0 * n + i]) / (X[j1] - X[j0]);
    const l = Math.hypot(gx, 1, gz);
    nrm.set([-gx / l, 1 / l, -gz / l], (j * n + i) * 3);
  }
  const C = 64, parts = (n - 1) / C;
  const idx = [];
  for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) { const a = j * (C + 1) + i, b = a + 1, c = a + C + 1, d = c + 1; idx.push(a, c, b, c, d, b); }
  const index = new THREE.BufferAttribute(new Uint16Array(idx), 1);
  /* uzak parçalar yarı çözünürlükte */
  const low = [];
  for (let j = 0; j < C; j += 2) for (let i = 0; i < C; i += 2) { const a = j * (C + 1) + i, b = a + 2, c = a + 2 * (C + 1), d = c + 2; low.push(a, c, b, c, d, b); }
  const indexLow = new THREE.BufferAttribute(new Uint16Array(low), 1);
  for (let cj = 0; cj < parts; cj++) for (let ci = 0; ci < parts; ci++) {
    const pos = new Float32Array((C + 1) ** 2 * 3), nn = new Float32Array((C + 1) ** 2 * 3), uv = new Float32Array((C + 1) ** 2 * 2);
    for (let j = 0; j <= C; j++) for (let i = 0; i <= C; i++) {
      const gi = ci * C + i, gj = cj * C + j, v = j * (C + 1) + i, g = gj * n + gi;
      pos.set([X[gi], H[g], X[gj]], v * 3); nn.set(nrm.subarray(g * 3, g * 3 + 3), v * 3); uv.set([gi / (n - 1), gj / (n - 1)], v * 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const nx = Math.max(Math.min(0, X[ci * C + C]), X[ci * C]), nz = Math.max(Math.min(0, X[cj * C + C]), X[cj * C]);
    geo.setIndex(Math.hypot(nx, nz) > 1100 ? indexLow : index); geo.computeBoundingSphere();
    group.add(new THREE.Mesh(geo, mat));
  }
}
function roadMesh(track) {
  const W = [-8.3, -6.2, -3.2, 0, 3.2, 6.2, 8.3], cols = W.length, N = track.N;
  const pos = [], road = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const q = track.S[i % N];
    for (const d of W) { const drop = Math.abs(d) > 7 ? -.22 : 0; pos.push(q.p.x + q.rx * d, q.p.y + .02 + drop, q.p.z + q.rz * d); road.push(d, i * track.ds); }
    if (i < N) for (let k = 0; k < cols - 1; k++) { const a = i * cols + k, b = a + cols; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('road', new THREE.Float32BufferAttribute(road, 2));
  g.setIndex(idx); g.computeBoundingSphere();
  return g;
}
function roadDistance(track) {
  const size = 1280, n = 512, data = new Uint8Array(n * n * 4).fill(255), cell = size / n;
  for (const q of track.S) {
    const cx = (q.p.x / size + .5) * n, cz = (q.p.z / size + .5) * n, r = 40 / cell;
    for (let j = Math.max(0, (cz - r) | 0); j < Math.min(n, cz + r); j++) for (let i = Math.max(0, (cx - r) | 0); i < Math.min(n, cx + r); i++) {
      const d = Math.min(255, Math.hypot(i + .5 - cx, j + .5 - cz) * cell / 40 * 255), o = (j * n + i) * 4;
      if (d < data[o]) data[o] = d;
    }
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return { tex: t, size };
}
/* n adet çapraz kart */
function cardGeo(n) {
  const pos = [], uv = [], idx = [];
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI, c = Math.cos(a) / 2, s = Math.sin(a) / 2, o = k * 4;
    pos.push(-c, 0, -s, c, 0, s, -c, 1, -s, c, 1, s);
    uv.push(0, 1, 1, 1, 0, 0, 1, 0);                  // atlasta satır 0 = üst
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  }
  return { pos: new THREE.Float32BufferAttribute(pos, 3), uv: new THREE.Float32BufferAttribute(uv, 2), idx };
}
function instancedCards(cards) {
  const c = cardGeo(cards), g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', c.pos); g.setAttribute('uv', c.uv); g.setIndex(c.idx);
  return g;
}
/* list: [x,y,z,rastgele]*; kinds: [ad, yükseklik, renk] */
function plants(group, mat, list, kinds, cards, sink = .06) {
  const count = list.length / 4; if (!count) return;
  const veg = ASSETS.models.veg, g = instancedCards(cards);
  const pos = new Float32Array(count * 3), rect = new Float32Array(count * 4), size = new Float32Array(count * 3), tint = new Float32Array(count * 3);
  const rand = seeded(count);
  for (let i = 0; i < count; i++) {
    const [name, h, col] = kinds[(list[i * 4 + 3] * kinds.length) | 0], v = veg[name];
    const hh = h * (.65 + rand() * .7), shade = .8 + rand() * .4;
    pos.set([list[i * 4], list[i * 4 + 1] - hh * sink, list[i * 4 + 2]], i * 3);
    rect.set(v.uv, i * 4); size.set([hh * v.aspect, hh, rand() * 6.283], i * 3); tint.set([col[0] * shade, col[1] * shade, col[2] * shade], i * 3);
  }
  g.setAttribute('iPos', new THREE.InstancedBufferAttribute(pos, 3)); g.setAttribute('iRect', new THREE.InstancedBufferAttribute(rect, 4));
  g.setAttribute('iSize', new THREE.InstancedBufferAttribute(size, 3)); g.setAttribute('iTint', new THREE.InstancedBufferAttribute(tint, 3));
  g.instanceCount = count;
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; group.add(mesh);
}
function grassRing(group, U, road, spacing, count, scale, blades, wide) {
  const veg = ASSETS.models.veg, c = bladeClump(blades, wide), g = new THREE.InstancedBufferGeometry(), cell = new Float32Array(count * count * 2);
  g.setAttribute('position', c.pos); g.setAttribute('uv', c.uv); g.setIndex(c.idx);
  for (let j = 0; j < count; j++) for (let i = 0; i < count; i++) cell.set([i, j], (j * count + i) * 2);
  g.setAttribute('iCell', new THREE.InstancedBufferAttribute(cell, 2)); g.instanceCount = count * count;
  const names = ['tussock', 'meadow', 'heather'];
  const mat = shader(U, RING_V, BLADE_F, {
    uBlade: 1,
    uRoad: road.tex, uRoadSize: road.size, uCenter: new THREE.Vector2(), uSpacing: spacing, uCount: count, uScale: scale, uVeg: ASSETS.veg, uCut: .42,
    uRect: names.map(n => new THREE.Vector4(...veg[n].uv)), uAsp: new THREE.Vector3(...names.map(n => veg[n].aspect))
  }, { side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; group.add(mesh);
  return mesh;
}
function rockGeos() {
  return ASSETS.models.rocks.map(r => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(r.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(r.u.map((v, i) => i % 2 ? 1 - v : v), 2));
    return g;
  });
}
function instanced(group, geo, mat, list) {
  if (!list.length) return;
  const mesh = new THREE.InstancedMesh(geo, mat, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  list.forEach((it, i) => { q.setFromEuler(e.set(it.rx || 0, it.ry || 0, it.rz || 0)); m.compose(p.set(it.x, it.y, it.z), q, s.set(it.sx || it.s, it.sy || it.s, it.sz || it.s)); mesh.setMatrixAt(i, m); });
  /* r128 örnekli ağda sınır küresini hesaplamaz: elle veriyoruz */
  const c = new THREE.Vector3(); for (const it of list) c.add(p.set(it.x, it.y, it.z)); c.divideScalar(list.length);
  let r = 0; for (const it of list) r = Math.max(r, c.distanceTo(p.set(it.x, it.y, it.z)) + (it.s || it.sz || 1) * 1.5);
  mesh.geometry = geo.clone(); mesh.geometry.boundingSphere = new THREE.Sphere(c, r);
  group.add(mesh);
}
/* Builder ağı (köşe renkli) → dokulu taş */
function builderGeo(b) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(b.pos.length / 3 * 2), 2));
  g.computeBoundingSphere();
  return g;
}
function castle() {
  const b = new Builder(), stone = ['#d0cabc', '#bdb8ab', '#dcd5c4'], dark = '#181a1c';
  const box = (w, h, d, c, x, y, z) => b.add(new THREE.BoxGeometry(w, h, d).toNonIndexed(), c, x, y + h / 2, z);
  const tower = (x, z, r, h, roof) => {
    b.add(new THREE.CylinderGeometry(r, r * 1.1, h + 8, 18).toNonIndexed(), stone[0], x, h / 2 - 4, z);
    if (roof) b.add(new THREE.ConeGeometry(r * 1.18, r * 1.7, 18).toNonIndexed(), '#4c5662', x, h + r * .85, z);
    else for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; box(1, 1.4, 1, stone[2], x + Math.cos(a) * r * .92, h, z + Math.sin(a) * r * .92); }
    for (let y = 5; y < h - 2; y += 6) box(.6, 1.6, .4, dark, x, y, z + r);
  };
  box(26, 22, 16, stone[1], 0, -8, 0); box(14, 34, 12, stone[0], -4, -8, -2);
  for (let x = -13; x <= 13; x += 2.6) box(1.3, 1.5, 1, stone[2], x, 14, 7.6);
  for (let x = -10; x <= 2; x += 2.4) box(1.2, 1.4, 1, stone[2], x, 26, 3.6);
  for (let x = -9; x <= 9; x += 4.5) for (const y of [4, 9]) box(.8, 1.9, .3, dark, x, y, 8.1);
  tower(-14, 7, 4.2, 22, true); tower(14, 7, 3.8, 18, false); tower(8, -8, 5, 34, true); tower(-13, -8, 3, 16, false);
  box(36, 14, 1.8, stone[1], 0, -8, 20); box(1.8, 13, 26, stone[2], -18, -8, 7); box(1.8, 13, 26, stone[2], 18, -8, 7);
  return builderGeo(b);
}

/* ---------- sahne ---------- */
function buildWorld(R, track) {
  const th = THEMES[R.key], scene = new THREE.Scene(), terr = terrainOf(R), U = uniformsFor(R, th), rand = seeded(97);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 40, 24), shader(U, SKY_V, SKY_F, {}, { side: THREE.BackSide, depthWrite: false }));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  const ground = new THREE.Group(); scene.add(ground);
  terrainMeshes(R, terr, shader(U, TERRAIN_V, TERRAIN_F, {
    uGrass: ASSETS.grass, uGrassM: ASSETS.grassMean, uCliff: ASSETS.cliff, uCliffM: ASSETS.cliffMean, uSoil: ASSETS.soil, uSoilM: ASSETS.soilMean,
    uSnow: R.key === 'gecit' ? 640 : R.key === 'vadi' ? 760 : 9000
  }), ground);

  const roadTex = th.dirt ? ASSETS.gravel : ASSETS.asphalt;
  const road = new THREE.Mesh(roadMesh(track), shader(U, ROAD_V, ROAD_F, {
    uTex: roadTex, uTexM: th.dirt ? ASSETS.gravelMean : ASSETS.asphaltMean, uDirt: th.dirt ? 1 : 0, uWet: th.wet,
    cShoulder: th.dirt ? linear(th.dry).multiplyScalar(.8) : linear('#5d574a')
  }, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }));
  scene.add(road);
  const owned = [];

  if (R.data.sea != null) {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(15000, 15000, 1, 1), shader(U, WATER_V, WATER_F));
    water.rotation.x = -Math.PI / 2; water.position.y = R.data.sea; scene.add(water);
  }

  /* bitki örtüsü */
  const plantMat = shader(U, PLANT_V, PLANT_F, { uVeg: ASSETS.veg, uCut: .4 }, { side: THREE.DoubleSide });
  const pineKinds = [['pineB', 14, [.9, .95, .9]], ['pineC', 16, [.85, .92, .88]]], firKinds = [['firB', 15, [.8, .9, .85]], ['firC', 17, [.8, .9, .85]]], broad = [['broad', 8, [.9, .95, .7]]];
  const treeKinds = R.data.pine > .6 ? [...pineKinds, ...pineKinds, ...broad] : R.data.pine > .4 ? [...pineKinds, ...firKinds, ...broad] : [...broad, ...broad, ...pineKinds];
  plants(scene, plantMat, R.veg.trees, treeKinds, 3, .03);
  plants(scene, plantMat, R.veg.far, treeKinds, 2, .03);
  const tint = (hex, k) => { const c = linear(hex); return [c.r * k, c.g * k, c.b * k]; };
  plants(scene, plantMat, R.veg.bushes, [
    ['heather', 1.1, tint(th.heath, 10)], ['tussock', 1.1, tint(th.dry, 4.5)], ['tussock', .9, tint(th.grass2, 5)],
    ['bracken', .9, tint(th.dirt || R.key === 'kiyi' ? '#8a4e1e' : th.grass2, 3.2)], ['heather', .8, tint(th.grass, 9)], ['shrubA', 1.3, tint(th.grass2, 6)]
  ], 2, .1);
  const rroad = roadDistance(track); owned.push(rroad.tex);
  const rings = [grassRing(scene, U, rroad, .82, 100, 1, 9, 1.15), grassRing(scene, U, rroad, 2.05, 92, 1.15, 5, 3.6)];

  /* kayalar */
  const rockMat = shader(U, SOLID_V, SOLID_F, { uTex: ASSETS.rock, uTexM: ASSETS.rockMean, uColor: linear(th.rock).multiplyScalar(1.15), cMoss: linear(th.grass), uTri: 0, uMoss: .75 });
  const geos = rockGeos(), sets = new Map();
  const rk = R.veg.rocks;
  for (let i = 0; i < rk.length; i += 4) {
    const t = rk[i + 3], big = Math.pow((t * 7.31) % 1, 4), s = .5 + big * 6 + ((t * 3.7) % 1) * .9;
    const g = (t * 97 | 0) % geos.length, sector = (Math.atan2(rk[i + 2], rk[i]) / 6.2832 + .5) * 8 | 0, key = g * 16 + sector;
    if (!sets.has(key)) sets.set(key, { g, list: [] });
    sets.get(key).list.push({ x: rk[i], y: rk[i + 1] - s * .12, z: rk[i + 2], s, ry: t * 40 });
  }
  for (const { g, list } of sets.values()) instanced(scene, geos[g], rockMat, list);

  /* tel çit */
  const stoneMat = shader(U, SOLID_V, SOLID_F, { uTex: ASSETS.cliff, uTexM: ASSETS.cliffMean, uColor: v3(.5, .5, .5), cMoss: linear(th.grass), uTri: 1, uMoss: .25 }, { vertexColors: true });
  const wood = shader(U, SOLID_V, SOLID_F, { uTex: ASSETS.cliff, uTexM: ASSETS.cliffMean, uColor: linear('#57493a'), cMoss: linear(th.grass), uTri: 1, uMoss: .15 });
  const wire = shader(U, SOLID_V, SOLID_F, { uTex: ASSETS.cliff, uTexM: ASSETS.cliffMean, uColor: linear('#3a3834'), cMoss: linear(th.grass), uTri: 1, uMoss: 0 });
  const posts = [], wires = [];
  if (!th.dirt) for (let s = 0; s < track.length; s += 4) for (const side of [-1, 1]) {
    const p = track.at(s, side * (WALL + .5)), q = track.at(s + 4, side * (WALL + .5));
    const y = terr.height(p.x, p.z), y2 = terr.height(q.x, q.z);
    if (y < terr.waterY + .3) continue;
    posts.push({ x: p.x, y: y + .5, z: p.z, s: 1, ry: rand() * 3, rx: (rand() - .5) * .1, rz: (rand() - .5) * .1 });
    const dx = q.x - p.x, dz = q.z - p.z, len = Math.hypot(dx, y2 - y, dz);
    if (len < 7) for (const h of [.55, .95]) wires.push({ x: (p.x + q.x) / 2, y: (y + y2) / 2 + h, z: (p.z + q.z) / 2, sx: 1, sy: 1, sz: len, ry: Math.atan2(dx, dz), rx: 0 });
  }
  instanced(scene, new THREE.CylinderGeometry(.07, .09, 1.25, 6), wood, posts);
  instanced(scene, new THREE.BoxGeometry(.025, .025, 1), wire, wires);

  /* kale: start düzlüğünün karşısında, yüksekçe bir yerde */
  if (R.key === 'vadi' || R.key === 'kiyi') {
    const st = track.S[0];
    let best = null;
    for (let d = 130; d <= 380; d += 25) for (const off of [-190, -130, -90, -60, 60, 90, 130, 190]) {
      const x = st.p.x + st.tx * d + st.rx * off, z = st.p.z + st.tz * d + st.rz * off, y = terr.height(x, z);
      if (d < 190 || y < terr.waterY + 4 || y > st.p.y + 45 || Math.abs(off) / d > .75) continue;
      let clear = 1e9; for (let n = 0; n < track.N; n += 4) clear = Math.min(clear, Math.hypot(track.S[n].p.x - x, track.S[n].p.z - z));
      const score = y - d * .06 - Math.abs(off) * .03;
      if (clear > 55 && (!best || score > best.score)) best = { x, y, z, score };
    }
    if (best) { const m = new THREE.Mesh(castle(), stoneMat); m.position.set(best.x, best.y, best.z); m.rotation.y = Math.atan2(st.p.x - best.x, st.p.z - best.z) + .3; scene.add(m); }
  }

  /* start çizgisi: taş ayaklar ve ahşap kiriş */
  const st = track.S[0], a = new Builder();
  const yaw = new THREE.Matrix4().compose(v3(st.p.x, st.p.y, st.p.z), new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), Math.atan2(st.tx, st.tz)), v3(1, 1, 1));
  for (const side of [-1, 1]) for (let i = 0; i < 8; i++) a.add(boxGeo(1.25 - i * .03, .74, 1.25 - i * .03, .1), i % 2 ? '#c9c4b8' : '#aaa69c', side * (ROAD_HALF + 2), .37 + i * .74 - .2, 0, 0, i * .05, 0, yaw);
  a.add(boxGeo(ROAD_HALF * 2 + 6, .42, .5, .06), '#6e5b46', 0, 5.9, 0, 0, 0, 0, yaw);
  for (let i = -12; i < 12; i++) for (let j = 0; j < 2; j++) a.add(boxGeo(.54, .02, .54, .005), (i + j) % 2 ? '#e8e4d8' : '#242526', i * .54 + .27, .04, j * .54 - .27, 0, 0, 0, yaw);
  scene.add(new THREE.Mesh(builderGeo(a), stoneMat));

  /* arabalar için ışık ve sis */
  const sun = new THREE.DirectionalLight(new THREE.Color(...th.sunCol).multiplyScalar(1 / Math.max(...th.sunCol)), 1);
  sun.userData.power = Math.max(...th.sunCol) * .75;
  sun.userData.dir = U.uSunDir.value;
  scene.add(sun, sun.target, new THREE.HemisphereLight(new THREE.Color(...th.amb), linear(th.grass), 1.0));
  scene.fog = new THREE.FogExp2(linear(th.fog), th.fogDen * .6);

  return { key: R.key, scene, sun, terr, th, U, rings, R, owned };
}
/* doku ve gölgelendirici belleğini bırak (ortak varlıklar kalır) */
function disposeWorld(world) {
  world.owned.forEach(t => t.dispose());
  world.scene.traverse(o => {
    if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose();
    const m = o.material;
    if (m && !Object.values(MAT).includes(m)) m.dispose();
  });
}
/* bulut gölgesinin CPU karşılığı: arabalar da gölgeye girsin */
function cloudAt(world, x, z) {
  const t = world.U.uTime.value, N = ASSETS.noise.userData.n, raw = ASSETS.noise.userData.raw;
  const s = (u, v) => raw[((((v % 1) + 1) % 1) * N | 0) * N + ((((u % 1) + 1) % 1) * N | 0)];
  const u = x / 1100 + t * .0045, v = z / 1100 + t * .0017;
  return .16 + .84 * smooth(world.th.cloud[0], world.th.cloud[1], s(u, v) * .72 + s(u * 2.9 + .37, v * 2.9 + .37) * .28);
}
function animateWorld(world, t, cam) {
  world.U.uTime.value = t;
  const dir = new THREE.Vector3(); cam.getWorldDirection(dir);
  const l = Math.hypot(dir.x, dir.z) || 1;
  world.rings[0].material.uniforms.uCenter.value.set(cam.position.x + dir.x / l * 30, cam.position.z + dir.z / l * 30);
  world.rings[1].material.uniforms.uCenter.value.set(cam.position.x + dir.x / l * 80, cam.position.z + dir.z / l * 80);
}
function placeSun(world, x, y, z) {
  const d = world.sun.userData.dir;
  world.sun.target.position.set(x, y, z); world.sun.position.set(x + d.x * 60, y + d.y * 60, z + d.z * 60);
  world.sun.intensity = world.sun.userData.power * cloudAt(world, x, z);
}
/* yoldaysa yol yüksekliği, dışındaysa arazi */
function surfaceAt(world, track, x, z, hint) {
  const loc = track.locate(x, z, hint), road = track.at(loc.s, 0).y, ad = Math.abs(loc.d);
  const t = smooth(ROAD_HALF + 1.4, ROAD_HALF + 5, ad);
  const h = t > 0 ? road * (1 - t) + Math.max(world.terr.height(x, z), world.terr.waterY) * t : road + .02;
  return { ...loc, h };
}
