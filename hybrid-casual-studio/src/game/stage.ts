/** Everything drawn on the canvas: the painted scene, the board, the burning fuse and the fireworks. The cat, the signs and all buttons are HTML above it. */
import { Color, CatmullRomCurve3, CustomBlending, AddEquation, DirectionalLight, HalfFloatType, HemisphereLight, Mesh, NoToneMapping, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, PlaneGeometry, PointLight, Scene, ShaderMaterial, SphereGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer, type Texture } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FUSE_MOVES } from '../core/rules';
import { Clock } from '../gfx/clock';
import { beadGeometry, beadMaterial, ropeMaterial } from '../gfx/props';
import { Sky } from '../gfx/sky';
import { save } from '../services/save';
import { cityAt } from './city';
import { Board, type Area } from './board';
import { Fireworks } from './fireworks';
import { LAYER, loadKit, type Kit } from './kit';

/** Quality steps: the game lowers them by itself on phones that cannot keep up. */
const QUALITY = [{ pr: 1, bloom: false, aa: 0 }, { pr: 1.25, bloom: true, aa: 0 }, { pr: 1.75, bloom: true, aa: 4 }, { pr: 2.5, bloom: true, aa: 4 }];
const QKEY = 'sortacular-quality'; // the first working title; kept so that testers keep their setting
/** HUD, city sign and booster bar around the board, in CSS px */
const HUD = 100, SIGN = 62, BOOST = 104, SHORT = 700;
const FULL = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}';

export class Stage {
  time = new Clock();
  board: Board; fx: Fireworks;
  vw = 390; vh = 844;
  onTap: (x: number, y: number) => void = () => {};
  /** ambient fireworks on menus and during the finale */
  ambient: 'off' | 'slow' | 'finale' = 'off';
  quality = 3; autoQuality = true;
  readonly r: WebGLRenderer; readonly back = new Sky();
  comp!: EffectComposer; private bloom!: UnrealBloomPass;
  private scene = new Scene(); private cam = new PerspectiveCamera();
  private paper: ShaderMaterial; private show: ShaderMaterial;
  private flash = new PointLight('#fff', 0, 0, 0); private boom = new Color(0);
  private rope: Mesh; private ropeU: ShaderMaterial; private beads: Mesh[] = []; private ropeKey = ''; private crateKey = '';
  private fuse = { on: false, value: 0, shown: 0 }; private aura = { a: 0 }; private blur = 0;
  private shakeV = 0; private now = 0; private nextAmbient = 0; private slow = 0; private frames = 0; private before: { q: number; slow: number } | null = null; private safeTop = 0; private safeBottom = 0;

