// Final picture: photograph + eyelid motion + pigment optics + light
import { VS, LIN, LID } from './engine.js';
const NX = 96, NY = 144;
export function grid() { const a = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i / NX, y = j / NY, X = (i + 1) / NX, Y = (j + 1) / NY; a.push(x, y, X, y, x, Y, X, y, X, Y, x, Y); } return a; }
export const FACE_VS = `#version 300 es
in vec2 p; out vec2 u; uniform sampler2D tGeo; uniform vec4 uView; uniform vec4 uPose; uniform vec2 uAsp;  // view: cx cy halfw halfh ; pose: yaw pitch roll breath
void main(){ u=p; float z=textureLod(tGeo,p,0.).b; vec2 q=(p-vec2(.5,.62))*uAsp; float d=z-.55;
  q+=vec2(uPose.x,uPose.y)*d*.16; float c=cos(uPose.z),s=sin(uPose.z); q=mat2(c,s,-s,c)*q; q.y-=uPose.w*smoothstep(.62,1.,p.y)*.004; q=q/uAsp+vec2(.5,.62);
  vec2 n=(q-uView.xy)/uView.zw; gl_Position=vec4(n.x,-n.y,0.,1.); }`;
export const FACE_FS = `#version 300 es
precision highp float; in vec2 u; out vec4 o; ${LIN} ${LID}
uniform sampler2D tOpen,tShut,tLashO,tLashS,tGeo,tMask,tZone,tBase,tCheek,tGlow,tEye,tLip,tAux;
uniform vec2 uBlink,uAsp,uRes,uPushP,uPush; uniform float uPushR,uBefore,uZoom,uTime,uMid,uBlinkOnly;
uniform vec3 uLref;                     // luminance of lit skin, lips, 1/skin
uniform vec3 uSkin,uLipC,uLashC,uLinerC,uBrowC; uniform vec4 uLiner; uniform vec4 uLipFin; uniform vec4 uEyeFin; uniform vec4 uGlowFin;
uniform vec3 uKeyD,uKeyC,uAmbC,uRimD,uRimC,uGrade; uniform float uKeyK,uExpo; uniform vec2 uPoseV; uniform vec3 uBack; uniform float uBackK;
uniform vec4 uBand; uniform float uLod;
vec3 op(vec2 p){ return lin(textureLod(tOpen,p,uLod).rgb); }
vec3 bd(sampler2D t,vec2 p){ vec2 q=(p-uBand.xy)/uBand.zw; vec2 w=smoothstep(vec2(0.),vec2(.05,.09),q)*smoothstep(vec2(0.),vec2(.05,.09),1.-q); float k=w.x*w.y; return k<=0.?op(p):mix(op(p),lin(textureLod(t,q,0.).rgb),k); }
float sparkle(vec2 p,float cell,float dens,vec3 h){ vec2 g=p*uRes/cell,i=floor(g),f=fract(g)-.5; vec2 r=hash2(i); if(hash(i+3.7)>dens) return 0.; vec2 nn=(hash2(i+9.1)-.5)*1.7; float a=pow(max(0.,1.-length(nn-h.xy*1.4)),9.); return a*smoothstep(.42,.05,length(f-(r-.5)*.5)); }
void main(){
  vec2 pv=(u-uPushP)*uAsp, uv=u-uPush*exp(-dot(pv,pv)/(uPushR*uPushR));
  int e=uv.x<uMid?0:1; float s=sOf(e,uv.x); vec4 l=lidAt(e,s); float bk=e==0?uBlink.x:uBlink.y;
  vec2 pu=uv;                             // where the pigment on this bit of skin was painted (eyes-shut space)
  vec3 c=op(uv); float lash=0.,lineD=9.; vec4 aux; float inEye=smoothstep(-.10,.0,s)*smoothstep(1.12,1.,s); float ylid=mix(l.x,l.z,bk),yb=l.w;
  float wall=0.; vec2 bq=(uv-uBand.xy)/uBand.zw;
  if(all(greaterThan(bq,vec2(0.)))&&all(lessThan(bq,vec2(1.)))){
    float w=smoothstep(-.34,.02,s)*smoothstep(1.36,.98,s);                                      // fades out past the corners
    if(uv.y<ylid && uv.y>yb-.02){ float t=clamp((uv.y-yb)/max(ylid-yb,.002),0.,1.); float yS=uv.y<yb?uv.y:yb+t*(l.z-yb), yO=uv.y<yb?uv.y:yb+t*(l.x-yb);
      yS=mix(uv.y,yS,w); yO=mix(uv.y,yO,w); pu.y=yS; vec3 co=op(vec2(uv.x,yO)),cs=bd(tShut,vec2(uv.x,yS)); float k=smoothstep(.0,.45,bk);
      vec3 lo=bd(tLashO,vec2(uv.x,yO)),ls=bd(tLashS,vec2(uv.x,yS)); aux=texture(tAux,vec2(uv.x,l.z)); float a=clamp(texture(tAux,vec2(uv.x,mix(l.z,yS,.4))).r,0.,1.); co=mix(co,min(co,lo),a); cs=mix(cs,min(cs,ls),a); c=mix(co,cs,k); }
    else { vec3 co=c,cs=bd(tShut,uv),lo=bd(tLashO,uv),ls=bd(tLashS,uv); float a=clamp(max(texture(tAux,uv).r,texture(tAux,vec2(uv.x,l.z)).r*step(yb-.02,uv.y)*step(uv.y,l.y+.02)*inEye),0.,1.); co=mix(co,min(co,lo),a); cs=mix(cs,min(cs,ls),a);
      float d=uv.y-ylid; if(uv.y>=ylid&&uv.y<l.y+.03&&s>-.2&&s<1.25){ vec2 q=vec2(uv.x,l.z+d); vec3 sh=bd(tShut,q); sh=mix(sh,min(sh,bd(tLashS,q)),a); float dark=clamp(lum(sh)/(uLref.x*.55),0.,1.); float on=smoothstep(.02,.2,bk)*(1.-smoothstep(.85,1.,bk)); c=mix(co,co*mix(.35,1.,dark)*mix(1.,.72,exp(-d*90.)),on);
        c=mix(c,cs,smoothstep(.80,1.,bk)); wall=1.-smoothstep(.85,1.,bk); wall*=step(uv.y,l.y)*step(0.,s)*step(s,1.); }
      else c=mix(co,cs,smoothstep(.5,1.,bk)); }
  }
  vec3 raw=c; vec4 mk=texture(tMask,uv),mp=texture(tMask,pu); vec3 g=texture(tGeo,uv).rgb; vec4 zn=texture(tZone,uv); vec3 N=normalize(vec3(g.rg*2.-1.,.0)+vec3(0.,0.,sqrt(max(.02,1.-dot(g.rg*2.-1.,g.rg*2.-1.)))));
  float skinK=1.-wall; vec3 H=normalize(uKeyD+vec3(uPoseV*1.2,1.)); vec3 spec=vec3(0.);
  float L=lum(c),Ls=uLref.x; vec3 lo=lin(textureLod(tOpen,uv,5.).rgb); vec3 mid=lin(textureLod(tOpen,uv,2.4).rgb);
  if(uBefore<.5){
    // foundation: evens colour first, texture last
    vec4 b=texture(tBase,pu); if(b.a>.002){ vec3 P=b.rgb/b.a; float a=(1.-exp(-b.a*1.6))*.66*skinK; vec3 soft=c*mix(vec3(1.),(lo+.02)/(mid+.02),.38*a); float sh=lum(soft)/Ls; vec3 t=P*pow(sh,.92)*mix(1.,.86,step(.6,lum(P))); c=mix(soft,t,a*.72); }
    // brow powder settles between the hairs
    float bw=texture(tAux,uv).b*mk.b*skinK; if(bw>.002){ float hr=smoothstep(Ls*.75,Ls*.18,lum(raw)); c=mix(c,uBrowC*(.35+.65*lum(raw)/Ls),min(.85,bw*(.55+.35*hr))); }
    // blush: a stain, so it multiplies the light coming back through the skin
    vec4 k=texture(tCheek,pu); if(k.a>.002){ vec3 P=k.rgb/k.a; float a=(1.-exp(-k.a*1.3))*skinK; vec3 st=c*pow(clamp(P/max(uSkin,vec3(.02)),vec3(.06),vec3(1.9)),vec3(.62)); vec3 op=P*(L/Ls); c=mix(c,mix(st,op,.30),a*.68); }
    // shadow: pigment sits on top, lashes stay in front
    vec4 y=texture(tEye,pu); if(y.a>.002){ vec3 P=y.rgb/y.a; float a=(1.-exp(-y.a*2.1))*.93*skinK; float sh=lum(c)/Ls; float hair=smoothstep(.035,.15,sh); vec3 t=P*pow(clamp(sh*1.22,0.,2.2),1.1);
      float grain=.86+.28*hash(floor(pu*uRes*.8)); c=mix(c,t*mix(1.,grain,.35),a*hair); float nh=pow(max(dot(normalize(N+vec3(0.,.12,0.)),H),0.),14.);
      spec+=(P*1.5+.10)*a*hair*uEyeFin.y*nh*.62*sh; spec+=(P+.35)*a*hair*uEyeFin.z*(sparkle(pu,2.1,.42,H-N)*1.5+sparkle(pu+3.3,3.4,.22,H-N)*2.4); }
    // liner is drawn, not smeared: distance to the lash line, revealed where the pen has been
    { float yl=mix(l.x,l.z,bk); float s1=clamp(s,0.,1.); float dir=sign(uEye[e].y-uEye[e].x); vec4 end=lidAt(e,1.),en2=lidAt(e,.9); float ye=mix(end.x,end.z,bk); vec2 cr=vec2(uEye[e].y,ye); vec2 q=(uv-cr)*uAsp; q.x*=dir;
      float th=uLiner.x+uLiner.y*smoothstep(uLiner.w,1.,s1); float d1=(yl-uv.y); float aa=.0011; float a1=smoothstep(-.0014-aa,-.0014,d1)*(1.-smoothstep(th-aa,th+aa,d1))*smoothstep(-.02,.10,s)*(1.-smoothstep(1.,1.01,s));
      vec2 tip=vec2(uLiner.z,-uLiner.z*.52); float tt=clamp(dot(q,tip)/max(dot(tip,tip),1e-6),0.,1.); float hw=(uLiner.x+uLiner.y)*.62*(1.-tt); vec2 off=q-tip*tt+vec2(0.,hw*.55); float a2=uLiner.z>.001?(1.-smoothstep(hw-aa,hw+aa,length(off)))*step(-.006,q.x)*step(tt,.985):0.;
      float rev=max(texture(tAux,vec2(uv.x,mix(l.z,pu.y,.5))).g,texture(tAux,uv).g); float a=max(a1,a2)*smoothstep(.12,.55,rev)*(1.-wall*step(ylid+.0014,uv.y)); c=mix(c,uLinerC*(.55+.6*L/Ls),a*.95); }
    // mascara colour
    { float a=clamp(texture(tAux,vec2(uv.x,l.z)).r,0.,1.)*inEye; float dk=1.-smoothstep(Ls*.03,Ls*.22,L); c+=uLashC*dk*a*.55*(1.-wall*.7); }
    // lipstick
    vec4 r=texture(tLip,uv); if(r.a>.002){ vec3 P=r.rgb/r.a; float a=(1.-exp(-r.a*2.4))*.96*smoothstep(.12,.80,mk.r); float lr=mix(uLref.y,lum(lo),.72); float sh=lum(raw)/lr; float md=lum(mid)/lr; float hi=max(0.,sh-1.12);
      float body=pow(clamp(mix(md,sh,mix(.75,1.,uLipFin.w)),0.,1.25),mix(1.25,1.02,uLipFin.x)); vec3 t=P*body*.92; c=mix(c,t,a);
      float hp=clamp((lum(raw)-lum(mid))/lr,-.3,.6); float band=pow(max(0.,dot(normalize(N+vec3(0.,.05,0.)),normalize(uKeyD+vec3(uPoseV,1.6)))),30.); spec+=vec3(1.,.97,.95)*a*uLipFin.x*min(.42,pow(hi,1.3)*.17+smoothstep(.10,.42,hp)*.13+band*smoothstep(.95,1.4,md)*.07);
      spec+=(P*.6+.5)*a*uLipFin.z*(sparkle(uv,2.0,.5,H-N)+sparkle(uv+1.7,3.1,.25,H-N)*1.8)*sh*.8; }
    // highlighter
    vec4 w=texture(tGlow,pu); if(w.a>.002){ vec3 P=w.rgb/w.a; float a=(1.-exp(-w.a*1.4))*skinK; float nh=pow(max(dot(N,normalize(uKeyD+vec3(uPoseV*1.6,1.1))),0.),7.); c*=1.+a*.10*P; spec+=P*a*(.10+.42*nh)*(L/Ls)*(.55+.9*clamp((L-lum(mid))/Ls*3.+.4,0.,1.6)); spec+=P*a*.55*sparkle(pu,1.9,.16,H-N); }
  }
  // light: the photograph is lit softly from the front; new light is applied as a ratio to that
  float bg=zn.g; vec3 key=normalize(uKeyD); float n0=.55+.45*max(0.,dot(N,normalize(vec3(-.25,.35,.9)))),n1=max(0.,dot(N,key)*.72+.28); vec3 rel=(uAmbC+uKeyC*n1)/n0; rel=mix(vec3(lum(rel)),rel,1.);
  float rimK=pow(1.-clamp(N.z,0.,1.),2.2)*max(0.,dot(normalize(N.xy+1e-4),normalize(uRimD.xy)));
  vec3 lit=c*mix(vec3(1.),rel,uKeyK)+spec*mix(vec3(1.),uKeyC+uAmbC*.5,uKeyK); lit+=c*uRimC*rimK*2.4*uKeyK; vec3 back=raw*uBack; lit=mix(lit,back,bg*uBackK);
  lit*=uExpo; vec3 x=lit; x=mix(x,1.-exp(-x*1.35),smoothstep(.55,1.4,lum(x)));                                                                 // shoulder only
  x*=uGrade; vec2 v=gl_FragCoord.xy/uRes; x=pow(max(x,0.),vec3(1./2.2)); x+=(hash(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.012; o=vec4(x,1.); }`;
export const BLIT = VS;
