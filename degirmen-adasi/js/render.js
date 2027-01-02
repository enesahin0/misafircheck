// Piksel hattı: düşük çözünürlük MRT -> kontur + kenar ışığı + AO -> su -> parçacık -> tam sayı büyütme
const U = {
  uTime: { value: 0 }, uPass: { value: 0 }, uSun: { value: new V3(.5, .7, .3) }, uSunC: { value: new V3(1, 1, 1) }, uAmb: { value: new V3(.4, .4, .5) },
  uNight: { value: 0 }, uShadowM: { value: new M4 }, tShadow: { value: null }, uPL: { value: [...Array(8)].map(() => new THREE.Vector4(0, -99, 0, 1)) }, uPC: { value: [...Array(8)].map(() => new V3) },
  uWaterY: { value: .3 }, uUpp: { value: .06 }, uWind: { value: new THREE.Vector4(1, 0, 0, .4) }, uCloud: { value: 1 }, uSky0: { value: new V3 }, uSky1: { value: new V3 },
  tWater: { value: null }, tField: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocus: { value: new THREE.Vector4(0, 0, 0, 0) }, uRight: { value: new V3 }, uUp: { value: new V3 }, uWet: { value: 0 }, uEvVar: { value: 1 }, tYer: { value: null }, uFwd: { value: new V3 }, ...boya.uni,
  tKar: { value: null }, uKar: { value: 0 }, uKarY: { value: 0 }, uKir: { value: 0 }, uBuz: { value: 0 }, uSarkit: { value: 0 }, uCamur: { value: 0 }, uKap: { value: 0 }, uIsi: { value: 0 }, uGok: { value: 0 }, uYap: { value: new THREE.Vector4(1, 0, 0, 0) }, uOt: { value: new THREE.Vector4(1, 1, 1, 0) }, uDok: { value: new THREE.Vector4(0, 0, 0, 0) }, uSis: { value: new THREE.Vector4(0, 0, 0, 0) }, uYagis: { value: new THREE.Vector4(0, 0, 0, 0) }, uHed: { value: new V3(0, 0, 26) }, uKay: { value: new THREE.Vector2 }, uSimsek: { value: new V3 }, uDelik: { value: new V3 }, uKam: { value: new V3 }, uIz: { value: new THREE.Vector2 }
};
const GL_COMMON = `
uniform float uTime,uNight,uWaterY,uUpp,uCloud,uWet,uEvVar; uniform int uPass; uniform vec3 uSun,uSunC,uAmb,uSky0,uSky1,uRight,uUp,uFwd; uniform mat4 uShadowM;
uniform vec2 uIz; uniform vec4 uPL[8]; uniform vec3 uPC[8],uB[${B_N}]; uniform vec4 uWind,uFocus; uniform vec2 uRes;
uniform highp sampler2D tKar; uniform float uKar,uKarY,uKir,uBuz,uSarkit,uCamur,uKap,uIsi,uGok; uniform vec4 uYap,uOt,uDok,uSis,uYagis; uniform vec2 uKay; uniform vec3 uHed; uniform vec3 uSimsek,uDelik,uKam;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec4 karT(vec2 p){vec2 q=clamp((p+${HALF}.)*5.-.5,0.,${HALF * 10 - 1}.99);ivec2 i=ivec2(q);vec2 f=q-vec2(i);return mix(mix(texelFetch(tKar,i,0),texelFetch(tKar,i+ivec2(1,0),0),f.x),mix(texelFetch(tKar,i+ivec2(0,1),0),texelFetch(tKar,i+ivec2(1,1),0),f.x),f.y);}
float kad(float x,float n){return floor(x*n)/n;} float kes(float e,float x){return step(e,x);}`;
const GL_LIGHT = `
uniform highp sampler2D tShadow;
float shadow(vec3 P,vec3 N,float bias){
  vec4 s=uShadowM*vec4(P+N*bias,1.);vec3 q=s.xyz*.5+.5;
  if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;
  return texture(tShadow,q.xy).r<q.z-.0012?0.:1.;}
float cloudSh(vec2 p){float n=vn((p-uWind.xy*uTime*.55)/7.)*.65+vn((p-uWind.xy*uTime*.6)/3.1+9.)*.35;return 1.-uCloud*smoothstep(.52,.6,n)*.34;}
// ışık üç, ateş beş basamak; gölge soğuğa kayar
vec3 light(vec3 a,vec3 N,vec3 P,float emi,float bias){
  float d=max(dot(N,uSun),0.),sh=0.;
  if(d>0.) sh=shadow(P,N,bias)*cloudSh(P.xz);
  float q=floor(clamp(d*sh,0.,1.)*3.+.5)/3.,am=floor((N.y*.5+.5)*3.+.35)/3.; vec3 c=a*(uAmb*mix(.78,1.12,am)+uSunC*q*.84); c=mix(c,c*vec3(.86,.92,1.14),(1.-q)*.5);
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w,l=length(v);if(l<r){float k=1.-l/r;k=k*k*(.45+.55*max(dot(N,v/l),0.));k=floor(k*5.+.5)/5.;c+=a*uPC[i]*k*1.9;}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); return mix(c,a*(emi>.75?1.25:1.35),e);
}`;
// eşyanın, damın, dalın üstünde kar ve kırağı; evin içine girmez
const GL_KAR = `
float gKar=0.;
void karla(inout vec3 c,inout vec3 N,vec3 P,float k){
  if(uEvVar>.5&&P.x>${HOUSE.x0 - .1}&&P.x<${HOUSE.x1 + .1}&&P.z>${HOUSE.z0 - .1}&&P.z<${HOUSE.z1 + .1}&&P.y<3.5) return;
  float n=vn(P.xz*4.3+P.y*2.),m=vn(P.xz*11.+P.y*7.); if(uKir>.02) c=mix(c,${boyaGL('kirac')},step(1.-uKir*(.06+.72*clamp(N.y,0.,1.)),m*.7+n*.3+.12)*.72);
  float dz=abs(P.z-(${((HOUSE.z0 + HOUSE.z1) / 2).toFixed(2)})),v=1.-dz/${((HOUSE.z1 - HOUSE.z0) / 2 + .62).toFixed(2)},dam=uEvVar>.5&&P.x>${HOUSE.x0 - .7}&&P.x<${HOUSE.x1 + .7}&&v>-.05&&abs(P.y-(${(HOUSE.eave - .42).toFixed(2)}+3.75*pow(max(v,0.),1.22)-.12))<.34?1.:0.;
  if(k>.02) c=mix(c,${boyaGL('kar')}*(.94+.06*step(.5,n)),gKar=step(1.12-k*.95,clamp(N.y*1.15+dam*.42*smoothstep(.55,.95,k),0.,1.)*(.72+.5*n))); if(gKar*dam*step(.6,k)>0.){ gKar=2.; N=normalize(vec3(0.,.8,P.z>${((HOUSE.z0 + HOUSE.z1) / 2).toFixed(2)}?.62:-.62)); }
}`;
const FSQ_V = `void main(){gl_Position=vec4(position.xy,0.,1.);}`;

