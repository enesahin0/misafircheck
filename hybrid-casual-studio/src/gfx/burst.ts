/** One firework as one picture: petals that open from the middle, thin out and fall, with the symbol of the launched shell in the centre. */
import { CanvasTexture, Color, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, ShaderMaterial, Vector4 } from 'three';
import { PAINTS, symbolPath } from '../game/textures';
import { NOISE } from './glsl';

/** What the fireworks of a city are made of. */
export interface BurstStyle {
  /** smooth, square pixels, knitted stitches or broken tile */
  grain?: 'pixel' | 'knit' | 'chip';
  /** drop: round tip, leaf: pointed at both ends, ray: thin line, spike: comic wedge, bar: rounded stick */
  shape?: 'drop' | 'leaf' | 'ray' | 'spike' | 'bar';
  /** more or fewer petals than usual, and how wide they are */
  many?: number; wide?: number;
  /** outline colour and strength 0..1 */
  ink?: string; line?: number;
  /** 0 flat .. 1 rounded like clay */
  puff?: number;
  /** 0 solid like paper .. 1 pure light */
  light?: number;
  /** colours of the inner ring and of the pieces at the tips; the outer ring always has the colour of the shell */
  inner?: string; tips?: string[];
}
const SHAPES = { drop: 0, leaf: 1, ray: 2, spike: 3, bar: 4 }, GRAINS = { smooth: 0, pixel: 1, knit: 2, chip: 3 };
/** petals per symbol, so that every colour also opens differently */
const COUNT: Record<string, number> = { heart: 12, star: 10, triangle: 9, diamond: 8, moon: 13, flower: 10, bolt: 14, ring: 18, square: 8 };

let atlas: CanvasTexture | null = null;
function symbols(): CanvasTexture {
  if (atlas) return atlas;
  const s = 128, cv = document.createElement('canvas'); cv.width = s * 9; cv.height = s; const c = cv.getContext('2d')!; c.fillStyle = '#000'; c.fillRect(0, 0, s * 9, s);
  // red: the symbol, green: the symbol with a wide rim around it
  c.globalCompositeOperation = 'lighter'; c.lineJoin = 'round';
  PAINTS.forEach((p, i) => { c.save(); c.beginPath(); c.rect(i * s, 0, s, s); c.clip(); c.translate(i * s + s / 2, s / 2); symbolPath(c, p.symbol, 42); c.fillStyle = '#f00'; c.fill('evenodd'); c.restore(); });
  const rim = document.createElement('canvas'); rim.width = cv.width; rim.height = s; const r = rim.getContext('2d')!; r.lineJoin = 'round';
  PAINTS.forEach((p, i) => { r.save(); r.translate(i * s + s / 2, s / 2); symbolPath(r, p.symbol, 42); r.fillStyle = r.strokeStyle = '#0f0'; r.fill('evenodd'); r.lineWidth = 22; r.stroke(); r.restore(); });
  c.drawImage(rim, 0, 0); atlas = new CanvasTexture(cv); return atlas;
}

/** half the side of the picture, measured in burst radii */
export const REACH = 1.5;
export const burstGeometry = new PlaneGeometry(REACH * 2, REACH * 2);
export const BURST_LIFE = 1.75;

