// Görünüm tarzları. Her tarz ayrı bir çizim yoludur: ışık, gölge, renk takımı, ot, yaprak ve gerekirse şekiller değişir.
// Seçilen tarz açılışta okunur; gölgelendiriciler yalnız o tarz için derlenir, böylece telefonda boşa iş yapılmaz.
const TARZ = [
  { id: 'piksel', ad: 'Eski piksel', not: 'şimdiye kadarki hâli', eski: 1 },
  { id: 'gunisigi', ad: 'Gün ışığı', not: 'gerçekçi, yumuşak', isik: 'gercek', gun: 'gercek', boya: 0, renk: { s: .8, l: .98 }, agac: 'ince', ot: 'ince', ust: { su1: [.17, .40, .42, .9], su2: [.05, .19, .27, .9], suTon: [.74, .88, .86, .8], selale2: [.62, .74, .78, .9], selale3: [.36, .50, .56, .9], otKoyu: [.27, .36, .16, .45], otAcik: [.50, .52, .25, .45] }, pah: .035, puruz: 1, wrap: .22, golge: .11, ao: .95, isilti: .42, poz: 1.12, doy: 1.04, sicak: .03, kontrast: 1.05, detay: 1 },
  { id: 'puslu', ad: 'Puslu sabah', not: 'gerçekçi, ipek gibi', isik: 'gercek', gun: 'puslu', boya: 1, renk: { s: .82, l: 1.12 }, agac: 'ince', ot: 'ince', pah: .035, puruz: 1, wrap: .45, golge: .3, ao: .95, isilti: .6, poz: 1, doy: .95, sicak: .015, kontrast: 1, pus: .6, detay: .7, dof: .45 },
  { id: 'maket', ad: 'Maket', not: 'gerçekçi, minyatür', isik: 'gercek', gun: 'gercek', boya: 0, renk: { s: 1.02, l: 1.06 }, agac: 'ince', ot: 'ince', ust: { su1: [.12, .46, .52, .7], su2: [.04, .24, .36, .7], selale2: [.60, .80, .86, .8], selale3: [.34, .60, .70, .8], otKoyu: [.20, .40, .15, .6], otAcik: [.42, .60, .22, .6] }, pah: .05, puruz: 1, wrap: .3, golge: .15, ao: 1.1, isilti: .3, poz: 1.12, doy: 1.14, sicak: .035, kontrast: 1.1, dof: 1.25, detay: .45 },
  { id: 'duz', ad: 'Düz', not: 'afiş gibi, sade', isik: 'duz', gun: 'duz', boya: 0, renk: { s: .92, l: 1.12 }, agac: 'top', ot: 'yok', ust: { otKoyu: [.40, .55, .44, .92], otAcik: [.50, .63, .47, .92], otKuru: [.60, .69, .48, .92], yol1: [.76, .63, .48, .9], yol2: [.80, .68, .52, .9], su1: [.40, .68, .70, .9], su2: [.26, .52, .60, .9], suTon: [.8, .95, .95, .8], selale1: [.92, .97, .96, .9], selale2: [.66, .84, .84, .9], selale3: [.46, .70, .73, .9], yaprak1: [.80, .42, .30, .75], yaprak2: [.94, .64, .34, .75], yaprakSari: [.97, .78, .44, .75], cali1: [.30, .46, .40, .8], cali2: [.42, .58, .46, .8] }, puruz: 1, jit: .25, desensiz: 1, golge: 0, ao: 0, poz: 1, doy: 1, kontrast: 1, gokDuz: 1 },
  { id: 'kup', ad: 'Küp küp', not: 'dünya bloklardan', isik: 'yumusak', gun: 'canli', boya: 0, renk: { s: 1.06, l: 1.04 }, kup: 1, ust: { otKoyu: [.30, .52, .22, .7], otAcik: [.46, .68, .29, .7], selale2: [.50, .72, .90, .8], selale3: [.28, .52, .82, .8], su1: [.20, .46, .80, .8], su2: [.10, .28, .60, .8] }, agac: 'kup', ot: 'kup', wrap: .1, golge: .03, ao: .75, poz: 1.02, doy: 1.1, kontrast: 1.04 },
  { id: 'hamur', ad: 'Oyun hamuru', not: 'yuvarlak, yumuşacık', isik: 'gercek', gun: 'canli', boya: 0, renk: { s: 1.05, l: 1.16 }, agac: 'top', ot: 'kisa', ust: { otKoyu: [.36, .60, .32, .75], otAcik: [.54, .75, .38, .75], otKuru: [.66, .80, .42, .75], selale2: [.60, .82, .88, .8], selale3: [.36, .64, .76, .8] }, jit: .5, pah: .09, puruz: 1, desensiz: 1, hamur: 1, wrap: .5, golge: .24, ao: 1.15, isilti: .2, poz: 1.02, doy: 1.1, sicak: .02, kontrast: 1.02, dof: .5 },
  { id: 'cizgi', ad: 'Çizgi film', not: 'boyalı, ince çizgili', isik: 'cel', gun: 'canli', boya: 0, renk: { s: 1.12, l: 1.1 }, agac: 'iri', ot: 'iri', ust: { otKoyu: [.20, .48, .25, .8], otAcik: [.46, .72, .30, .8], otKuru: [.66, .82, .38, .8], selale2: [.62, .86, .93, .8], selale3: [.32, .66, .80, .8], cali1: [.20, .44, .28, .8], cali2: [.38, .64, .32, .8] }, jit: .6, puruz: 1, desensiz: .6, golge: .02, ao: .3, cizgi: .75, poz: 1.02, doy: 1.1, isilti: .25, kontrast: 1.02 },
  { id: 'suluboya', ad: 'Suluboya', not: 'kâğıda boyanmış', isik: 'yumusak', gun: 'acik', boya: 0, renk: { s: .84, l: 1.24 }, agac: 'yaprak', ot: 'seyrek', puruz: 1, desensiz: .4, wrap: .35, golge: .12, ao: .5, cizgi: .5, poz: 1.1, doy: 1, kontrast: .95, son: 'suluboya' },
  { id: 'yagli', ad: 'Yağlı boya', not: 'kalın fırça darbeleri', isik: 'yumusak', gun: 'gercek', boya: 1, renk: { s: 1.35, l: 1.2 }, agac: 'yaprak', ot: 'iri', puruz: 1, wrap: .25, golge: .1, ao: .7, isilti: .25, poz: 1.24, doy: 1.18, sicak: .03, kontrast: 1.1, son: 'yagli' },
  { id: 'temiz', ad: 'Temiz piksel', not: 'piksel, ama sakin', isik: 'basamak', gun: 'canli', boya: 0, renk: { s: .9, l: 1.05 }, agac: 'iri', ot: 'seyrek', ust: { otKoyu: [.34, .43, .27, .7], otAcik: [.52, .57, .33, .7], otKuru: [.64, .64, .38, .7] }, jit: .5, desensiz: .75, golge: 0, ao: .55, cizgi: .55, poz: 1, doy: 1, kontrast: 1, piksel: 1 }
];
const tz = (() => {
  let id = null; try { id = new URLSearchParams(location.search).get('tarz') || localStorage.getItem('degirmen-tarz'); } catch { }
  return TARZ.find(t => t.id === id) || TARZ[0];
})();
const tarzSec = id => { if (id === tz.id) return; try { localStorage.setItem('degirmen-tarz', id); } catch { } const u = new URL(location.href); if (u.searchParams.has('tarz')) { u.searchParams.delete('tarz'); location.replace(u); } else location.reload(); };