function mat({ vd = '', vb = '', fd = '', fb = '', gd = null, uni = {}, attr = true, two = false, bias = '.05', kar = 'uKar' } = {}) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, side: two ? THREE.DoubleSide : THREE.FrontSide, uniforms: { ...U, ...uni },
    vertexShader: GL_COMMON + `${attr ? 'in vec4 aCol;' : ''} out vec3 vW,vN,vL; out vec4 vC; flat out vec3 vR;
${vd}
void main(){ vec3 p=position,n=normal; vec4 col=${attr ? 'aCol' : 'vec4(1.)'}; vec4 wp=modelMatrix*vec4(p,1.); vec3 wn=mat3(modelMatrix)*n; vR=vec3(0.);
${vb}
vW=wp.xyz; vL=p; vN=wn; vC=col; gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: GL_COMMON + GL_LIGHT + GL_KAR + `in vec3 vW,vN,vL; in vec4 vC; flat in vec3 vR; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
${fd}
void main(){ if(uPass==2&&vW.y<uWaterY) discard; ${gd === null && /discard/.test(fb) ? '' : `if(uPass==1){ ${gd || ''} o0=vec4(1.); return; }`} // gölgede boya hesaplanmaz
 vec3 N=normalize(vN),P=vW; vec4 C=vC; float edge=1.,bias=${bias};
${two ? 'if(!gl_FrontFacing) N=-N;' : ''}
${fb}
if(uPass==1){ o0=vec4(1.); return; }
${kar ? `if(C.a<.2) { karla(C.rgb,N,P,${kar}); if(gKar>1.) edge=.12; }` : ''}
o0=vec4(light(C.rgb,N,P,C.a,bias),1.); o1=vec4(N*.5+.5,edge); }`
  });
}
const fsq = (uni, frag, extra = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { ...U, ...uni }, vertexShader: FSQ_V, fragmentShader: GL_COMMON + frag, ...extra });

const _sr = new V3, _su = new V3;
const R = {
  px: 3, W: 0, H: 0, yaw: Math.PI / 4, pitch: .56, zoom: 27, target: new V3(0, 1.8, 0), off: new THREE.Vector2,
  init(canvas) {
    const g = this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    g.outputColorSpace = THREE.LinearSRGBColorSpace; g.autoClear = false; g.setPixelRatio(1); g.setClearColor(0, 0);
    this.scene = new THREE.Scene; this.wet = new THREE.Scene; this.fx = new THREE.Scene; for (const s of [this.scene, this.wet, this.fx]) s.matrixWorldAutoUpdate = false;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 150);
    this.sun = new THREE.OrthographicCamera(-20, 20, 20, -20, 1, 130); this.refl = new THREE.OrthographicCamera; this.refl.matrixAutoUpdate = this.refl.matrixWorldAutoUpdate = false;
    const near = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
    const half = g.extensions.has('EXT_color_buffer_float') || g.extensions.has('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.A = new THREE.WebGLMultipleRenderTargets(4, 4, 2, near); this.A.texture[0].type = half; for (const t of this.A.texture) { t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; }
    this.A.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); this.A.depthTexture.minFilter = this.A.depthTexture.magFilter = THREE.NearestFilter;
    this.C = new THREE.WebGLRenderTarget(4, 4, { ...near, type: half, depthBuffer: false }); this.D = new THREE.WebGLRenderTarget(4, 4, { ...near, type: half, depthBuffer: false });
    this.M = new THREE.WebGLRenderTarget(4, 4, near);
    this.S = new THREE.WebGLRenderTarget(1024, 1024, near); this.S.depthTexture = new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType);
    this.dummy = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.dummy.needsUpdate = true; U.tShadow.value = this.dummy;
    this.fsScene = new THREE.Scene; this.fsCam = new THREE.Camera; this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); this.quad.frustumCulled = false; this.fsScene.add(this.quad);
    // çizim yolu: dünya -> kenar çizgisi ve gök (C) -> köşe gölgesi (D) -> su ve parçacık -> ekran
    const Z = { value: this.A.depthTexture };
    this.edge = fsq({ tC: { value: this.A.texture[0] }, tN: { value: this.A.texture[1] }, tD: Z, uYaw: { value: 0 } }, `