export function burstMaterial(color: number, style: BurstStyle): ShaderMaterial {
  const p = PAINTS[color], main = new Color(p.symbol === 'ring' ? '#cfe0ff' : p.css), tips = (style.tips ?? [p.light, '#ffe9b0', p.css]).map((c) => new Color(c)), n = Math.max(5, Math.round((COUNT[p.symbol] ?? 12) * (style.many ?? 1)));
  return new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    defines: { SHAPE: SHAPES[style.shape ?? 'drop'], GRAIN: GRAINS[style.grain ?? 'smooth'] },
    uniforms: {
      t: { value: 0 }, aa: { value: 0.01 }, seed: { value: Math.random() * 90 }, n: { value: n }, which: { value: color }, sym: { value: symbols() }, soft: { value: 1 },
      k: { value: new Vector4(style.wide ?? 1, style.line ?? 0, style.puff ?? 0, style.light ?? 0.55) },
      body: { value: main }, dark: { value: new Color(p.dark) }, pale: { value: new Color(p.light).lerp(new Color('#fff'), 0.45) }, inner: { value: new Color(style.inner ?? p.light) }, ink: { value: new Color(style.ink ?? '#0c0a26') },
      tip: { value: [0, 1, 2].map((i) => tips[i % tips.length]) }, face: { value: new Color(p.symbol === 'ring' ? '#4d66b8' : '#ffffff') },
    },
    vertexShader: 'varying vec2 p0;void main(){p0=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `${NOISE}
varying vec2 p0;uniform float t,aa,seed,n,which,soft;uniform vec4 k;uniform vec3 body,dark,pale,inner,ink,face,tip[3];uniform sampler2D sym;
const float TAU=6.2831853;vec4 acc;float hold;
void lay(vec3 c,float a,float glow){a*=hold;acc=vec4(c*a+acc.rgb*(1.-a),mix(a,a*.35,glow)+acc.a*(1.-a));}
float cover(float d){return smoothstep(aa,-aa,d);}
// distance to the nearest petal of a ring; u runs from the tail to the tip
float petal(vec2 p,float N,float turn,float R,float s,float wide,out float u,out float id,out float side){
  float a=atan(p.x,p.y)/TAU*N+turn;id=mod(floor(a),N);float f=(fract(a)-.5)*TAU/N,r=length(p),h=h21(vec2(id+seed,N+turn));
  float L=R*(.80+.26*h),head=L*(1.-exp(-5.6*s)),tail=min(head-.02,L*(1.-exp(-3.1*max(0.,s-.20-.10*h)))),len=head-tail;
  float y=r*cos(f),x=r*sin(f);u=clamp((y-tail)/len,0.,1.);float w;
#if SHAPE==0
  w=pow(u,.85)*sqrt(max(0.,1.-pow(u,7.)))*.105;
#elif SHAPE==1
  w=pow(u,.9)*pow(1.-u,.62)*.235;
#elif SHAPE==2
  w=(.25+.75*u)*.021;
#elif SHAPE==3
  w=(1.-u)*.13+.004;
#else
  w=.052;
#endif
  w*=wide*k.x*sqrt(12./N)*smoothstep(0.,.14,s)*(1.-.55*smoothstep(.75,1.5,s));side=x/max(w,.001);
#if SHAPE==4
  float q=clamp(y,tail+w,max(tail+w,head-w));return length(vec2(x,y-q))-w;
#else
  return max(abs(x)-w,max(tail-y,y-head)-.0)*.9;
#endif
}
void main(){
  vec2 p=p0;float gap=1.,shade=1.;hold=1.;acc=vec4(0.);
#if GRAIN==1
  const float C=.050;p=(floor(p0/C)+.5)*C;
#elif GRAIN==2
  const vec2 C=vec2(.082,.070);vec2 g=p0/C;float sd=abs(fract(g.x)-.5);g.y+=sd*1.1;p=(floor(g)+.5)*C;vec2 e=fract(g)-.5;float leg=length(vec2((abs(e.x)-.24)*1.9,e.y*.92));gap=smoothstep(.52,.40,leg);shade=.72+.42*smoothstep(.45,.0,leg);
#elif GRAIN==3
  const float C=.105;vec2 g=p0/C,b=floor(g),fr=fract(g),best=vec2(0.);float m1=9.,m2=9.,hh=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=vec2(float(i),float(j)),o=q+.15+.7*vec2(h21(b+q+seed),h21(b+q+31.7+seed))-fr;float d=dot(o,o);if(d<m1){m2=m1;m1=d;best=g+o;hh=h21(b+q+3.3);}else if(d<m2)m2=d;}p=best*C;gap=smoothstep(.05,.13,sqrt(m2)-sqrt(m1));shade=.82+.36*hh;
#endif
  float fall=.17*t*t;vec2 q=p+vec2(0.,fall);float u,id,side,d;
  // light behind everything
  float halo=exp(-length(q)*3.4)*k.w*exp(-t*3.2)*soft;
  // small pieces thrown past the tips
  {float s=max(0.,t-.12);vec2 z=p+vec2(0.,.36*s*s);float N=n,a=atan(z.x,z.y)/TAU*N+.5;id=mod(floor(a),N);float h=h21(vec2(id,seed)),R=(.92+.30*h)*(1.-exp(-4.6*s)),dir=(floor(a)+.5+(h-.5)*.5-.5)/N*TAU;vec2 c=z-vec2(sin(dir),cos(dir))*R;float sz=(.030+.022*h)*(1.-smoothstep(.7,1.5,t))*smoothstep(.0,.2,s);
#if SHAPE==1||SHAPE==3
    float w=t*3.+h*6.;c=mat2(cos(w),-sin(w),sin(w),cos(w))*c;d=(abs(c.x)*1.5+abs(c.y)*.8)-sz*1.25;
#elif SHAPE==2
    float w=min(abs(c.x),abs(c.y));d=w*3.2+max(abs(c.x),abs(c.y))-sz*1.8;
#else
    d=length(c)-sz;
#endif
    vec3 col=h<.34?tip[0]:h<.67?tip[1]:tip[2];if(k.y>0.)lay(ink,cover(d-.028*k.y),0.);lay(col*shade,cover(d)*step(.001,sz),k.w*.5);}
  // two rings of petals
  for(int i=0;i<2;i++){bool out_=i==0;float s=max(0.,t-(out_?.0:.07));d=petal(q,n,out_?0.:.5,out_?1.:.62,s,out_?1.:.86,u,id,side);float on=step(.012,s)*(1.-smoothstep(1.15,1.6,t));
    vec3 col=out_?body:inner;col=mix(col,out_?dark:body,(1.-smoothstep(.0,.55,u))*.55);col=mix(col,pale,smoothstep(.62,1.,u)*.55*(1.-k.y*.6));col=mix(col,vec3(1.,.97,.88),smoothstep(.28,.0,s)*.8);
    col*=1.-k.z*.42*smoothstep(-.25,1.,side);col+=k.z*.34*smoothstep(.35,.0,length(vec2(side+.35,(u-.72)*3.)));
#if SHAPE==1
    col=mix(col,pale,smoothstep(.14,.05,abs(side))*.55*(1.-k.z));
#endif
    if(k.y>0.)lay(ink,cover(d-.034*k.y)*on,0.);lay(col*shade*(1.+k.w*.9*exp(-s*2.2)),cover(d)*on,k.w*.6);
    halo+=exp(-max(0.,d)*22.)*k.w*.20*on*(1.-smoothstep(.2,1.3,t))*soft;}
  // the first flash
  float fl=.24*smoothstep(0.,.05,t)*(1.-smoothstep(.05,.26,t));lay(vec3(1.35,1.25,1.05)*(.6+.4*soft),cover(length(p)-fl)*step(.004,fl),0.);
  // the symbol of the shell
  float pop=t<.05?0.:1.+1.25*exp(-(t-.05)*9.)*sin((t-.05)*17.-1.35),sz=.40*clamp(pop,0.,1.4)*(1.-smoothstep(.95,1.35,t));
  if(sz>.01){vec2 z=(p+vec2(0.,fall*.5))/sz;z.y=-z.y;if(max(abs(z.x),abs(z.y))<1.){vec4 m=texture2D(sym,vec2((which+.5+z.x*.5)/9.,1.-(.5+z.y*.5)));lay(k.y>0.&&dot(ink,vec3(1.))<1.?ink:dark,smoothstep(.35,.65,m.g),0.);lay(face*shade*mix(1.15,1.,k.y),smoothstep(.35,.65,m.r),0.);}}
  acc*=gap;vec3 hc=mix(body,pale,.3)*halo;gl_FragColor=vec4(acc.rgb+hc*(1.-acc.a),acc.a);if(acc.a<.003&&halo<.003)discard;
}` });
}