// Işığın saatle değişen renkleri [saat, güneş, ortam, gök üst, gök alt]
const GUNLER = {
  gercek: [
    [0, 0x4a68a8, 0x36456e, 0x0a1026, 0x24304f], [4.6, 0x4a68a8, 0x3a4872, 0x0e1530, 0x33405f], [6, 0xe09a70, 0x6a6584, 0x5a6c98, 0xf0b592], [7.6, 0xffcf9c, 0x7d8aa6, 0x7ba6cc, 0xf6dcbc], [11, 0xfff0d6, 0x8b9db8, 0x6ca6d6, 0xd4e6ee],
    [15, 0xffe6bc, 0x8b9ab4, 0x74a8d2, 0xe2e8e2], [17.3, 0xffbf80, 0x8286a2, 0x7e9cc4, 0xf7d2a6], [18.8, 0xf5915c, 0x6b6484, 0x5a5c8c, 0xf0a27a], [20, 0x5f6cae, 0x47517a, 0x20264a, 0x6b5c80], [21.3, 0x4a68a8, 0x374670, 0x0b112a, 0x28345a], [24, 0x4a68a8, 0x36456e, 0x0a1026, 0x24304f]],
  puslu: [
    [0, 0x5a6c92, 0x434f6a, 0x1a2230, 0x3a4658], [4.6, 0x5a6c92, 0x46526c, 0x1e2634, 0x465062], [6, 0xd8ac90, 0x857c80, 0x8b8a96, 0xe0c0a6], [7.6, 0xf0d2b2, 0xa09c98, 0xb2b4b4, 0xebdcc6], [11, 0xf2e6d0, 0xaaa8a2, 0xbac0c0, 0xeae4d6],
    [15, 0xf4e0c0, 0xaaa49a, 0xbabcb8, 0xeee2cc], [17.3, 0xf2c698, 0x9c9288, 0xaaa49e, 0xeccfa8], [18.8, 0xdc9a74, 0x7c7074, 0x7a7480, 0xd8a688], [20, 0x6c7294, 0x555c74, 0x343a4c, 0x7a6c78], [21.3, 0x5a6c92, 0x44506c, 0x1c2432, 0x3e4a5c], [24, 0x5a6c92, 0x434f6a, 0x1a2230, 0x3a4658]],
  canli: [
    [0, 0x4668b4, 0x3a4a80, 0x101a44, 0x2c4278], [4.6, 0x4668b4, 0x3e4e84, 0x141e4c, 0x3c5088], [6, 0xf0a080, 0x7a70a0, 0x6a78c0, 0xffbe9c], [7.6, 0xffd8a4, 0x8c9cc0, 0x6cb8ec, 0xffe6c0], [11, 0xfff4d8, 0x96acce, 0x58b4f0, 0xc6ecf8],
    [15, 0xffecc4, 0x96a8c8, 0x5cb2ec, 0xd6eef2], [17.3, 0xffc684, 0x8e94b8, 0x70a4dc, 0xffd8a0], [18.8, 0xff9464, 0x7870a4, 0x605cac, 0xffa884], [20, 0x6470c0, 0x4e5896, 0x2a2e6c, 0x8a62a0], [21.3, 0x4668b4, 0x3a4a80, 0x121c48, 0x304680], [24, 0x4668b4, 0x3a4a80, 0x101a44, 0x2c4278]],
  acik: [
    [0, 0x5c78b8, 0x5a6a9c, 0x33447c, 0x7084b4], [4.6, 0x5c78b8, 0x5e6ea0, 0x38487e, 0x7c8cb8], [6, 0xf0b090, 0x9488a8, 0x98a0c8, 0xfcd4b8], [7.6, 0xffdcb0, 0xa4a8c0, 0xa8d0e8, 0xfcecd4], [11, 0xfff2dc, 0xacb8cc, 0x9ccce8, 0xf4f4ea],
    [15, 0xffecd0, 0xacb4c6, 0xa4cee6, 0xf8f2e4], [17.3, 0xffcc98, 0xa4a2b6, 0xb0c0dc, 0xfce0bc], [18.8, 0xf8a480, 0x8c82a8, 0x8a88bc, 0xfabc9c], [20, 0x7880c0, 0x6c74a8, 0x4c5490, 0xa08cb4], [21.3, 0x5c78b8, 0x5a6a9c, 0x35467e, 0x7488b8], [24, 0x5c78b8, 0x5a6a9c, 0x33447c, 0x7084b4]],
  duz: [
    [0, 0x3c5a94, 0x48588c, 0x1c2850, 0x2c3c6c], [4.6, 0x3c5a94, 0x4c5c90, 0x222e58, 0x3c4a78], [6, 0xd08a6c, 0x9c8ca4, 0xe8a88c, 0xf4c8a4], [7.6, 0x9c8468, 0xacaab4, 0xf0d0ac, 0xf6e2c4], [11, 0x88785c, 0xb8bcc0, 0xbfe0dc, 0xdcefe6],
    [15, 0x8a7654, 0xb8b8b8, 0xc6e2da, 0xe6efe0], [17.3, 0x986c44, 0xb0a49c, 0xf2cc9c, 0xf6dcb4], [18.8, 0xa8604c, 0x90809c, 0xd88c84, 0xf0b090], [20, 0x4c5088, 0x646498, 0x40407c, 0x745c90], [21.3, 0x3c5a94, 0x48588c, 0x1e2a54, 0x304070], [24, 0x3c5a94, 0x48588c, 0x1c2850, 0x2c3c6c]]
};

