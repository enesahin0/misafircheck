// Arabanın içinden bakış. Ayrı bir resim değil: aynı dünya, aynı iri piksel, aynı ışık; yalnız kamera sürücünün yanına geçer (grafik.js, PERS).
// Ölçüler: yatay görüş 47 derece, sinema oranı 2,35, ufuk yüksekliğin %40'ında, göz yerden 1,35 m yukarıda.
const ICO = { oran: 2.35, tanj: .435, goz: 1.35, egim: .037 };
Object.assign(Renderer.prototype, {
  // Kabin ve cam: sahnenin üstüne tek geçiş. Renkler düz ton, kontur 1 piksel.
  kabin(I) {
    const gl = this.gl, { W, H } = this; if (!this.pKab) this.pKab = this.prog(`#version 300 es\nprecision highp float;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(p*2.-1.,0,1);}`, `#version 300 es
      precision highp float;precision highp int;precision highp sampler2D;out vec4 o;uniform sampler2D uS;uniform vec2 uB,uO;uniform float uT,uYag,uSil,uPer,uDir,uArk,uGece;uniform vec3 uIs,uSis,uTepe;
      const vec3 KON=vec3(.052,.056,.05);
      float h1(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      vec3 al(vec2 p){p=clamp(p,vec2(0),uB-1.);return texelFetch(uS,ivec2(p+uO),0).rgb;}
      float cizgi(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}
      // Silecek: x son silinmeden beri geçen süre, y lastiğe, z kola uzaklık
      vec3 sil(vec2 p,vec2 m,float R){vec2 d=p-m;float l=length(d),a=atan(d.y,d.x),A0=.05,A1=1.62,f=mod(uSil,uPer),T=1.6,n=clamp((a-A0)/(A1-A0),0.,1.),w=f<T?.5-.5*cos(6.2832*f/T):0.,th=A0+(A1-A0)*w,t1=acos(clamp(1.-2.*n,-1.,1.))/6.2832*T,t2=T-t1,es=99.;
        if(l<R&&l>R*.2&&a>A0-.03&&a<A1+.03)es=f>=t2?f-t2:f>=t1?f-t1:f+uPer-t2;vec2 k=vec2(cos(th),sin(th))*R;return vec3(es,cizgi(p,m+k*.24,m+k),cizgi(p,m,m+k*.6));}
      void main(){vec2 p=floor(gl_FragCoord.xy)-uO;if(p.y<0.||p.y>=uB.y){o=vec4(.043,.045,.047,1);return;}
        float W=uB.x,H=uB.y,Y=1.-p.y/H,X=p.x/W;vec3 c=al(p),ic=vec3(.105,.112,.118)*(.35+.65*min(1.,uIs.g)+.25*uGece);
        // ---- camdaki damlalar: içinde görüntü ters durur, alt kenarı parlar ----
        vec3 s1=sil(p,vec2(W*.25,H*.09),W*.35),s2=sil(p,vec2(W*.62,H*.09),W*.35);float es=min(s1.x,s2.x);
        for(int k=0;k<2;k++){float B=k==0?6.:11.;vec2 g=floor(p/B);float b=h1(vec3(g,float(k)+5.)),q=h1(vec3(g,float(k)+8.)),z=floor(uT*.11+q*9.),a=h1(vec3(g+z,float(k)+2.));if(a>uYag*(k==0?.20:.27)*smoothstep(q*2.,q*2.+.2,es))continue;
          float R=k==0?.9+b*.8:1.5+b*b*1.7;vec2 m=floor((g+.5)*B+(vec2(b,q)-.5)*(B-R*2.-1.)),d=p-m;float l=length(d*vec2(1.,.9));if(l>R)continue;vec3 e=al(m-d*5.);c=d.y<=-R*.55?mix(e,vec3(1),.26):d.y>=R*.55?e*.74:mix(c,e,.6);}
        if(uYag>.02&&es<.08)c=mix(c,uSis,.16); // lastiğin ardında ince su filmi
        float kol=min(s1.z,s2.z),las=min(s1.y,s2.y);if(las<.75)c=KON;else if(kol<.8)c=KON*1.5;
        // ---- torpido ----
        float tp=H*(1.-.87)+1.5*sin(X*3.1416);if(p.y<tp){float t=tp-p.y;c=t<=1.?KON:t<=2.?ic*2.1:t<=4.?ic*1.45:ic*(fract(p.y/7.)<.15?.8:1.);}
        // ---- direksiyon: sol alt köşede yalnız üst yayı görünür ----
        {vec2 m=vec2(W*.115,-H*.20),d=p-m;float r=length(d),R=H*.40,b=atan(d.y,d.x)-uDir;float t=abs(r-R);if(t<2.6)c=t>1.7?KON:(r>R?ic*2.3:ic*1.25);else if(r<R&&abs(sin(b))<2.2/max(r,1.))c=ic*(abs(sin(b))*r>1.4?.5:1.7);}
        // ---- dikiz aynası ----
        {vec2 a=vec2(W*.39,H*.72),b=vec2(W*.62,H*.90),n=min(p-a,b-p);float k=min(n.x,n.y);bool kose=min(n.x,n.y)<1.&&max(min(n.x,99.),0.)+max(min(n.y,99.),0.)<2.;
          if(k>=0.&&!kose){if(k<1.)c=KON;else if(k<2.)c=p.y>b.y-3.?ic*2.2:ic*1.2;else{vec2 u=(p-a)/(b-a);float tz=.40+.10*sin(u.x*5.+uT*.05)+.05*sin(u.x*13.+uT*.11);c=u.y>tz+.12?uSis:u.y>.40?mix(uTepe,uSis,.45):mix(uTepe*.85,uSis,.12);
              if(u.y<.40&&abs(u.x-.42)<.04+(.40-u.y)*.62)c=mix(vec3(.30,.31,.325)*uIs,uSis,.16);
              vec2 q=floor(p-vec2(a.x+(b.x-a.x)*.45,a.y+(b.y-a.y)*.20));if(uArk>.5){if(q.x>=0.&&q.x<9.&&q.y>=0.&&q.y<7.){c=vec3(.24,.27,.18)*uIs;if(q.y>3.)c=q.y>5.?vec3(.32,.36,.25)*uIs:vec3(.10,.12,.14);if(q.y==2.&&(q.x<2.||q.x>6.))c=vec3(1.,.95,.78);if(q.y<1.&&q.x>1.&&q.x<7.)c=KON;}}
              c*=.86;}}
          else if(abs(p.x-floor(W*.505))<1.5&&p.y>=b.y-1.)c=KON*1.4;}
        o=vec4(c,1);}`);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fK); gl.viewport(0, 0, W, H); this.use(this.pKab, { uS: this.tC, uB: [W, I.bant], uO: [0, I.alt], uTepe: I.tepe, ...I.kab }); this.full();
  }
});
// Kamerayı ve kabini oyunun gerçek hâlinden kurar
function icBakis(g) {
  const R = g.R, W = R.W, H = R.H, b = g.player, E = g.env, S = g.icH = g.icH || {}, dt = clamp(g.t - (S.t === undefined ? g.t : S.t), 0, .1); S.t = g.t;
  // Dik telefonda sinema bandı incecik kalır: bant kareye yakın olur, iki yan kırpılır
  const bant = Math.min(H, Math.round(W / (H > W ? 1.02 : ICO.oran))), alt = Math.round((H - bant) / 2), fk = Math.max(W, bant * 1.45) / 2 / ICO.tanj;
  const f = b.dir([1, 0, 0]), yaw = Math.atan2(f[1], f[0]), ey = Math.asin(clamp(f[2], -.5, .5)), z = b.p[2], y0 = S.yaw === undefined ? yaw : S.yaw, a = Math.atan2(Math.sin(yaw - y0), Math.cos(yaw - y0)); S.yaw = y0 + a * (dt ? 1 - Math.exp(-dt * 14) : S.yaw === undefined ? 1 : 0); S.ey = lerp(S.ey === undefined ? ey : S.ey, ey, 1 - Math.exp(-dt * 7));
  const v = b.vehicle.speed || 0, tit = g.calm ? 0 : Math.min(1, v / 10), t = g.t, e = S.ey - ICO.egim + tit * (Math.sin(t * 8.3) * .0011 + Math.sin(t * 13.7 + 1) * .0008), c = Math.cos(S.yaw), s = Math.sin(S.yaw), ce = Math.cos(e), se = Math.sin(e);
  const taban = groundH(b.p[0], b.p[1]), gz = Math.max(z - b.dim.com, taban - .4) + ICO.goz, goz = [b.p[0] + c * .25 - s * .12, b.p[1] + s * .25 + c * .12, gz], ileri = [c * ce, s * ce, se], sag = [s, -c, 0], ust = [-c * se, -s * se, ce];
  const is = V.add(E.sky, V.mul(E.sunC, .5)), tepe = [.475 * is[0], .415 * is[1], .325 * is[2]], yag = smooth(.03, .5, g.yagis || 0);
  const ark = g.phys.bodies.some(o => { if (o === b || !o.vehicle) return 0; const dx = o.p[0] - b.p[0], dy = o.p[1] - b.p[1], D = dx * c + dy * s; return D < -4 && D > -45 && Math.abs(dx * s - dy * c) < 12; });
  return { goz, ileri, sag, ust, bant, alt, half: [W / 2 / fk, H / 2 / fk], tepe, sis: SN.vakit[g.mode].icSis || [14, 84], kab: { uT: g.calm ? 0 : t, uYag: yag, uSil: yag > .02 ? g.silT || 0 : 2, uPer: g.silP || 3.2, uDir: -(b.vehicle.steerNow || 0) * 2.4, uArk: ark ? 1 : 0, uGece: g.mode === 'gece' ? 1 : 0, uIs: is, uSis: E.sis.slice(0, 3) } };
}
