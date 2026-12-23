// Final picture: a real head in 3D, skinned with photographs + eyelid motion + pigment optics + light
import { VS, LIN, LID } from './engine.js';
export const DIST = 4.5;                                           // camera distance, in photo widths
export const FACE_VS = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec4 aNs; layout(location=2) in vec4 aW; layout(location=3) in vec4 aO;
uniform mat4 uM,uCL,uCR,uCB; uniform vec4 uMapB; uniform vec3 uPiv; uniform float uMorph; uniform float uMapL; uniform vec4 uView,uPressP,uPressV; uniform float uAsp1; out vec3 vP,vN,vA; out float vS; out vec4 vW; out vec2 u,uL,uR,uK,uO;
vec2 pj(vec3 q){ return vec2(q.x/q.z*${DIST}+.5,q.y/q.z*${DIST}*uAsp1+.5); }
void main(){ vec3 d=aP-uPressP.xyz; float k=exp(-dot(d,d)/(uPressP.w*uPressP.w)); vec3 P=aP+uPressV.xyz*k;       // soft tissue follows the hand and takes its picture with it
  u=pj(aP); uL=pj((uCL*vec4(aP,1.)).xyz)*vec2(uMapL,1.); { vec3 r=vec3(uPiv.x-abs(aP.x-uPiv.x),aP.yz); vec2 b=pj((uCB*vec4(r,1.)).xyz); uK=b*uMapB.xz+uMapB.yw; } uR=pj((uCR*vec4(aP,1.)).xyz); uO=aO.xy*.06*(1.-uMorph); uL+=aO.zw*.06*uMorph*vec2(uMapL,1.); uR+=aO.zw*.06*uMorph; vec4 q=uM*vec4(P,1.); vP=q.xyz; vA=aP; vN=aNs.xyz; vS=aNs.w; vW=aW; vec2 s=pj(q.xyz); vec2 n=(s-uView.xy)/uView.zw; gl_Position=vec4(n.x,-n.y,(q.z-${DIST})*.5,1.); gl_Position.xyz*=q.z; gl_Position.w=q.z; }`;
export const FACE_FS = `#version 300 es
precision highp float; in vec3 vP,vN,vA; in float vS; in vec4 vW; in vec2 u,uL,uR,uK,uO; out vec4 o; ${LIN} ${LID}
float ss(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
vec2 ss(vec2 a,vec2 b,vec2 x){ vec2 t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
uniform sampler2D tL,tR,tZ,tOpen,tShut,tIris,tMask,tZone,tBase,tCheek,tGlow,tEye,tLip,tAux;
uniform mat4 uM; uniform vec4 uEyeC[2]; uniform vec3 uEyeG[2],uCam,uSclera; uniform vec2 uIris; uniform float uPx,uDbg,uFace,uCut,uHasB; uniform vec3 uPivF,uNeck; uniform vec3 uA,uB; uniform vec2 uC,uCv; uniform vec3 uKey0; uniform vec2 uBlink,uAsp,uRes; uniform vec3 uHairC; uniform float uSpecK,uChinY,uBefore,uZoom,uTime,uMid,uBlinkOnly;
uniform vec3 uLref;                     // luminance of lit skin, lips, 1/skin
uniform vec3 uSkin,uLipC,uLashC,uLinerC,uBrowC; uniform vec4 uLiner; uniform vec4 uLipFin; uniform vec4 uEyeFin; uniform vec4 uGlowFin;
uniform vec3 uKeyD,uKeyC,uAmbC,uRimD,uRimC,uGrade; uniform float uKeyK,uExpo; uniform vec3 uBack; uniform float uBackK;
uniform vec4 uBand; uniform float uLod;
vec3 op(vec2 p){ return lin(textureLod(tOpen,p,uLod).rgb); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
// a real eyeball behind the lids: the view ray meets the wet cornea, bends, and lands on an iris that lies deeper
vec3 eyeball(int e,vec3 S,float s,float up,float low,out vec3 n,out vec3 nc){
  vec3 C=uEyeC[e].xyz,G=uEyeG[e]; float R=uEyeC[e].w; vec3 D=normalize(S-uCam),q0=uCam-C; float b=dot(q0,D),h=max(b*b-dot(q0,q0)+R*R,0.); vec3 P=uCam+D*(-b-sqrt(h)); float eg=ss(0.,R*.70,sqrt(h)); n=normalize(mix(vec3(0.,0.,-1.),normalize(P-C),eg));      // past the ball the white runs on into the corner
  float ri=uIris.x,cg=dot(n,G)*step(.02,eg),ca=sqrt(1.-ri*ri/(R*R)); vec3 q=n-G*cg; float w=ss(ca-.05,ca+.03,cg); nc=normalize(mix(n,G*cg+q*1.62,w)); vec3 T=refract(D,nc,.749); if(dot(T,T)<.01) T=D;
  vec3 bx=normalize(cross(vec3(0.,1.,0.),G)),by=cross(G,bx); float t=(R*.79-dot(P-C,G))/min(dot(T,G),-.05); vec3 X=P+T*t-C; vec2 k=vec2(dot(X,bx),dot(X,by))/(ri*.90); if(bx.x<0.) k.x=-k.x; if(by.y<0.) k.y=-k.y; float rr=length(k);
  float p=uIris.y,r2=rr<p?rr*.30/p:.30+(rr-p)*.70/(1.-p); vec3 ir=lin(textureLod(tIris,k/max(rr,1e-4)*min(r2,1.12)/2.3+.5,0.).rgb); ir*=1.+.55*pow(max(0.,dot(normalize(k+1e-4),normalize(vec2(.5,.8)))),2.)*ss(.3,.8,rr);            // light gathers opposite the lamp
  vec2 sp=(P-C).xy/R; float vein=ss(.10,.0,abs(noise(sp*vec2(9.,26.)+float(e)*7.)-.5))*ss(.45,1.,abs(sp.x)*1.5); vec3 sc=uSclera*mix(vec3(1.),vec3(1.,.80,.76),clamp(ss(.35,.0,s)*.45+ss(.75,1.,s)*.35+vein*.30,0.,1.));
  rr=mix(2.,rr,step(1e-7,h)); sc*=1.10; vec3 c=mix(sc,ir,ss(1.05,.90,rr)); c*=1.-.42*exp(-pow((rr-.98)/.10,2.));
  c*=mix(.86,.70+.36*clamp(dot(vec3(n.x,-n.y,-n.z),uKey0),0.,1.),eg); c*=mix(.26,1.,ss(-.0010,.0095,up))*mix(.62,1.,ss(-.0005,.0045,low))*mix(.55,1.,ss(.0,.16,s)*ss(1.,.84,s)); return c; }
float ggx(vec3 N,vec3 L,vec3 V,float a){ vec3 H=normalize(L+V); float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.05),a2=a*a; a2*=a2; float d=nh*nh*(a2-1.)+1.; float k=a*a*.5; float D=a2/(3.1416*d*d); float G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.); float F=.028+.972*pow(1.-max(dot(H,V),0.),5.); return D*G*F*nl; }
float skinSpec(vec3 N,vec3 L,vec3 V){ return ggx(N,L,V,.62)*.62+ggx(N,L,V,.42)*.38; }
vec3 bd(sampler2D t,vec2 p){ vec2 q=(p-uBand.xy)/uBand.zw; vec2 w=ss(vec2(0.),vec2(.05,.09),q)*ss(vec2(0.),vec2(.05,.09),1.-q); float k=w.x*w.y; return k<=0.?op(p):mix(op(p),lin(textureLod(t,q,0.).rgb),k); }
float sparkle(vec2 p,float cell,float dens,vec3 h){ vec2 g=p*uRes/cell,i=floor(g),f=fract(g)-.5; vec2 r=hash2(i); if(hash(i+3.7)>dens) return 0.; vec2 nn=(hash2(i+9.1)-.5)*1.7; float a=pow(max(0.,1.-length(nn-h.xy*1.4)),9.); return a*ss(.42,.05,length(f-(r-.5)*.5)); }
void main(){
  vec2 uv=u; float zf=textureLod(tZ,u,0.).r+${DIST}; float wF=vW.x;
  float seen=0.; { vec3 q=vA; seen=(1.-ss(.022,.05,q.z-zf))*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.); }
  int e=uv.x<uMid?0:1; float s=sOf(e,uv.x); vec4 l=lidAt(e,s); float bk=e==0?uBlink.x:uBlink.y;
  float ylid=mix(l.x,l.z,bk),yb=l.w;
  vec2 pu=uv;                             // where the pigment on this bit of skin was painted (eyes-shut space)
  vec3 c=op(uv+uO); float lash=0.,lineD=9.; vec4 aux; float inEye=ss(-.10,.0,s)*ss(1.12,1.,s); 
  float wall=0.; vec3 eN=vec3(0.,0.,-1.),eC=eN; vec2 bq=(uv-uBand.xy)/uBand.zw;
  if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){
    float w=ss(-.34,.02,s)*ss(1.36,.98,s);                                      // fades out past the corners
    if(uv.y<ylid && uv.y>yb-.02){ float t=clamp((uv.y-yb)/max(ylid-yb,.002),0.,1.); float yS=uv.y<yb?uv.y:yb+t*(l.z-yb), yO=uv.y<yb?uv.y:yb+t*(l.x-yb);
      yS=mix(uv.y,yS,w); yO=mix(uv.y,yO,w); pu.y=yS; vec3 co=op(vec2(uv.x,yO)),cs=bd(tShut,vec2(uv.x,yS)); c=mix(co,cs,ss(.0,.45,bk)); }
    else c=mix(c,bd(tShut,uv),ss(uv.y<l.y+.03?.80:.5,1.,bk));
    float inX=ss(-.01,.015,s)*ss(1.01,.985,s); wall=ss(ylid-uPx,ylid+uPx,uv.y)*ss(l.y+uPx,l.y-uPx,uv.y)*inX*seen*step(bk,.97);
    if(wall>0.){ vec3 ec=eyeball(e,vA,s,uv.y-ylid,l.y-uv.y,eN,eC); vec3 ph=op(uv); ec=mix(ph*mix(.5,1.,ss(0.,.006,uv.y-ylid)),ec,ss(.05,.17,s)); c=mix(c,ec,wall); }                       // the pink corner stays the photograph's
    c*=1.-.35*(1.-wall)*exp(-max(ylid-uv.y,0.)/.0011)*step(uv.y,ylid+.001)*inX; }                 // lash roots darken the rim
  // skin the camera at the front never saw comes from the photographs of either side
  vec3 sl=lin(texture(tL,uL).rgb),sr=lin(texture(tR,uR).rgb); float ws=vW.y+vW.z; float kF=max(ss(.22,.58,wF/(wF+ws+1e-4)),max(wall,seen*ss(-.30,-.05,s)*ss(1.32,1.06,s)*ss(l.w-.035,l.w-.012,uv.y)*ss(l.y+.045,l.y+.018,uv.y))); float bg0=textureLod(tZone,uv,0.).g,bgk=ss(.85,.25,vS); kF=max(kF,uFace*(1.-bgk*(1.-uCut))); kF*=1.-bgk*.999*(1.-uCut); vec3 cB=lin(texture(tL,uK).rgb); vec3 cs2=(sl*vW.y+sr*vW.z)/(ws+1e-4); vec3 cf=c; c=mix(cs2,c,kF);
  vec3 dark=mix((vA.y>uChinY||(vA.y>uChinY-.20&&vA.z<uPivF.z+.02))?uNeck:uHairC,cB,uHasB*ss(uPivF.z-.12,uPivF.z-.04,vA.z)); c=mix(dark,c,max(uFace*(1.-bgk*(1.-uCut)),clamp((wF+ws)*1.02,0.,1.))); vec3 raw=c; vec4 mk=textureLod(tMask,uv,0.)*seen,mp=textureLod(tMask,pu,0.)*seen; vec3 g=textureLod(tZ,uv,0.).gba; vec4 zn=textureLod(tZone,uv,0.); vec3 Ng=normalize(vN),Nd=vec3(g.rg*2.-1.,0.); Nd=vec3(Nd.x,-Nd.y,-sqrt(max(.02,1.-dot(Nd.xy,Nd.xy)))); Ng=normalize(mix(Ng,Nd,ss(.3,1.,wF/(wF+ws+1e-4))*seen*.7*ss(.35,.65,-vN.z)));
  // pores and lines tilt the surface: read them from the picture's own fine shading
  vec3 mid0=lin(textureLod(tOpen,uv,max(uLod,1.)+1.6).rgb); vec2 px=vec2(1./uRes.x,1./uRes.y)*1.1; float hx=lum(op(uv+vec2(px.x,0.)))-lum(op(uv-vec2(px.x,0.))),hy=lum(op(uv+vec2(0.,px.y)))-lum(op(uv-vec2(0.,px.y)));
  float fr0=ss(.35,.70,-vN.z); float fine=fr0*kF*seen*(1.-mk.b)*(1.-wall); vec3 Nb=normalize(Ng-vec3(hx,hy,0.)/max(uLref.x,.02)*1.5*fine);
  mat3 R3=mat3(uM); vec3 N=R3*Ng; N=normalize(vec3(N.x,-N.y,-N.z)); vec3 Nm=R3*Nb; Nm=normalize(vec3(Nm.x,-Nm.y,-Nm.z)); vec3 N0=normalize(vec3(Ng.x,-Ng.y,-Ng.z)),N0b=normalize(vec3(Nb.x,-Nb.y,-Nb.z)); vec3 V=normalize(vec3(-vP.x,vP.y,vP.z)); if(wall>.5){ vec3 q=R3*eN; N=Nm=normalize(vec3(q.x,-q.y,-q.z)); N0=N0b=normalize(vec3(eN.x,-eN.y,-eN.z)); }
  float skinK=1.-wall; vec3 H=normalize(uKeyD+V); vec3 spec=vec3(0.);
  float L=lum(c),Ls=uLref.x; float kL=kF*ss(.30,.60,-vN.z); vec3 lo=mix(c,lin(textureLod(tOpen,uv,5.).rgb),kL); vec3 mid=mix(c,lin(textureLod(tOpen,uv,2.4).rgb),kL);
  float zone=clamp(zn.r*1.4,0.,1.),nearEye=ss(-.35,-.1,s)*ss(1.75,1.35,s)*ss(l.w-.030,l.w-.012,uv.y)*ss(l.y+.040,l.y+.016,uv.y);
  if(uBefore<.5){
    // foundation: evens colour first, texture last
    vec4 b=textureLod(tBase,pu,0.)*max(seen,vW.w*.9); if(b.a>.002){ vec3 P=b.rgb/b.a; float a=(1.-exp(-b.a*1.6))*.66*skinK; vec3 soft=c*mix(vec3(1.),(lo+.02)/(mid+.02),.38*a); float sh=lum(soft)/Ls; vec3 t=P*pow(sh,.92)*mix(1.,.86,step(.6,lum(P))); c=mix(soft,t,a*.72); }
    // brow powder settles between the hairs
    float bw=textureLod(tAux,uv,0.).b*mk.b*skinK; if(bw>.002){ float hr=ss(Ls*.75,Ls*.18,lum(raw)); c=mix(c,uBrowC*(.35+.65*lum(raw)/Ls),min(.85,bw*(.55+.35*hr))); }
    { vec4 ax=textureLod(tAux,uv,0.)*seen*skinK; float sk=clamp(mk.g+mk.r,0.,1.);                                       // the same products anywhere else on the skin
      c=mix(c,uBrowC*(L/Ls)*1.05,clamp(ax.b*(1.-mk.b)*sk,0.,1.)*.62); c=mix(c,uLinerC*(.5+.6*L/Ls),ss(.45,.80,ax.g)*(1.-ss(-.5,-.2,s)*ss(1.8,1.4,s)*ss(l.w-.030,l.w-.012,uv.y)*ss(l.y+.070,l.y+.035,uv.y))*sk*.96); float cl=ss(.25,.9,ax.r*(.55+.9*hash(floor(uv*uRes*vec2(.5,.12))))); c=mix(c,(uLashC+.012)*(.5+.6*L/Ls),cl*(1.-ss(-.6,-.2,s)*ss(1.9,1.4,s)*ss(l.w-.050,l.w-.030,uv.y)*ss(l.y+.085,l.y+.045,uv.y))*sk*.88); }
    // blush: a stain, so it multiplies the light coming back through the skin
    vec4 k=textureLod(tCheek,pu,0.)*seen; if(k.a>.002){ vec3 P=k.rgb/k.a; float a=(1.-exp(-k.a*1.3))*skinK; vec3 st=c*pow(clamp(P/max(uSkin,vec3(.02)),vec3(.06),vec3(1.9)),vec3(.62)); vec3 op=P*(L/Ls); c=mix(c,mix(st,op,.30),a*.68); }
    // shadow: pigment sits on top, lashes stay in front
    vec4 y=textureLod(tEye,pu,0.)*seen; if(y.a>.002){ vec3 P=y.rgb/y.a; float a=(1.-exp(-y.a*2.1))*.93*skinK; float sh=lum(c)/Ls; float hair=ss(.035,.15,sh); vec3 t=P*pow(clamp(sh*1.22,0.,2.2),1.1);
      float grain=.86+.28*hash(floor(pu*uRes*.8)); c=mix(c,t*mix(1.,grain,.35),a*hair); float nh=pow(max(dot(normalize(N+vec3(0.,.12,0.)),H),0.),14.);
      spec+=(P*1.5+.10)*a*hair*uEyeFin.y*nh*.62*sh; spec+=(P+.35)*a*hair*uEyeFin.z*(sparkle(pu,2.1,.42,H-N)*1.5+sparkle(pu+3.3,3.4,.22,H-N)*2.4); }
    // liner is drawn, not smeared: distance to the lash line, revealed where the pen has been
    { float yl=mix(l.x,l.z,bk); float s1=clamp(s,0.,1.); float dir=sign(uEye[e].y-uEye[e].x); vec4 end=lidAt(e,1.),en2=lidAt(e,.9); float ye=mix(end.x,end.z,bk); vec2 cr=vec2(uEye[e].y,ye); vec2 q=(uv-cr)*uAsp; q.x*=dir;
      float th=uLiner.x+uLiner.y*ss(uLiner.w,1.,s1); float d1=(yl-uv.y); float aa=.0011; float a1=ss(-.0014-aa,-.0014,d1)*(1.-ss(th-aa,th+aa,d1))*ss(-.02,.10,s)*(1.-ss(1.,1.01,s));
      vec2 tip=vec2(uLiner.z,-uLiner.z*.52); float tt=clamp(dot(q,tip)/max(dot(tip,tip),1e-6),0.,1.); float hw=(uLiner.x+uLiner.y)*.62*(1.-tt); vec2 off=q-tip*tt+vec2(0.,hw*.55); float a2=uLiner.z>.001?(1.-ss(hw-aa,hw+aa,length(off)))*step(-.006,q.x)*step(tt,.985):0.;
      float rev=max(textureLod(tAux,vec2(uv.x,mix(l.z,pu.y,.5)),0.).g,textureLod(tAux,uv,0.).g); float a=max(a1,a2)*ss(.12,.55,rev)*(1.-wall*step(ylid+.0014,uv.y)); c=mix(c,uLinerC*(.55+.6*L/Ls),a*.95); }
    // lipstick
    vec4 r=textureLod(tLip,uv,0.)*seen; if(r.a>.002){ vec3 P=r.rgb/r.a; float a=(1.-exp(-r.a*2.4))*.96*mix(.9*skinK,1.,ss(.05,.6,mk.r)); float lr=mix(uLref.y,lum(lo),.72); float sh=lum(raw)/lr; float md=lum(mid)/lr; float hi=max(0.,sh-1.12);
      float body=pow(clamp(mix(md,sh,mix(.75,1.,uLipFin.w)),0.,1.25),mix(1.25,1.02,uLipFin.x)); vec3 t=P*body*.92; c=mix(c,t,a);
      float hp=clamp((lum(raw)-lum(mid))/lr,-.3,.6); float band=pow(max(0.,dot(normalize(N+vec3(0.,.05,0.)),normalize(uKeyD+V*1.6))),30.); spec+=vec3(1.,.97,.95)*a*uLipFin.x*min(.42,pow(hi,1.3)*.17+ss(.10,.42,hp)*.13+band*ss(.95,1.4,md)*.07);
      spec+=(P*.6+.5)*a*uLipFin.z*(sparkle(uv,2.0,.5,H-N)+sparkle(uv+1.7,3.1,.25,H-N)*1.8)*sh*.8; }
    // highlighter
    vec4 w=textureLod(tGlow,pu,0.)*seen; if(w.a>.002){ vec3 P=w.rgb/w.a; float a=(1.-exp(-w.a*1.4))*skinK; float nh=pow(max(dot(N,normalize(uKeyD+V*1.1)),0.),7.); c*=1.+a*.10*P; spec+=P*a*(.10+.42*nh)*(L/Ls)*(.55+.9*clamp((L-lum(mid))/Ls*3.+.4,0.,1.6)); spec+=P*a*.55*sparkle(pu,1.9,.16,H-N); }
  }
  // light. The photograph already holds the studio's light as it fell on a face looking straight ahead:
  // take that out, put back the same light (or another) as it falls on the head where it is now.
  float d0=dot(N0,uKey0),dv=dot(N,uKey0); vec3 wr=vec3(.37,.27,.23);                                                  // red light travels furthest under skin
  float n0f=.56+.44*clamp((d0+.30)/1.30,0.,1.); vec3 n0=vec3(n0f),nv=vec3(.56+.44*clamp((dv+.30)/1.30,0.,1.)); float side=1.-kF; vec3 studio=mix(nv/n0,vec3(1.),side*.35);
  vec3 key=normalize(uKeyD); vec3 n1=clamp((dot(N,key)+wr)/(1.+wr),0.,1.); vec3 rel=mix(studio,(uAmbC+uKeyC*n1)/mix(n0,vec3(.86),side*.12),uKeyK);
  float rimK=pow(1.-clamp(N.z,0.,1.),2.2)*max(0.,dot(normalize(N.xy+1e-4),normalize(uRimD.xy)));
  // sheen moves over the skin with the light and the turn of the head, instead of being printed on it
  float sk=clamp(mk.g+mk.b*.3,0.,1.)*(1.-wall)*seen*kF+(1.-kF)*.35*vW.w; vec3 keyV=normalize(mix(uKey0,key,uKeyK)); float s1=skinSpec(Nm,keyV,V),s0=skinSpec(N0b,uKey0,vec3(0.,0.,1.)); vec3 kc=mix(vec3(1.),uKeyC,uKeyK);
  if(uDbg>1.5){ o=vec4(rel*.5,1.); return; } vec3 lit=c*rel; vec3 dl=(s1*kc-s0)*uSpecK*sk; lit+=max(dl,-lit*.34); lit+=spec*mix(vec3(1.),uKeyC+uAmbC*.5,uKeyK); lit+=c*uRimC*rimK*2.4*uKeyK*clamp((wF+ws)*1.5,0.,1.);
  if(wall>.01){ vec3 q=R3*eC; vec3 nn=normalize(vec3(q.x,-q.y,-q.z)),rf=reflect(-V,nn),kx=normalize(cross(vec3(0.,1.,0.),keyV)),ky=cross(keyV,kx); float z=dot(rf,keyV); vec2 b=vec2(dot(rf,kx),dot(rf,ky))/max(z,.05); vec2 bx=ss(vec2(.30,.38)+.05,vec2(.30,.38)-.05,abs(b)); float box=bx.x*bx.y*step(0.,z)*(1.-.35*ss(.02,.0,abs(b.x))); float fr=.03+.97*pow(1.-max(dot(nn,V),0.),5.);
    float open=ss(.0005,.0040,uv.y-ylid); lit+=wall*open*(box*vec3(.62)*kc+min(fr,.16)*uBack*.16+ss(.93,.99,dot(rf,normalize(vec3(.75,-.10,.65))))*.05); float lw=l.y-uv.y; lit+=wall*exp(-pow((lw-.0011)/.0007,2.))*.13*kc*ss(.1,.3,s)*(.5+.5*noise(vec2(uv.x*900.,1.))); }          // window in the cornea, tear line on the lower lid
  float fz=pow(1.-clamp(dot(N,V),0.,1.),4.); lit+=lum(c)*fz*sk*.10*mix(vec3(1.),uAmbC*2.,uKeyK);                                                  // down on the edge of the cheek
  float hair=1.-ss(.0,.25,vW.w); float al=(1.-uCut*ss(.25,.85,bg0))*mix(1.,ss(.0,.20,dot(normalize(vec3((R3*vN)*vec3(1.,-1.,-1.))),V)),hair);
  lit*=uExpo; vec3 x=lit; x=mix(x,1.-exp(-x*1.35),ss(.55,1.4,lum(x)));                                                                 // shoulder only
  x*=uGrade; vec2 v=gl_FragCoord.xy/uRes; x=pow(max(x,0.),vec3(1./2.2)); if(vA.y>.50){ vec2 fu=min(u,1.-u); float far=ss(.0,.13,fu.x)*ss(.0,.09,fu.y); vec2 bu=gl_FragCoord.xy/uCv-uC; vec3 bc=mix(uA,uB,ss(.05,.95,length(bu*vec2(.9,.75))))*uBack*uExpo*uGrade; x=mix(pow(max(bc,0.),vec3(1./2.2)),x,mix(1.,far,ss(.50,.60,vA.y))*(1.-ss(.545,.665,vA.y))); }         // the shoulders melt into the studio where the photograph ends
  x+=(hash(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.012; o=vec4(x,al); if(uDbg>0.&&uDbg<1.5) o=vec4(kF*seen,(1.-kF)*vW.y/(ws+1e-4),(1.-kF)*vW.z/(ws+1e-4),1.); }`;
// dark underside of the hair: keeps the backdrop from glinting through the soft outline
export const SHELL_VS = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aW; uniform mat4 uM; uniform vec4 uView; uniform float uAsp1; out float w;
void main(){ vec4 q=uM*vec4(aP-normalize(aN)*.010,1.); w=aW.w; vec2 s=vec2(q.x/q.z*${DIST}+.5,q.y/q.z*${DIST}*uAsp1+.5),n=(s-uView.xy)/uView.zw; gl_Position=vec4(n.x*q.z,-n.y*q.z,(q.z-${DIST})*.5*q.z,q.z); }`;
export const SHELL_FS = `#version 300 es
precision highp float; in float w; out vec4 o; uniform vec3 uHairC,uGrade; uniform float uExpo; void main(){ if(w>.35) discard; o=vec4(pow(uHairC*.45*uExpo*uGrade,vec3(1./2.2)),1.); }`;
export const BACK_FS = `#version 300 es
precision highp float; in vec2 u; out vec4 o; ${LIN} uniform vec3 uA,uB,uBack,uGrade; uniform float uExpo,uTime; uniform vec2 uC;
float ss(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
vec2 ss(vec2 a,vec2 b,vec2 x){ vec2 t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
void main(){ vec2 q=u-uC; float d=length(q*vec2(.9,.75)); vec3 c=mix(uA,uB,ss(.05,.95,d)); c*=uBack*uExpo*uGrade; vec3 x=pow(max(c,0.),vec3(1./2.2)); x+=(hash(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.014; o=vec4(x,1.); }`;
export { VS };
