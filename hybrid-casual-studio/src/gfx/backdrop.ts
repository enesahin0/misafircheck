/** Night sky, 3D world-tour city and the big fireworks. Rendered into a picture that the water then mirrors. */
import { AdditiveBlending, BoxGeometry, Color, DoubleSide, Group, HalfFloatType, InstancedBufferAttribute, InstancedMesh, LinearMipmapLinearFilter, Matrix4, Mesh, PerspectiveCamera, PlaneGeometry, Points, Quaternion, Scene, ShaderMaterial, Vector3, Vector4, WebGLRenderTarget, BufferGeometry, BufferAttribute, type WebGLRenderer } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { FLASH, NOISE } from './glsl';
import { Trace, merge, paint } from './trace';

const MAXB = 230;
export class Backdrop {
  scene = new Scene();
  target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
  /** shared by every material that reacts to fireworks */
  flash = { fp: { value: Array.from({ length: 4 }, () => new Vector4()) }, fc: { value: Array.from({ length: 4 }, () => new Color(0)) } };
  /** models added by the current look */
  extra = new Group();
  u = { t: { value: 0 }, lit: { value: 0 }, a: { value: new Color() }, b: { value: new Color() }, c: { value: new Color() }, lattice: { value: 0 }, asp: { value: 1 }, hor: { value: 0.6 } };
  sky: Mesh; far: InstancedMesh; near: InstancedMesh; haze: Mesh; lamps: Points; mark: Mesh | null = null;
  private stone: ShaderMaterial;
  private index = -1; private key = '';
  wantLit = 0;
  constructor() {
    const uni = { ...this.u, ...this.flash };
    this.sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: uni, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${NOISE}${FLASH}varying vec2 v;uniform float t,lit,asp,hor;uniform vec3 a,b,c;
void main(){float y=clamp((v.y-hor)/(1.-hor),0.,1.);vec3 col=mix(c,b,smoothstep(0.,.42,y));col=mix(col,a,smoothstep(.3,1.,y));
vec2 p=vec2(v.x*asp,v.y);float cl=fbm(vec2(p.x*2.4+t*.012,p.y*6.5))*smoothstep(1.02,.25,y);float m=smoothstep(.34,.72,cl);col=mix(col,mix(b,c,.55)*.75,m*.55);
col+=vec3(1.,.55,.25)*exp(-y*7.)*exp(-pow((v.x-.5)*2.1,2.))*(.10+.42*lit);
vec2 g=p*58.,i=floor(g),f=fract(g)-.5;float h=h21(i);vec2 o=(vec2(h21(i+3.1),h21(i+7.7))-.5)*.7;float s=smoothstep(.13*fract(h*71.),.0,length(f-o))*step(.90,h);col+=s*(.55+.45*sin(t*(1.+h*3.)+h*40.))*1.5*(1.-m)*smoothstep(.12,.5,y);
vec3 fl=vec3(0.);for(int k=0;k<4;k++){vec2 d=(v-fp[k].xy)*vec2(asp,1.);float r=length(d);fl+=fc[k]*(exp(-r*8.)*.5+exp(-r*3.4)*.13*(.25+1.7*m));}
col+=fl/(1.+1.5*max(fl.r,max(fl.g,fl.b)));
gl_FragColor=vec4(col,1.);}` }));
    this.sky.frustumCulled = false; this.sky.renderOrder = -10; this.scene.add(this.sky);
    const house = (haze: number) => new ShaderMaterial({ uniforms: { ...uni, haze: { value: haze } }, vertexShader: 'attribute float seed;varying vec3 vP;varying vec3 vN;varying float vS;varying vec4 vC;void main(){vec3 s=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vP=position*s;vN=normal;vS=seed;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);vC=gl_Position;}', fragmentShader: `${NOISE}${FLASH}varying vec3 vP;varying vec3 vN;varying float vS;varying vec4 vC;uniform vec3 a,b,c;uniform float lit,t,haze,asp;
void main(){float up=step(.5,vN.y);vec3 base=mix(a*.55+vec3(.010,.012,.030),b*.42,.35+.3*fract(vS*7.));base+=c*.16*max(0.,vN.x*.7+.3)+b*.14*max(0.,-vN.x);base+=c*.10*up;
vec2 q=vec2(abs(vN.x)>.5?vP.z:vP.x,vP.y),cell=vec2(9.5,12.5),i=floor(q/cell),f=fract(q/cell);float w=step(.24,f.x)*step(f.x,.76)*step(.24,f.y)*step(f.y,.78)*(1.-up);
float h=h21(i+vS*91.+vN.x*13.),on=step(h,.10+lit*.60)*w;float fl=.72+.5*fract(h*57.);vec3 wc=mix(vec3(1.,.60,.20),vec3(1.,.80,.45),fract(h*31.));wc=mix(wc,vec3(.45,.85,1.),step(.93,fract(h*17.)));
vec3 col=base*(1.-w*.45)+wc*on*fl*(1.15+.5*lit)*(1.-haze*.72);
vec2 v=vC.xy/vC.w*.5+.5;for(int k=0;k<4;k++){vec2 d=fp[k].xy-v;d.x*=asp;float r=length(d);col+=fc[k]*(.10+.35*up+.20*max(0.,dot(normalize(d+1e-4),vec2(vN.x,.25))))*exp(-r*2.2)*(1.-on);}
col=mix(col,mix(b,c,.55),haze*.62);gl_FragColor=vec4(col,1.);}` });
    const box = () => { const g = new BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); g.setAttribute('seed', new InstancedBufferAttribute(new Float32Array(MAXB), 1)); return g; };
    this.far = new InstancedMesh(box(), house(0.72), MAXB); this.near = new InstancedMesh(box(), house(0.06), MAXB);
    for (const m of [this.far, this.near]) { m.frustumCulled = false; this.scene.add(m); }
    this.haze = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: uni, side: DoubleSide, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 c,b;uniform float lit;void main(){gl_FragColor=vec4(mix(b,c,.7)+vec3(.35,.16,.05)*lit,.62*pow(1.-v.y,1.7));}' })); this.scene.add(this.haze);
    this.stone = new ShaderMaterial({ uniforms: uni, vertexShader: 'attribute vec3 color;varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;void main(){vK=color;vN=normalize(mat3(modelMatrix)*normal);vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}', fragmentShader: `${FLASH}varying vec3 vK;varying vec3 vN;varying vec3 vP;varying vec4 vC;uniform float lit,asp,lattice;uniform vec3 b,c;
void main(){float h=clamp(vP.y/120.,0.,1.);float n=max(0.,dot(vN,normalize(vec3(-.45,.25,.85))));vec3 col=b*.30+c*.14*max(0.,vN.x);col+=vec3(1.,.56,.20)*n*(.14+.44*lit*lit+.26*lit)*(1.-.45*h);col+=vec3(1.,.74,.36)*smoothstep(.97,1.,lit)*.07;
float bars=max(smoothstep(.62,.78,abs(fract((vP.x+vP.y)/9.)-.5)*2.),smoothstep(.62,.78,abs(fract((vP.x-vP.y)/9.)-.5)*2.));col*=mix(1.,.16+1.05*bars,lattice);float band=smoothstep(.80,.92,fract(vP.y/11.5));float rib=smoothstep(.80,.95,abs(fract(vP.x/6.2)-.5)*2.);col*=mix(1.-.38*band-.24*rib,1.,lattice);
if(vK.r>.9)col=vec3(1.,.66,.28)*(.25+1.7*lit);vec2 v=vC.xy/vC.w*.5+.5;for(int k=0;k<4;k++){vec2 d=fp[k].xy-v;d.x*=asp;float r=length(d);col+=fc[k]*(.12+.45*max(0.,dot(normalize(vec3(d,.25)),vN)))*exp(-r*2.);}
gl_FragColor=vec4(col,1.);}` });
    this.lamps = new Points(new BufferGeometry(), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { ...uni, px: { value: 6 } }, vertexShader: 'uniform float px;varying float s;void main(){s=fract(position.x*.137+position.y*.31);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=px;}', fragmentShader: 'varying float s;uniform float lit;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1.,.62,.24),vec3(1.,.42,.30),step(.82,s))*2.6*smoothstep(1.,.1,d)*(.45+.55*lit),1.);}' })); this.lamps.frustumCulled = false; this.scene.add(this.lamps);
  }
  /** next setCity builds everything again */
  reset(): void { this.key = ''; }
  undress(): void {
    this.extra.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.geometry.dispose(); [m.material].flat().forEach((q) => q.dispose()); } }); this.extra.clear(); this.scene.add(this.extra);
    for (const o of [this.sky, this.far, this.near, this.haze, this.lamps, this.mark]) if (o) o.visible = true;
    const c = cityAt(this.index); this.u.a.value.set(c.sky[0]).multiplyScalar(0.8); this.u.b.value.set(c.sky[1]).multiplyScalar(0.95); this.u.c.value.set(c.sky[2]).multiplyScalar(0.6);
  }
  /** Builds the skyline for this screen. s: screen px per world px at the city's distance. */
  setCity(index: number, lit: number, vw: number, vh: number, camZ: number, eye: number): number {
    const Z = camZ * 1.55, s = camZ / (camZ + Z), k = Math.min(vw, vh * 0.62) / 390, line = eye * s, key = `${index}|${vw}|${vh}`, changed = index !== this.index;
    this.wantLit = lit; if (changed) this.u.lit.value = lit;
    if (key === this.key) return line;
    this.key = key; this.index = index;
    const city = cityAt(index), rng = makeRng(index * 977 + 5), m = new Matrix4(), q = new Quaternion(), pos = new Vector3(), sc = new Vector3(), up = new Vector3(0, 1, 0);
    this.u.a.value.set(city.sky[0]).multiplyScalar(0.8); this.u.b.value.set(city.sky[1]).multiplyScalar(0.95); this.u.c.value.set(city.sky[2]).multiplyScalar(0.6);
    const fill = (mesh: InstancedMesh, z: number, lo: number, hi: number, wLo: number, wHi: number, gap: boolean) => {
      const f = (camZ - z) / camZ, half = (vw / 2) * f + 60 * k, seed = mesh.geometry.getAttribute('seed') as InstancedBufferAttribute; let n = 0;
      for (let row = 0; row < 2; row++) for (let x = -half; x < half && n < MAXB;) {
        const w = (wLo + rng() * (wHi - wLo)) * k * f, mid = Math.abs(x + w / 2) < 82 * k * f, h = (lo + rng() ** 1.6 * (hi - lo)) * k * f * (gap && mid ? 0.34 : 1) * (row ? 1.12 : 0.8);
        const d = w * (0.7 + rng() * 0.5); q.setFromAxisAngle(up, (rng() - 0.5) * 0.9);
        m.compose(pos.set(x + w / 2, -eye, z - row * 60 * k * f - rng() * 30), q, sc.set(w * 0.92, h, d)); mesh.setMatrixAt(n, m); seed.setX(n, rng()); n++;
        if (rng() < 0.35 && h > 40 * k && n < MAXB) { m.compose(pos.set(x + w / 2, -eye + h, pos.z), q, sc.set(w * 0.5, h * (0.12 + rng() * 0.2), d * 0.5)); mesh.setMatrixAt(n, m); seed.setX(n, rng()); n++; }
        x += w * (0.96 + rng() * 0.25);
      }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = seed.needsUpdate = true;
    };
    fill(this.far, -Z * 1.5, 34, 104, 13, 30, false); fill(this.near, -Z, 15, 66, 14, 30, true);
    this.haze.position.set(0, -eye + 45 * k / s, -Z * 1.22); this.haze.scale.set(vw * 4 / s, 90 * k / s, 1);
    this.u.lattice.value = city.id === 'paris' || city.id === 'tokyo' ? 1 : 0; const trace = new Trace(); trace.fillStyle = trace.strokeStyle = 'stone'; city.landmark(trace as unknown as CanvasRenderingContext2D, 'lit');
    const parts = trace.solids((w, style) => (style === 'lit' ? 25 : Math.max(3, Math.min(24, w * 0.75)))).map((p) => paint(p.g, p.style === 'lit' ? '#ffffff' : '#000000'));
    if (this.mark) { this.scene.remove(this.mark); this.mark.geometry.dispose(); }
    this.mark = new Mesh(merge(parts), this.stone); const ms = 1.2 * k / s; this.mark.scale.setScalar(ms); this.mark.rotation.y = -0.32; this.mark.position.set(0, -eye, -Z + 70 * k); this.scene.add(this.mark);
    const L = trace.dots(5).flatMap(([x, y, z]) => { const v = new Vector3(x, y, z).multiplyScalar(ms).applyAxisAngle(up, -0.32); return [v.x, v.y - eye, v.z - Z + 70 * k]; }); for (let x = -vw / s; x < vw / s; x += 15 * k / s) L.push(x, -eye + 5, -Z + 95 * k); this.lamps.geometry.setAttribute('position', new BufferAttribute(new Float32Array(L), 3));
    return line;
  }
  size(w: number, h: number, asp: number, hor: number, samples: number): void {
    this.target.samples = samples; this.target.setSize(Math.max(2, Math.round(w)), Math.max(2, Math.round(h))); this.u.asp.value = asp; this.u.hor.value = hor;
    (this.lamps.material as ShaderMaterial).uniforms.px.value = Math.max(3, h / 190);
  }
  render(r: WebGLRenderer, cam: PerspectiveCamera, dt: number, t: number): void {
    this.u.t.value = t; this.u.lit.value += (this.wantLit - this.u.lit.value) * (1 - Math.exp(-2.2 * dt));
    for (const c of this.flash.fc.value) c.multiplyScalar(Math.exp(-4.2 * dt));
    r.setRenderTarget(this.target); r.render(this.scene, cam); r.setRenderTarget(null);
  }
  /** skip the slow brightening of the windows */
  snap(): void { this.u.lit.value = this.wantLit; }
  private next = 0;
  light(x: number, y: number, color: Color, power: number): void { const i = (this.next = (this.next + 1) % 4); for (const c of this.flash.fc.value) c.multiplyScalar(0.5); this.flash.fp.value[i].set(x, y, 0, 0); this.flash.fc.value[i].copy(color).multiplyScalar(power); }
}
