// Çizim motoru: düşük çözünürlüklü G-tampon -> ışık birikimi -> kontur + ton -> tam sayı büyütme.
// Gölge: sahnenin tepeden "alt/üst yükseklik" haritası çıkarılır, her ışık bu haritada ışın yürütür.
const WORLD = 128, HRES = 1024, PPM = 60 / 7, KAT = PPM / 5; // metre başına piksel SABİT: yakınlaşınca detay artmaz, aynı pikseller büyür. KAT: ilk ölçüye (5 px/m) oranı; alan olarak 3 kat piksel. Küçük iç mekân ekrana sığsın diye yakından çekilir ve kareler irileşir; sahnenin `yogun: 2` değeri orada pikseli ikiye böler
class Renderer {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('webgl2');
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('float');
    this.canvas = canvas; this.ppm = PPM; this.setYaw(-Math.PI / 4); this.cam = [0, 0, 0]; this.view = 0; this.W = this.H = 0; this.programlar('');
    this.hStatic = this.tex(HRES, HRES, gl.RGBA16F, gl.LINEAR); this.hDyn = this.tex(HRES, HRES, gl.RGBA16F, gl.LINEAR);
    this.fHS = this.fbo([this.hStatic]); this.fHD = this.fbo([this.hDyn]);
    this.empty = gl.createVertexArray();
    this.dyn = this.buffer(null, true); this.dleaf = this.buffer(null, true); this.part = this.partBuffer(); this.soft = this.partBuffer(); this.trk = this.partBuffer();
  }
  // Bütün gölgelendiriciler. EK boşsa izometrik; '#define PERS' ile aynı dünya arabanın içinden, perspektifle çizilir (motor/cam.js).
  // Perspektifte uHalf yarı açının tanjantıdır; derinlik yine metreyle doğrusal yazılır, böylece kontur, ışık ve gölge aynı kurallarla çalışır.
  programlar(EK) {
    const AXES = `uniform vec3 uR,uF,uU,uKok,uKay;\n#define R uR\n#define F uF\n#define U uU\nconst float ZR=120.;\n`;
    const HEAD = `#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n${EK}${AXES}`;
    const NOISE = `float h1(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(vec3(i,1.)),h1(vec3(i+vec2(1,0),1.)),f.x),mix(h1(vec3(i+vec2(0,1),1.)),h1(vec3(i+1.,1.)),f.x),f.y);}`;
    const ATTR = `layout(location=0)in vec3 aQ;
#define aP (aQ+uKay)
layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec4 aM;uniform float uT;
      vec3 sway(){vec3 p=aP;float a=sin(uT*1.4+aQ.x*.6+aQ.y*.35)+.5*sin(uT*3.1+aQ.z*1.7+aQ.x);float k=mod(aM.x,50.);if(k<20.||k>=40.)p.xy+=vec2(.09,.05)*a*aM.z;return p;}`; // 20-39 boyalı sac: aM.yz orada doku konumudur
    const FULL = `out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
    const WPOS = `uniform sampler2D uD;uniform vec3 uCam;uniform vec2 uHalf;
      vec3 wpos(vec2 u){float d=(texture(uD,u).r*2.-1.)*ZR;vec2 s=(u*2.-1.)*uHalf;
#ifdef PERS
return uCam+(R*s.x+U*s.y+F)*d;
#else
return uCam+R*s.x+U*s.y+F*d;
#endif
}`;
    const PROJ = `uniform vec3 uCam;uniform vec2 uHalf;
#ifdef PERS
vec4 proj(vec3 p){vec3 d=p-uCam;float w=dot(d,F);return vec4(dot(d,R)/uHalf.x,dot(d,U)/uHalf.y,w*w/ZR,w);}
#else
vec4 proj(vec3 p){vec3 d=p-uCam;return vec4(dot(d,R)/uHalf.x,dot(d,U)/uHalf.y,dot(d,F)/ZR,1);}
#endif
`;
    // Mevsim: 1 çiçek zamanı, 2 yaz, 3 sonbahar, 4 kış, 5 taze yeşil, 6 kurak yaz, 7 yaprak dökümü. Yalnız yeşile ve ota dokunur; 0 iken sahne kendi rengindedir. Çam yeşil kalır.
      const MEVSIM = `uniform float uMev,uOrtu,uKarD,uYagS,uDon;
      vec3 mevsim(vec3 c,vec3 w,float r){float y=dot(c,vec3(.3,.59,.11)),ye=smoothstep(.26,.44,(c.g-c.b)/max(c.g,.02))*smoothstep(.84,.97,c.g/max(c.r,.02));if(uMev<.5)return c;
        if(uMev<1.5||uMev>4.5&&uMev<5.5)return mix(c,vec3(.56,1.12,.40)*y*1.16,.60*ye);
        if(uMev<2.5)return mix(c,vec3(1.26,1.04,.46)*y*1.06,.55*ye);
        if(uMev<3.5){vec3 s=r<.34?vec3(1.62,.80,.24):r<.62?vec3(1.66,1.06,.26):r<.84?vec3(1.40,.56,.24):vec3(1.12,.86,.46);return mix(c,s*y*1.06,.92*ye);}
        if(uMev<4.5)return mix(c,vec3(1.08,.98,.86)*y*.86,.80*ye);
        if(uMev<6.5)return mix(c,(r<.5?vec3(1.50,1.12,.46):vec3(1.36,1.06,.52))*y*1.10,.82*ye);
        return mix(c,(r<.45?vec3(1.30,.86,.48):r<.8?vec3(1.22,.94,.62):vec3(1.34,.66,.36))*y*.88,.92*ye);}`;
    this.pG = this.prog(HEAD + ATTR + PROJ + `out vec3 vP,vN,vC;out vec2 vU;flat out vec4 vM;out float vZ;void main(){vP=sway();vZ=dot(vP-uCam,F);vN=aN;vC=aC;vM=aM;vU=aM.yz;if(vM.x>=50.)vM.x-=50.;gl_Position=aM.x>=100.?vec4(9,9,9,1):proj(vP);vP-=uKay;}`,
      HEAD + NOISE + `in vec3 vP,vN,vC;in vec2 vU;flat in vec4 vM;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;uniform sampler2D uG,uZ;uniform float uEm,uT,uSnow;${MEVSIM}uniform vec3 uSuA,uSuB;uniform vec2 uAk;
#ifdef PERS
in float vZ;uniform vec3 uCam;uniform float uFk;
#endif
      void main(){
#ifdef PERS
        gl_FragDepth=.5+.5*vZ/ZR;
#endif
vec3 c=vC,n=normalize(vN);float e=vM.y*uEm;int m=int(vM.x+.5);
        float al=abs(n.x)>abs(n.y)?vP.y:vP.x;vec3 cell=floor(vP*8.+.01);
        if(m==1){c=texture(uG,fract((vP.xy+uKay.xy)/${WORLD}.+.5)).rgb;
#ifdef PERS
        {vec2 bk=vP.xy+uKay.xy-uCam.xy;float uz=length(bk),ay=min(7.,vZ*vZ/uFk/1.4);bk/=max(uz,.1);vec3 t=vec3(0);for(int i=0;i<9;i++)t+=texture(uG,fract((vP.xy+uKay.xy+bk*ay*(float(i)/8.-.5))/128.+.5)).rgb;t/=9.;float g=dot(t,vec3(.3,.55,.15)),q=(floor(g*26.+.5)/26.)/max(g,.01);c=mix(c,t*q,smoothstep(.12,.5,ay));}
#endif
        if(n.z<.5)c*=.85;}
        else if(m==2){float r=floor(vP.z/.3);float b=al/.62+mod(r,2.)*.5;c*=.92+.16*h1(vec3(floor(b),r,3.));if(fract(vP.z/.3)<.22)c*=.9;}
        else if(m==3){float r=fract(vP.z/.34);c*=r<.3?.72:1.;c*=.85+.3*h1(floor(vec3(vP.xy*2.5,r)));
          float s=vn(vP.xy*1.1)*.65+vn(vP.xy*3.3+7.)*.35;if(s<.30+uSnow*.47)c=mix(vec3(.80,.84,.92),vec3(.68,.73,.84),step(.5,vn(vP.xy*2.1+3.)));}
        else if(m==4){c*=.97+.05*step(.52,vn(vec2(al,vP.z)*1.7));}
        else if(m==5){float r=floor(vP.z/.42);float b=al/.8+mod(r,2.)*.5+h1(vec3(r))*.4;c*=.78+.42*h1(vec3(floor(b),r,9.));if(fract(vP.z/.42)<.2||fract(b)<.14)c*=.72;}
        else if(m==7){c*=.82+.3*h1(vec3(floor(al/.24),1.,2.));}
        else if(m==8){e*=.35+.65*step(.35,fract(h1(floor(vP*2.))+floor(uT*1.6+h1(floor(vP.yxz*2.))*7.)*.37));}
        else if(m==9){float k=vn(vec2(al,vP.z*1.3)*2.3+vP.xy);c*=k>.62?1.09:k<.34?.88:1.;if(h1(cell)>.94)c*=.8;}
        else if(m==10){ // su: dört düz ton, ekranda yatay uzayan kırıklar, kıyıda köpük; yansıma birleştirmede eklenir
          vec2 sp=vP.xy+uAk,q=vec2(dot(sp,R.xy),dot(sp,vec2(-R.y,R.x)));float der=vP.z-texture(uZ,(vP.xy+uKay.xy)/${WORLD}.+.5).r,k=vn(vec2(q.x*.34+uT*.10,q.y*.95-uT*.16))*.6+vn(vec2(q.x*.8-uT*.13,q.y*2.1+uT*.1))*.4;
          c=mix(uSuB,uSuA,smoothstep(.2,3.4,der));c*=k>.66?1.34:k>.52?1.1:k>.36?.94:.8;float kp=.10+.16*vn(q*.55+vec2(uT*.22,uT*.3));if(der<kp)c=vec3(.66,.70,.70);else if(der>kp+.12&&der<kp+.22&&vn(q*1.3)>.45)c=mix(c,vec3(.66,.70,.70),.4);
          if(uDon>.01&&der<uDon*(.35+1.1*vn(vP.xy*.7+4.))){float bz=vn(vP.xy*1.3+uT*.0);c=bz>.56?vec3(.64,.70,.78):vec3(.50,.57,.67);if(abs(vn(vP.xy*2.1)-.5)<.03)c*=.8;} // kıyıda ince buz
          if(uYagS>.01){vec2 dg=vP.xy*1.15,dc=floor(dg);float ph=fract(uT*1.3+h1(vec3(dc,3.))*7.),q0=h1(vec3(dc,floor(uT*1.3+h1(vec3(dc,3.))*7.)));vec2 dd=fract(dg)-.5-(vec2(q0,fract(q0*7.3))-.5)*.4;if(q0<uYagS*.75&&abs(length(dd)-ph*.36)<.06)c+=vec3(.10,.12,.13)*(1.-ph);}}
        else if(m>=20&&m<40){ // araç boyası, yaş 0 yeni .. 3 hurda. Doku sacın kendi ölçüsündedir: araçla döner, sacla ezilir. vU.y>5 üst yüz
          e=0.;float s=floor(vU.x/17.),z=vU.y;bool ust=z>5.;vec2 q=floor(vU*5.+.01)/5.;float a=vn(q*1.5),b=vn(q*3.7+11.),k=h1(vec3(q*5.,s)),t=a*.6+b*.4,g=dot(c,vec3(.3,.59,.11)),r=h1(vec3(s,3.,7.));
          vec3 pas=mix(vec3(.42,.21,.11),vec3(.27,.14,.09),step(.5,b)),ast=r<.4?vec3(.52,.51,.49):r<.7?vec3(.47,.25,.20):vec3(.40,.44,.38);
          if(m==20)c*=!ust&&abs(z-.66)<.1?1.16:1.;
          else if(m==21){if(!ust)c=mix(c,vec3(.44,.37,.29),.6*smoothstep(.95,.2,z)*(.5+a));else c*=.94+.09*step(.5,a);if(k>.972)c=mix(c,ast,.7);}
          else if(m==24){ // güneşte yanmış köy aracı: boya solgun, kenarlar paslı, tavan ve kaput kavlamış
            float x=vU.x-s*17.-8.5,mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));bool gri=mx-mn<.1;vec2 p=floor(vU*11.+.01)/11.;float A=vn(p*1.1+s*3.),B=vn(p*3.1+7.),C=vn(p*6.7+23.),D=h1(vec3(p*11.,s+2.));
            vec3 tebesir=vec3(g)*vec3(1.17,1.07,.72),astar=vec3(.50,.40,.32)*(.88+.2*D),ps=mix(vec3(.46,.24,.12),vec3(.34,.17,.09),step(.5,C))*(.84+.3*D),koyu=vec3(.20,.11,.08);
            if(!gri){c=mix(c,tebesir,.58+.14*step(.5,A));c*=.95+.06*step(.46,B);}
            if(ust){float y=z-10.,u=vn(p*1.25+41.)*.56+B*.28+C*.16+.09*(1.-y*y)-.03;if(!gri){vec3 ym=vec3(.72,.67,.54);if(u>.43)c=mix(c,ym,.34);if(u>.485)c=mix(c,ym,.72);if(u>.57)c=vec3(.61,.55,.46)*(.95+.08*D);if(u>.645)c=mix(astar,ym,.25);if(u>.695)c=ps;}
              if(abs(y)>.80&&B*.6+C*.4>.62)c=ps;}
            else{float ty=min(abs(x-1.68),abs(x+1.36)),hal=smoothstep(.74,.48,length(vec2(ty,z-.37))),es=smoothstep(.95,.52,z),kus=smoothstep(.17,.03,abs(z-1.47)),der=smoothstep(.15,.02,min(abs(x-.45),abs(x+.75)));
              float d=A*.24+B*.48+C*.28+(gri?.10:.17*hal+.15*es+.12*kus+.08*der)-.735;
              if(!gri&&z<1.46&&vn(vec2(p.x*7.,s+5.))>.66)c=mix(c,ps,.20*smoothstep(.7,1.45,z)+.05); // camdan süzülen pas
              if(!gri&&z<1.)c=mix(c,vec3(.40,.33,.25),.34*smoothstep(1.,.5,z)*(.5+A));
              if(d>-.03&&!gri)c=mix(c,vec3(.72,.66,.50),.5);if(d>0.)c=astar;if(d>.028)c=ps;if(d>.13)c=koyu;}}
          else{bool h=m==23;c=mix(c,vec3(g)*1.04,(h?.42:.3)*step(.42,a));if(!ust)c=mix(c,vec3(.36,.29,.22),.35*smoothstep(.8,.2,z));
            float d=ust?t-(h?.50:.60):b*.62+(1.-min(z,1.6))*.42-(h?.42:.56);if(d>0.)c=ast*(.86+.2*k);if(d>(h?.05:.07))c=pas*(.8+.5*k);if(d<=0.&&k>(h?.93:.965))c=k>.98?pas:ast;
            if(!ust&&z>.3&&vn(vec2(q.x*5.,s))>.70&&b>.4)c=mix(c,pas,.42);} // pas akıntısı
        }
        if(uMev>.5&&m==1)c=mix(c,mevsim(c,vP,vn(vP.xy*.35)),uMev>4.5&&uMev<5.5||uMev<1.5?1.:.62);
        float ort=uOrtu,izk=1.;if(uKarD>0.){int ki=int(vM.w+.5);ort=ki>=60&&ki<100||ki>=200?uKarD:0.;} // hareketli eşyada kar yalnız 60-99 ve araç numaralarında birikir
        if(m==1&&ort>.001)izk=texture(uG,fract((vP.xy+uKay.xy)/${WORLD}.+.5)).a; // zemin dokusunun dördüncü kanalı: 1 basılmamış, .6 ayak izi, 0 kürenmiş kar
        if(ort>.001&&n.z>.45&&(e<=0.||uKarD>0.&&e<.4)&&m!=10&&(m<20||m>=40||uKarD>0.)){vec3 w=vP+uKay;float k=vn(w.xy*.55)*.58+vn(w.xy*1.9+7.)*.27+vn(w.xy*5.3)*.15;if(k<ort*(m==1?1.:1.12)*smoothstep(.45,.75,n.z)*smoothstep(.12,.5,izk)){e*=.45;c=mix(mix(vec3(.70,.74,.82),vec3(.60,.65,.76),step(.5,vn(w.xy*1.7+3.))*.8),vec3(.32,.38,.52),1.-smoothstep(.6,.94,izk));}}
        o0=vec4(c,clamp(e,0.,1.));o1=vec4(n*.5+.5,vM.w/255.);}`);
    // Yaprak damgaları: her nokta 8x8'lik dört tonlu bir sprite'tır, ekran pikseline oturur ve rüzgârda tam piksel oynar.
    this.pLeaf = this.prog(HEAD + NOISE + ATTR + PROJ + `uniform vec2 uRes;uniform float uPpm,uGust,uFk,uSal;uniform vec4 uOnu;uniform float uGom;${MEVSIM}out vec3 vC,vN;flat out vec2 vT;flat out float vK,vO;flat out vec4 vP;void main(){vK=aM.w>.5?.62:1.;vP=vec4(0);if(uOnu.w>0.){vec4 oq=proj(uOnu.xyz);vP=vec4((oq.xy*.5+.5)*uRes,oq.z*.5+.5,uOnu.w);}
        float g=smoothstep(.42,.70,vn(aQ.xy*.06-vec2(.30,.10)*uT))*uGust,r=h1(floor(aQ*5.));vec4 q=proj(aP);float z=uPpm/5.,s=8.*max(1.,floor(z+.5));
#ifdef PERS
        float me=q.w;if(me<1.2){gl_Position=vec4(9,9,9,1);gl_PointSize=1.;return;}q=vec4(q.xy/me,me/ZR,1);z=aM.w>.5?(me<15.?2.:1.):clamp(floor(uFk/5./me+.5),1.,4.);s=8.*z;
#endif
        vec2 px=(q.xy*.5+.5)*uRes;
        float w=g*1.25+sin(uT*.7+aQ.x*.11+aQ.y*.15)*.12-r*.22;px.x+=floor(w*aM.z*z+.5);if(uSal>0.){float sf=aQ.x*.32+aQ.y*.27,sg=.62+.38*sin(uT*.31+aQ.x*.09);px+=floor(vec2(sin(uT*1.05+sf)+.45*sin(uT*2.2+sf*1.7+aQ.z*.5+r*2.),.4*sin(uT*1.5+sf*1.3+r*2.5))*uSal*sg+r*.5+.25);}px=floor(px)+(mod(s,2.)>.5?.5:0.);if(aM.w>.5)px.y+=floor(s*.5);
        gl_Position=vec4(px/uRes*2.-1.,q.z-.0016,1);gl_PointSize=s;vC=aC*(1.+.15*g*aM.w);vN=aN;float f=floor(aM.x/8.);vT=vec2(mod(aM.x+floor(r*8.),8.),f);
        if(uMev>.5&&f<2.5){float ag=h1(floor(aQ*vec3(.22,.22,0.)));vC=mevsim(vC,aQ,fract(r*.55+ag*.62));if(uMev<1.5&&ag>.55&&r>.42&&aM.w<.5)vC=mix(vC,(ag>.78?vec3(.90,.66,.72):vec3(.88,.86,.84)),.86);if((uMev>3.5&&uMev<4.5&&r<.62||uMev>6.5&&r<.55)&&aM.w<.5)gl_Position=vec4(9,9,9,1);if(uMev>2.5&&uMev<3.5&&aM.w<.5&&r<.22)gl_Position=vec4(9,9,9,1);}
        if(uGom>0.&&aN.z>.995&&aP.z>.05&&h1(floor(aQ*3.)+7.)<uGom)gl_Position=vec4(9,9,9,1); // kar kısa otu gömer
        vO=uOrtu*(.35+.65*h1(floor(aQ*7.)));}`,
      HEAD + `in vec3 vC,vN;flat in vec2 vT;flat in float vK,vO;flat in vec4 vP;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;uniform sampler2D uAt;void main(){if(vP.w>0.&&gl_FragCoord.z<vP.z-.004){float ol=length((gl_FragCoord.xy-vP.xy)*vec2(1.,.8))/vP.w;if(ol<.62||ol<1.&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5)discard;} // oyuncunun önündeki yaprak aralanır
        int t=int(texelFetch(uAt,ivec2(vT*8.)+ivec2(min(gl_PointCoord*8.,7.9)),0).r*255.+.5);if(t==0)discard;
        float k=t==1?.36:t==2?.70:t==3?1.:1.42;k=mix(1.,k,vK);vec3 c=vC*k;if(vO>.05&&(t==4||t==3&&vO>.5)&&normalize(vN).z>-.3)c=mix(c,t==4?vec3(.82,.86,.94):vec3(.60,.66,.78),min(1.,vO*1.5));o0=vec4(c,0);o1=vec4(normalize(vN)*.5+.5,3./255.);}`);
    this.pLeafH = this.prog(HEAD + ATTR + `out float z;void main(){z=aP.z;gl_Position=aM.w>.5?vec4(9,9,9,1):vec4(aP.xy/${WORLD / 2}.,0,1);gl_PointSize=5.;}`, HEAD + `in float z;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;if(dot(p,p)>.25)discard;o=vec4(-99,-99,z+.25,-z+.45);}`);
    this.pH = this.prog(HEAD + ATTR + `out float z;flat out float k;void main(){vec3 p=sway();z=p.z;k=aM.x;gl_Position=aM.x>=50.&&aM.x<100.?vec4(9,9,9,1):vec4(p.xy/${WORLD / 2}.,0,1);}`,
      HEAD + `in float z;flat in float k;out vec4 o;uniform float uAlt;void main(){o=uAlt>.5||k>39.&&k<41.?vec4(-99,-99,z,-z):vec4(z,-z,-99,-99);}`);
    this.pSnow = this.prog(HEAD + NOISE + PROJ + `uniform float uT,uRuI,uIri;uniform vec3 uKutu;flat out float vR;void main(){float i=float(gl_VertexID);vec3 r=vec3(h1(vec3(i,1.,2.)),h1(vec3(i,5.,3.)),h1(vec3(i,9.,4.)));
        vec3 b=vec3(70.+uKutu.z,70.+uKutu.z,22.);vec3 p=r*b+(vec3(1.1,-.5,-1.)*uT+vec3(9.,-5.,-1.)*uRuI)*(1.6+h1(vec3(i,3.,7.))*1.2)+vec3(sin(uT*1.3+i),cos(uT+i*2.),0)*.35;vec3 o=uCam-vec3(35.+uKutu.z*.5,35.+uKutu.z*.5,3.)-vec3(uKutu.xy,0);p=mod(p-o-uKok,b)+o;gl_Position=p.z<uCam.z+.1?vec4(9,9,9,1):proj(p);vR=h1(vec3(i,2.,9.));gl_PointSize=floor((r.x>.93-uIri*.5?2.-uIri*.3:1.)*${KAT.toFixed(3)}*(.6+r.z*.7)+.5);}`,
      HEAD + `uniform float uTane,uPar;flat in float vR;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;void main(){o0=uTane>.5?vec4(vR<.4?vec3(.74,.36,.10):vR<.7?vec3(.78,.52,.14):vec3(.50,.22,.10),0.):vec4(.72,.74,.80,.10+uPar);o1=vec4(.5,.5,1,0);}`);
    // Yağmur: 1 piksel eninde, 2-4 piksel boyunda çizgi
    this.pRain = this.prog(HEAD + NOISE + PROJ + `uniform float uT,uRuz,uRuI;uniform vec3 uKutu;flat out float vA;void main(){int id=gl_VertexID>>1;float i=float(id);vec3 r=vec3(h1(vec3(i,1.,2.)),h1(vec3(i,5.,3.)),h1(vec3(i,9.,4.)));vec3 b=vec3(76.+uKutu.z,76.+uKutu.z,24.),ks=vec3(1.+h1(vec3(i,3.,7.))*.35),v=(vec3(-1.6,.5,-15.)+vec3(7.,-5.,0.)*uRuz)*ks;
        vec3 p=r*b+(vec3(-1.6,.5,-15.)*uT+vec3(7.,-5.,0.)*uRuI)*ks;vec3 o=uCam-vec3(38.+uKutu.z*.5,38.+uKutu.z*.5,4.)-vec3(uKutu.xy,0);p=mod(p-o-uKok,b)+o;
#ifdef PERS
        if(dot(p-uCam,F)<9.){gl_Position=vec4(9,9,9,1);return;}p+=v*(gl_VertexID%2==1?.026+.016*r.z:0.);
#endif
        if((gl_VertexID&1)==1)p-=v*(.034+.03*r.z);vA=r.x;gl_Position=proj(p);}`,
      HEAD + `uniform vec3 uYagR;flat in float vA;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;void main(){o0=vec4(mix(uYagR*.86,uYagR*1.22,vA),.16);o1=vec4(.5,.5,1,0);}`);
    const PV = `layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in vec3 aS;out vec4 vC;flat out vec3 vS;uniform float uFk;`;
    this.pPart = this.prog(HEAD + PROJ + PV + `void main(){vC=aC;vS=aS;gl_Position=proj(aP);gl_PointSize=aS.x;
#ifdef PERS
        gl_PointSize=clamp(floor(aS.x*(aS.y>.5||aS.x<3.?1.:.5)*uFk/5./max(gl_Position.w,.6)+.5),1.,60.);if(gl_Position.w<1.)gl_Position=vec4(9,9,9,1);vS.x=gl_PointSize;
#endif
        }`,
      HEAD + `in vec4 vC;flat in vec3 vS;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;void main(){o0=vC;o1=vec4(.4,.4,.95,0);}`);
    // aS: boy(piksel), tür (0 duman, 1 alev, 2 hale), tohum
    this.pSoft = this.prog(HEAD + PROJ + PV + `void main(){vC=aC;vS=aS;gl_Position=proj(aP);gl_PointSize=aS.x;
#ifdef PERS
        gl_PointSize=clamp(floor(aS.x*(aS.y>.5||aS.x<3.?1.:.5)*uFk/5./max(gl_Position.w,.6)+.5),1.,60.);if(gl_Position.w<1.)gl_Position=vec4(9,9,9,1);vS.x=gl_PointSize;
#endif
        }`,
      HEAD + NOISE + `in vec4 vC;flat in vec3 vS;out vec4 o;void main(){vec2 p=floor(gl_PointCoord*vS.x)/max(vS.x-1.,1.)*2.-1.;float r=length(p);
        if(vS.y>1.5){float a=floor(max(0.,1.-r)*max(0.,1.-r)*7.+.5)/7.;o=vec4(vC.rgb*a*vC.a,0);return;}
        if(vS.y>.5){o=vec4(vC.rgb,1);return;}float e=.72+.34*h1(vec3(floor(atan(p.y,p.x)*1.9),vS.z,1.));if(r>e)discard;o=vec4(vC.rgb*vC.a,vC.a);}`);
    const SLAB = `uniform sampler2D uH;float slab(vec3 q,float k){vec4 h=texture(uH,q.xy/${WORLD}.+.5);return clamp(max(min(h.x-q.z,q.z+h.y),min(h.z-q.z,q.z+h.w))*k,0.,1.);}`;
    this.pSun = this.prog(HEAD + FULL, HEAD + NOISE + WPOS + SLAB + `in vec2 uv;out vec4 o;uniform sampler2D uN;uniform vec3 uSun,uSunC,uSky,uGnd;uniform float uCloud,uT,uDag;uniform sampler2D uZ;uniform vec4 uKure[8];uniform int uKn;uniform vec4 uIs[32];uniform float uIsG[32];uniform int uIsN;uniform vec2 uIsK;
      void main(){vec3 n=texture(uN,uv).xyz*2.-1.,p=wpos(uv);vec3 q=p+n*.24;
        vec3 l=mix(uGnd,uSky,pow(clamp(.5+.5*n.z,0.,1.),1.6))*(1.-.10*n.y+.05*n.x);
        float ao=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))*(i%2==0?.3:.75);vec4 h=texture(uH,(q.xy+d)/${WORLD}.+.5);ao+=max(clamp((h.x-q.z)*1.2,0.,1.)*clamp(1.4-(-h.y-q.z)*1.1,0.,1.),clamp((h.z-q.z)*1.2,0.,1.)*clamp(1.4-(-h.w-q.z)*1.1,0.,1.));}
        l*=1.-.62*ao/8.;
        // Gece ortam ışığı her yerde aynı değildir: çevredeki lambalardan seken ışık uzaklığın karesiyle söner, lambasız yer karanlıkta kalır
        float yk=1.;vec3 yr=vec3(1);if(uIsK.x>.003){float e=0.;for(int i=0;i<uIsN;i++){vec3 v=uIs[i].xyz-p;float R2=uIs[i].w*uIs[i].w;e+=uIsG[i]*R2/(R2+dot(v,v));}e=1.-exp(-e*e*1.5);yk=mix(1.,mix(uIsK.y,1.06,e),uIsK.x);yr=mix(vec3(1),mix(vec3(.80,.98,1.24),vec3(1),e),uIsK.x*(1.-uIsK.y));}
        float nl=dot(n,uSun);if(nl>0.&&uSunC.r+uSunC.b>.01){float occ=0.;float t=.08;for(int i=1;i<62;i++){t+=i<34?.2:.42;vec3 s=q+uSun*t;if(t>17.||occ>.98)break;occ=max(occ,slab(s,7./(1.+t*.35)));}
          if(uDag>.5&&occ<.98){float g=.6;for(int i=0;i<44;i++){g+=.5+g*.055;vec3 s=p+n*.3+uSun*g;float h=texture(uZ,s.xy/${WORLD}.+.5).r;occ=max(occ,clamp((h-s.z)*1.6/(1.+g*.05),0.,1.));if(g>90.||occ>.98||max(abs(s.x),abs(s.y))>63.)break;}}
          for(int i=0;i<uKn;i++){vec3 w=uKure[i].xyz-p;float g=dot(w,uSun);if(g>uKure[i].w*1.1)occ=max(occ,(1.-smoothstep(uKure[i].w-.7,uKure[i].w+.5,length(w-uSun*g)))*.9);}
          p+=uKok;float cl=vn(p.xy*.032+vec2(-.10,.03)*uT+4.)*.72+vn(p.xy*.085-vec2(.13,.0)*uT)*.28;l+=uSunC*nl*(1.-occ)*(1.-uCloud*smoothstep(.50,.63,cl));}
        o=vec4(l*yk*yr,yk);}`);
    const GA = window.GOLGE_ADIM || 46; // far gölgesinin adım sayısı: kayıtta sıklaşır, uzun insan gölgesi taraklanmaz
    this.pLight = this.prog(HEAD + FULL, HEAD + WPOS + SLAB + `in vec2 uv;out vec4 o;uniform sampler2D uN;uniform vec3 uL,uLD,uLC;uniform vec4 uLP;uniform float uSon; // menzil, dış kosinüs, iç kosinüs, kaynak payı
      void main(){vec3 p=wpos(uv);vec3 v=uL-p;float d=length(v);if(d>uLP.x)discard;v/=d;vec3 n=texture(uN,uv).xyz*2.-1.;
        float c=dot(-v,uLD),s=uLP.y<-.99?1.:smoothstep(uLP.y,uLP.z,c);if(s<=0.)discard;
        float nl=clamp(dot(n,v)*1.5+.35,0.,1.);float x2=d*d/(uLP.x*uLP.x),f=mix(1.-x2,1.62*(1.-x2)*(1.-x2)/(1.+3.2*x2),uSon);float a=f*s*nl;if(a<.003)discard;
        vec3 q=p+n*.24;vec3 w=uL-q;float L=length(w);w/=L;float occ=0.,st=max(${GA > 46 ? '.09' : '.27'},L/${GA - 2}.);
        for(int i=0;i<${GA};i++){float t=(float(i)+.5)*st;if(t>L-uLP.w||occ>.98)break;occ=max(occ,slab(q+w*t,7./(1.+t*.3)));}
        o=vec4(uLC*a*(1.-occ),0);}`);
    // Pencere ışığı: koşut gelen gün ışığı, camın ve kayıtlarının gölgesini yere, masaya, rafa düşürür. l.cam = [eksen (0 x duvarı, 1 y duvarı), yarım en, yarım boy, en göz, boy göz]
    this.pCam = this.prog(HEAD + FULL, HEAD + WPOS + SLAB + `in vec2 uv;out vec4 o;uniform sampler2D uN;uniform vec3 uL,uLD,uLC;uniform vec4 uLP,uPn;uniform float uEks;
      float kayit(float a,float w,float n,float y){float g=2.*w/n,k=(a+w)/g,j=floor(k+.5);if(j<.5||j>n-.5)return 1.;return smoothstep(.035-y*.5,.035+y,abs(k-j)*g);}
      void main(){vec3 p=wpos(uv),n=texture(uN,uv).xyz*2.-1.;float dn=uEks<.5?uLD.x:uLD.y,s=(uEks<.5?p.x-uL.x:p.y-uL.y)/dn;if(s<.05||s>uLP.x)discard;
        vec3 h=p-uLD*s-uL;float a=uEks<.5?h.y:h.x,y=.02+s*.012,m=smoothstep(-y,y,uPn.x-abs(a))*smoothstep(-y,y,uPn.y-abs(h.z));if(m<.01)discard;m*=kayit(a,uPn.x,uPn.z,y)*kayit(h.z,uPn.y,uPn.w,y);
        float nl=clamp(dot(n,-uLD)*1.5+.35,0.,1.),x=s/uLP.x,q0=m*nl*(1.-x*x);if(q0<.003)discard;vec3 q=p+n*.24;float occ=0.,st=max(.09,s/70.);
        for(int i=0;i<72;i++){float t=(float(i)+.5)*st;if(t>s-uLP.w||occ>.98)break;occ=max(occ,slab(q-uLD*t,7./(1.+t*.3)));}
        o=vec4(uLC*q0*(1.-occ),0);}`);
    this.pComp = this.prog(HEAD + FULL, HEAD + NOISE + `in vec2 uv;out vec4 o;uniform sampler2D uA,uN,uD,uLt;uniform vec2 uPx,uHalf,uIzg;uniform vec3 uTint,uGok,uCam;uniform vec4 uSis,uSisA;uniform int uView;uniform float uDoy,uT,uIslak,uBuz;uniform vec3 uPoz,uGol;uniform float uSisD;uniform vec4 uOdk;uniform vec3 uOdM;
