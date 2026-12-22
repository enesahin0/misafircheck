/** The 3D stage: launch rack in front, mirrored water and a lit city behind, one off-axis camera for both. */
import { Color, DirectionalLight, HalfFloatType, HemisphereLight, Mesh, MeshBasicMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, PointLight, Scene, ShaderMaterial, SphereGeometry, BackSide, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FUSE_MOVES } from '../core/rules';
import { Backdrop } from '../gfx/backdrop';
import { Clock } from '../gfx/clock';
import { CitySign, SIGN } from '../looks/sign';
import { buildLook, lookIdOf } from '../looks';
import type { Look } from '../looks/look';
import { NOISE } from '../gfx/glsl';
import { knobGeometry, brass, ropeMaterial } from '../gfx/props';
import { t, type Key } from '../services/i18n';
import { save } from '../services/save';
import { cityAt } from './city';
import { Board, type Area } from './board';
import { Fireworks } from './fireworks';

export const HORIZON = 0.4;
/** Quality steps: the game lowers them by itself on phones that cannot keep up. */
const QUALITY = [{ pr: 1, bloom: false, aa: 0, shadow: false }, { pr: 1.2, bloom: true, aa: 0, shadow: false }, { pr: 1.6, bloom: true, aa: 4, shadow: true }, { pr: 2, bloom: true, aa: 4, shadow: true }];
const QKEY = 'sortacular-quality';

export class Stage {
  time = new Clock();
  board: Board; fx: Fireworks;
  vw = 390; vh = 844;
  onTap: (x: number, y: number) => void = () => {};
  /** ambient fireworks on menus and during the finale */
  ambient: 'off' | 'slow' | 'finale' = 'off';
  quality = 3; autoQuality = true;
  readonly r: WebGLRenderer;
  private scene = new Scene(); private cam = new PerspectiveCamera(); private back = new Backdrop();
  private comp!: EffectComposer; private bloom!: UnrealBloomPass;
  private key = new DirectionalLight(); private rim = new DirectionalLight(); private hemi = new HemisphereLight();
  readonly sign = new CitySign(); private signY = { y: 0, px: 0 };
  look: Look; private quad!: Mesh; private flash = new PointLight('#fff', 0, 0, 0); private fuseLight = new PointLight('#ff9a3c', 0, 260, 1.2);
  private water!: ShaderMaterial; private rope: Mesh; private ropeU: ShaderMaterial; private beads: Mesh[] = [];
  private fuse = { on: false, value: 0, shown: 0 }; private ropeKey = '';
  private aura = { a: 0 }; private shakeV = 0; private now = 0; private nextAmbient = 0; private slow = 0; private frames = 0; private before: { q: number; slow: number } | null = null; private safeTop = 0; private camZ = 1; private eye = 60; private city: [number, number];