// Renk takımını tarza göre yeniden karıştır (görüntüye filtre değil, boyanın kendisi)
if (!tz.eski) {
  const { s, l } = tz.renk, kar = c => { const g = c[0] * .3 + c[1] * .59 + c[2] * .11; return c.map(v => Math.max(0, (g + (v - g) * s) * l)); };
  // tarzın kendi fırça rengi: takım renginin üstüne belli oranda sürülür, kışın daha az
  const ustu = (k, c, o) => { const u = tz.ust?.[k]; return u ? c.map((v, i) => v + (u[i] - v) * u[3] * o) : c; };
  for (const k in BOYA) if (k !== 'ayar1' && k !== 'ayar2' && k !== 'golge' && k !== 'cizgi' && k !== 'kenar') BOYA[k] = BOYA[k].map(c => ustu(k, kar(c), /^yaprak/.test(k) ? 0 : 1)); // yaprağın tarz rengi yalnız güzün
  const h0 = boya.hex.bind(boya), bel = new Map, c = new THREE.Color; tz.boyat = M => { for (const T of M) for (const k in T) if (k !== 'golge') T[k] = T[k].map((v, i) => v && ustu(k, kar(v), /^yaprak/.test(k) ? +(i === 2) : i === 3 ? .35 : 1)); };
  boya.hex = h => { if (typeof h !== 'number') return h; const key = h + boya.takim * 16777216; let y = bel.get(key); if (y === undefined) { c.setHex(h0(h), THREE.LinearSRGBColorSpace); const v = kar([c.r, c.g, c.b]); c.setRGB(Math.min(1, v[0]), Math.min(1, v[1]), Math.min(1, v[2]), THREE.LinearSRGBColorSpace); y = c.getHex(THREE.LinearSRGBColorSpace); bel.set(key, y); } return y; };
}

// ---- Gölgelendirici parçaları ----
const nf = v => { const s = (+v).toFixed(4); return s; };
const GLT = {
  // kad: basamaklı ton ya da düz geçiş; kes: sert ya da yumuşak sınır
  ortak: `
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
${tz.eski || tz.piksel ? `float kad(float x,float n){return floor(x*n)/n;} float kes(float e,float x){return step(e,x);}` : `float kad(float x,float n){return ${tz.kup ? 'floor(x*n)/n' : `mix(clamp(x-.5/n,0.,1.),.4,${nf(tz.desensiz || 0)})`};} float kes(float e,float x){return ${tz.kup || tz.isik === 'duz' ? 'step(e,x)' : 'smoothstep(e-.07,e+.07,x)'};}`}`,
  bayer: tz.eski ? null : 'float bayer(){return .5;}',
  golge: tz.eski ? null : `
float shadow(vec3 P,vec3 N,float bias){
  vec4 s=uShadowM*vec4(P+N*bias,1.);vec3 q=s.xyz*.5+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;
  ${tz.golge ? `float a=ign(gl_FragCoord.xy)*6.283,r=${nf(tz.golge / 40)},o=0.; for(int i=0;i<8;i++){ float f=sqrt((float(i)+.5)/8.),t=a+float(i)*2.39996; vec2 d=vec2(cos(t),sin(t))*f*r; o+=texture(tShadow,q.xy+d).r<q.z-.0012-f*r*.6?0.:1.; } return o/8.;` : `return texture(tShadow,q.xy).r<q.z-.0012?0.:1.;`} }`,
  isik: tz.eski ? null : `
vec3 light(vec3 a,vec3 N,vec3 P,float emi,float bias){
  float nl=dot(N,uSun),d=max((nl+${nf(tz.wrap || 0)})/${nf(1 + (tz.wrap || 0))},0.),sh=0.;
  if(d>0.) sh=shadow(P,N,bias)*cloudSh(P.xz);
${{
    gercek: `  vec3 al=a*a, gok=uAmb*uAmb*(1.55+.75*uNight), yer=gok*vec3(.62,.5,.36)+uSunC*uSunC*.10*max(uSun.y,0.)*vec3(1.,.82,.58);
  vec3 c=al*(mix(yer,gok*vec3(.95,1.,1.08),N.y*.5+.5)+uSunC*uSunC*(2.15*d*sh));
  vec3 H=normalize(uSun-uFwd); float sp=pow(max(dot(N,H),0.),${tz.hamur ? '22.' : '34.'})*sh*step(0.,nl); c+=uSunC*uSunC*sp*${tz.hamur ? '.16' : '.05'};
  c+=al*pow(1.-max(dot(N,-uFwd),0.),3.)*gok*.8;
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w*1.25,l=length(v);if(l<r){float k=1.-l/r;k=k*k*k*(.3+.7*max(dot(N,v/l),0.));c+=al*uPC[i]*uPC[i]*k*5.2;}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); c=mix(c,al*(emi>.75?2.2:3.2),e);
  c*=${nf(tz.poz)}; c=(c*(2.35*c+.03))/(c*(2.2*c+.62)+.12); return sqrt(max(c,vec3(0.)));`,
    yumusak: `  vec3 c=a*(uAmb*mix(.7,1.16,N.y*.5+.5)+uSunC*d*sh*${tz.kup ? '.78' : '.82'}); ${tz.kup ? 'c*=abs(N.x)>.7?.84:abs(N.z)>.7?.94:1.;' : ''} c=mix(c,c*vec3(.88,.93,1.12),(1.-d*sh)*.5);
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w,l=length(v);if(l<r){float k=1.-l/r;c+=a*uPC[i]*k*k*(.45+.55*max(dot(N,v/l),0.))*1.45;}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); c=mix(c,a*(emi>.75?1.25:1.35),e); c*=${nf(tz.poz)}; return c;`,
    cel: `  float t=smoothstep(.10,.16,d*sh)*.62+smoothstep(.52,.6,d*sh)*.38; vec3 c=a*(uAmb*(.86+.2*smoothstep(-.2,.6,N.y))+uSunC*t*.66); c=mix(c,c*vec3(.84,.9,1.16),(1.-t)*.6);
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w,l=length(v);if(l<r){float k=1.-l/r;k=k*k*(.45+.55*max(dot(N,v/l),0.));k=smoothstep(.03,.07,k)*.16+smoothstep(.16,.2,k)*.24+smoothstep(.42,.48,k)*.4;c+=a*uPC[i]*k*1.5;}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); c=mix(c,a*(emi>.75?1.25:1.4),e); return c;`,
    duz: `  float t=step(.001,nl)*sh; float y=.86+.13*smoothstep(-.2,.9,N.y)+.07*(abs(N.z)-abs(N.x)); vec3 c=a*(uAmb*y+uSunC*step(.5,t)*.62); c=mix(c,c*vec3(.9,.94,1.1),1.-step(.5,t));
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w,l=length(v);if(l<r){float k=1.-l/r; c+=a*uPC[i]*(step(.12,k)*.22+step(.34,k)*.26+step(.58,k)*.3);}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); return mix(c,a*1.3,e);`,
    basamak: `  float q=floor(clamp(d*sh,0.,1.)*3.+.5)/3.,am=floor((N.y*.5+.5)*3.+.35)/3.; vec3 c=a*(uAmb*mix(.78,1.12,am)+uSunC*q*.84); c=mix(c,c*vec3(.86,.92,1.14),(1.-q)*.5);
  for(int i=0;i<8;i++){vec3 v=uPL[i].xyz-P;float r=uPL[i].w,l=length(v);if(l<r){float k=1.-l/r;k=k*k*(.45+.55*max(dot(N,v/l),0.));k=floor(k*5.+.5)/5.;c+=a*uPC[i]*k*1.9;}}
  float e=emi>.75?1.:(emi>.25?uNight:0.); return mix(c,a*(emi>.75?1.25:1.35),e);`
  }[tz.isik]}
}`,
  // malzemenin üstüne binen doku
  doku: tz.eski ? '' : tz.kup ? `if(C.a<.2&&doku>.5){ vec3 k=floor(vL*12.+.001-N*.02); C.rgb*=.90+.17*h21(k.xy+k.z*7.31); }` : tz.hamur ? `if(C.a<.2){ vec3 k=vW*2.6; float a=vn(k.xz+k.y)+.4*vn(k.zy*3.1),b=vn(k.yx+9.)+.4*vn(k.xz*3.3+5.); N=normalize(N+vec3(a-.7,0.,b-.7)*.20); }`
    : tz.detay ? `if(C.a<.2&&doku>.5){ vec3 k=vL; vec2 u=abs(N.y)>.6?k.xz:abs(N.x)>abs(N.z)?k.zy:k.xy; float g=vn(u*vec2(26.,4.5))*.5+vn(u*vec2(61.,9.))*.3+vn(u*17.)*.2,odun=smoothstep(.06,.2,C.r-C.b); C.rgb*=1.+(g-.5)*${nf(.62 * tz.detay)}*mix(.55,1.,odun); C.rgb*=.93+.14*vn(u*1.9+3.); N=normalize(N+vec3(g-.5,0.,vn(u*23.+7.)-.5)*${nf(.34 * tz.detay)}); } else if(C.a<.2&&doku>.2){ vec3 k=vW; vec2 u=abs(N.y)>.5?k.xz:abs(N.x)>abs(N.z)?k.zy:k.xy; float a=vn(u*5.),b=vn(u*13.+a*2.),g=vn(u*37.+b*2.),f=a*.4+b*.35+g*.25; C.rgb*=1.+(f-.5)*${nf(.75 * tz.detay)}; N=normalize(N+vec3(vn(u*19.)-.5,0.,vn(u*19.+31.)-.5)*${nf(.5 * tz.detay)}); }` : ''
};