#ifdef PERS
      uniform vec3 uTepe;
      // Sisin ardındaki dünya: gök ve üç kat tepe. Yön dünyaya bağlıdır, araba dönünce kayar.
      vec3 uzak(vec2 u){vec2 s=(u*2.-1.)*uHalf;vec3 v=normalize(R*s.x+U*s.y+F);float a=atan(v.y,v.x),e=v.z/length(v.xy);vec2 px=floor(u/uPx);float bu=vn(vec2(a*5.+uT*.006,e*26.));vec3 c=mix(uSis.rgb*1.02,uGok*1.05,floor(clamp(e*4.2+(bu-.5)*.5,0.,1.)*6.+h1(vec3(px,4.))*.5)/6.);
        for(int i=0;i<3;i++){float f=float(i),sag=smoothstep(-.02,-.46,a),sol=smoothstep(.10,.6,a),h=(i==0?.046:i==1?.030:.008)+(i==0?.030:i==1?.062:.040)*sag+(i==0?.02:.034)*sol;h*=.62+.76*vn(vec2(a*(3.6+f*2.6)+f*31.,f));h+=.006*vn(vec2(a*34.,f+8.));
          if(e<h){float n=vn(vec2(a*46.+f*9.,e*150.))*.65+vn(vec2(a*150.,e*330.+f))*.35,k=i==0?.74:i==1?.48:.26;vec3 t=uTepe*(.80+.44*floor(n*4.)/3.);k=min(.96,k+.40*smoothstep(h*.35,h,e)*(1.-f*.2));c=mix(t,uSis.rgb,floor(k*18.+h1(vec3(px,2.)))/18.);}}
        return c;}