uniform sampler2D tC,tN; uniform highp sampler2D tD; uniform float uYaw; out vec4 o;
const float RG=149.; ivec2 hi;
float dz(ivec2 p){return texelFetch(tD,clamp(p,ivec2(0),hi),0).r*RG;}
vec4 nm(ivec2 p){vec4 n=texelFetch(tN,clamp(p,ivec2(0),hi),0);n.xyz=n.xyz*2.-1.;return n;}
vec3 sky(vec2 p){
  vec2 u=p/uRes; float y=u.y; vec3 c=mix(uSky1,uSky0,clamp(y*1.05,0.,1.)); vec2 w=(p+uIz-uRes*.5)/uRes.x*230.;
  vec2 q=vec2(w.x+uYaw*260.,w.y); vec2 sq=q*1.1,si=floor(sq),sf=fract(sq)-.5; float st=h21(si); if(st>.9972) c+=uNight*(.4+.6*fract(st*913.))*smoothstep(.42,.08,length(sf))*(.75+.25*sin(uTime*1.6+st*900.));
  vec2 k=q/vec2(78.,26.)+vec2(uTime*.02,0.); float n=vn(k)*.55+vn(k*2.3+4.)*.27+vn(k*5.1)*.12+vn(k*11.3+2.)*.06;
  float cl=floor(smoothstep(.5-uKap*.3,.78,n)*2.+.5)/2.;
  c=mix(c,mix(mix(${boyaGL('bulut')}*1.02,${boyaGL('kapali')},uKap)+uSky1*.12,uSky1*1.12+.015,uNight),cl*.6);
  if(uGok>.02){ vec2 e=(u-vec2(.5,.02))*vec2(uRes.x/uRes.y,1.); float r=(length(e)-min(.72,.46*uRes.x/uRes.y+.12))/.085; if(r>0.&&r<1.) c+=(.5+.5*cos(6.283*(r*.86+vec3(.0,.67,.33))))*uGok*.34*sin(r*3.14); }
  if(uSimsek.z>0.){ float k1=(vn(vec2(y*5.,uSimsek.y))-.5)*.22+(vn(vec2(y*24.,uSimsek.y+9.))-.5)*.05,ww=abs(u.x-uSimsek.x-k1)*230.; c+=vec3(.16,.18,.26)*exp(-ww*.05); if(ww<1.2&&y>.08) c=vec3(1.1,1.12,1.25); }
  return c;}
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy); hi=ivec2(uRes)-1; float d=dz(p); vec4 n=nm(p);
  if(d>RG*.9995){ o=vec4(sky(gl_FragCoord.xy),1.); return; }
  vec3 c=texelFetch(tC,p,0).rgb; float ao=0.;
  vec3 v3=vec3(dot(n.xyz,uRight),dot(n.xyz,uUp),-dot(n.xyz,uFwd)); float occ=0.;
  for(int i=0;i<12;i++){ float a=float(i)*2.4,r=(1.5+float(i)*.6); ivec2 q=p+ivec2(round(vec2(cos(a),sin(a))*r)); vec3 v=vec3(vec2(q-p)*uUpp,d-dz(q)); float l=length(v); occ+=max(0.,dot(v3,v/max(l,1e-3))-.16)*smoothstep(1.5,.5,l); }
  ao=clamp(occ/12.*2.6,0.,1.)*.55*mix(.55,1.,step(.3,n.a)); ao=floor(ao*3.+.5)/3.;
  float far=0.,thr=max(.26,uUpp*4.); for(int i=0;i<4;i++){ ivec2 s=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1); float e=dz(p+s)-d; far=max(far,smoothstep(thr,thr*1.6,e)); }
  float uz=smoothstep(.08,.17,uUpp); ao*=1.-uz*.45; c=mix(c,c*vec3(.5,.44,.5),far*smoothstep(.2,.9,n.a)*.55*(1.-uz*.6)); // uzaktan bakınca küçük eşyanın kenarı ve köşe gölgesi yumuşar
  o=vec4(c,1.-ao); }`);
    this.kose = fsq({ tC: { value: this.C.texture }, tZ: Z }, `uniform sampler2D tC; uniform highp sampler2D tZ; out vec4 o; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 c=texelFetch(tC,p,0);
  if(texelFetch(tZ,p,0).r<.9995) c.rgb*=mix(vec3(.5,.45,.52),vec3(1.),c.a); o=vec4(c.rgb,1.); }`);
    this.final = fsq({ tD: { value: this.D.texture }, uPx: { value: 3 }, uOff: { value: this.off }, uFlash: { value: 0 }, tZ: Z }, `
