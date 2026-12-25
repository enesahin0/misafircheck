// Arabanın içinden bakış: 1 ön cam (silecek, gösterge, ayna), 2 yan cam (yolcu, süzülen damlalar).
// Dış dünya tek geçişte çizilir: gerçek yolumuzun (ARZ) önümüzdeki kıvrımı, katmanlı tepeler, ağaç ve araç damgaları. Hepsi iri piksel.
// Damga atlası: her şey elle piksel piksel kurulur. Taban ortası (32, 63).
function camAtlas() {
  const W = 256, H = 448, A = new Uint8Array(W * H * 4), r = rng(909); let ox = 0, oy = 0;
  const P = (x, y, c, k = 1) => { x = Math.round(x) + ox; y = Math.round(y) + oy; if (x < 0 || y < 0 || x >= W || y >= H) return; const o = (y * W + x) * 4; A[o] = Math.min(255, c[0] * k); A[o + 1] = Math.min(255, c[1] * k); A[o + 2] = Math.min(255, c[2] * k); A[o + 3] = 255; };
  const D = (x0, y0, x1, y1, c, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) P(x, y, c, k); };
  const C = (x0, y0, x1, y1, w, c) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t); for (let a = 0; a < w; a++) P(x + a - (w >> 1), y, c, a ? .8 : 1.12); } };
  const G = (N, c, f) => { let a = 1e9, b = -1e9; for (const p of N) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); } for (let y = Math.ceil(a); y <= b; y++) { const X = []; for (let i = 0; i < N.length; i++) { const p = N[i], q = N[(i + 1) % N.length]; if ((p[1] <= y) !== (q[1] <= y)) X.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } X.sort((m, n) => m - n); for (let i = 0; i + 1 < X.length; i += 2) for (let x = Math.ceil(X[i]); x <= X[i + 1]; x++) { const k = f ? f(x, y, X[i], X[i + 1]) : 1; if (k) Array.isArray(k) ? P(x, y, k) : P(x, y, c, k); } } };
  const O = (cx, cy, rx, ry, c, f) => { for (let y = Math.floor(-ry); y <= ry; y++) for (let x = Math.floor(-rx); x <= rx; x++) if (x * x / rx / rx + y * y / ry / ry <= 1) P(cx + x, cy + y, c, f ? f(x, y) : 1); };
  const git = n => { ox = n % 4 * 64; oy = (n >> 2) * 64; };
  const GV = [52, 47, 44]; for (let n = 0; n < 3; n++) { git(n); const dal = (x, y, a, u, w, d) => { const X = x + Math.cos(a) * u, Y = y - Math.sin(a) * u; C(x, y, X, Y, w, GV); if (!d) return; const k = 2 + (r() < .55 ? 1 : 0); for (let i = 0; i < k; i++) dal(X, Y, a + (i - (k - 1) / 2) * .62 + (r() - .5) * .5, u * (.62 + r() * .2), Math.max(1, w - 1 - (r() < .3 ? 1 : 0)), d - 1); }; dal(32, 63, 1.57 + (r() - .5) * .16, 17 + r() * 3, 4, 5); }
  git(3); C(32, 63, 32, 3, 2, [84, 78, 72]); for (let i = 0; i < 44; i++) { const y = 56 - i * 1.18, s = i & 1 ? 1 : -1, u = 6.5 * (1 - i / 52) + 1.5; C(32, y, 32 + s * u * .5, y - u * 1.5, 1, [74, 68, 63]); }
  git(4); C(32, 63, 32, 1, 2, [66, 57, 50]); D(24, 5, 40, 6, [58, 50, 45]); for (const x of [24, 28, 36, 40]) D(x, 3, x, 4, [186, 190, 186]);
  // öndeki açık renk araba, arkadan
  git(5); { const B = [204, 206, 204], K = [40, 46, 52]; G([[14, 36], [18, 24], [46, 24], [50, 36]], B, (x, y) => y < 26 ? 1.08 : .96); G([[17, 35], [20, 27], [44, 27], [47, 35]], K, (x, y, a, b) => y < 29 ? 1.7 : (x - a) < 3 ? 1.5 : 1); D(10, 36, 54, 53, B, .94); D(10, 36, 54, 37, B, 1.1); D(11, 45, 53, 45, B, .7); D(10, 53, 54, 56, [70, 72, 74]); for (const s of [0, 1]) { const x = s ? 46 : 11; D(x, 40, x + 7, 44, [150, 34, 28]); D(x + (s ? 0 : 5), 40, x + (s ? 2 : 7), 44, [206, 62, 44]); D(s ? 45 : 12, 55, s ? 52 : 19, 62, [24, 24, 26]); } D(26, 47, 38, 50, [224, 224, 216]); D(28, 48, 36, 49, [90, 92, 96]); D(31, 40, 33, 41, [120, 122, 122]); }
  // karşıdan gelen kamyon ve araba
  git(6); { const B = [70, 96, 116]; D(12, 6, 52, 20, [128, 118, 96]); D(12, 6, 52, 7, [160, 150, 124]); D(13, 20, 51, 56, B); D(13, 20, 51, 21, B, 1.3); D(16, 24, 48, 36, [36, 42, 48]); D(16, 24, 48, 25, [96, 108, 114]); D(31, 24, 32, 36, B, .8); D(18, 40, 46, 48, [44, 46, 50]); for (let y = 41; y < 48; y += 2) D(19, y, 45, y, [104, 106, 108]); D(12, 52, 52, 57, [54, 56, 60]); for (const x of [14, 45]) { D(x, 50, x + 5, 54, [250, 244, 214]); D(x - 1, 57, x + 6, 63, [22, 22, 24]); } }
  git(7); { const B = [124, 58, 46]; G([[14, 38], [19, 26], [45, 26], [50, 38]], B); G([[17, 37], [21, 28], [43, 28], [47, 37]], [38, 44, 50], (x, y) => y < 30 ? 1.8 : 1); D(10, 38, 54, 53, B, 1); D(10, 38, 54, 39, B, 1.3); D(22, 45, 42, 49, [42, 42, 46]); D(10, 53, 54, 56, [62, 62, 66]); for (const x of [12, 46]) { D(x, 44, x + 6, 49, [250, 244, 214]); D(x, 55, x + 7, 62, [22, 22, 24]); } }
  git(8); { const B = [128, 112, 92]; D(6, 40, 58, 63, B); D(6, 40, 22, 63, B, .8); D(3, 37, 61, 40, [102, 88, 72]); D(3, 36, 61, 36, [142, 126, 104]); D(36, 48, 42, 63, [62, 48, 40]); D(47, 47, 53, 54, [224, 176, 96]); D(50, 47, 50, 54, [92, 74, 58]); D(12, 48, 16, 53, [48, 42, 40]); D(44, 29, 48, 36, B, .9); }
  git(9); for (let i = 0; i < 260; i++) { const a = r() * 3.14, q = Math.sqrt(r()), x = 32 + Math.cos(a) * q * 26, y = 63 - Math.sin(a) * q * 17; P(x, y, [[92, 88, 62], [112, 104, 74], [70, 68, 52], [134, 122, 88]][r() * 4 | 0]); }
  git(10); D(30, 34, 33, 63, [120, 122, 122]); G([[8, 34], [32, 6], [56, 34]], [198, 44, 36]); G([[16, 31], [32, 12], [48, 31]], [232, 230, 220]); C(29, 28, 35, 24, 3, [30, 30, 32]); C(35, 24, 30, 18, 3, [30, 30, 32]);
  git(11); for (let i = 0; i < 7; i++) { const x = 5 + i * 8 + (i & 1), y = 56 + (i * 5 % 4); O(x, y, 4.4, 3, [172, 166, 150], (a, b) => b < -1 ? 1.12 : b > 1 ? .72 : 1); O(x + 4, y + (i % 3 ? 2 : -1), 1.4, 1.6, [48, 42, 40]); D(x - 2, y + 3, x - 2, y + 5, [52, 46, 42]); D(x + 2, y + 3, x + 2, y + 5, [52, 46, 42]); }
  // aynada görünen arkadaki cip
  git(12); { const B = [70, 76, 54]; D(16, 22, 48, 54, B); D(16, 22, 48, 23, B, 1.4); D(19, 26, 45, 36, [40, 46, 50]); D(24, 42, 40, 50, [38, 40, 36]); for (const x of [17, 42]) { D(x, 42, x + 5, 48, [255, 248, 216]); D(x - 1, 54, x + 6, 62, [22, 22, 24]); } }
  // yolcu, yandan, sağa bakar. Gövde (0,256)-(128,384), baş (128,256)-(256,384); boyun dönme noktası baş hücresinde (52, 104)
  const KOY = [44, 47, 51], ten = [150, 118, 96]; ox = 0; oy = 256;
  G([[0, 128], [0, 66], [14, 50], [36, 40], [58, 37], [74, 43], [84, 56], [92, 78], [98, 104], [102, 128]], KOY, (x, y, a, b) => { const k = (x - a) / (b - a); return x > b - 2 ? 2.15 : x > b - 5 ? 1.55 : (y * 3 + x) % 23 < 1 && x > 16 ? .72 : k > .72 ? 1.12 : k > .4 ? .86 : .62; });
  G([[34, 42], [46, 26], [66, 28], [78, 44], [72, 54], [54, 58], [38, 54]], [112, 98, 80], (x, y, a, b) => ((x + y) % 9 < 2 ? .72 : 1) * (x > b - 3 ? 1.5 : x > b - 9 ? 1.1 : .66)); // atkı
  G([[50, 56], [60, 58], [66, 84], [62, 128], [44, 128], [46, 84]], KOY, () => .46); for (const y of [74, 94, 114]) O(68, y, 2, 2, [92, 94, 92]);
  ox = 128; oy = 256; const yuz = (x, y, a, b) => { const k = b - x; return k < 2 ? 1.75 : k < 5 ? 1.35 : k < 11 ? 1.02 : k < 20 ? .72 : .5; };
  G([[34, 112], [30, 84], [26, 66], [28, 48], [38, 38], [60, 36], [76, 42], [80, 52], [81, 58], [86, 68], [90, 73], [87, 77], [82, 78], [84, 83], [82, 87], [83, 92], [79, 99], [70, 103], [62, 106], [64, 116], [48, 120]], ten, yuz);
  G([[26, 66], [27, 48], [36, 40], [46, 50], [44, 62], [46, 76], [40, 84], [33, 90], [28, 80]], [74, 72, 72], (x, y) => (x * 5 + y * 3) % 7 < 2 ? .66 : .92); // kır saç, ense
  O(46, 70, 4, 7, ten, (x, y) => x > 1 ? .95 : .62); D(46, 68, 47, 72, ten, .42); // kulak
  G([[70, 82], [80, 79], [87, 81], [87, 85], [78, 86], [69, 88]], [66, 62, 60], (x, y) => (x + y) % 3 ? 1 : 1.5); D(77, 90, 83, 90, [92, 58, 50]); // bıyık, dudak
  for (let i = 0; i < 90; i++) P(58 + r() * 24, 88 + r() * 14, [96, 82, 74], .6 + r() * .5); // iki günlük sakal
  D(71, 56, 81, 57, [54, 50, 48]); // kaş
  G([[22, 50], [24, 36], [36, 27], [58, 23], [76, 30], [84, 42], [98, 49], [97, 52], [80, 51], [52, 49], [34, 53]], [64, 60, 56], (x, y, a, b) => ((x >> 1) + (y >> 1)) % 4 === 0 ? .74 : y < 30 || x > b - 3 ? 1.55 : x > 66 ? 1.1 : .74); // kasket
  D(73, 61, 79, 63, [204, 200, 190], .9); D(76, 61, 77, 63, [34, 28, 26]); // açık göz; kapalı göz gölgelendiricide çizilir
  return { A, W, H }; }