#endif
      void main(){vec4 a=texture(uA,uv),n=texture(uN,uv),l4=texture(uLt,uv);vec3 l=l4.rgb;float d=texture(uD,uv).r;int id=int(n.a*255.+.5);
        l=max(l,vec3(.015));l/=max(1.,max(l.r,l.g)/1.9);vec3 c=a.rgb*(l*(1.-.7*a.a)+a.a*.95)+a.rgb*a.rgb*a.a*.75;
        // üst kenar pikseli açık: gökyüzünü gören sırt parlar
        if(id>7&&n.z>.62){vec2 t=uv+vec2(0,uPx.y);int j=int(texture(uN,t).a*255.+.5);if(j!=id&&texture(uD,t).r>d+.00002)c*=1.17;}
        
#ifndef PERS
        if(id==4){ // yansıma: ışın yukarı ve uzağa gider; ekranda dikey yürür. Dalga her satırı bir iki piksel kaydırır.
          float sat=floor(uv.y/uPx.y)+uIzg.y,dl=floor(sin(sat*.9+uT*1.7)*1.1+sin(sat*.37-uT*1.1)*.9+.5);vec2 sq=(uv*2.-1.)*uHalf;vec3 sw=uCam+R*sq.x+U*sq.y+F*((d*2.-1.)*ZR);vec2 su=vec2(dot(sw.xy,R.xy),dot(sw.xy,vec2(-R.y,R.x)));float sn=vn(vec2(su.x*.16+uT*.05,su.y*.8-uT*.12))*.6+vn(vec2(su.x*.5-uT*.07,su.y*1.9+uT*.15))*.4;vec3 y=uGok*(sn>.64?1.16:sn>.5?1.04:sn>.36?.94:.84);
          for(int i=1;i<106;i++){float t=float(i)*.24;vec2 q=uv+vec2(dl*min(1.,t*.25)*uPx.x,t*.866*${PPM.toFixed(4)}*uPx.y);if(q.y>1.)break;float w=d+t*.5/240.,e=texture(uD,q).r;vec4 k=texture(uN,q);int j=int(k.a*255.+.5);
            if(j!=4&&!(j==5&&k.z>.99)&&e<w&&w-e<.0065){vec4 g=texture(uA,q);vec3 m=max(texture(uLt,q).rgb,vec3(.015));y=g.rgb*(m*(1.-.7*g.a)+g.a*1.1)*.82;break;}}
          float kp=step(.62,a.g);c=mix(c,y,.52*(1.-kp*.8));}
#endif
        // ıslak zemin: koyulur, çukurda su birikir; birikinti gökyüzünü ve arkadaki yapıyı yansıtır, damla halkası yanıp söner
        
#ifdef PERS
        if(uIslak>.01&&id==0&&n.z>.94&&d<.9999){vec2 sq=(uv*2.-1.)*uHalf;float uz=(d*2.-1.)*ZR;vec3 p0=uCam+(R*sq.x+U*sq.y+F)*uz,sw=p0+uKok,v=normalize(p0-uCam);float g=vn(sw.xy*.42)*.62+vn(sw.xy*1.15+9.)*.38,yol=1.-smoothstep(.02,.10,max(a.r,max(a.g,a.b))-min(a.r,min(a.g,a.b))),su=smoothstep(.55,.63,g+uIslak*.06)*yol;
          vec3 r=vec3(v.xy,-v.z),y=uGok*(.80+.14*step(.5,vn(vec2(sw.x*.5+uT*.1,sw.y*.5))));float t=.5;for(int i=0;i<44;i++){t*=1.11;vec3 s=p0+r*t-uCam;float w=dot(s,F);vec2 q=vec2(dot(s,R),dot(s,U))/w/uHalf*.5+.5;q.x+=floor(sin(floor(uv.y/uPx.y)*1.3+uT*3.)*.8+.5)*uPx.x;if(q.y>1.||q.x<0.||q.x>1.)break;float e=(texture(uD,q).r*2.-1.)*ZR;if(e<w&&w-e<.5+t*.1&&abs(texture(uN,q).z*2.-1.)<.9){vec4 k=texture(uA,q);vec3 m=max(texture(uLt,q).rgb,vec3(.015));y=k.rgb*(m*(1.-.7*k.a)+k.a*1.2)*.9;break;}}
          c*=1.-.26*uIslak;c=mix(c,y,uIslak*((.10+.22*yol)*smoothstep(3.,30.,uz)+.34*su));}
#else
        if(uIslak>.01&&id==0&&n.z>.80&&n.z<=.96)c*=1.-.30*uIslak*smoothstep(.80,.95,n.z);
        if(uIslak>.01&&id==0&&n.z>.96&&d<.9999){vec2 sq=(uv*2.-1.)*uHalf;vec3 sw=uCam+R*sq.x+U*sq.y+F*((d*2.-1.)*ZR)+uKok;float g=vn(sw.xy*.42)*.62+vn(sw.xy*1.15+9.)*.38,su=n.z>.9975?smoothstep(.60,.66,g+uIslak*.06):0.;vec2 dh=floor(sw.xy*2.5);float dm=step(.988,h1(vec3(dh,floor(uT*5.+h1(vec3(dh,2.))*5.))));
          vec3 y=uGok*(.62+.2*step(.5,vn(vec2(sw.x*.5+uT*.1,sw.y*.5))));for(int i=1;i<73;i++){float t=float(i)*.24;vec2 q=uv+vec2(floor(sin((floor(uv.y/uPx.y)+uIzg.y)*.7+uT*3.)*.8+.5)*uPx.x,t*.866*${PPM.toFixed(4)}*uPx.y);if(q.y>1.)break;float w=d+t*.5/240.,e=texture(uD,q).r;if(e<w&&w-e<.0065&&abs(texture(uN,q).z*2.-1.)<.9){vec4 k=texture(uA,q);vec3 m=max(texture(uLt,q).rgb,vec3(.015));y=k.rgb*(m*(1.-.7*k.a)+k.a*1.2)*.9;break;}}
          c*=1.-.30*uIslak;c=mix(c,y,uIslak*(.10+.42*su));c+=dm*(1.-uBuz)*uIslak*vec3(.10,.12,.14)*(.5+su);}
#endif
        float hard=0.;vec3 soft=vec3(-1);for(int i=0;i<4;i++){vec2 k=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec2 t=uv+k*uPx;int j=int(texture(uN,t).a*255.+.5);float e=texture(uD,t).r;
          if(j!=id&&j>7&&e<d-.00002){if(j>=128)hard=1.;else soft=texture(uA,t).rgb*max(texture(uLt,t).rgb,vec3(0))*.6;}}
        if(soft.r>=0.)c=min(c,soft);c=mix(c,vec3(.088,.094,.08),hard);
        float g=dot(c,vec3(.3,.55,.15));c=max(vec3(0),mix(vec3(g),c,uDoy));vec3 ex=max(vec3(0),c-1.);c+=(ex.r+ex.g+ex.b)*vec3(.0,.10,.13);

#ifdef PERS
        if(d>.99999)c=uzak(uv);else{float uz=(d*2.-1.)*ZR,k=smoothstep(uSisA.x,uSisA.y,uz);k*=.5+.5*k;c=mix(c,uzak(uv),floor(k*18.+h1(vec3(floor(uv/uPx)+uIzg,2.)))/18.);}
#else
        if(d>.99999)c=uSis.rgb*.5*l4.a;else if(uSis.w>0.){vec2 q=(uv*2.-1.)*uHalf;vec3 w=uCam+R*q.x+U*q.y+F*((d*2.-1.)*ZR);float uz=dot(w.xy,vec2(-R.y,R.x)),k=max(smoothstep(uSisA.x,uSisA.y,uz)*.8,1.-smoothstep(uSisA.z,uSisA.w,w.z));if(uSisD>0.)k=clamp(k*(1.+uSisD*((vn(w.xy*.055-vec2(.16,.07)*uT)*.65+vn(w.xy*.15-vec2(.30,.10)*uT+5.)*.35)*2.-1.)),0.,1.);c=mix(c,uSis.rgb*l4.a,floor(k*uSis.w*18.+h1(vec3(floor(uv/uPx)+uIzg,2.)))/18.);}
#endif
#ifndef PERS
        if(uOdM.y>0.){vec2 q=(uv*2.-1.)*uHalf;vec3 w=uCam+R*q.x+U*q.y+F*((d*2.-1.)*ZR);float u=length(max(max(uOdk.xy-w.xy,w.xy-uOdk.zw),0.)),k=1.-exp(-u*u/(uOdM.y*uOdM.y));k=clamp(k+(h1(vec3(floor(uv/uPx)+uIzg,2.))-.5)*.03*step(.02,k),0.,1.);float y=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(y),c,uOdM.z)*uOdM.x,k);} // odak: ana mekândan uzaklaştıkça yumuşakça kararır ve solar
