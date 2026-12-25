// Renk seçenekleri: Bozkır gerçek boya takımıdır (boya.js), ötekiler eski boyanın üstüne ton. Yeşiller (ot, yaprak), maviler (gök, su), gölge ve ışık ayrı ayrı boyanır; ten ve ahşap yerinde kalır.
// yesil / mavi: [renk kayması (derece), doygunluk, parlaklık], hepsi: [doygunluk, karşıtlık, parlaklık, siyahın yükselmesi]
const RENK = [
  { id: 'bozkir', ad: 'Bozkır', boya: 1, yesil: [0, 1, 1], mavi: [0, 1, 1], hepsi: [1, 1, 1, 0], golge: 0xffffff, isik: 0xffffff, ui: ['#2f241a', '#e6d5b2', '#b98d54', '#1b140d'] },
  { id: 'asil', ad: 'Eski', yesil: [0, 1, 1], mavi: [0, 1, 1], hepsi: [1, 1, 1, 0], golge: 0xffffff, isik: 0xffffff, ui: ['#4a2d26', '#f3dfb4', '#e2c48d', '#2b1c26'] },
  { id: 'canli', ad: 'Canlı', yesil: [-4, 1.1, 1.08], mavi: [4, 1.2, 1.05], hepsi: [1.12, 1.08, 1.06, 0], golge: 0xf0ecff, isik: 0xfffbec, ui: ['#7a2438', '#fff0b8', '#ffc861', '#33142b'] },
  { id: 'karanlik', ad: 'Karanlık', yesil: [26, .62, .72], mavi: [12, .7, .5], hepsi: [.9, 1.3, .8, 0], golge: 0xb4c4ec, isik: 0xffe2bd, ui: ['#1f1a24', '#cdb892', '#97805f', '#0f0c14'] },
  { id: 'soluk', ad: 'Soluk', yesil: [-4, .74, 1.12], mavi: [4, .74, 1.12], hepsi: [.76, .82, 1.1, .1], golge: 0xf2ecf8, isik: 0xfffaf0, ui: ['#6d5f57', '#f1e9d8', '#d3c5ab', '#3e3636'] },
  { id: 'guz', ad: 'Güz', yesil: [-58, 1.08, 1.05], mavi: [10, .6, 1], hepsi: [1.06, 1.05, 1.0, .01], golge: 0xf2dcea, isik: 0xffeedd, ui: ['#5a2a17', '#f6d9a0', '#dd9f50', '#2c1410'] },
  { id: 'masal', ad: 'Masal', yesil: [50, .62, 1.16], mavi: [66, .6, 1.12], hepsi: [.86, .84, 1.07, .08], golge: 0xe6d6ff, isik: 0xffe9ee, ui: ['#5b3f73', '#ffe6ea', '#f2b6c8', '#33234a'] }
];
const renk = {
  secili: 0, v: null,
  uni: { uYe: { value: new V3(0, 1, 1) }, uMa: { value: new V3(0, 1, 1) }, uHe: { value: new THREE.Vector4(1, 1, 1, 0) }, uGo: { value: new V3(1, 1, 1) }, uIs: { value: new V3(1, 1, 1) } },
  glsl: `uniform vec3 uYe,uMa,uGo,uIs; uniform vec4 uHe;
vec3 hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);return vec3(abs(q.z+(q.w-q.y)/(6.*d+1e-5)),d/(q.x+1e-5),q.x);}
vec3 rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
vec3 boya(vec3 c){
  vec3 h=hsv(max(c,vec3(0.))); float d=h.x*360., var=smoothstep(.04,.2,h.y);
  float ye=smoothstep(50.,66.,d)*(1.-smoothstep(150.,172.,d))*var, ma=smoothstep(150.,172.,d)*(1.-smoothstep(262.,290.,d));
  float gk=1.-uNight*.72;                          // gece zaten mavi: kayma orada kısılır
  h.x=fract(h.x+(uYe.x*ye+uMa.x*ma*gk)/360.); h.y=min(1.,h.y*mix(1.,uYe.y,ye)*mix(1.,mix(uMa.y,mix(1.,uMa.y,.3),uNight),ma)); h.z*=mix(1.,uYe.z,ye)*mix(1.,mix(uMa.z,1.,uNight*.6),ma);
  c=rgb(h); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,uHe.x);
  c=(c-.42)*mix(uHe.y,1.,uNight*.6)+.42; c=max(c,vec3(0.))*mix(uHe.z,1.,uNight*.8);
  c*=mix(uGo,uIs,smoothstep(.12,.78,l)); float ka=uHe.w*(1.-uNight*.65); return c*(1.-ka)+ka*vec3(1.,.97,1.); }
`,
  hedef(i) { const r = RENK[i], c = h => { _c1.set(h); return [_c1.r, _c1.g, _c1.b]; }; return [...r.yesil, ...r.mavi, ...r.hepsi, ...c(r.golge), ...c(r.isik)]; },
  sec(i, aninda) { this.secili = i; boya.sec(RENK[i].boya || 0); const h = document.documentElement.style; ['--wood', '--pap', '--pap2', '--ink'].forEach((k, j) => h.setProperty(k, RENK[i].ui[j])); if (aninda) this.v = this.hedef(i); },
  adim(dt) { const h = this.hedef(this.secili), v = this.v ??= h.slice(), u = this.uni; for (let i = 0; i < v.length; i++) v[i] = damp(v[i], h[i], 5, dt); u.uYe.value.fromArray(v, 0); u.uMa.value.fromArray(v, 3); u.uHe.value.fromArray(v, 6); u.uGo.value.fromArray(v, 10); u.uIs.value.fromArray(v, 13); }
};