// Kenar, ortam gölgesi ve gök: düşük çözünürlük kısıtı olmayan tarzlar için
GLT.kenar = () => `
uniform sampler2D tC,tN; uniform highp sampler2D tD; uniform float uYaw; out vec4 o;
const float RG=109.; ivec2 hi;
float dz(ivec2 p){return texelFetch(tD,clamp(p,ivec2(0),hi),0).r*RG;}
vec4 nm(ivec2 p){vec4 n=texelFetch(tN,clamp(p,ivec2(0),hi),0);n.xyz=n.xyz*2.-1.;return n;}
vec3 sky(vec2 p){
  vec2 u=p/uRes; float y=u.y; vec3 c=mix(uSky1,uSky0,clamp(y*1.05,0.,1.)); float olc=.066/max(uUpp,.004); vec2 w=(p+uIz-uRes*.5)/uRes.x*230.;
  ${tz.gokDuz ? '' : `vec2 q=vec2(w.x+uYaw*260.,w.y); vec2 sq=q*1.1,si=floor(sq),sf=fract(sq)-.5; float st=h21(si); if(st>.9972) c+=uNight*(.4+.6*fract(st*913.))*smoothstep(.42,.08,length(sf))*(.75+.25*sin(uTime*1.6+st*900.));
  vec2 k=q/vec2(78.,26.)+vec2(uTime*.02,0.); float n=vn(k)*.55+vn(k*2.3+4.)*.27+vn(k*5.1)*.12+vn(k*11.3+2.)*.06;
  float cl=${tz.isik === 'cel' ? 'smoothstep(.5-uKap*.3,.53-uKap*.3,n)*.7+smoothstep(.6-uKap*.3,.63-uKap*.3,n)*.3' : tz.kup ? 'step(.56-uKap*.3,vn(floor(k*vec2(9.,7.))/vec2(9.,7.)))' : tz.piksel ? 'floor(smoothstep(.5-uKap*.3,.78,n)*2.+.5)/2.' : 'smoothstep(.46-uKap*.3,.86-uKap*.2,n)'};
  c=mix(c,mix(mix(${boyaGL('bulut')}*1.02,${boyaGL('kapali')},uKap)+uSky1*.12,uSky1*1.12+.015,uNight),cl*${tz.isik === 'cel' ? '.85' : '.6'});`}
  if(uGok>.02){ vec2 e=(u-vec2(.5,.02))*vec2(uRes.x/uRes.y,1.); float r=(length(e)-min(.72,.46*uRes.x/uRes.y+.12))/.085; if(r>0.&&r<1.) c+=(.5+.5*cos(6.283*(r*.86+vec3(.0,.67,.33))))*uGok*.34*sin(r*3.14); }
  if(uSimsek.z>0.){ float k1=(vn(vec2(y*5.,uSimsek.y))-.5)*.22+(vn(vec2(y*24.,uSimsek.y+9.))-.5)*.05,ww=abs(u.x-uSimsek.x-k1)*230.; c+=vec3(.16,.18,.26)*exp(-ww*.05); if(ww<1.2&&y>.08) c=vec3(1.1,1.12,1.25); }
  return c;}
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy); hi=ivec2(uRes)-1; float d=dz(p); vec4 n=nm(p);
  if(d>RG*.9995){ o=vec4(sky(gl_FragCoord.xy),1.); return; }
  vec3 c=texelFetch(tC,p,0).rgb; float ao=0.;
  ${tz.ao ? `vec3 v3=vec3(dot(n.xyz,uRight),dot(n.xyz,uUp),-dot(n.xyz,uFwd)); float rt=${tz.piksel ? '0.' : 'float((p.x&3)*4+(p.y&3))*.3927'},occ=0.;
  for(int i=0;i<12;i++){ float a=float(i)*2.4+rt,r=${tz.piksel ? '(1.5+float(i)*.6)' : 'max(1.5,(.08+float(i)*.062)/uUpp)'}; ivec2 q=p+ivec2(round(vec2(cos(a),sin(a))*r)); vec3 v=vec3(vec2(q-p)*uUpp,d-dz(q)); float l=length(v); occ+=max(0.,dot(v3,v/max(l,1e-3))-.16)*smoothstep(1.5,.5,l); }
  ao=clamp(occ/12.*2.6,0.,1.)*${nf(tz.ao)}*mix(.55,1.,step(.3,n.a)); ${tz.piksel ? 'ao=floor(ao*3.+.5)/3.;' : ''}` : ''}
  ${tz.cizgi ? `float far=0.,ridge=0.,thr=max(.26,uUpp*4.); for(int i=0;i<4;i++){ ivec2 s=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1); float e=dz(p+s)-d; vec4 m=nm(p+s); far=max(far,smoothstep(thr,thr*1.6,e)); if(abs(e)<thr) ridge=max(ridge,smoothstep(.5,.95,length(n.xyz-m.xyz))*step(.7,m.a)); }
  c=mix(c,c*${tz.son ? 'vec3(.42,.36,.34)' : tz.piksel ? 'vec3(.5,.44,.5)' : 'vec3(.34,.28,.34)'},max(far*smoothstep(.2,.9,n.a),ridge*step(.7,n.a)*${tz.piksel ? '0.' : '.55'})*${nf(tz.cizgi)});` : ''}
  o=vec4(c,1.-ao); }`;