  constructor(parent: HTMLElement, city = 0) {
    this.city = [city, 0]; this.look = buildLook(lookIdOf(city));
    const canvas = document.createElement('canvas'); parent.append(canvas);
    const r = this.r = new WebGLRenderer({ canvas, powerPreference: 'high-performance', antialias: false, alpha: false }); r.toneMapping = NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
    this.water = this.groundOf(this.look);
    const quad = this.quad = new Mesh(new PlaneGeometry(2, 2), this.water); quad.frustumCulled = false; quad.renderOrder = -100; this.scene.add(quad, this.sign.mesh);
    this.key.castShadow = true; this.key.shadow.mapSize.set(1024, 1024); this.key.shadow.radius = 4; this.key.shadow.bias = -0.0008; this.key.shadow.normalBias = 1.2;
    const rim = this.rim; rim.position.set(300, 260, -400); this.scene.add(this.key, this.key.target, rim, this.hemi, this.flash, this.fuseLight);
    this.scene.environment = this.studio();
    this.ropeU = ropeMaterial(); this.rope = new Mesh(new SphereGeometry(1, 4, 4), this.ropeU); this.rope.visible = false; this.scene.add(this.rope);
    for (let i = 1; i < FUSE_MOVES; i++) { const b = new Mesh(knobGeometry, brass); b.visible = false; this.beads.push(b); this.scene.add(b); }
    const world = (x: number, y: number): [number, number] => [x - this.vw / 2, this.vh * HORIZON - y];
    this.fx = new Fireworks(this.scene, this.back, this.time); this.fx.calm = save.settings.calm; this.fx.toWorld = world; this.fx.toUv = (x, y) => [x / this.vw, 1 - y / this.vh];
    this.fx.onLight = (x, y, c, p) => { const [wx, wy] = world(x, y); this.flash.position.set(wx, wy, 260); this.flash.color.copy(c); this.flash.intensity = Math.max(this.flash.intensity, 3.4 * p * this.look.light.flash); this.board.boom.copy(c).multiplyScalar(0.8 * p); };
    this.board = new Board(this.scene, this.time, this.fx, () => this.area(), () => this.skySpot(), world, () => ({ w: this.vw, h: this.vh }), this.look); this.applyLook();
    const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 8; this.quality = memory <= 2 ? 1 : memory <= 4 ? 2 : 3;
    try { const q = parseInt(localStorage.getItem(QKEY) ?? '', 10); if (q >= 0 && q < 4) this.quality = q; } catch { /* private mode */ }
    this.pipeline(); this.resized();
    canvas.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; const b = canvas.getBoundingClientRect(); this.onTap(e.clientX - b.left, e.clientY - b.top); });
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => location.reload()); // the board is saved after every move
    let last = performance.now(); const loop = (n: number) => { requestAnimationFrame(loop); const raw = (n - last) / 1000; last = n; this.frame(Math.min(raw, 0.1), raw); }; requestAnimationFrame(loop);
  }
  /** A small room with glowing panels, only used for reflections on brass, glass and shells. */
  private studio() {
    const s = new Scene(), pm = new PMREMGenerator(this.r); s.add(new Mesh(new SphereGeometry(20, 24, 12), new ShaderMaterial({ side: BackSide, vertexShader: 'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;void main(){vec3 c=mix(vec3(.55,.30,.42),vec3(.10,.12,.34),smoothstep(0.,.7,y));c=mix(c,vec3(.10,.06,.08),smoothstep(0.,.5,-y));gl_FragColor=vec4(c,1.);}' })));
    for (const [x, y, z, w, h, c, p] of [[-7, 8, 6, 6, 5, '#ffe6c4', 8], [8, 3, 6, 2.2, 9, '#ffc58a', 4], [0, -6, 8, 12, 1.6, '#ffb060', 3], [6, 8, -6, 6, 4, '#8aa8ff', 5]] as const) { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(p), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    return pm.fromScene(s, 0.03).texture;
  }
  private groundOf(look: Look): ShaderMaterial {
    return new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { bg: { value: null }, wl: { value: 0.58 }, t: { value: 0 }, asp: { value: 0.5 }, aura: { value: 0 }, boom: { value: new Color(0) }, ...look.uniforms }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${NOISE}varying vec2 v;uniform sampler2D bg;uniform float wl,t,asp,aura;uniform vec3 boom;\n${look.ground}` });
  }
  private applyLook(): void {
    const { key, hemi, rim, env } = this.look.light; this.key.color.set(key[0]); this.key.intensity = key[1]; this.hemi.color.set(hemi[0]); this.hemi.groundColor.set(hemi[1]); this.hemi.intensity = hemi[2]; this.rim.color.set(rim[0]); this.rim.intensity = rim[1]; this.scene.environmentIntensity = env;
    this.beads.forEach((b) => { b.material = this.look.bead; }); const root = document.documentElement; root.dataset.look = this.look.id; root.classList.toggle('skin', !!this.look.skin); this.look.enter?.(this.scene);
  }
  /** True when this stop looks different from the current one, so the change needs a cover. */
  changes(city: number): boolean { return lookIdOf(city) !== this.look.id; }
  /** Builds the look of another stop and gives the old one's graphics memory back. */
  private swap(city: number): void {
    const old = this.look, state = this.board.tubes.length > 0; this.look = buildLook(lookIdOf(city));
    this.water.dispose(); this.water = this.quad.material = this.groundOf(this.look); this.applyLook(); this.board.setLook(this.look); this.back.undress(); this.back.reset();
    for (const g of [...old.shells.colors, old.shells.hidden, old.shells.mat, old.shells.hot, old.bead, ...this.board.used]) g.dispose(); this.board.used.clear();
    this.pipeline(); this.fit(this.vw, this.vh); if (!state) this.back.snap();
  }
  private pipeline(): void {
    const q = QUALITY[this.quality]; this.comp?.passes.forEach((p) => p.dispose()); this.comp?.dispose(); this.comp = new EffectComposer(this.r, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: q.aa }));
    this.comp.addPass(new RenderPass(this.scene, this.cam)); this.bloom = new UnrealBloomPass(new Vector2(4, 4), this.look.light.bloom, 0.42, 1.0); this.bloom.enabled = q.bloom; this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass()); this.key.castShadow = q.shadow;
  }
  setQuality(q: number, auto = false): void { this.quality = q; this.autoQuality = auto; this.pipeline(); this.resized(); }

  resized(): void { this.fit(Math.max(2, window.innerWidth), Math.max(2, window.innerHeight)); }
  private fit(w: number, h: number): void {
    this.vw = w; this.vh = h; this.safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0;
    const { vw, vh, cam } = this, pr = Math.min(window.devicePixelRatio || 1, QUALITY[this.quality].pr); this.r.setPixelRatio(pr); this.r.setSize(vw, vh); this.comp.setPixelRatio(pr); this.comp.setSize(vw, vh); this.bloom.setSize(vw * pr * 0.5, vh * pr * 0.5);
    // Eye level sits on the horizon line; the picture is a window cut out of a taller one, so the rack stays upright.
    const hor = vh * HORIZON, full = 2 * Math.max(hor, vh - hor), D = (this.camZ = vh * 1.55); this.eye = 0.075 * vh; cam.fov = (2 * Math.atan(full / 2 / D) * 180) / Math.PI; cam.aspect = vw / full; cam.near = D * 0.2; cam.far = D * 6; cam.position.set(0, 0, D); cam.setViewOffset(vw, full, 0, full / 2 - hor, vw, vh); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.back.size(vw * pr, vh * pr, vw / vh, 1 - HORIZON, QUALITY[this.quality].aa); this.water.uniforms.bg.value = this.back.target.texture; this.water.uniforms.asp.value = vw / vh; this.fx.px = pr; this.fx.size = [vw * pr, vh * pr]; this.fx.scale = D * pr;
    const L = this.key, a = this.area(), cy = hor - (a.y + a.h / 2), span = Math.max(a.w, a.h) * 0.62; L.target.position.set(0, cy, 0); L.position.set(-vw * 0.55, cy + vh * 0.75, vh * 0.85); Object.assign(L.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 10, far: vh * 2.6 }); L.shadow.camera.updateProjectionMatrix();
    this.setCity(...this.city); this.ropeKey = '';
    if (this.board.tubes.length) this.board.layout(false);
  }
  /** Space for the tubes: below the skyline, above the booster bar. */
  area(): Area { const w = Math.min(this.vw - 14, 620), top = this.vh * HORIZON - this.vh * 0.035, bottom = this.vh - 104; return { x: (this.vw - w) / 2, y: top, w, h: bottom - top }; }
  skySpot() { const top = 138 + this.safeTop, bottom = Math.max(top + 24, this.vh * HORIZON * 0.58); return { x: this.vw * (0.2 + Math.random() * 0.6), y: top + Math.random() * (bottom - top) }; }
  /** Writes the city's name on the sign again, for example in another language. */
  nameSign(): void { const c = cityAt(this.city[0]); this.sign.set(c.id, t(`city_${c.id}` as Key)); }
  /** The sign stands on the horizon of the home screen and right above the board during a level. */
  private placeSign(dt: number): void {
    const on = this.board.tubes.length > 0, q = this.signY, hud = this.safeTop + (on ? 106 : this.vh * 0.245), foot = on ? this.board.rope.y - 5 : this.vh * 0.418, room = Math.max(40, foot - hud), px = Math.min((this.vw * 0.82) / SIGN.inner, 380 / SIGN.inner, (room * 0.86) / (SIGN.foot - SIGN.top)), y = this.vh * HORIZON - foot;
    const k = q.px ? 1 - Math.exp(-7 * dt) : 1; q.y += (y - q.y) * k; q.px += (px - q.px) * k; this.sign.place(0, q.y, q.px); this.sign.update(dt, this.now, this.back.u.lit.value, this.board.boom);
  }
  setCity(index: number, lit: number): void {
    this.city = [index, lit]; if (this.changes(index)) { this.swap(index); return; } this.nameSign();
    const below = this.back.setCity(index, lit, this.vw, this.vh, this.camZ, this.eye); this.back.undress(); this.look.dress?.(this.back, { index, lit, vw: this.vw, vh: this.vh, camZ: this.camZ, eye: this.eye }); this.water.uniforms.wl.value = 1 - (this.vh * HORIZON + below) / this.vh; }
  shake(power: number): void { if (!save.settings.calm) this.shakeV = 1.6 + power * 0.9; }
  setFuse(moves: number): void { this.fuse.on = moves > 0; this.fuse.value = moves / FUSE_MOVES; if (moves === FUSE_MOVES) this.fuse.shown = Math.max(this.fuse.shown, 0.02); }
  setAura(on: boolean): void { this.time.kill(this.aura); this.time.to(this.aura, { a: on ? 1 : 0 }, { ms: 500 }); }

  private drawRope(dt: number): void {
    const b = this.board, f = this.fuse, q = b.rope, k = `${q.x0}|${q.x1}|${q.y}`, on = b.tubes.length > 0;
    f.shown += (f.value * (f.on ? 1 : 0) - f.shown) * (1 - Math.exp(-10 * dt)); this.rope.visible = on; this.beads.forEach((m) => { m.visible = on; }); if (!on) { this.fuseLight.intensity = 0; return; }
    const at = (t: number) => { const x = q.x0 + (q.x1 - q.x0) * t; return new Vector3(x - this.vw / 2, this.vh * HORIZON - q.y - Math.sin(t * Math.PI) * 11, -18); };
    if (k !== this.ropeKey) { this.ropeKey = k; this.rope.geometry.dispose(); this.rope.geometry = new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => at(i / 11))), 60, 3.1, 8); this.beads.forEach((m, i) => { m.position.copy(at((i + 1) / FUSE_MOVES)); m.scale.setScalar(26); }); }
    const lit = f.shown > 0.015; this.ropeU.uniforms.shown.value = lit ? f.shown : 0; this.ropeU.uniforms.lit.value = lit ? 1 : 0; this.fuseLight.intensity = 0; if (!lit) return;
    const tip = at(f.shown); this.fuseLight.position.set(tip.x, tip.y, 40); this.fuseLight.intensity = 260 * (0.8 + Math.random() * 0.4); const sx = tip.x + this.vw / 2, sy = this.vh * HORIZON - tip.y;
    if (Math.random() < dt * 55) this.fx.sparks(sx, sy, Math.random() < 0.6 ? 0xffb347 : 0xfff2c0, 2, 130, 0.13);
  }
  private frame(dt: number, raw: number): void {
    if (document.hidden) return;
    this.now += dt; const steps = dt > 0.05 ? 2 : 1; for (let i = 0; i < steps; i++) { this.time.step((dt * 1000) / steps); this.fx.update(dt / steps); }
    if (this.ambient !== 'off' && this.now > this.nextAmbient) { const f = this.ambient === 'finale', p = this.skySpot(); this.nextAmbient = this.now + (f ? 0.42 : 1.5) + Math.random() * (f ? 0.3 : 1.4); this.fx.burst(p.x, p.y, Math.floor(Math.random() * 9), f ? 0.55 : 0.6 + Math.random() * 0.3); }
    this.flash.intensity *= Math.exp(-4.2 * dt); this.board.boom.multiplyScalar(Math.exp(-4.2 * dt)); this.board.party = this.aura.a; this.water.uniforms.aura.value = this.aura.a; this.water.uniforms.t.value = this.now; (this.water.uniforms.boom.value as Color).copy(this.board.boom);
    this.board.sync(dt); this.drawRope(dt); this.placeSign(dt);
    this.shakeV *= Math.exp(-9 * dt); const s = this.shakeV; this.cam.position.x = Math.sin(this.now * 71) * s; this.cam.position.y = Math.sin(this.now * 83 + 1) * s; this.cam.updateMatrixWorld();
    this.back.render(this.r, this.cam, dt, this.now); this.comp.render(dt);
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
  const stage = new Stage(parent, city); let timer = 0;
  // A hidden window has no size: keep the last good picture until it is shown again.
  window.addEventListener('resize', () => { clearTimeout(timer); timer = window.setTimeout(() => { if (window.innerWidth > 1 && window.innerHeight > 1) stage.resized(); }, 60); });
  return stage;
}