Object.assign(Renderer.prototype, {
  camKur() {
    const gl = this.gl, T = camAtlas(); this.camA = this.tex(T.W, T.H, gl.RGBA8); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, T.W, T.H, gl.RGBA, gl.UNSIGNED_BYTE, T.A);
    this.pCam = this.prog(`#version 300 es\nprecision highp float;out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=p;gl_Position=vec4(p*2.-1.,0,1);}`, `#version 300 es
      precision highp float;precision highp int;precision highp sampler2D;in vec2 uv;layout(location=0)out vec4 o;
      uniform sampler2D uAt;uniform vec2 uB;uniform float uY0,uMod,uYol,uHz,uFok,uGoz,uPan,uT,uV,uYag,uGece,uSil,uPer,uDir,uSar,uBas,uKapa,uArk;uniform float uOff[24];uniform vec4 uSp[24];uniform vec4 uSo[24];uniform int uSn;uniform vec3 uGok,uSis,uIs;uniform vec2 uSisD;
      float h1(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(vec3(i,1.)),h1(vec3(i+vec2(1,0),1.)),f.x),mix(h1(vec3(i+vec2(0,1),1.)),h1(vec3(i+1.,1.)),f.x),f.y);}
      vec3 ton(vec3 a,vec3 b,float k){return mix(a,b,floor(clamp(k,0.,.999)*5.)/4.);}
      float kay(float D){float k=clamp(D/6.,0.,22.99);int i=int(k);return mix(uOff[i],uOff[i+1],fract(k));}
      
      float isik(float D,float L){return uGece*smoothstep(46.,7.,D)*smoothstep(1.,.35,abs(L)/(1.6+D*.24));} // geceleri kendi farımız
      vec3 yer(vec2 q,float D){ // q: yol boyu, yoldan yanal uzaklık (sol artı)
        float a=abs(q.y),bl=uMod>.5?1./(1.+uV*1.7/D):1.;vec3 c;float s=q.x*bl;
        if(a<3.1){float n=vn(vec2(s*.8,q.y*5.))*.6+vn(vec2(s*.25,q.y*.9))*.4;c=ton(vec3(.225,.24,.255),vec3(.375,.39,.405),n);float iz=min(abs(a-.8),abs(a-2.3));c*=iz<.3?.86:1.;
          if(a<.11&&mod(q.x,7.)<3.4&&D<60.)c=vec3(.66,.66,.63);if(a>2.62&&a<2.8&&D<50.&&vn(vec2(q.x*.3,7.))>.34)c=vec3(.6,.6,.57);
          if(uYag>.02){float su=smoothstep(.52,.62,vn(vec2(s*.35,q.y*1.1)));c=mix(c*.86,uGok,.16+.42*su*uYag);}}
        else if(a<4.6+vn(vec2(s*.3,3.)))c=ton(vec3(.27,.23,.18),vec3(.42,.37,.29),vn(vec2(s*1.6,q.y*2.)));
        else{float t=vn(vec2(q.x*.022*(uMod>.5?1.:1.)+90.,q.y*.03+50.)),n=vn(vec2(s*1.1,q.y*1.5))*.55+vn(vec2(s*.33,q.y*.42))*.45;
          if(t>.74&&a>13.)c=ton(vec3(.27,.225,.18),vec3(.42,.36,.29),fract(q.y*.55)*.6+n*.4);
          else c=ton(mix(vec3(.40,.36,.26),vec3(.37,.38,.28),step(.52,vn(vec2(q.x*.03,q.y*.05)))),mix(vec3(.66,.60,.45),vec3(.59,.59,.45),step(.52,vn(vec2(q.x*.03,q.y*.05)))),n);}
        return c;}
      vec3 dis(vec2 p){ // p: bant içi piksel, y yukarı
        float hz=uHz;vec3 c=mix(uSis,uGok,floor(clamp((p.y-hz)/(uB.y*.6),0.,1.)*6.+vn(vec2(p.x*.013+uT*.02,p.y*.05))*1.6)/7.);
        if(p.y>hz)for(int i=0;i<3;i++){float f=float(i),w=uMod>.5?uPan*(i==0?.5:i==1?1.6:4.6):uPan*(1.+f*.12),x=(p.x+w)*(i==0?.011:i==1?.015:.022)+f*37.,h=(i==0?.27:i==1?.19:.10)*uB.y*(.25+.95*vn(vec2(x,f))+.16*vn(vec2(x*4.,f+9.)));
          if(p.y<hz+h){float n=vn(vec2((p.x+w)*.05,(p.y-hz)*.16+f*7.))*.7+vn(vec2((p.x+w)*.19,p.y*.4))*.3;vec3 t=ton(vec3(.38,.35,.26),vec3(.58,.54,.41),n*.8+.24*(p.y-hz)/h)*uIs;c=mix(t,uSis,(i==0?.80:i==1?.62:.50)+.22*(p.y-hz)/h*(1.-f*.3));}}
        else{float D=uGoz*uFok/(hz-p.y),L=(p.x-uB.x*.5)/uFok*D;vec2 q=uMod>.5?vec2(uYol+L*uDir,D+3.4):vec2(uYol+D,-L-kay(D));float is=uMod>.5?0.:isik(D,L);c=yer(q,D)*(uIs+is*vec3(1.25,.95,.52));float bk=floor(smoothstep(uSisD.x,uSisD.y,D)*14.+.5)/14.;c=mix(c,mix(vec3(.50,.46,.35)*uIs,uSis,.52),bk);}
        for(int i=0;i<uSn;i++){vec4 s=uSp[i],k=uSo[i];vec2 t=(p-s.xy)/s.z;float g=k.x/s.z;if(abs(t.x)>32.+g||t.y<0.||t.y>64.)continue;vec4 a=vec4(0);int n=g>1.5?5:1;for(int j=0;j<n;j++){float u=t.x+(n>1?(float(j)/float(n-1)-.5)*g:0.);if(abs(u)>=32.)continue;vec4 e=texelFetch(uAt,ivec2(int(mod(s.w,4.)+.01)*64+int(u+32.),int(s.w/4.+.01)*64+63-int(t.y)),0);a+=vec4(e.rgb*e.a,e.a);}
          if(a.a<.5)continue;vec3 e=a.rgb/a.a;float al=n>1?min(1.,a.a/float(n)*1.5):1.;bool far=e.r>.95&&e.g>.9;e=mix(far?e*1.1:e*(uIs+k.z*vec3(1.25,.95,.52)),mix(vec3(.50,.46,.35)*uIs,uSis,.52),far?k.y*.4:k.y*.86);c=mix(c,e,al);}
        return c;}
      // Cam damlaları: iki ızgara. eski: son silinmeden beri geçen süre (sn)
      vec3 damla(vec2 p,float eski,out float ken){vec3 r=vec3(0);ken=0.;for(int k=0;k<2;k++){float B=k==0?7.:13.;vec2 g=floor(p/B);float a=h1(vec3(g,float(k)+2.)),b=h1(vec3(g,float(k)+5.)),c=h1(vec3(g,float(k)+8.)),z=floor(uT*.13+c*9.);a=h1(vec3(g+z,a));
          if(a>uYag*(k==0?.40:.34)*smoothstep(c*1.8,c*1.8+.25,eski))continue;float R=k==0?1.1+b*b*1.5:1.9+b*b*2.4;vec2 m=(g+.5)*B+(vec2(b,c)-.5)*(B-R*2.),d=p-m;d.y*=.8+.25*c;float l=length(d);if(l<R){r=vec3(-d*(k==0?5.:7.),1.);ken=d.y>R*.45?-1.:d.y<-R*.4?1.:0.;}}return r;}
      // Süzülen damla: sütun boyunca iner, ardında kısa bir iz bırakır
      vec3 suz(vec2 p,out float ken){ken=0.;float X=floor(p.x/9.),h=h1(vec3(X,3.,1.)),v=8.+30.*h1(vec3(X,5.,1.)),T=uB.y*(1.5+h*2.),y=T-mod(uT*v*(.6+.4*sin(uT*.7+h*20.)*.2)+h*T,T),z=floor((uT*v*.6+h*T)/T);if(h1(vec3(X,z,4.))>uYag*.9)return vec3(0);
        float x=(X+.5)*9.+sin(p.y*.11+h*30.)*2.4;vec2 d=p-vec2(x,y);if(length(d*vec2(1.,.72))<2.3){ken=d.y>.8?-1.:1.;return vec3(-d*6.,1.);}if(abs(d.x)<.8&&d.y>0.&&d.y<34.*h+9.&&h1(vec3(floor(p.y/2.),X,6.))>.36)return vec3(d.x*4.,3.,.7);return vec3(0);}
      float cizgi(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}
      vec4 sil(vec2 p,vec2 m,float R){vec2 d=p-m;float l=length(d),a=atan(d.y,d.x),A0=.14,A1=2.72,f=mod(uSil,uPer),T=1.6,n=clamp((a-A0)/(A1-A0),0.,1.),w=f<T?.5-.5*cos(6.2832*f/T):0.,th=A0+(A1-A0)*w,t1=acos(clamp(1.-2.*n,-1.,1.))/6.2832*T,t2=T-t1;
        float es=99.;if(l<R&&l>R*.16&&a>A0-.02&&a<A1+.02){es=f>=t2?f-t2:f>=t1?f-t1:f+uPer-t2;}vec2 u=m+vec2(cos(th),sin(th))*R;return vec4(es,cizgi(p,m+(u-m)*.3,u),cizgi(p,m,m+(u-m)*.62),0.);}
      vec4 yolcu(vec2 p){ // p: sol alttan piksel; gövde 128, baş 128
        float N=uBas;vec2 g=vec2(p.x,p.y);vec4 c=vec4(0);if(g.x>=0.&&g.x<128.&&g.y>=0.&&g.y<128.)c=texelFetch(uAt,ivec2(int(g.x),256+127-int(g.y)),0);
        vec2 m=vec2(56.,88.),d=p-m;float C=cos(N),S=sin(N);vec2 b=vec2(d.x*C-d.y*S,d.x*S+d.y*C)+vec2(52.,20.);if(b.x>=0.&&b.x<128.&&b.y>=0.&&b.y<108.){ivec2 t=ivec2(int(b.x),127-int(b.y));vec4 e=texelFetch(uAt,ivec2(128+t.x,256+t.y),0);if(e.a>.5){if(uKapa>.5&&t.x>=72&&t.x<=80&&t.y>=60&&t.y<=64)e.rgb=t.y==63?vec3(.17,.13,.11):vec3(.50,.39,.32);c=e;}}return c;}
      void main(){vec2 P=floor(gl_FragCoord.xy);float y=P.y-uY0;if(y<0.||y>=uB.y){o=vec4(.043,.045,.047,1);return;}vec2 p=vec2(P.x,y);float W=uB.x,H=uB.y;vec3 ic=vec3(.115,.125,.135)*(.45+.55*min(1.,uIs.g)+.1*uGece),c;float ken=0.;
        if(uMod<.5){ // ---- ön cam ----
          vec4 s1=sil(p,vec2(W*.30,H*.13),H*.80),s2=sil(p,vec2(W*.66,H*.13),H*.80);float es=min(s1.x,s2.x);vec3 d=damla(p,es,ken);c=dis(d.z>.5?p+d.xy:p);if(d.z>.5)c=c*(ken>.5?1.2:ken<-.5?.66:.96)+.02;else if(uYag>.02&&es>1.2)c=mix(c,uSis,.10);
          float dr=0.;if(uYag>.02&&es<.09)c=mix(c,uGok,.2);float kol=min(s1.y,s2.y);if(kol<1.1)c=vec3(.045);else if(min(s1.z,s2.z)<.7)c=vec3(.10);
          // ön panel, direksiyon, direkler, ayna
          float x=p.x/W,pn=H*(.155+.035*sin(x*3.1416)-.02*smoothstep(.2,.0,x)),yk=p.x*.42+H*.0;if(p.y<pn){c=ic*(p.y>pn-1.5?1.75:p.y>pn-4.?1.15:.86);if(p.y<pn*.7&&p.y>pn*.32&&x>.44&&x<.56){float g=step(.5,fract(p.x*.17));c=p.y>pn*.5?vec3(.16,.25,.17)*(1.+uGece*2.)*(.7+.3*g):ic*.6;}}
          vec2 dm=vec2(W*.245,H*.015);vec2 q=p-dm;float r=length(q*vec2(1.,1.06)),R=H*.27;float b=atan(q.y,q.x)-uDir;if(abs(r-R)<2.6)c=vec3(.05,.052,.056)*(r>R+1.2?2.6:1.);else if(r<R*.98&&(abs(sin(b*1.5))<.09+.5/r||r<R*.26))c=vec3(.062,.066,.07)*(r<R*.26&&q.y>0.?1.5:1.);
          if(p.y>H-3.-3.*sin(x*3.14))c=ic*.5;float dk=min(p.x-(H-p.y)*.0-(p.y*.16-H*.03),(W-p.x)-(p.y*.16-H*.03));if(dk<0.)c=ic*(dk>-1.5?1.5:.62);
          vec2 am=abs(p-vec2(W*.52,H*.865))-vec2(W*.105,H*.052);if(max(am.x,am.y)<0.){vec2 a=(p-vec2(W*.52,H*.865))/vec2(W*.105,H*.052);float yy=a.y*.5+.5;c=yy>.52?uSis:mix(vec3(.45,.41,.31)*uIs,uSis,.35);if(yy<.52&&abs(a.x+.1)<.10+(.52-yy)*1.1)c=mix(vec3(.30,.32,.33)*uIs,uSis,.25);vec2 t=(p-vec2(W*.505,H*.830))/.34;if(uArk>.5&&abs(t.x)<32.&&t.y>=0.&&t.y<64.){vec4 e=texelFetch(uAt,ivec2(int(t.x+32.),192+63-int(t.y)),0);if(e.a>.5)c=e.r>.95?e.rgb:e.rgb*uIs;}}else if(max(am.x,am.y)<2.)c=ic*.4;else if(abs(p.x-W*.52)<1.5&&p.y>H*.9)c=ic*.5;
          // aynadan sarkan nazar boncuğu
          vec2 as=vec2(W*.52,H*.81),bo=as+vec2(sin(uSar),-cos(uSar))*H*.105;if(cizgi(p,as,bo)<.6)c=vec3(.16);float bd=length(p-bo);if(bd<4.2)c=bd<1.2?vec3(.06,.07,.12):bd<2.3?vec3(.62,.78,.86):bd<3.1?vec3(.86,.88,.88):vec3(.10,.20,.46);c*=1.;}
        else{ // ---- yan cam ----
          vec2 a=vec2(W*.5,H*.56);float fr=0.;{float L=W*.13+(p.y-H*.15)*.34,Rr=W*.965-max(0.,p.y-H*.72)*.55,A=H*.15,U=H*.93;fr=min(min(p.x-L,Rr-p.x),min(p.y-A,U-p.y));}
          if(fr>0.){float k2;vec3 d=damla(p,60.,ken),e=suz(p,k2);if(e.z>.6){d=e;ken=k2;}c=dis(d.z>.5?p+d.xy:p);if(d.z>.5&&uYag>.02)c=c*(ken>.5?1.24:ken<-.5?.62:.98)+.015;float bu=smoothstep(.42,.0,(p.y-H*.15)/H)*.34+.05;c=mix(c,uSis,uYag*floor(bu*(.6+.6*vn(p*.05))*12.)/12.);if(fr<2.)c*=.6;}
          else c=ic*(fr>-2.?1.7:fr>-5.?.95:p.y<H*.15?(mod(p.y,9.)<1.?.62:.8):.6);
          float bx=floor(W*.10),bs=max(1.,floor(H/190.+.3));vec4 y=yolcu((p-vec2(bx,-6.))/bs);if(y.a>.5)c=y.rgb*(.34+.62*uIs*min(vec3(1.),uSis/.62)+uGece*vec3(.12,.17,.14));}
        vec2 g=(p-uB*.5)/uB;c*=1.-dot(g,g)*.5;c=max(vec3(0),c);float l=dot(c,vec3(.3,.55,.15));o=vec4(mix(vec3(l),c,.94),1);}`);
  },
  camCiz(s) {
    if (!this.pCam) this.camKur(); const gl = this.gl, { W, H } = this; gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, this.compFbo()); gl.viewport(0, 0, W, H); gl.bindVertexArray(this.empty);
    const P = this.pCam; gl.useProgram(P.p); const L = n => P.u[n] && P.u[n][0]; if (L('uOff[0]')) gl.uniform1fv(L('uOff[0]'), s.off); if (L('uSp[0]')) { gl.uniform4fv(L('uSp[0]'), s.sp); gl.uniform4fv(L('uSo[0]'), s.so); } this.use(P, { uAt: this.camA, ...s.u }); this.full();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height); this.use(this.pOut, { uR: this.right, uF: this.fwd, uU: this.up, uS: this.tC, uH: this.hDyn, uRes: [this.canvas.width, this.canvas.height], uIn: [W, H], uOff: [0, 0], uK: this.K, uFl: 0, uVig: 0, uView: 0 }); this.full(); }
});
// Bakışı oyunun gerçek hâlinden kurar: hız, viraj, önümüzdeki araçlar, hava
function camHazirla(g, mod) {
  const R = g.R, W = R.W, H0 = R.H, b = g.player, E = g.env, H = Math.min(H0, Math.round(W / (H0 > W ? 1.02 : 1.78))), y0 = Math.round((H0 - H) / 2), sag = g.gt = g.gt || { yol: 0, sar: 0, sv: 0, pan: 0, bas: 0, son: g.t, sil: 0, h: 0 };
  const dt = clamp(g.t - sag.son, 0, .1); sag.son = g.t; const v = b.vehicle.speed || 0, f = b.dir([1, 0, 0]), hy = Math.atan2(f[1], f[0]); let dh = Math.atan2(Math.sin(hy - (sag.hy === undefined ? hy : sag.hy)), Math.cos(hy - (sag.hy === undefined ? hy : sag.hy))); sag.hy = hy; const om = dt > 0 ? dh / dt : 0; sag.om = lerp(sag.om || 0, clamp(om, -2, 2), 1 - Math.exp(-dt * 6));
  sag.sv += (-Math.sin(sag.sar) * 26 + sag.om * v * 1.3 - sag.sv * 1.1 + Math.sin(g.t * 9.7) * v * .02) * dt; sag.sar = clamp(sag.sar + sag.sv * dt, -.7, .7); const yag = smooth(.03, .5, g.yagis || 0) * lerp(.55, 1, g.yagis || 0); 
  const [d0, s0] = yolda(ARZ, b.p[0], b.p[1]), yolVar = d0 < 90, s = yolVar ? s0 : sag.s || 0; sag.s = s; const q = yolP(ARZ, s), fok = Math.max(W, H * 1.3) * (mod === 1 ? .62 : .78), goz = 1.22, hz = Math.round(H * (mod === 1 ? .50 : .49) + (g.calm ? 0 : Math.sin(g.t * 7.3) * .35 * Math.min(1, v / 9) + clamp((f[2] || 0) * -22, -4, 4)));
  const off = new Float32Array(24); for (let i = 0; i < 24; i++) { const p = yolP(ARZ, s + i * 6), dx = p.x - b.p[0], dy = p.y - b.p[1]; off[i] = -(dx * -f[1] + dy * f[0]) * -1; } // sol artı
  // Nesneler: [yol boyu uzaklık D, yanal (sağ artı), en (m), hücre, sis, far]
  const N = [], kat = (D, sagX, en, hu, gel = 0) => { if (D < 1.6 || D > 120) return; const ol = fok * en / D / 64; N.push([D, W / 2 + sagX / D * fok, hz - goz * fok / D, ol, hu, gel]); }, sd = E.camSis || (g.mode === 'sis' ? [8, 52] : g.mode === 'gece' ? [16, 70] : [22, 108]), hr = (n, k) => { const x = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  if (mod === 1) { const yan = (D, e) => { const i = clamp(D / 6, 0, 22.9), k = i | 0; return -(lerp(off[k], off[k + 1], i - k) + e); };
    for (let n = Math.ceil(s / 32), i = 0; i < 4; i++, n++) kat(n * 32 - s, yan(n * 32 - s, 9.5), 7, 4); for (let n = Math.ceil(s / 13), i = 0; i < 9; i++, n++) { const a = hr(n, 1), sol = hr(n, 2) < .55 ? 1 : -1, e = sol * (7 + hr(n, 3) * 17), D = n * 13 - s; if (a < .26) kat(D, yan(D, e), 6 + hr(n, 4) * 3, hr(n, 5) * 3 | 0); else if (a < .34) kat(D, yan(D, e), 7.6, 3); else if (a < .62) kat(D, yan(D, sol * (5.2 + hr(n, 3) * 6)), 1.9, 9); else if (a < .645) kat(D, yan(D, -17), 9, 8); else if (a < .67) kat(D, yan(D, -5), 2, 10); else if (a < .7) kat(D, yan(D, 13), 7, 11); }
    for (const o of g.phys.bodies) { if (o === b || !o.vehicle) continue; const dx = o.p[0] - b.p[0], dy = o.p[1] - b.p[1], D = dx * f[0] + dy * f[1], X = dx * f[1] - dy * f[0], ay = o.dir([1, 0, 0]), ter = ay[0] * f[0] + ay[1] * f[1] < 0; kat(D - 1.8, X, o.dim.W * 1.42, ter ? o.m > 2600 ? 6 : 7 : o.m > 2600 ? 6 : 5, 1); } }
  else { const S = s; for (let n = Math.floor((S - 60) / 32), i = 0; i < 5; i++, n++) { const L = n * 32 + 7 - S; kat(6.4, L, 6.4, 4); } for (let n = Math.floor((S - 90) / 11), i = 0; i < 17; i++, n++) { const a = hr(n, 7), D = 8 + hr(n, 8) * hr(n, 9) * 60, L = n * 11 - S, u = L * 1; if (a < .30) kat(D, u, 6 + hr(n, 4) * 3, hr(n, 5) * 3 | 0); else if (a < .38) kat(D + 10, u, 8, 3); else if (a < .7) kat(4.6 + D * .3, u, 2, 9); else if (a < .73) kat(D + 14, u, 9, 8); else if (a < .76) kat(D + 6, u, 7, 11); } for (const o of g.phys.bodies) if (o !== b && o.vehicle && o.ai && o.ai.dir < 0) { const D = o.ai.s - s; if (Math.abs(D) < 9) kat(3.2, D, 5.2, 7); } }
  const g0 = N.filter(n => n[1] + 34 * n[3] > -40 && n[1] - 34 * n[3] < W + 40).sort((x, y) => y[0] - x[0]).slice(-24), sp = new Float32Array(96), so = new Float32Array(96); g0.forEach((n, i) => { const gc = g.mode === 'gece', is = mod === 1 && gc ? smooth(48, 8, n[0]) * (Math.abs(n[1] - W / 2) < W * .42 ? 1 : .35) : 0; sp.set([Math.round(n[1]), Math.round(n[2]), Math.max(.06, n[3]), n[4]], i * 4); so.set([mod === 2 ? v * fok / n[0] / 34 : 0, smooth(sd[0], sd[1], n[0]), is, 0], i * 4); });
  // Yolcu: başını cama verir, ağırlaşır, kasiste irkilir, yine dalar
  const u = g.t % 34, uy = smooth(9, 20, u) * (1 - smooth(29.6, 30, u)), bas = uy * .30 + Math.sin(g.t * 1.1) * .012 + (uy > .5 ? Math.max(0, Math.sin(g.t * .9)) * .07 : 0) + sag.om * .05, kap = uy > .45 || g.t % 4.3 < .13; const is = V.add(E.sky, V.mul(E.sunC, .62)), sis = E.sis.slice(0, 3);
  sag.pan = mod === 1 ? -hy * W * .55 * 1 : s; return { off, sp, so, u: { uB: [W, H], uY0: y0, uMod: mod - 1, uYol: s, uHz: hz, uFok: fok, uGoz: goz, uPan: mod === 1 ? sag.pan : s * fok / 90, uT: g.calm ? 0 : g.t, uV: v, uYag: yag, uGece: g.mode === 'gece' ? 1 : 0, uSil: g.silT || 0, uPer: g.silP || 2.6, uDir: mod === 1 ? clamp(sag.om * 1.5 + b.vehicle.steerNow * .8, -1.2, 1.2) : 1, uSar: sag.sar, uBas: bas, uKapa: kap ? 1 : 0, uArk: g.phys.bodies.some(o => { if (o === b || !o.vehicle) return 0; const dx = o.p[0] - b.p[0], dy = o.p[1] - b.p[1], D = dx * f[0] + dy * f[1]; return D < -4 && D > -38 && Math.abs(dx * f[1] - dy * f[0]) < 9; }) ? 1 : 0, uSn: g0.length, uGok: E.gok || E.sky, uSis: sis, uIs: is, uSisD: sd } };
}