  constructor(private parent: HTMLElement, kit: Kit, private city = 0) {
    const canvas = document.createElement('canvas'); parent.append(canvas);
    const r = this.r = new WebGLRenderer({ canvas, powerPreference: 'high-performance', antialias: false, alpha: false }); r.toneMapping = NoToneMapping; // the pictures already have their final colours
    const image = kit.home.image as { width: number; height: number };
    this.paper = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { home: { value: kit.home as Texture }, level: { value: kit.level as Texture }, k: { value: 0 }, asp: { value: 0.5 }, pic: { value: image.width / image.height }, aura: { value: 0 }, t: { value: 0 }, boom: { value: this.boom } }, vertexShader: FULL,
      // "cover", held at the bottom centre: the cat's CSS uses the same rule
      fragmentShader: 'varying vec2 v;uniform sampler2D home,level;uniform float k,asp,pic,aura,t;uniform vec3 boom;void main(){vec2 s=vec2(min(1.,asp/pic),min(1.,pic/asp));vec2 u=vec2(.5+(v.x-.5)*s.x,v.y*s.y);vec3 c=mix(texture2D(home,u).rgb,texture2D(level,u).rgb,k);c*=1.+boom*.55;c+=vec3(1.,.55,.18)*aura*.10*(.7+.3*sin(t*5.));gl_FragColor=vec4(min(c,vec3(1.)),1.);}' });
    // thin threads of light; the picture behind them steps back a little so that they also read on a bright sky
    this.show = new ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, premultipliedAlpha: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendEquation: AddEquation, uniforms: { fire: { value: null } }, vertexShader: FULL, fragmentShader: 'varying vec2 v;uniform sampler2D fire;void main(){vec3 f=texture2D(fire,v).rgb;float m=max(f.r,max(f.g,f.b));gl_FragColor=vec4(f/(1.+.18*m),.8*min(1.,m*1.3));}' });
    for (const [m, order] of [[this.paper, -100], [this.show, 9]] as const) { const q = new Mesh(new PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = order; this.scene.add(q); }
    const sun = new DirectionalLight('#fff2dc', 2.2); sun.position.set(-300, 500, 700); this.scene.add(sun, new HemisphereLight('#ffe9d8', '#6a5bb0', 1.6), this.flash);
    this.ropeU = ropeMaterial(); this.rope = new Mesh(new SphereGeometry(1, 4, 4), this.ropeU); this.rope.visible = false; this.rope.renderOrder = LAYER.rope; this.scene.add(this.rope);
    for (let i = 1; i < FUSE_MOVES; i++) { const b = new Mesh(beadGeometry, beadMaterial); b.visible = false; b.renderOrder = LAYER.rope; this.beads.push(b); this.scene.add(b); }
    const world = (x: number, y: number): [number, number] => [x - this.vw / 2, this.vh / 2 - y];
    this.fx = new Fireworks(this.scene, this.back, this.time); this.fx.calm = save.settings.calm; this.fx.toWorld = world;
    this.fx.onLight = (x, y, c, p) => { const [wx, wy] = world(x, y); this.flash.position.set(wx, wy, 260); this.flash.color.copy(c); this.flash.intensity = Math.max(this.flash.intensity, 2.4 * p); this.boom.copy(c).multiplyScalar(0.6 * p); };
    this.board = new Board(this.scene, this.time, this.fx, () => this.area(), () => this.skySpot(), world, kit);
    const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 8; this.quality = memory <= 2 ? 1 : memory <= 4 ? 2 : 3;
    try { const q = parseInt(localStorage.getItem(QKEY) ?? '', 10); if (q >= 0 && q < 4) this.quality = q; } catch { /* private mode */ }
    this.pipeline(); this.resized();
    canvas.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; const b = canvas.getBoundingClientRect(); this.onTap(e.clientX - b.left, e.clientY - b.top); });
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => location.reload()); // the board is saved after every move
    let last = performance.now(); const loop = (n: number) => { requestAnimationFrame(loop); const raw = (n - last) / 1000; last = n; this.frame(Math.min(raw, 0.1), raw); }; requestAnimationFrame(loop);
  }
  private pipeline(): void {
    const q = QUALITY[this.quality]; this.comp?.passes.forEach((p) => p.dispose()); this.comp?.dispose(); this.comp = new EffectComposer(this.r, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: q.aa }));
    this.comp.addPass(new RenderPass(this.scene, this.cam)); this.bloom = new UnrealBloomPass(new Vector2(4, 4), 0.55, 0.42, 1.0); this.bloom.enabled = q.bloom; this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass());
  }
  setQuality(q: number, auto = false): void { this.quality = q; this.autoQuality = auto; this.pipeline(); this.resized(); }

  resized(): void { this.fit(Math.max(2, this.parent.clientWidth), Math.max(2, this.parent.clientHeight)); }
  private fit(w: number, h: number): void {
    const css = getComputedStyle(document.documentElement), { cam } = this, pr = Math.min(window.devicePixelRatio || 1, QUALITY[this.quality].pr);
    this.vw = w; this.vh = h; this.safeTop = parseFloat(css.getPropertyValue('--sat')) || 0; this.safeBottom = parseFloat(css.getPropertyValue('--sab')) || 0;
    this.r.setPixelRatio(pr); this.r.setSize(w, h); this.comp.setPixelRatio(pr); this.comp.setSize(w, h); this.bloom.setSize(w * pr * 0.5, h * pr * 0.5);
    // one world unit is one CSS px on the board's plane
    const D = h * 1.55; cam.fov = (2 * Math.atan(h / 2 / D) * 180) / Math.PI; cam.aspect = w / h; cam.near = D * 0.2; cam.far = D * 3; cam.position.set(0, 0, D); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.back.size(w * pr, h * pr, QUALITY[this.quality].aa); this.show.uniforms.fire.value = this.back.target.texture; this.paper.uniforms.asp.value = w / h; this.fx.px = pr; this.fx.size = [w * pr, h * pr]; this.fx.scale = D * pr;
    this.ropeKey = this.crateKey = ''; if (this.board.tubes.length) this.board.layout(false);
  }
  /** Space for the crate: below the HUD and the city sign, above the booster bar. Short screens have no sign. */
  area(): Area { const w = Math.min(this.vw - 8, 620), top = this.safeTop + HUD + (this.vh < SHORT ? 6 : SIGN), bottom = this.vh - BOOST - this.safeBottom; return { x: (this.vw - w) / 2, y: top, w, h: bottom - top }; }
  skySpot() { const top = this.vh * 0.16 + this.safeTop, bottom = this.vh * 0.34; return { x: this.vw * (0.2 + Math.random() * 0.6), y: top + Math.random() * (bottom - top) }; }
  /** True when the tour moves on to another stop. */
  changes(city: number): boolean { return cityAt(city).id !== cityAt(this.city).id; }
  setCity(index: number): void { this.city = index; }
  shake(power: number): void { if (!save.settings.calm) this.shakeV = 1.6 + power * 0.9; }
  setFuse(moves: number): void { this.fuse.on = moves > 0; this.fuse.value = moves / FUSE_MOVES; if (moves === FUSE_MOVES) this.fuse.shown = Math.max(this.fuse.shown, 0.02); }
  setAura(on: boolean): void { this.time.kill(this.aura); this.time.to(this.aura, { a: on ? 1 : 0 }, { ms: 500 }); }

  private drawRope(dt: number): void {
    const b = this.board, f = this.fuse, q = b.rope, k = `${q.x0}|${q.x1}|${q.y}`, on = b.tubes.length > 0;
    f.shown += (f.value * (f.on ? 1 : 0) - f.shown) * (1 - Math.exp(-10 * dt)); this.rope.visible = on; this.beads.forEach((m) => { m.visible = on; }); if (!on) return;
    const at = (t: number) => new Vector3(q.x0 + (q.x1 - q.x0) * t - this.vw / 2, this.vh / 2 - q.y - Math.sin(t * Math.PI) * 3, 4);
    if (k !== this.ropeKey) { this.ropeKey = k; this.rope.geometry.dispose(); this.rope.geometry = new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => at(i / 11))), 60, 3.2, 8); this.beads.forEach((m, i) => { m.position.copy(at((i + 1) / FUSE_MOVES)); m.scale.setScalar(26); }); }
    // the city sign is HTML and stands on the crate
    if (k !== this.crateKey) { this.crateKey = k; this.parent.parentElement?.style.setProperty('--crate', `${q.y - 9}px`); }
    const lit = f.shown > 0.015; this.ropeU.uniforms.shown.value = lit ? f.shown : 0; this.ropeU.uniforms.lit.value = lit ? 1 : 0; if (!lit) return;
    const tip = at(f.shown); if (Math.random() < dt * 55) this.fx.sparks(tip.x + this.vw / 2, this.vh / 2 - tip.y, Math.random() < 0.6 ? 0xffb347 : 0xfff2c0, 2, 130, 0.13);
  }
  private frame(dt: number, raw: number): void {
    if (document.hidden) return;
    this.now += dt; const steps = dt > 0.05 ? 2 : 1; for (let i = 0; i < steps; i++) { this.time.step((dt * 1000) / steps); this.fx.update(dt / steps); }
    if (this.ambient !== 'off' && this.now > this.nextAmbient) { const f = this.ambient === 'finale', p = this.skySpot(); this.nextAmbient = this.now + (f ? 0.42 : 1.5) + Math.random() * (f ? 0.3 : 1.4); this.fx.burst(p.x, p.y, Math.floor(Math.random() * 9), f ? 0.55 : 0.6 + Math.random() * 0.3); }
    const u = this.paper.uniforms, fade = Math.exp(-4.2 * dt), want = this.board.tubes.length ? 1 : 0; this.flash.intensity *= fade; this.boom.multiplyScalar(fade); this.blur += (want - this.blur) * (1 - Math.exp(-9 * dt)); u.k.value = this.blur; u.aura.value = this.aura.a; u.t.value = this.now;
    this.board.sync(dt); this.drawRope(dt);
    this.shakeV *= Math.exp(-9 * dt); const s = this.shakeV; this.cam.position.x = Math.sin(this.now * 71) * s; this.cam.position.y = Math.sin(this.now * 83 + 1) * s; this.cam.updateMatrixWorld();
    this.back.render(this.r, this.cam); this.comp.render(dt);
    this.adapt(raw);
  }
  /** Lowers the picture quality step by step on phones that cannot hold about 45 frames a second. */
  private adapt(raw: number): void {
    if (!this.autoQuality || raw > 0.5) return;
    if (++this.frames < 40) { this.slow = 0.0167; return; }
    this.slow += (raw - this.slow) * 0.03;
    if (this.frames < 130 || this.slow < 0.0235) return;
    this.before ??= { q: this.quality, slow: this.slow };
    if (this.quality > 0) this.quality--;
    // A lighter picture changed nothing: the phone itself caps the frame rate (battery saver), so bring the good picture back.
    else { this.autoQuality = false; if (this.slow > this.before.slow * 0.88) this.quality = this.before.q; }
    this.frames = 0; this.pipeline(); this.resized();
    try { localStorage.setItem(QKEY, String(this.quality)); } catch { /* private mode */ }
  }
}

export async function createGame(parent: HTMLElement, city: number): Promise<Stage> {
  const stage = new Stage(parent, await loadKit(), city); let timer = 0;
  // A hidden window has no size: keep the last good picture until it is shown again.
  window.addEventListener('resize', () => { clearTimeout(timer); timer = window.setTimeout(() => { if (window.innerWidth > 1 && window.innerHeight > 1) stage.resized(); }, 60); });
  return stage;
}