// ortam gölgesini 4x4 düzleştirip uygula; pus
GLT.birles = `uniform sampler2D tC; uniform highp sampler2D tZ; out vec4 o; void main(){ ivec2 p=ivec2(gl_FragCoord.xy),hi=ivec2(uRes)-1; vec4 c=texelFetch(tC,p,0); float a=0.; ${tz.piksel ? 'a=c.a;' : 'for(int j=-2;j<2;j++)for(int i=-2;i<2;i++) a+=texelFetch(tC,clamp(p+ivec2(i,j),ivec2(0),hi),0).a; a/=16.;'}
  float z=texelFetch(tZ,p,0).r; vec3 k=c.rgb; if(z<.9995){ k*=mix(vec3(${tz.isik === 'gercek' ? '.26,.22,.24' : '.5,.45,.52'}),vec3(1.),a);
  ${tz.pus ? `vec2 s=(vec2(p)+.5-uRes*.5)*uUpp; vec3 P=uKam+uRight*s.x+uUp*s.y+uFwd*(1.+z*109.); float f=smoothstep(-14.,20.,z*109.-51.)*.75+smoothstep(2.4,-1.,P.y)*.35*(.5+.7*vn(P.xz*.22+uTime*.05)); k=mix(k,mix(uSky1,uSky0,.35)*1.03,clamp(f*${nf(tz.pus)},0.,.8));` : ''} } o=vec4(k,1.); }`;
GLT.parla = `uniform sampler2D tK; uniform vec2 uYon; uniform float uEsik; out vec4 o; void main(){ vec2 u=gl_FragCoord.xy*uYon.xy; vec3 c=vec3(0.); vec2 b=1./vec2(textureSize(tK,0));
  if(uEsik>0.){ for(int j=0;j<2;j++)for(int i=0;i<2;i++) c+=textureLod(tK,(gl_FragCoord.xy*4.+vec2(i,j)*2.-1.)*b,0.).rgb*.25; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uEsik,uEsik+.35,l); }
  else { vec2 s=uYon*b; for(int i=-4;i<=4;i++) c+=textureLod(tK,gl_FragCoord.xy*b+s*float(i)*1.6,0.).rgb*exp(-float(i*i)*.11)*.19; } o=vec4(c,1.); }`;
// yağlı boya: renkleri fırça darbesi gibi toplayan süzgeç
GLT.firca = `uniform sampler2D tK; out vec4 o; vec3 g(ivec2 p){return texelFetch(tK,clamp(p,ivec2(0),ivec2(uRes)-1),0).rgb;}
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); float an=vn(vec2(p)/uGen0*.02)*3.1; vec2 e=vec2(cos(an),sin(an)); vec3 en=vec3(0.); float vm=1e9;
 for(int q=0;q<4;q++){ vec2 a=(q==0?e:q==1?vec2(-e.y,e.x):q==2?-e:vec2(e.y,-e.x)),b=vec2(-a.y,a.x); vec3 m=vec3(0.),s=vec3(0.); for(int j=0;j<4;j++)for(int i=0;i<3;i++){ vec3 c=g(p+ivec2(round((a*float(j)*1.5+b*(float(i)-.5)*1.4)*uGen*.8*clamp(uYakin,.8,1.3)))); m+=c; s+=c*c; } m/=12.; s=abs(s/12.-m*m); float v=s.r+s.g+s.b; if(v<vm){vm=v;en=m;} }
 o=vec4(en,1.); }`;