#endif
        c*=uTint;c=mix(c,.78+.22*(1.-exp(-(c-.78)/.22)),step(.78,c));
        if(uPoz!=vec3(1,1,0)||uGol!=vec3(0)){c*=uPoz.x;float y=dot(c,vec3(.3,.59,.11));c+=uGol*(1.-smoothstep(0.,.42,y))*(.25+y*2.);c=max(vec3(0),(c-.20)*uPoz.y+.20);c=c*(1.-uPoz.z)+uPoz.z;c=mix(c,.78+.22*(1.-exp(-(c-.78)/.22)),step(.78,c));} // film ayarı: pozlama, kontrast, siyah tabanı, gölge rengi
        if(uView==1)c=a.rgb;if(uView==2)c=n.rgb;if(uView==3)c=1.-exp(-l*1.2);
        o=vec4(c,1);}`);
    this.pOut = this.prog(HEAD + FULL, HEAD + `in vec2 uv;out vec4 o;uniform sampler2D uS,uH;uniform vec2 uRes,uIn,uOff;uniform float uK,uFl,uVig,uFilm;uniform int uView;
      void main(){vec2 f=gl_FragCoord.xy;vec2 t=floor((f+uOff*uK)/uK)+1.;vec3 c;
        if(uFilm<.5)c=texelFetch(uS,ivec2(t),0).rgb;else{vec2 p=(f-uRes*.5)/uK+uIn*.5+uOff,i=floor(p),w=clamp((p-i-1.)*uK+1.,0.,1.);ivec2 m=ivec2(uIn)-1,a=clamp(ivec2(i),ivec2(0),m),b=min(a+1,m);c=mix(mix(texelFetch(uS,a,0).rgb,texelFetch(uS,ivec2(b.x,a.y),0).rgb,w.x),mix(texelFetch(uS,ivec2(a.x,b.y),0).rgb,texelFetch(uS,b,0).rgb,w.x),w.y);} // film: ara büyütmede de piksel kenarı keskin kalır
        if(uView==4){vec2 q=(f-uRes*.5)/min(uRes.x,uRes.y)*70.;vec3 w=uR*q.x+vec3(-uR.y,uR.x,0)*q.y;vec2 h=texture(uH,w.xy/${WORLD}.+.5).rg;c=h.x<.05?vec3(.06,.08,.13):mix(vec3(.12,.25,.45),vec3(1.,.8,.45),clamp(h.x/9.,0.,1.))*(-h.y>.4?.6:1.);}
        else if(uView==0){vec2 q=f/uRes-.5;c*=1.-dot(q,q)*uVig;c+=uFl;}
        o=vec4(c,1);}`);
    this.pTrack = this.prog(HEAD + `layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;out vec4 vC;void main(){vC=aC;gl_Position=vec4(aP.xy/${WORLD / 2}.,0,1);}`, HEAD + `in vec4 vC;out vec4 o;void main(){o=vC;}`);
  }
  setYaw(a) { // dimetrik kamera: 30 derece yukarıdan, her yönden bakabilir
    const c = Math.cos(a), s = Math.sin(a); this.yaw = a; this.right = [c, s, 0]; this.away = [-s, c, 0]; this.fwd = [-s * .866025, c * .866025, -.5]; this.up = [-s * .5, c * .5, .866025];
  }
  front(k) { return this.fwd.map(v => -v * k); }
  prog(vs, fs) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
    return { p, u };
  }
  use(P, vals) {
    const gl = this.gl; gl.useProgram(P.p); let unit = 0;
    for (const k in vals) { const e = P.u[k]; if (!e) continue; const [l, t] = e, v = vals[k];
      if (t === gl.FLOAT) v.length ? gl.uniform1fv(l, v) : gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else if (t === gl.INT) gl.uniform1i(l, v);
      else if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); } }
  }
  tex(w, h, fmt, filter) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, w, h);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filter || gl.NEAREST);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t;
  }
  fbo(cols, depth) {
    const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    cols.forEach((c, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, c, 0));
    if (depth) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
    gl.drawBuffers(cols.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('fbo'); return f;
  }
  vao(sizes, stride) {
    const gl = this.gl, v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    let o = 0; sizes.forEach((s, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, stride * 4, o * 4); o += s; }); gl.bindVertexArray(null); return { v, b, n: 0 };
  }
  buffer(data) { const r = this.vao([3, 3, 3, 4], STRIDE); if (data) this.fill(r, data, STRIDE, true); return r; }
  partBuffer() { return this.vao([3, 4, 3], 10); }
  fill(b, arr, stride, fixed) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.bufferData(gl.ARRAY_BUFFER, arr instanceof Float32Array ? arr : new Float32Array(arr), fixed ? gl.STATIC_DRAW : gl.STREAM_DRAW); b.n = arr.length / stride; }
  draw(b, mode) { if (!b.n) return; const gl = this.gl; gl.bindVertexArray(b.v); gl.drawArrays(mode === undefined ? gl.TRIANGLES : mode, 0, b.n); }
  full() { const gl = this.gl; gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  setStatic(mesh) {
    const gl = this.gl; if (this.stat) this.fill(this.stat, mesh.a, STRIDE, true); else this.stat = this.buffer(new Float32Array(mesh.a));
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fHS); gl.viewport(0, 0, HRES, HRES); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(-30, -50, -30, -50); gl.clear(gl.COLOR_BUFFER_BIT); this.heights(this.stat, 0);
  }
  // Kalkabilen kat (çatı, duvarın üst yarısı): S.ustM. Gölgesi hep ikinci kata yazılır, altındaki oda aydınlık kalır; s.ust 0 iken çizilmez.
  setUst(mesh) { if (!mesh && !this.ust) return; const F = new Float32Array(mesh ? mesh.a : []); if (this.ust) this.fill(this.ust, F, STRIDE, true); else this.ust = this.buffer(F); }
  heights(b, t, x = 0, alt = 0) { const gl = this.gl; gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); this.use(this.pH, { uT: t, uKay: [x, 0, 0], uAlt: alt }); this.draw(b); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); }
  // Rüzgâr: esinti dalgası geçerken yapraklar BİRLİKTE 1 piksel yatar, sonra döner; arada durur. Damga şekli zamanla değişmez (kaynama yapar).
  setLeaves(arr) { // köşe düzeni mesh ile aynı: aM = damga, boy, salınım, köklü mü
    const gl = this.gl; const F = new Float32Array(arr); if (this.leaf) this.fill(this.leaf, F, STRIDE, true); else this.leaf = this.buffer(F); this.atlasTex();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fHS); gl.viewport(0, 0, HRES, HRES); gl.disable(gl.DEPTH_TEST); this.leafHeights(this.leaf);
  }
  atlasTex() { if (this.atlas) return; const gl = this.gl; this.atlas = this.tex(64, 32, gl.R8); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 64, 32, gl.RED, gl.UNSIGNED_BYTE, leafAtlas()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); }
  leafHeights(b, x = 0) { const gl = this.gl; gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); this.use(this.pLeafH, { uKay: [x, 0, 0] }); this.draw(b, gl.POINTS); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); }
  setGround(pixels) {
    const gl = this.gl; if (!this.ground) { this.ground = this.tex(HRES, HRES, gl.RGBA8); this.fGround = this.fbo([this.ground]); }
    gl.bindTexture(gl.TEXTURE_2D, this.ground); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HRES, HRES, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  }
  // Akan dünya (motor/akis.js): zemin dokusu px texel sola kayar, sağdan açılan şerit yazılır
  zeminKaydir(px, serit) {
    const gl = this.gl, N = HRES, R = N - px; if (!this.ground2) { this.ground2 = this.tex(N, N, gl.RGBA8); this.fGround2 = this.fbo([this.ground2]); }
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fGround); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fGround2); gl.blitFramebuffer(px, 0, N, N, 0, 0, R, N, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    [this.ground, this.ground2] = [this.ground2, this.ground]; [this.fGround, this.fGround2] = [this.fGround2, this.fGround]; gl.bindTexture(gl.TEXTURE_2D, this.ground); gl.texSubImage2D(gl.TEXTURE_2D, 0, R, 0, px, N, gl.RGBA, gl.UNSIGNED_BYTE, serit);
  }
  dilimYap(m, y) { return { m: this.buffer(m), y: this.buffer(y), x: 0 }; }
  dilimSil(d) { for (const b of [d.m, d.y]) { this.gl.deleteBuffer(b.b); this.gl.deleteVertexArray(b.v); } }
  dilimGolge() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fHS); gl.viewport(0, 0, HRES, HRES); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST); gl.clearColor(-30, -50, -30, -50); gl.clear(gl.COLOR_BUFFER_BIT); for (const d of this.dilim) { this.heights(d.m, 0, d.x); this.leafHeights(d.y, d.x); } }
  setArazi(Z, n) { // yarım metrelik yükseklik ızgarası: su derinliği ve dağ gölgesi bundan okunur
    const gl = this.gl; if (!this.arz || this.arzN !== n) { if (this.arz) gl.deleteTexture(this.arz); this.arz = this.tex(n, n, gl.R16F, gl.LINEAR); this.arzN = n; }
    gl.bindTexture(gl.TEXTURE_2D, this.arz); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, n, n, gl.RED, gl.FLOAT, Z); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); this.dag = 1;
  }
  resize(k) {
    const gl = this.gl, c = this.canvas, W = Math.ceil(c.width / k) + 3, H = Math.ceil(c.height / k) + 3; this.K = k;
    if (W === this.W && H === this.H) return; this.W = W; this.H = H;
    for (const t of this.rt || []) gl.deleteTexture(t); for (const f of this.fb || []) gl.deleteFramebuffer(f);
    this.tA = this.tex(W, H, gl.RGBA8); this.tN = this.tex(W, H, gl.RGBA8); this.tD = this.tex(W, H, gl.DEPTH_COMPONENT24); this.tL = this.tex(W, H, gl.RGBA16F); this.tC = this.tex(W, H, gl.RGBA8);
    this.tK = this.tex(W, H, gl.RGBA8); this.rt = [this.tA, this.tN, this.tD, this.tL, this.tC, this.tK];
    this.fG = this.fbo([this.tA, this.tN], this.tD); this.fL = this.fbo([this.tL]); this.fC = this.fbo([this.tC], this.tD); this.fK = this.fbo([this.tK]); this.fb = [this.fG, this.fL, this.fC, this.fK];
  }
  screen(p) { // dünya -> iç tampon pikseli
    const c = this.snap, d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
    return [V.dot(d, this.right) * this.ppm + this.W / 2, V.dot(d, this.up) * this.ppm + this.H / 2];
  }
  frame(s) {
    if (!this.arz) { this.setArazi(new Float32Array(4).fill(-99), 2); this.dag = 0; }
    const gl = this.gl, { W, H, ppm } = this, I = s.ic, Q = I ? this.persP || ((this.persP = Object.create(this)).programlar('#define PERS\n'), this.persP) : this, half = I ? I.half : [W / ppm / 2, H / ppm / 2];
    // Kamera piksele oturur, artık kısım büyütmede eklenir: kaydırırken pikseller titremez.
    const K = this.kok || [0, 0, 0], C = V.add(this.cam, K), cx = V.dot(C, this.right) * ppm, cy = V.dot(C, this.up) * ppm, sx = Math.floor(cx), sy = Math.floor(cy), a = sx / ppm, b = (sy / ppm - this.cam[2] * .866025) / .5, ax = I ? { uR: I.sag, uF: I.ileri, uU: I.ust, uKok: K, uKay: [0, 0, 0], uFk: W / 2 / half[0] } : { uR: this.right, uF: this.fwd, uU: this.up, uKok: K, uKay: [0, 0, 0] };
    const iso = this.snap = [this.right[0] * a + this.away[0] * b - K[0], this.right[1] * a + this.away[1] * b - K[1], this.cam[2]], cam = I ? I.goz : iso, base = { ...ax, uCam: cam, uHalf: half, uT: s.t };
    gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST);
    if (s.tracks.length) { this.fill(this.trk, s.tracks, 10); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fGround); gl.viewport(0, 0, HRES, HRES); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); this.use(this.pTrack, {}); this.draw(this.trk); gl.disable(gl.BLEND); }
    if (s.karIz && s.karIz.length || s.karDol) { // kar izi yalnız dördüncü kanala yazılır: iz en küçüğü tutar, yağan kar yavaşça doldurur
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fGround); gl.viewport(0, 0, HRES, HRES); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ZERO, gl.ONE, gl.ONE, gl.ONE); const K2 = WORLD / 2; this.use(this.pTrack, {});
      if (s.karDol) { const a = s.karDol / 255, q = []; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) q.push(x * K2, y * K2, 0, 0, 0, 0, a, 0, 0, 0); this.fill(this.trk, q, 10); this.draw(this.trk); }
      if (s.karIz && s.karIz.length) { gl.blendEquationSeparate(gl.FUNC_ADD, gl.MIN); this.fill(this.trk, s.karIz, 10); this.draw(this.trk); gl.blendEquation(gl.FUNC_ADD); } gl.disable(gl.BLEND); }
    this.fill(this.dyn, s.dyn, STRIDE);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fHS); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fHD); gl.blitFramebuffer(0, 0, HRES, HRES, 0, 0, HRES, HRES, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fHD); gl.viewport(0, 0, HRES, HRES); this.heights(this.dyn, s.t); if (s.ust && this.ust) this.heights(this.ust, s.t, 0, 1); if (s.leaves) { this.fill(this.dleaf, s.leaves, STRIDE); this.leafHeights(this.dleaf); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fG); gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    gl.clearColor(.1, .1, .14, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    this.use(Q.pG, { ...base, uG: this.ground, uZ: this.arz, uSuA: s.env.suA || [.10, .16, .20], uSuB: s.env.suB || [.24, .30, .26], uAk: s.akinti || [0, 0], uEm: s.env.lamp, uSnow: s.env.roof, uMev: s.mevsim || 0, uOrtu: s.ortu || 0, uKarD: 0, uYagS: s.yagmur || 0, uDon: s.don || 0 }); this.draw(this.stat); if (s.ust && this.ust) this.draw(this.ust); if (this.dilim) for (const d of this.dilim) { this.use(Q.pG, { uKay: [d.x, 0, 0] }); this.draw(d.m); }
    if (this.leaf) { this.use(Q.pLeaf, { ...base, uAt: this.atlas, uRes: [W, H], uOnu: s.onu || [0, 0, 0, 0], uGom: s.gom || 0, uPpm: ppm * (s.yap || 1), uGust: s.gust || 0, uSal: s.sal || 0, uMev: s.mevsim || 0, uOrtu: s.ortu || 0 }); this.draw(this.leaf, gl.POINTS); if (this.dilim) for (const d of this.dilim) { this.use(Q.pLeaf, { uKay: [d.x, 0, 0] }); this.draw(d.y, gl.POINTS); } }
    if (s.leaves) { this.atlasTex(); this.use(Q.pLeaf, { ...base, uAt: this.atlas, uRes: [W, H], uOnu: s.onu || [0, 0, 0, 0], uGom: s.gom || 0, uPpm: ppm * (s.yap || 1), uGust: s.gust || 0, uSal: s.sal || 0, uMev: s.mevsim || 0, uOrtu: s.ortu || 0 }); this.draw(this.dleaf, gl.POINTS); }
    this.use(Q.pG, { uEm: I && s.env.lamp < .8 ? .4 : 1, uKay: [0, 0, 0], uMev: 0, uOrtu: 0, uKarD: s.esyaKar || 0 }); this.draw(this.dyn);
    this.fill(this.part, s.parts, 10); this.use(Q.pPart, base); this.draw(this.part, gl.POINTS);
    if (s.snow > 0) { this.use(Q.pSnow, { ...base, uTane: s.tane || 0, uRuz: s.karRuz || 0, uRuI: s.ruzI === undefined ? (s.karRuz || 0) * s.t : s.ruzI, uIri: s.karIri || 0, uPar: s.karPar || 0, uKutu: s.kutu || [0, 0, 0] }); gl.bindVertexArray(this.empty); gl.drawArrays(gl.POINTS, 0, s.snow); }
    if (s.yagmur > 0) { this.use(Q.pRain, { ...base, uRuz: s.karRuz || 0, uRuI: s.ruzI === undefined ? (s.karRuz || 0) * s.t : s.ruzI, uYagR: s.env.yagR || [.60, .66, .76], uKutu: s.kutu || [0, 0, 0] }); gl.bindVertexArray(this.empty); gl.drawArrays(gl.LINES, 0, 2 * Math.round((I ? 420 : 1500) * s.yagmur)); }
    gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fL);
    const g = { ...ax, uD: this.tD, uN: this.tN, uH: this.hDyn, uCam: cam, uHalf: half };
    const IS = this.isikAlani(s, I ? cam : V.add(V.mul(this.right, a), V.mul(this.away, b)));
    this.use(Q.pSun, { ...g, ...IS, uSun: s.env.sun, uSunC: s.env.sunC, uSky: s.env.sky, uGnd: s.env.gnd, uCloud: s.env.cloud || 0, uT: s.t, uZ: this.arz, uDag: this.dag, uKn: (s.kure || []).length / 4, ...(s.kure && s.kure.length ? { 'uKure[0]': s.kure } : {}) }); this.full();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.SCISSOR_TEST); this.nLights = 0;
    for (const l of s.lights) {
      const yum = l.d && l.d[2] > -.5 ? 0 : IS.uIsK[0], lr = l.r * (1 + .2 * yum); // gece lambası: dibi parlak, uzağa doğru yumuşak söner
      if (I && V.dot(V.sub(l.p, cam), I.ileri) < -l.r) continue; const [x, y] = I ? [W / 2, H / 2] : this.screen(l.p), r = I ? 9999 : lr * ppm, x0 = Math.max(0, Math.floor(x - r)), y0 = Math.max(0, Math.floor(y - r)), x1 = Math.min(W, Math.ceil(x + r)), y1 = Math.min(H, Math.ceil(y + r));
      if (x1 <= x0 || y1 <= y0) continue; this.nLights++;
      gl.scissor(x0, y0, x1 - x0, y1 - y0);
      if (l.cam) { this.use(Q.pCam, { ...g, uL: l.p, uLD: l.d, uLC: l.c, uLP: [l.r, 0, 0, l.near || .3], uPn: l.cam.slice(1), uEks: l.cam[0] }); this.full(); continue; }
      this.use(Q.pLight, { ...g, uSon: yum, uL: l.p, uLD: l.d || [0, 0, -1], uLC: I && l.r === 19 ? [l.c[0] * .8, l.c[1] * .84, l.c[1] * .52] : l.c, uLP: [I && l.r === 19 ? 34 : lr, l.d ? l.o : -1, l.d ? l.i : 0, l.near || .5] }); this.full();
    }
    gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.compFbo());
    this.use(Q.pComp, { uA: this.tA, uN: this.tN, uD: this.tD, uLt: this.tL, uPx: [1 / W, 1 / H], uIzg: I ? [0, 0] : [sx, sy], uTint: s.env.tint, uPoz: s.env.poz || [1, 1, 0], uGol: s.env.gol || [0, 0, 0], uSisD: s.env.sisD || 0, uOdk: s.env.odak || [0, 0, 0, 0], uOdM: s.env.odakM || [1, 0, 1], uDoy: s.env.doy || 1.08, uView: this.view, ...ax, uCam: cam, uHalf: half, uT: s.t, uIslak: s.islak || 0, uBuz: s.buz || 0, uGok: s.env.gok || s.env.sky, uSis: s.env.sis || [0, 0, 0, 0], uSisA: I ? [...I.sis, 0, 0] : s.env.sisA || [0, 1, -99, -98], uTepe: I ? I.tepe : [0, 0, 0] }); this.full();
    if (this.view === 0) {
      gl.bindTexture(gl.TEXTURE_2D, null); for (let i = 0; i < 4; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, null); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fC); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      this.fill(this.soft, s.soft, 10); this.use(Q.pSoft, base); this.draw(this.soft, gl.POINTS); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    }
    if (I) this.kabin(I);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.use(this.pOut, { ...ax, uS: I ? this.tK : this.tC, uH: this.hDyn, uRes: [this.canvas.width, this.canvas.height], uIn: [W, H], uOff: I ? [0, 0] : [cx - sx, cy - sy], uK: this.filmK || this.K, uFilm: this.filmK ? 1 : 0, uFl: s.flash || 0, uVig: s.env.vig === undefined ? .22 : s.env.vig, uView: this.view }); this.full();
  }
  // Çevredeki lambaların ortam ışığına payı. Ortamda `uzak: 0` yazarsa kapanır. uIsK: [ne kadar gece, lambasız yerin payı]; gündüz, güneş ya da güçlü ay altında ve lambasız sahnede etkisi yoktur.
  isikAlani(s, c) {
    const E = s.env, G = (E.sunC[0] * .3 + E.sunC[1] * .59 + E.sunC[2] * .11), Y = E.sky[0] * .3 + E.sky[1] * .59 + E.sky[2] * .11, gece = (E.uzak === undefined ? 1 : E.uzak) * clamp((E.lamp - .3) / .5, 0, 1) * clamp((.72 - Y) / .2, 0, 1) * clamp((.36 - G) / .09, 0, 1), L = []; if (gece < .01) return { uIsN: 0, uIsK: [0, 1] };
    for (const l of s.lights) { if (l.r < 5 || l.d && l.d[2] > -.5) continue; const g = Math.max(0, l.c[0] * .3 + l.c[1] * .59 + l.c[2] * .11); if (g > .03) L.push([l.p, l.r, g]); }
    let top = 0; for (const l of L) top += l[2]; if (L.length > 32) { const n = l => l[2] * l[1] * l[1] / (l[1] * l[1] + (l[0][0] - c[0]) ** 2 + (l[0][1] - c[1]) ** 2); L.sort((a, b) => n(b) - n(a)); L.length = 32; }
    return L.length ? { 'uIs[0]': L.flatMap(l => [...l[0], l[1] * .62]), 'uIsG[0]': L.map(l => l[2]), uIsN: L.length, uIsK: [gece * Math.min(1, top), clamp((E.dip || .215) / Math.max(Y, .01), .3, 1)] } : { uIsN: 0, uIsK: [0, 1] };
  }
  compFbo() { // birleştirme derinliği okur, bu yüzden derinliksiz ayrı hedef gerekir
    if (this.cW !== this.tC) { if (this.fc) this.gl.deleteFramebuffer(this.fc); this.fc = this.fbo([this.tC]); this.cW = this.tC; } return this.fc;
  }
}