uniform sampler2D tD; uniform highp sampler2D tZ; uniform float uPx,uFlash; uniform vec2 uOff; out vec4 o;
void main(){ vec2 q=gl_FragCoord.xy/uPx+uOff+1.; if(uIsi>.05) q.x+=sin(q.y*.14+uTime*5.)*vn(vec2(q.y*.03,uTime*.7))*uIsi*1.6; vec2 u=q/uRes-.5; float z=textureLod(tZ,clamp(q/uRes,0.,1.),0.).r;
vec3 c=texelFetch(tD,clamp(ivec2(floor(q)),ivec2(0),ivec2(uRes)-1),0).rgb;
 c+=uFlash*vec3(.5,.55,.7);
 if(uSis.x>.01||uSis.y>.01){ vec2 s=(q-uRes*.5)*uUpp; vec3 P=uKam+uRight*s.x+uUp*s.y+uFwd*(1.+z*149.); vec3 fc=mix(uSky0,uSky1,.62)*1.06+.03*(1.-uNight); float f; if(z>.9995) f=uSis.x*(.45+.4*vn((q+uIz)*.004+uKay*.05))+uSis.y*.4; else { float n=vn(P.xz*.32-uKay*.1)*.6+vn(P.xz*.8-uKay*.2+P.y*.7)*.4; f=max(uSis.x*clamp(1.18-P.y*.13,.2,1.)*(.3+.85*n),uSis.y*(.22+.4*vn(vec2(dot(P.xz,uWind.xy)*.35-uTime*3.4,P.y*1.6)))); } c=mix(c,fc,clamp(f,0.,.86)); }
 c*=1.-dot(u,u)*.22; c=max(c,vec3(0.)); c=c/(1.+max(vec3(0.),c-.84)*.6);
  o=vec4(c,1.); }`);
  },
  resize() {
    const w = Math.max(2, innerWidth), h = Math.max(2, innerHeight), dpr = Math.min(devicePixelRatio || 1, 3), cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    const px = Math.max(1, Math.round(1.5 * dpr)); // bir oyun pikseli, ekranda bir buçuk nokta
    this.gl.setSize(cw, ch, false); this.rp = px; this.W = Math.ceil(cw / px) + 3; this.H = Math.ceil(ch / px) + 3; this.cssPx = px / dpr;
    for (const t of [this.A, this.C, this.D, this.M]) t.setSize(this.W, this.H); U.uRes.value.set(this.W, this.H);
  },
  view() {                             // kamerayı piksel ızgarasına kilitle, kalanı son geçişte kaydır
    const c = this.cam, upp = this.zoom / Math.min(this.H, this.W * .78), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    this.upp = upp; U.uUpp.value = upp;
    const f = U.uFwd.value.set(-Math.sin(this.yaw) * cp, -sp, -Math.cos(this.yaw) * cp), r = U.uRight.value.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), u = U.uUp.value.crossVectors(r, f);
    const a = this.target.dot(r) / upp, b = this.target.dot(u) / upp, ia = Math.floor(a), ib = Math.floor(b); this.off.set(a - ia, b - ib);
    // ızgara izi: ada kayınca nokta deseni ve gökyüzü de onunla aynı tam piksel kayar; yakınlaşma ve dönüş izi oynatmaz
    const o = this.eskiT; const ka = ia - Math.floor(o.dot(r) / upp), kb = ib - Math.floor(o.dot(u) / upp); if (Math.abs(ka) + Math.abs(kb) < 2e4) { U.uIz.value.x += ka; U.uIz.value.y += kb; } o.copy(this.target); // açılıştaki ilk kare sayılmaz: iz milyonlara çıkınca bulutlar şeride dönüyordu
    c.position.copy(this.target).addScaledVector(r, (ia - a) * upp).addScaledVector(u, (ib - b) * upp).addScaledVector(f, -72);
    c.quaternion.setFromRotationMatrix(_m.makeBasis(r, u, _t.copy(f).negate()));
    c.right = this.W * upp / 2; c.left = -c.right; c.top = this.H * upp / 2; c.bottom = -c.top; c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    this.edge.uniforms.uYaw.value = this.yaw; U.uKam.value.copy(c.position);
  },
  // ekran (css px) <-> dünya
  ray(cx, cy, o) {
    const s = this.upp / this.cssPx, x = (cx - innerWidth / 2) * s, y = (innerHeight / 2 - cy) * s;
    return (o || new V3).copy(this.target).addScaledVector(U.uRight.value, x).addScaledVector(U.uUp.value, y).addScaledVector(U.uFwd.value, -70);
  },
  toScreen(v) { _t.copy(v).sub(this.target); const s = this.cssPx / this.upp; return [innerWidth / 2 + _t.dot(U.uRight.value) * s, innerHeight / 2 - _t.dot(U.uUp.value) * s, _t.dot(U.uFwd.value)]; },
  pass(m, target) { this.quad.material = m; this.gl.setRenderTarget(target); this.gl.render(this.fsScene, this.fsCam); },
  draw() {
    const g = this.gl, { cam, sun, refl } = this, L = U.uSun.value; for (const s of [this.scene, this.wet, this.fx]) s.updateMatrixWorld();
    // yük bölünür: gölge bir karede, su yansıması öbüründe çizilir
    const sira = (this.say = (this.say || 0) + 1) < 8 ? 2 : this.say % 2;
    if (sira) {
    // gölge
    // gölge haritası bakılan yerin üstünde durur; tam nokta adımlarıyla kayar ki titremesin
    { const q = Math.ceil(clamp(this.zoom * 1.3, 17, 39) / 4) * 4; if (sun.right !== q) { sun.right = sun.top = q; sun.left = sun.bottom = -q; sun.updateProjectionMatrix(); } sun.up.set(0, 1, 0); sun.position.copy(L).multiplyScalar(62); sun.lookAt(0, 0, 0); sun.updateMatrixWorld(true); const E = sun.matrixWorld.elements, tx = q * 2 / 1024, sr = _sr.set(E[0], E[1], E[2]), su = _su.set(E[4], E[5], E[6]); _t.copy(this.target); const a = Math.round(_t.dot(sr) / tx) * tx, b = Math.round(_t.dot(su) / tx) * tx; sun.position.addScaledVector(sr, a).addScaledVector(su, b); sun.updateMatrixWorld(true); }
    const r = U.uRight.value.clone(), u = U.uUp.value.clone(), f = U.uFwd.value.clone(), e = sun.matrixWorld.elements;
    U.uRight.value.set(e[0], e[1], e[2]); U.uUp.value.set(e[4], e[5], e[6]); U.uFwd.value.set(-e[8], -e[9], -e[10]);
    U.uPass.value = 1; U.tShadow.value = this.dummy; g.setRenderTarget(this.S); g.clear(); for (const o of this.golgesiz) { o._v = o.visible; o.visible = false; } arazi.sade(true); yaprakSay(.5); g.render(this.scene, sun); arazi.sade(false); yaprakSay(1); for (const o of this.golgesiz) o.visible = o._v;
    U.uShadowM.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse); U.tShadow.value = this.S.depthTexture;
    U.uRight.value.copy(r); U.uUp.value.copy(u); U.uFwd.value.copy(f);
    }
    // ana görüntü
    U.uPass.value = 0; g.setRenderTarget(this.A); g.clear(); g.render(this.scene, cam);
    // gölet yansıması: dünyayı su düzleminde ters çevir
    if (this.reflect !== false && sira !== 1 && this.suVar()) {
      const y = U.uWaterY.value; refl.matrixWorldInverse.copy(cam.matrixWorldInverse).multiply(_m.set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1)); refl.matrixWorld.copy(refl.matrixWorldInverse).invert();
      refl.projectionMatrix.copy(cam.projectionMatrix); refl.projectionMatrix.elements[0] *= -1; refl.projectionMatrix.elements[12] *= -1; refl.projectionMatrixInverse.copy(refl.projectionMatrix).invert();
      U.uPass.value = 2; g.setRenderTarget(this.M); g.clear(); for (const o of this.noRefl) { o._v = o.visible; o.visible = false; } const giz = this.yansimaz(); arazi.sade(true); yaprakSay(.5); g.render(this.scene, refl); arazi.sade(false); yaprakSay(1); for (const o of giz) o.visible = true; for (const o of this.noRefl) o.visible = o._v;
    }
    U.uPass.value = 0; this.pass(this.edge, this.C); this.pass(this.kose, this.D);
    g.setRenderTarget(this.D); g.render(this.wet, cam); g.render(this.fx, cam);
    this.final.uniforms.uPx.value = this.rp; this.pass(this.final, null);
  },
  // suyun geçtiği yerlerden seyrek noktalar: ekranda su yoksa yansıma hiç çizilmez, suya düşemeyecek kadar uzak şey de atlanır
  suNok() { if (this.sn) return this.sn; const L = [], n = water.N; for (let j = 0; j < n; j += 5) for (let i = 0; i < n; i += 5) { let w = 0; for (let v = 0; v < 5 && !w; v++) for (let u = 0; u < 5; u++) { const k = Math.min(n - 1, j + v) * n + Math.min(n - 1, i + u); if (water.act[k] && water.d[k] > .03) { w = 1; break; } } if (w) L.push(water.wx(i + 2), water.wx(Math.min(n - 1, j + 2))); } return this.sn = L; },
  suVar() { const L = this.suNok(), r = U.uRight.value, u = U.uUp.value, T = this.target, a = this.W * this.upp / 2 + 1, b = this.H * this.upp / 2 + 1; for (let i = 0; i < L.length; i += 2) { const x = L[i] - T.x, y = -T.y, z = L[i + 1] - T.z; if (Math.abs(x * r.x + z * r.z) < a && Math.abs(x * u.x + y * u.y + z * u.z) < b) return true; } return false; },
  yansimaz() {
    const L = this.suNok(), giz = [], eg = 1 / Math.tan(Math.max(.3, this.pitch)) + .15;
    for (const o of this.scene.children) {
      if (!o.visible || o.frustumCulled === false && o.isMesh) continue; const c = o.userData.yn ??= { n: -1 }, im = o.isMesh ? o.geometry.id : o.children.length;
      if (c.n !== im) { c.n = im; c.x = NaN; const B = new THREE.Box3().setFromObject(o); if (B.isEmpty()) { c.r = 0; c.h = 0; } else { const p = o.position; c.ox = (B.min.x + B.max.x) / 2 - p.x; c.oz = (B.min.z + B.max.z) / 2 - p.z; c.r = Math.hypot(B.max.x - B.min.x, B.max.z - B.min.z) / 2 + .6; c.h = B.max.y - p.y + .5; if (o.rotation.y || Math.abs(c.ox) + Math.abs(c.oz) < 1.5) { c.r += Math.hypot(c.ox, c.oz); c.ox = c.oz = 0; } } }
      const p = o.position; if (Math.abs(p.x - c.x) + Math.abs(p.z - c.z) + Math.abs(p.y - c.y) > .25 || c.x !== c.x || c.eg !== eg) { c.x = p.x; c.y = p.y; c.z = p.z; c.eg = eg; const X = p.x + c.ox, Z = p.z + c.oz, R = c.r + 1 + Math.max(0, p.y + c.h) * eg; c.uz = true; for (let i = 0; i < L.length; i += 2) { const a = L[i] - X, b = L[i + 1] - Z; if (a * a + b * b < R * R) { c.uz = false; break; } } }
      if (c.uz) { o.visible = false; giz.push(o); }
    } return giz;
  },
  eskiT: new V3, noRefl: [], golgesiz: []
};

// Su yüzeyi malzemesi: kırılma, yansıma, köpük, akış çizgileri, kostik
function waterMat() {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { ...U, tC: { value: R.C.texture }, tD: { value: R.A.depthTexture }, tM: { value: R.M.texture } },
    vertexShader: GL_COMMON + `uniform highp sampler2D tWater; out vec3 vW,vN; out vec3 vF;