GLT.son = () => `
uniform sampler2D tD,tB; uniform highp sampler2D tZ; uniform float uPx,uFlash,uOdak; uniform vec2 uOff; out vec4 o;
vec3 al(vec2 q){return textureLod(tD,clamp(q,vec2(1.),uRes-1.)/uRes,0.).rgb;}
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
${tz.piksel ? '' : `vec3 fx(vec2 q){ vec3 m=al(q); float a=lu(al(q+vec2(-.7,-.7))),b=lu(al(q+vec2(.7,-.7))),c=lu(al(q+vec2(-.7,.7))),d=lu(al(q+vec2(.7,.7))),e=lu(m),mn=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d))); if(mx-mn<.03) return m;
 vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float k=max((a+b+c+d)*.03,.008),t=1./(min(abs(r.x),abs(r.y))+k); r=clamp(r*t,-5.,5.); vec3 A=.5*(al(q+r*(1./3.-.5))+al(q+r*(2./3.-.5))),B=A*.5+.25*(al(q-r*.5)+al(q+r*.5)); float l=lu(B); return l<mn||l>mx?A:B; }`}
void main(){ vec2 q=gl_FragCoord.xy/uPx+uOff+1.; if(uIsi>.05) q.x+=sin(q.y*.14+uTime*5.)*vn(vec2(q.y*.03,uTime*.7))*uIsi*1.6; vec2 u=q/uRes-.5; float z=textureLod(tZ,clamp(q/uRes,0.,1.),0.).r;
${tz.piksel ? 'vec3 c=texelFetch(tD,clamp(ivec2(floor(q)),ivec2(0),ivec2(uRes)-1),0).rgb;' : tz.son === 'suluboya' ? `vec2 kq=gl_FragCoord.xy/uPx*uGen0; vec2 wb=vec2(vn(kq*.06)-.5,vn(kq*.06+31.)-.5)*5.+vec2(vn(kq*.23)-.5,vn(kq*.23+17.)-.5)*2.2; vec3 c=fx(q+wb/uGen0);
 vec3 bl=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*2.4; bl+=al(q+wb/uGen0+vec2(cos(a),sin(a))*(2.+float(i)*.7)/uGen0); } bl/=8.; float ek=lu(bl)-lu(c); c=mix(c,bl,.42); c*=1.-clamp(ek,0.,.2)*1.6; c=mix(c,vec3(lu(c)),-.18);
 float kg=vn(kq*.9)*.5+vn(kq*1.9)*.3+vn(kq*.37)*.2, lk=vn(kq*.022+3.)*.6+vn(kq*.055)*.4; vec3 kag=vec3(.975,.955,.915); c=pow(max(c,vec3(0.)),vec3(.86)); c=mix(c,kag,(lk-.3)*.34*(1.-uNight*.5)+.04); c*=1.-(1.-lu(c))*(kg-.42)*.34;
 vec2 ke=abs(u)*2.; float kn=max(ke.x*ke.x*ke.x*ke.x*.9,ke.y*ke.y*ke.y*ke.y)+(vn(kq*.016+5.)-.5)*.3+(vn(kq*.05)-.5)*.07; c=mix(c,kag*(.985+.03*kg),smoothstep(.72,.86,kn)); c=mix(c,c*.86,smoothstep(.62,.73,kn)*smoothstep(.8,.73,kn));` : 'vec3 c=fx(q);'}
${tz.dof ? `{ float D=(z*109.-51.-uOdak),co=clamp(abs(D)/9.-.16,0.,1.)*${nf(tz.dof)}*(z>.9995?.0:1.)+smoothstep(.22,.5,abs(u.y))*${nf(tz.dof * .8)}; float R=co*uGen0*2.3*uYakin; if(R>.4){ vec3 s=c; float w=1.; for(int i=0;i<20;i++){ float t=float(i)*2.39996+ign(gl_FragCoord.xy)*.9,f=sqrt((float(i)+.6)/20.); vec3 k=al(q+vec2(cos(t),sin(t))*f*R); float kw=1.+lu(k)*lu(k)*1.5; s+=k*kw; w+=kw; } c=mix(c,s/w,clamp(R-.4,0.,1.)); } }` : ''}
${tz.son === 'yagli' ? `{ vec2 w=q/uGen0; mat2 m1=mat2(.92,.39,-.39,.92),m2=mat2(.36,.93,-.93,.36); w+=vec2(vn(w*.03),vn(w*.03+9.))*9.; float h1=vn(m1*w*vec2(.045,.42)),h2=vn(m2*w*vec2(.045,.42)),h=mix(h1,h2,smoothstep(.42,.58,vn(w*.022+4.))),l=lu(al(q+vec2(1.2,1.2)))-lu(al(q-vec2(1.2,1.2))); c*=1.+(h-.5)*(z>.9995?.13:.22); c+=clamp(-l,-.12,.12)*.32; vec2 kv=gl_FragCoord.xy/uPx*uGen0*1.5; c*=.985+.03*sin(kv.x)*sin(kv.y); }` : ''}
${tz.isilti ? `c+=textureLod(tB,clamp(q/uRes,0.,1.),0.).rgb*${nf(tz.isilti)}*(.55+.75*uNight);` : ''}
 c+=uFlash*vec3(.5,.55,.7);
 if(uSis.x>.01||uSis.y>.01){ vec2 s=(q-uRes*.5)*uUpp; vec3 P=uKam+uRight*s.x+uUp*s.y+uFwd*(1.+z*109.); vec3 fc=mix(uSky0,uSky1,.62)*1.06+.03*(1.-uNight); float f; if(z>.9995) f=uSis.x*(.45+.4*vn((q+uIz)*.004+uKay*.05))+uSis.y*.4; else { float n=vn(P.xz*.32-uKay*.1)*.6+vn(P.xz*.8-uKay*.2+P.y*.7)*.4; f=max(uSis.x*clamp(1.18-P.y*.13,.2,1.)*(.3+.85*n),uSis.y*(.22+.4*vn(vec2(dot(P.xz,uWind.xy)*.35-uTime*3.4,P.y*1.6)))); } c=mix(c,fc,clamp(f,0.,.86)); }
 float l=lu(c); c=mix(vec3(l),c,${nf(tz.doy)}); c=(c-.5)*${nf(tz.kontrast)}+.5; ${tz.sicak ? `c*=vec3(${nf(1 + tz.sicak)},1.,${nf(1 - tz.sicak)});` : ''} ${tz.isik === 'duz' || tz.son === 'suluboya' ? '' : `c*=1.-dot(u,u)*${tz.isik === 'gercek' ? '.42' : '.22'};`} c=max(c,vec3(0.)); c=c/(1.+max(vec3(0.),c-.84)*.6);
 ${tz.isik === 'gercek' ? 'c+=(ign(gl_FragCoord.xy)-.5)/200.;' : ''} o=vec4(c,1.); }`;