vec4 g(ivec2 i){return texelFetch(tWater,clamp(i,ivec2(0),ivec2(${water.N - 1})),0);}
void main(){ ivec2 i=ivec2(position.xy); vec4 w=g(i); vec2 xz=-${HALF}.+(position.xy+.5)*${water.S}; if(i.x==${water.N - 1}) xz.x=${HALF}.;
 vN=normalize(vec3(g(i-ivec2(1,0)).x-g(i+ivec2(1,0)).x,${(water.S * 2).toFixed(2)},g(i-ivec2(0,1)).x-g(i+ivec2(0,1)).x));
 vW=vec3(xz.x,w.x,xz.y); vF=vec3(w.y,w.zw); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: GL_COMMON + GL_LIGHT + `in vec3 vW,vN,vF; uniform sampler2D tC,tM; uniform highp sampler2D tD; out vec4 o; const float RG=149.;
float flowN(vec2 p,vec2 v,float s){float a=fract(uTime*.5),b=fract(uTime*.5+.5);vec2 st=normalize(v+vec2(.001))*1.;vec2 q=vec2(dot(p,vec2(-st.y,st.x))*2.4,dot(p,st)*.9);
  float sp=length(v)*1.; return mix(vn((q-vec2(0,a*sp*2.))*s),vn((q-vec2(0,b*sp*2.))*s+17.),abs(a*2.-1.));}
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy); float z=gl_FragCoord.z*RG,s=texelFetch(tD,p,0).r*RG; if(s<z) discard;
  float sp=length(vF.yz);
  // küçük dalgacıklar simülasyonun normaline eklenir
  vec2 w1=vW.xz*1.7+uWind.xy*uTime*.7,w2=vW.xz*3.1-uWind.yx*uTime*.5; float am=.05+.16*uWind.z+.05*min(sp,2.);
  vec3 N=normalize(vN+vec3(vn(w1)-.5+vn(w2)-.5,0.,vn(w1+31.)-.5+vn(w2+7.)-.5)*am);
  float th=(s-z)*-uFwd.y;                       // dikey derinlik
  ivec2 rf=p+ivec2(round(vec2(N.x*uRight.x+N.z*uRight.z,N.x*uUp.x+N.z*uUp.z)*min(th,1.)*9.));
  float s2=texelFetch(tD,clamp(rf,ivec2(0),ivec2(uRes)-1),0).r*RG; if(s2<z){rf=p;s2=s;} float t2=(s2-z)*-uFwd.y;
  vec3 under=texelFetch(tC,clamp(rf,ivec2(0),ivec2(uRes)-1),0).rgb;
  float sh=shadow(vW,vec3(0,1,0),.05)*cloudSh(vW.xz); vec3 L=uAmb*1.05+uSunC*max(uSun.y,0.)*(.35+.65*sh);
  // kostik ağı
  vec2 cq=vW.xz*1.5; float ca=abs(vn(cq+uTime*.5)-.5)+abs(vn(cq*1.3-uTime*.4+5.)-.5); under*=1.+step(ca,.13)*.38*sh*(1.-uNight)*smoothstep(.04,.3,t2)*smoothstep(1.5,.4,t2);
  float k=clamp(1.-exp(-t2*1.55),0.,1.); k=floor(k*5.+.5)/5.;
  vec3 deep=mix(${boyaGL('su1')},${boyaGL('su2')},clamp(t2*.75,0.,1.)); vec3 c=mix(under*mix(vec3(1.),${boyaGL('suTon')},min(k*2.,1.)),deep*L,k*.86);
  // yansıma
  vec2 off=vec2(N.x*uRight.x+N.z*uRight.z,N.x*uUp.x+N.z*uUp.z)*vec2(16.,34.); ivec2 rp=ivec2(int(uRes.x)-1-p.x-int(round(off.x)),p.y+int(round(off.y+(vW.y-uWaterY)/uUpp)));
  vec4 rc=texelFetch(tM,clamp(rp,ivec2(0),ivec2(uRes)-1),0); vec3 skyc=mix(uSky0,uSky1,.45)*1.02;
  float fr=.24+.5*pow(1.-max(dot(N,-uFwd),0.),2.5); fr=floor(fr*8.+.5)/8.; fr*=smoothstep(.02,.2,th); c=mix(c,mix(skyc,rc.rgb,rc.a),fr);
  // güneş / ay pırıltısı
  vec3 H=normalize(uSun-uFwd); float sg=dot(normalize(N+vec3(vn(vW.xz*5.+uTime)-.5,0.,vn(vW.zx*5.-uTime*.8)-.5)*.22),H); c+=uSunC*step(.9935,sg)*sh*1.1;
  // akış çizgileri ve köpük: hız, sığlık ve temas
  float f=flowN(vW.xz,vF.yz,1.7); c+=L*.13*step(.62,f)*smoothstep(.25,.9,sp);
  float turb=smoothstep(1.15,3.2,sp)*.62+smoothstep(.1,.35,1.-vN.y)*.35; float foam=step(1.-turb,f+.02);
  float sho=th+(vn(vW.xz*3.+uTime*.35)-.5)*.1; foam=max(foam,step(sho,.045+.035*sin(uTime*1.1+vW.x*1.7+vW.z)));
  c=mix(c,${boyaGL('kopuk')}*(L*.88+.05),foam*.86);
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-vW;float r=uPL[i].w*1.1,l=length(v);if(l<r){float kk=1.-l/r;vec3 h2=normalize(v/l-uFwd);c+=uPC[i]*(kk*kk*.12+step(.965,dot(normalize(N+vec3(vn(vW.xz*6.+uTime)-.5,0.,vn(vW.zx*6.-uTime)-.5)*.3),h2))*kk*.75);}}
  if(uBuz>.03){ vec2 kt=karT(vW.xz).rg; float n=vn(vW.xz*.7+3.),n2=vn(vW.xz*2.3); float bz=uBuz*1.55-min(sp,2.)*.24-n*.42-smoothstep(.05,.9,th)*.28; if(uDelik.z>0.&&length(vW.xz-uDelik.xy)<uDelik.z*(.85+.3*n2)) bz=-1.;
    if(bz>0.){ float al=floor(min(bz*3.2,1.)*3.+.5)/3.; vec3 ic=mix(${boyaGL('buz')},${boyaGL('buz2')},step(.56,n2)*.45); float cr=abs(vn(vW.xz*1.15+7.)-.5),c2=abs(vn(vW.xz*2.6)-.5); ic=mix(ic,${boyaGL('buz2')},step(cr,.014)*.9+step(c2,.012)*.35); ic=ic*L*.62; ic=mix(ic,skyc,.1); ic+=uSunC*step(.985,dot(normalize(vec3(n2-.5,2.4,n-.5)),H))*.35*sh;
      if(kt.y>.025+smoothstep(.3,.8,n*.7+n2*.3)*.14) ic=${boyaGL('kar')}*L*.97; c=mix(c,ic,clamp(al,0.,1.)); }
    else if(uDelik.z>0.&&bz<-.5&&length(vW.xz-uDelik.xy)>uDelik.z*.62) c=${boyaGL('buz2')}*L*.9; }
  o=vec4(c,1.); }`
  });
}