// ---- Şekiller ----
// kenarları pahlanmış kutu: ışığı kenarda yumuşak kırar
function pahKutu(sx, sy, sz, r) {
  const P = [], N = [], h = [sx / 2, sy / 2, sz / 2], ax = [0, 1, 2], f3 = (a, s) => { const n = [0, 0, 0]; n[a] = s; return n; };
  const V = (sg, a) => { const p = sg.map((s, i) => s * (h[i] - (i === a ? 0 : r))); return [p, f3(a, sg[a])]; };
  const push = (...v) => { const [A, B, C] = v.map(x => x[0]), c = [(B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])], d = c[0] * (A[0] + B[0] + C[0]) + c[1] * (A[1] + B[1] + C[1]) + c[2] * (A[2] + B[2] + C[2]); if (d < 0) [v[1], v[2]] = [v[2], v[1]]; for (const [p, n] of v) { P.push(...p); N.push(...n); } };
  const Q = (a, b, c, d) => { push(a, b, c); push(b, d, c); };
  for (const a of ax) for (const s of [-1, 1]) { const b = (a + 1) % 3, c = (a + 2) % 3, S = (u, v) => { const g = [0, 0, 0]; g[a] = s; g[b] = u; g[c] = v; return V(g, a); }; Q(S(-1, -1), S(1, -1), S(-1, 1), S(1, 1)); }
  for (const a of ax) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const u of [-1, 1]) for (const v of [-1, 1]) { const S = (t, f) => { const g = [0, 0, 0]; g[a] = t; g[b] = u; g[c] = v; return V(g, f); }; Q(S(-1, b), S(1, b), S(-1, c), S(1, c)); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) push(V([x, y, z], 0), V([x, y, z], 1), V([x, y, z], 2));
  const g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return g;
}
// üçgen yığınını küplere çevir: çatı, ağaç gibi eğik şeyler blok blok olur
function kuple(G, s) {
  const H = new Map, P = G.P, C = G.C; for (let i = 0; i < P.length / 9; i++) {
    const a = P.slice(i * 9, i * 9 + 3), b = P.slice(i * 9 + 3, i * 9 + 6), c = P.slice(i * 9 + 6, i * 9 + 9), e = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2])), n = Math.max(1, Math.ceil(e / s * 1.6));
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const x = a.map((q, k) => Math.floor((q + (b[k] - q) * u / n + (c[k] - q) * v / n) / s + 1e-4)), k = x.join(); if (!H.has(k)) H.set(k, [x, G.H[i * 3], C[i * 12 + 3], 0]); }
  }
  const O = new Geo; for (const [x, h, e] of H.values()) { const F = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; O.kup(x, s, h, { emi: e, yuz: F.map(f => !H.has([x[0] + f[0], x[1] + f[1], x[2] + f[2]].join())) }); }
  return O;
}

// ---- Tarza göre ağaç, çalı ve toprak ----
const TS = {
  h: (i, s = 0) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); },
  // yaprakları küp ya da top olarak kur. L: {id, o: boğuma göre yer, c: dünyadaki yer, r}
  yaprak(scene, off, dat, tN, vd, still, kumeler) {
    const kup = tz.agac === 'kup', A = [], D = [], S = kup ? (still ? .3 : .5) : 0;
    if (kup) { const seen = new Map; for (let i = 0; i < dat.length / 4; i++) { const id = dat[i * 4], n = id < 0 ? null : tree.nodes[id].rest, x = [0, 1, 2].map(k => Math.floor((off[i * 3 + k] + (n ? n.getComponent(k) : 0)) / S)), k = x.join(); seen.set(k, [x, (seen.get(k)?.[1] || 0) + 1]); } let i = 0; for (const [x, c] of seen.values()) { if (c < (still ? 1 : 2)) continue; A.push(...x.map(v => (v + .5) * S)); D.push(-1, S / 2, this.h(++i), this.h(i, 3)); } }
    else if (still) { for (const [x, z, r] of BUSH) for (let j = 0; j < 5; j++) { const a = j * 1.4 + x, q = j ? .55 : 0; A.push(x + Math.cos(a) * r * q, landH(x, z) + r * (.3 + this.h(j, x) * .25), z + Math.sin(a) * r * q); D.push(-1, r * (j ? .5 : .68), this.h(j, x), this.h(j, z)); } for (let i = BUSH.reduce((t, b) => t + (230 * b[2] * b[2] | 0), 0); i < dat.length / 4; i += 4) { A.push(off[i * 3], off[i * 3 + 1], off[i * 3 + 2]); D.push(-1, .13 + this.h(i) * .1, this.h(i, 1), this.h(i, 2)); } }
    else kumeler.forEach(([id, r], i) => { for (let j = 0; j < 4; j++) { const a = j * 2.2 + i, q = j ? .55 : 0; A.push(Math.cos(a) * r * q, j ? (this.h(i, j) - .35) * r * .7 : 0, Math.sin(a) * r * q); D.push(id, r * (j ? .5 + this.h(j, i) * .14 : .74), this.h(i * 7 + j), this.h(i * 5 + j, 2)); } });
    const b = kup ? new THREE.BoxGeometry(2, 2, 2) : new THREE.IcosahedronGeometry(1, 3), g = new THREE.InstancedBufferGeometry; g.setAttribute('position', b.attributes.position); g.setAttribute('normal', b.attributes.normal); if (b.index) g.setIndex(b.index);
    g.setAttribute('aOff', new THREE.InstancedBufferAttribute(new Float32Array(A), 3)); g.setAttribute('aDat', new THREE.InstancedBufferAttribute(new Float32Array(D), 4)); g.instanceCount = A.length / 3;
    const m = new THREE.Mesh(g, mat({
      attr: false, bias: '.08', uni: tN, kar: still ? 'uKar' : 'uKar*.85', vd: vd + 'in vec3 aOff; in vec4 aDat;',
      vb: `float hs=aDat.z,va=${still ? 'max(uYap.x,.34)' : 'uYap.x'},vv=${kup ? 'step(hs,va*1.02)' : 'mix(.0,1.,smoothstep(0.,.12,va-hs*.55))*mix(.72,1.,va)'},cc=${still ? '0.' : 'step(hs,uYap.y*.62-.02)'}; vec3 c=aOff; wn=n; vec3 lp=p*aDat.y*max(vv,cc*.8);
${kup ? '' : 'float dl=.06*sin(n.x*5.+hs*30.)*sin(n.y*6.+hs*9.)+.05*sin(n.z*7.+hs*17.); lp*=1.+dl;'} ${still || kup ? 'wp=vec4(c+lp,1.);' : 'mat4x3 m=nodeM(int(aDat.x+.5)); wp=vec4(m*vec4(c,1.)+lp+vec3(sin(uTime*1.7+hs*40.),0.,cos(uTime*1.3+hs*30.))*.05*uWind.w,1.);'} vR=vec3(aDat.w,step(.01,cc)*step(vv,.5),0.); p=wp.xyz;`,
      fb: `if(uFocus.w>.5&&uPass==0){ vec2 d=gl_FragCoord.xy-uFocus.xy; if(gl_FragCoord.z*109.<uFocus.z&&length(d)*uUpp<3.) discard; }
float k=vR.x; ${kup ? 'vec3 kk=floor(vW*8.+.001-N*.02); float kh=h21(kk.xy+kk.z*3.7); if(kh>.9&&uPass==0) discard; k=k*.5+kh*.5;' : ''} vec3 a=${still ? boyaGL('cali1') : boyaGL('yaprak1')},b2=${still ? boyaGL('cali2') : boyaGL('yaprak2')}; C=vec4(mix(a,b2,k*.75+${tz.isik === 'duz' ? '.2' : '.12'}),0.); ${still ? '' : `C.rgb=mix(C.rgb,${boyaGL('yaprakSari')},step(.93-uYap.z*.42,k)*.75); if(vR.y>.5) C.rgb=${boyaGL('cicekli')}*1.2;`} ${kup ? '' : 'C.rgb*=.9+.16*smoothstep(-.6,.8,N.y);'} doku=0.; edge=.6;`
    })); m.frustumCulled = false; scene.add(m); return m;
  },
  // blok blok toprak: her sütun komşusundan yüksekse yan yüzü görünür; altı sarkan taş
  toprak(scene) {
    const n = 52, S = .5, X = i => -HALF + (i + .5) * S, top = [], bot = [], P = [], N = [], C = [], T = [], I = []; const at = (A, i, j, d) => i < 0 || j < 0 || i >= n || j >= n ? d : A[j * n + i];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = X(i), z = X(j), r = Math.max(Math.abs(x), Math.abs(z)) / 13; top.push(landH(x, z)); bot.push(-Math.max(.5, Math.round((2 + Math.pow(1 - r, .8) * 8 + (noise2(x * .5 + 3, z * .5) - .5) * 3.2 + (this.h(i, j) - .5) * 1.2) * 2) / 2) - (r > .95 ? 0 : .5)); }
    const yuz = (v, nn, c, t) => { const k = P.length / 3; for (const q of v) { P.push(...q); N.push(...nn); C.push(...c, 0); T.push(t); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = -HALF + i * S, z = -HALF + j * S, q = j * n + i, y = top[q], b = bot[q], cx = X(i), cz = X(j), c = [pathW(cx, cz), inR(FIELD, cx, cz, .1) || inR(GARDEN, cx, cz) ? 1 : 0, streamW(cx, cz)];
      yuz([[x, y, z], [x, y, z + S], [x + S, y, z + S], [x + S, y, z]], [0, 1, 0], c, y);
      for (const [di, dj, v] of [[1, 0, [[x + S, z + S], [x + S, z]]], [-1, 0, [[x, z], [x, z + S]]], [0, 1, [[x, z + S], [x + S, z + S]]], [0, -1, [[x + S, z], [x, z]]]]) {
        const t2 = at(top, i + di, j + dj, -99), b2 = at(bot, i + di, j + dj, 99), Y = (a, e) => { if (a > e + .01) yuz([[v[0][0], a, v[0][1]], [v[0][0], e, v[0][1]], [v[1][0], e, v[1][1]], [v[1][0], a, v[1][1]]], [di, 0, dj], c, y); };
        if (b2 === 99) Y(y, b); else { Y(y, Math.max(t2, b)); Y(Math.min(y, b2), b); }
      }
    }
    const g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(C, 4)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); g.setIndex(I);
    scene.add(new THREE.Mesh(g, mat({
      vd: 'in float aT;', vb: 'vec4 kt=karT(p.xz); float us=step(aT-.01,p.y); wp.y+=kt.r*us; col.a=kt.r; vR=vec3(aT,0.,0.);', kar: '', fd: GL_GROUND,
      fb: `vec3 kk=floor(vW*12.+.001-N*.02); float ph=h21(kk.xz+kk.y*5.13); vec2 q=(floor(vW.xz*2.+.001-N.xz*.02)+.5)*.5; float n1=vn(q*4.3),n2=vn(q*1.6+8.),ust=step(.5,N.y),dy=vR.x-vW.y; vec3 cim=grassC(q);
vec3 dirt=mix(${boyaGL('yol1')},${boyaGL('yol2')},n2),toprak=mix(${boyaGL('tarla2')},${boyaGL('yol1')},.55+.3*n1),tas=mix(${boyaGL('kaya1')},${boyaGL('kaya2')},floor(n1*3.)/3.); vec3 c=mix(cim,dirt,step(.5,vC.r)); c=mix(c,mix(${boyaGL('tarla1')},${boyaGL('tarla2')},step(.5,fract(q.x))),step(.5,vC.g));
float wl=vR.x-uWaterY-max(0.,(-q.y-1.)*.055); c=mix(c,mix(${boyaGL('kum1')},${boyaGL('kum2')},n2),step(wl,.12)*step(.35,vC.b));
if(ust<.5) c=dy<.13+.1*step(.5,ph)&&vC.r<.5&&vC.g<.5&&wl>.12?cim*.95:mix(toprak,tas,step(1.6+n2*.9,dy)); c*=.88+.2*ph; c*=1.-uWet*.2; float sn=vC.a; if(ust>.5&&sn>.03) c=${boyaGL('kar')}*(.95+.07*ph); C=vec4(c,0.); edge=.8; doku=0.;`
    })));
  },
  // ota tarza göre ayar: [kalan oran, en, boy]
  OT: { ince: [1, .46, 1.02], yok: [0, 1, 1], kisa: [.34, 2.1, .5], iri: [.62, 1.7, 1.12], seyrek: [.42, 1.3, 1], kup: [.035, 1.6, 1.25] }
};
