// The living dough: one height field that is a sheet, a ball you can press and pull, or anything in between.
import { Roller } from './roller.ts';
import * as THREE from 'three';
import { type Sheet, mixed } from './rules.ts';
import { type Heap, type Spread, N, SPAN, pieceAt, round, sample } from './free.ts';
const ELEV = (65 * Math.PI) / 180, SIN = Math.sin(ELEV), COS = Math.cos(ELEV), FLOOR = -0.12, STEP = SPAN / (N - 1);
export const TILT = SIN;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a: number, b: number, t: number) => a + (b - a) * t, smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };
const NOISE = `float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.5+vn(p*2.03)*.26+vn(p*4.1)*.14+vn(p*8.2)*.07;}`;
const at = (i: number) => (i / (N - 1) - 0.5) * SPAN;
/** soft lumps, sampled with wrap-around */
const Q = 128, LUMP = (() => { let s = 7; const r = () => (s = (s * 48271) % 2147483647) / 2147483647, o = new Float32Array(Q * Q); for (const [m, a] of [[6, 1], [13, 0.45], [29, 0.16]] as const) { const v = Array.from({ length: m * m }, r); for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) { const fx = (x / Q) * m, fy = (y / Q) * m, i = fx | 0, j = fy | 0, u = smooth(fx - i), w = smooth(fy - j), g = (p: number, k: number) => v[(k % m) * m + (p % m)]!; o[y * Q + x]! += a * (lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), w) - 0.5); } } return o; })();
const lump = (x: number, y: number) => { x = ((x * 14 + 640) % Q + Q) % Q; y = ((y * 14 + 640) % Q + Q) % Q; const i = x | 0, j = y | 0, u = x - i, w = y - j, a = LUMP[j * Q + i]!, b = LUMP[j * Q + ((i + 1) % Q)]!, c = LUMP[((j + 1) % Q) * Q + i]!, d = LUMP[((j + 1) % Q) * Q + ((i + 1) % Q)]!; return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w; };

/** distance to the edge of a sheet, positive inside; cells are unit squares around the middle */
function edge(s: Sheet) {
  const D = new Float32Array(N * N), on = (x: number, y: number) => x >= 0 && y >= 0 && x < s.w && y < s.h && !!s.c[y * s.w + x];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = at(i) + s.w / 2, v = at(j) + s.h / 2, X = Math.floor(u), Y = Math.floor(v), inside = on(X, Y); let m = 1.6;
    for (let y = Y - 2; y <= Y + 2; y++) for (let x = X - 2; x <= X + 2; x++) if (on(x, y) !== inside) { const dx = Math.max(x - u, 0, u - x - 1), dy = Math.max(y - v, 0, v - y - 1), d = Math.hypot(dx, dy); if (d < m) m = d; }
    if (!inside && m >= 1.6) { m = 99; for (let q = 0; q < s.c.length; q++) if (s.c[q]) { const x = q % s.w, y = (q / s.w) | 0; m = Math.min(m, Math.hypot(Math.max(x - u, 0, u - x - 1), Math.max(y - v, 0, v - y - 1))); } }
    D[j * N + i] = inside ? m : -m;
  }
  // round the corners off
  const t = new Float32Array(N * N); for (let pass = 0; pass < 2; pass++) { const r = 2; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = 0; for (let k = -r; k <= r; k++) v += D[j * N + clamp(i + k, 0, N - 1)]!; t[j * N + i] = v / 5; } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = 0; for (let k = -r; k <= r; k++) v += t[clamp(j + k, 0, N - 1) * N + i]!; D[j * N + i] = v / 5; } }
  return D;
}
/** round shoulder with a soft foot, so the outline does not show the grid */
const dome = (d: number, w: number, H: number) => { if (d <= 0) return Math.max(FLOOR, d * 0.8); const e = (d * d) / (d + 0.055), u = Math.min(1, e / w); return H * Math.sqrt(1 - (1 - u) * (1 - u)) + d * 0.05; };
const FLAT = 0.34;

/** edge, middle, light, specks of strawberry, lemon and pistachio dough, as in art/bake.py */ const DYES: Record<number, string[]> = { 8: ['#cf6482', '#f48fa9', '#fbb0c2', '#c22a55'], 9: ['#dfae14', '#ffe22e', '#fff07a', '#fffbe0'], 10: ['#78a048', '#a8d077', '#c3e29b', '#5c8a30'] };
export class Dough {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.OrthographicCamera(); g: THREE.PlaneGeometry; m: THREE.Mesh; h = new Float32Array(N * N); d = new Float32Array(N * N); v = new Float32Array(N * N); base = new Float32Array(N * N);
  /** distance to the outline at every point, and the shoulder of each row: the points near the outline are moved onto it, so the edge is a clean line */
  D = new Float32Array(N * N).fill(-9); rw = new Float32Array(N).fill(1); rh = new Float32Array(N).fill(1);
  /** how far the dough at each point has been carried: its flecks go with it */ mv = new Float32Array(N * N * 2);
  w = 1; hh = 1; unit = 60; cx = 0; cy = 0;
  mode: 'sheet' | 'gather' | 'ball' | 'roll' | 'spread' | 'heap' | 'none' = 'none'; sheet: Sheet | null = null; from: Float32Array | null = null; to: Float32Array | null = null; next: Sheet | null = null; t = 0; R = 1;
  /** 0 = craggy scraps, 1 = silky */ silk = 1; soft = 0; roller = new Roller(N, at); get row() { return this.roller.row; } grab: { x: number; y: number } | null = null; pull = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }; spot = { x: 0, y: 0 }; c = { x: 0, y: 0, vx: 0, vy: 0 }; press = 0; pressV = 0; fold = { x: 0, y: 0 }; quiver = 0; awake = 1; rise = 0;
  tint: THREE.DataTexture; tdata = new Uint8Array(64 * 4); U: Record<string, { value: unknown }>; chips: THREE.InstancedMesh; dust: Dust; raw = 0;
  /** two doughs: which squares are cocoa, how much they have blended (0..1), and how fine the swirl is (0 = two halves, 1 = thin marbling) */
  /** yellow and blue: how far the two have become one green (0..1), and whether they are being kneaded together right now */
  melt = 0; meltTo = 0; mixing = false;
  tones: THREE.DataTexture; tone = new Uint8Array(64 * 4); blend = 0; blendTo = 0; swirl = 1; swirlTo = 1; spread = 1; ballSpread = 1;
  constructor(canvas: HTMLCanvasElement) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })); r.setClearColor(0, 0); /* a phone may take the picture memory away while the game is in the background: draw again when it is back */ canvas.addEventListener('webglcontextrestored', () => { this.awake = 1; r.shadowMap.needsUpdate = true; }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
    const sun = new THREE.DirectionalLight('#ffe4b8', 2.75); sun.position.set(-9, 13, -7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 4, far: 34 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.radius = 4; this.scene.add(sun, new THREE.HemisphereLight('#fff0d8', '#a8683a', 1.2));
    const front = new THREE.DirectionalLight('#ffe6d2', 0.45); front.position.set(6, 8, 9); this.scene.add(front);
    this.tint = new THREE.DataTexture(this.tdata, 8, 8); this.tint.needsUpdate = true; this.tones = new THREE.DataTexture(this.tone, 8, 8); this.tones.magFilter = this.tones.minFilter = THREE.LinearFilter; this.tones.needsUpdate = true; this.U = { /** 1 = the darker, honey coloured dough of the stall */ honey: { value: 0 }, /** the coloured doughs of the stall */ dyed: { value: 0 }, dyA: { value: new THREE.Color() }, dyB: { value: new THREE.Color() }, dyC: { value: new THREE.Color() }, dyS: { value: new THREE.Color() }, pal: { value: 0 }, melt: { value: 0 }, tones: { value: this.tones }, blend: { value: 0 }, swirl: { value: 1 }, spread: { value: 1 }, share: { value: 0.5 }, cells: { value: this.tint }, dim: { value: new THREE.Vector2(1, 1) }, silk: { value: 1 }, line: { value: 1 }, off: { value: new THREE.Vector2() }, bake: { value: 0 } };
    const g = (this.g = new THREE.PlaneGeometry(SPAN, SPAN, N - 1, N - 1)); g.rotateX(-Math.PI / 2); g.setAttribute('mv', new THREE.BufferAttribute(this.mv, 2)); const mat = new THREE.MeshStandardMaterial({ roughness: 0.78 });
    mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.U); s.vertexShader = 'varying vec3 vP;attribute vec2 mv;varying vec2 vM;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vM=mv;');
      s.fragmentShader = NOISE + 'varying vec3 vP;varying vec2 vM;uniform sampler2D cells;uniform vec2 dim,off;uniform sampler2D tones;uniform vec3 dyA,dyB,dyC,dyS;uniform float dyed,honey,pal,melt,silk,line,bake,blend,swirl,spread,share;\n' + s.fragmentShader.replace('#include <color_fragment>', `if(vP.y<-.0006)discard;vec3 q=vec3(vP.x-off.x-vM.x,vP.y*.6,vP.z-off.y-vM.y);float n=fbm(q*2.6),e=smoothstep(-.02,.20,vP.y);
vec3 c=mix(vec3(.78,.46,.17),mix(vec3(.86,.60,.33),vec3(.92,.70,.44),smoothstep(.35,.62,n)),e);float fl=smoothstep(.50,.80,fbm(q*5.1+7.)+.10*(1.-silk));c=mix(c,vec3(.96,.86,.73),fl*.60*(1.-.45*honey)*e);c*=mix(vec3(1.),vec3(.95,.80,.58),honey);
vec2 tk=clamp((vP.xz-vM)*spread+dim*.5+(vec2(fbm(q*2.3+3.),fbm(q*2.3+19.))-.48)*.34,vec2(.5),dim-.5);float co=smoothstep(.44,.56,texture2D(tones,tk/8.).r);
if(blend>.001){vec2 b=vP.xz-off;float tw=swirl*3.4*exp(-dot(b,b)*.30),cs=cos(tw+.6),sn=sin(tw+.6);b=mat2(cs,-sn,sn,cs)*b;vec2 w2=vec2(vn(vec3(b*.85,2.)),vn(vec3(b*.85+7.,5.)))-.5;b+=w2*(.35+2.1*swirl);float st=sin(b.x*mix(1.1,6.6,swirl)+vn(vec3(b*2.2,9.))*2.2*swirl);co=mix(co,smoothstep(-.13,.13,st-cos(3.1416*share)),blend);}
vec3 cc=mix(vec3(.075,.026,.010),mix(vec3(.155,.054,.021),vec3(.225,.082,.034),smoothstep(.35,.62,n)),e);cc=mix(cc,vec3(.62,.42,.30),fl*.20*e);c=mix(c,cc,co);
if(pal>.5){float g=smoothstep(.35,.62,n);vec3 y=mix(vec3(.78,.40,.015),mix(vec3(.90,.57,.018),vec3(.97,.69,.045),g),e),u=mix(vec3(.07,.13,.50),mix(vec3(.10,.23,.88),vec3(.17,.33,.97),g),e),v=mix(vec3(.08,.30,.03),mix(vec3(.25,.68,.06),vec3(.36,.80,.12),g),e);
y=mix(y,vec3(.86,.24,.012),smoothstep(.70,.86,vn(q*21.))*.5);u=mix(u,vec3(.05,.07,.36),smoothstep(.70,.86,vn(q*14.))*.45);v=mix(v,vec3(.93,.84,.22),smoothstep(.70,.86,vn(q*17.))*.45);c=mix(mix(y,u,co),v,melt);c=mix(c,vec3(.96,.90,.80),fl*.22*e);}
if(dyed>.5){c=mix(dyA,mix(dyB,dyC,smoothstep(.35,.62,n)),e);c=mix(c,dyS,smoothstep(.70,.84,vn(q*17.))*.62);c=mix(c,vec3(.96,.90,.82),fl*.20*e);}
c*=.955+.09*vn(q*42.);
vec2 k=vP.xz+dim*.5;vec4 z=texture2D(cells,(floor(k)+.5)/8.);vec2 f=abs(fract(k)-.5);float inset=smoothstep(.49,.40,max(f.x,f.y));if(k.x>0.&&k.y>0.&&k.x<dim.x&&k.y<dim.y){c=mix(c,z.rgb*z.rgb,z.a*(.35+.65*inset)*line);}
diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.075,.05);'); };
    this.m = new THREE.Mesh(g, mat); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; this.scene.add(this.m);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: '#7a3412', opacity: 0.42 })); sh.rotation.x = -Math.PI / 2; sh.position.y = -0.03; sh.receiveShadow = true; this.scene.add(sh);
    const cg = new THREE.LatheGeometry([[0, 0.17], [0.03, 0.15], [0.06, 0.09], [0.115, 0.03], [0.12, 0], [0.09, -0.03], [0, -0.04]].reverse().map(([x, y]) => new THREE.Vector2(x, y)), 20); this.chips = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ color: '#4a2212', roughness: 0.32 }), 36 * 3); this.chips.castShadow = true; this.chips.count = 0; this.chips.frustumCulled = false; this.scene.add(this.chips); this.dust = new Dust(this.scene, 420);
  }
  size(w: number, h: number) { this.w = w; this.hh = h; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.r.setSize(w, h, false); this.view(this.unit, this.cx, this.cy); }
  /** one square is `unit` px; the middle of the dough sits on the screen point (cx, cy) */
  view(unit: number, cx: number, cy: number) {
    this.unit = unit; this.cx = cx; this.cy = cy; const c = this.cam, W = this.w / unit, H = this.hh / unit, ox = (cx - this.w / 2) / unit, oy = (this.hh / 2 - cy) / unit; Object.assign(c, { left: -W / 2 - ox, right: W / 2 - ox, top: H / 2 - oy, bottom: -H / 2 - oy, near: 0.1, far: 80 }); c.position.set(0, SIN * 30, COS * 30); c.lookAt(0, 0, 0); c.updateProjectionMatrix(); this.dust.u.value = unit * this.r.getPixelRatio(); this.awake = 1;
  }
  toWorld(px: number, py: number, y = 0.2) { return { x: (px - this.cx) / this.unit, y: ((py - this.cy) / this.unit + y * COS) / SIN }; }
  toScreen(x: number, z: number, y = 0) { return [this.cx + x * this.unit, this.cy + (z * SIN - y * COS) * this.unit] as const; }
  radius(n: number) { return Math.cbrt(n * 0.31) * 1.02; }
  /** colours the squares; a square that was cut out keeps its old colour, so its neighbours do not change */
  paint(s: Sheet) { const same = this.sheet && this.sheet.w === s.w && this.sheet.h === s.h, dark = (v: number) => v === 3 || v === 6, plain = dark(s.c.find((v) => v) ?? 0) ? 255 : 0; this.U.pal!.value = s.c.some((v) => v > 4 && v < 8) ? 1 : 0; const dy = DYES[s.c.find((v) => v > 7) ?? 0]; this.U.dyed!.value = dy ? 1 : 0; dy?.forEach((h, i) => { (this.U[['dyA', 'dyB', 'dyC', 'dyS'][i]!]!.value as THREE.Color).set(h).multiplyScalar(1.06); }); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = x < s.w && y < s.h ? s.c[y * s.w + x]! : 0, i = (y * 8 + x) * 4; if (v) this.tone[i] = dark(v) ? 255 : 0; else if (!same) this.tone[i] = plain; } this.tones.needsUpdate = true; const a = s.c.filter(dark).length, b = s.c.filter((v) => v === 1 || v === 2 || v === 5).length; if (a && b) this.U.share!.value = a / (a + b); else if (!s.c.includes(4) && !s.c.includes(7)) this.U.share!.value = 0.5; }
  settle(s: Sheet) { this.mixing = false; this.melt = this.meltTo = s.c.includes(7) ? 1 : 0; this.blend = this.blendTo = s.c.includes(4) ? 1 : 0; this.swirl = this.swirlTo = 1; }
  setSheet(s: Sheet) { this.mode = 'sheet'; this.paint(s); this.settle(s); this.spread = 1; this.sheet = s; this.to = edge(s); this.t = 1; this.flat(s); this.U.dim!.value = new THREE.Vector2(s.w, s.h); this.U.line!.value = 1; this.silk = 1; this.rest(); this.putChips(); this.awake = 1; }
  /** the resting shape of a sheet, with lightly scored squares */
  flat(s: Sheet) { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, D = this.to![k]!; let o = dome(D, 0.30, FLAT); if (D > 0.05) { const x = at(i), y = at(j), u = x + s.w / 2, v = y + s.h / 2, fu = u - Math.round(u), fv = v - Math.round(v); o -= 0.048 * Math.max(Math.exp(-fu * fu * 420), Math.exp(-fv * fv * 420)) * Math.min(1, D * 5) - 0.02 * lump(x * 0.6, y * 0.6); } this.base[k] = o; } }
  /** dough without squares: one colour, or two halves with a line at `line` (`ax` 0 = the line runs from top to bottom); numbers as in rules.ts */
  skin(a: number, b = 0, ax = 0, line = 0) { this.sheet = null; const s = b ? { w: 8, h: 8, c: Array.from({ length: 64 }, (_, i) => ((ax ? i >> 3 : i & 7) < 4 ? a : b)) } : { w: 1, h: 1, c: [a] }; this.paint(s); this.settle(s); this.U.dim!.value = b ? new THREE.Vector2(ax ? 8 : 8 - 2 * line, ax ? 8 - 2 * line : 8) : new THREE.Vector2(1, 1); this.awake = 1; }
  /** the two halves begin to blend; `share` = how much of it is the dark one */
  mix(share: number, green: boolean) { this.U.share!.value = share; this.mixing = green; this.blend = 0; this.blendTo = 1; this.swirl = this.swirlTo = 0; this.melt = this.meltTo = 0; }
  setBall(n: number, silk = 1, s?: Sheet) { if (this.mode === 'heap') { this.mv.fill(0); this.g.attributes.mv!.needsUpdate = true; } this.mode = 'ball'; this.sheet = null; this.R = this.radius(n); if (s) { this.paint(s); this.settle(s); this.U.dim!.value = new THREE.Vector2(s.w, s.h); this.spread = this.ballSpread = (Math.max(s.w, s.h) * 0.46) / this.R; } this.silk = silk; this.U.line!.value = 0; this.chips.count = 0; this.rest(); this.awake = 1; }
  gather(s: Sheet, n: number) { this.gentle = false; this.paint(s); this.settle(s); if (!s.c.includes(4) && !s.c.includes(7)) { const two = mixed(s); this.mixing = two === 7; this.blendTo = two === 4 || two === 7 ? 1 : 0; this.swirl = this.swirlTo = this.blendTo ? 0 : 1; } this.ballSpread = 1; this.from = edge(s); this.R = this.radius(n); this.mode = 'gather'; this.t = 0; this.silk = 0; this.U.line!.value = 0; this.chips.count = 0; this.fold = { x: Math.random() * 9, y: Math.random() * 9 }; this.rest(); }
  startRoll(next: Sheet) { this.mode = 'roll'; this.next = next; this.swirlTo = 1; if (next.c.includes(7)) this.meltTo = 1; if (!next.c.includes(4) && !next.c.includes(7)) { this.paint(next); this.U.dim!.value = new THREE.Vector2(next.w, next.h); } this.to = edge(next); this.grab = null; }
  /** dough without squares (the trial with cutting by hand): `D` = distance to its outline, `open` = the lump being rolled out */
  open: Spread | null = null; mixT = 1;
  setFree(D: Float32Array, one: Sheet) { this.free = true; this.mode = 'sheet'; this.sheet = null; this.paint(one); this.settle(one); this.spread = 1; this.to = round(D); D = this.to; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, o = dome(D[k]!, 0.30, FLAT); this.base[k] = o + (o > 0.05 ? 0.045 * lump(at(i) * 0.6, at(j) * 0.6) : 0); } this.U.line!.value = 0; this.silk = 1; this.m.visible = true; this.awake = 1; }
  /** loose pieces on the table that are brought together by hand */
  heap: Heap | null = null; free = false;
  startHeap(o: Heap) { this.heap = o; this.mode = 'heap'; this.silk = 0.3; this.chips.count = 0; this.fold = { x: Math.random() * 9, y: Math.random() * 9 }; this.rest(); this.awake = 1; }
  startSpread(o: Spread) { this.open = o; this.mode = 'spread'; this.mixT = 0; this.grab = null; this.awake = 1; }
  /** the metal of a cutter presses a groove along its outline, which springs back */
  groove(at_: (x: number, y: number) => number, x: number, y: number, p: number) { for (let j = 0; j < N; j++) { const b = at(j) - y; if (Math.abs(b) > 2) continue; for (let i = 0; i < N; i++) { const a = at(i) - x; if (Math.abs(a) > 2) continue; const q = at_(a, b); if (Math.abs(q) < 0.3) this.v[j * N + i]! -= p * Math.exp(-((q / 0.09) ** 2)); } } this.awake = 1; }
  hide() { this.mode = 'none'; this.m.visible = false; this.chips.count = 0; this.awake = 2; }
  rest() { this.m.visible = true; Object.assign(this.pull, { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }); Object.assign(this.c, { x: 0, y: 0, vx: 0, vy: 0 }); this.grab = null; this.press = this.pressV = 0; }
  putChips() { const s = this.sheet!, M = new THREE.Matrix4(); let n = 0; s.c.forEach((v, i) => { if (v !== 2) return; const x = (i % s.w) - s.w / 2 + 0.5, z = ((i / s.w) | 0) - s.h / 2 + 0.5; for (let k = 0; k < 3; k++) { const a = k * 2.1 + i; M.makeRotationFromEuler(new THREE.Euler(Math.sin(i + k) * 0.25, 0, Math.cos(i * 3 + k) * 0.25)); M.setPosition(x + Math.cos(a) * 0.23, FLAT - 0.015, z + Math.sin(a) * 0.23); this.chips.setMatrixAt(n++, M); } }); this.chips.count = n; this.chips.instanceMatrix.needsUpdate = true; }
  /** colour some squares: [x, y, '#rrggbb', strength] */
  mark(cells: [number, number, string, number][]) { this.tdata.fill(0); for (const [x, y, c, a] of cells) { const i = (y * 8 + x) * 4, v = parseInt(c.slice(1), 16); this.tdata.set([v >> 16, (v >> 8) & 255, v & 255, a * 255], i); } this.tint.needsUpdate = true; this.awake = Math.max(this.awake, 0.1); }
  /** a push that runs through the dough as a wave */
  bump(x: number, y: number, p: number, r = 0.8) { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = ((at(i) - x) ** 2 + (at(j) - y) ** 2) / (r * r); if (q < 6) this.v[j * N + i]! -= p * Math.exp(-q) * (1 - q * 0.6); } this.awake = 1; }
  /** in the menu the ball is only squeezed: it stays where it is, sinks under the finger and springs back */
  gentle = false;
  down(x: number, y: number) { if (this.mode !== 'ball') return; const l = Math.hypot(x, y), k = l > this.R * 0.95 ? (this.R * 0.95) / l : 1; this.grab = { x: x * k, y: y * k }; this.spot = { ...this.grab }; this.pull.tx = this.pull.ty = 0; if (this.gentle) { this.pressV += 2; this.bump(this.grab.x, this.grab.y, 0.7, 0.8); this.awake = 1; return; } this.pressV += 3.2; this.bump(this.grab.x, this.grab.y, 1.6, 0.7); this.fold.x += 1.7 + Math.random(); this.fold.y += 1.1; this.awake = 1; }
  move(x: number, y: number) { if (!this.grab) return; if (this.gentle) { const l = Math.hypot(x, y), k = l > this.R * 0.6 ? (this.R * 0.6) / l : 1; this.pull.tx = (x * k - this.grab.x) * 0.1; this.pull.ty = (y * k - this.grab.y) * 0.1; this.spot.x += (x * k - this.spot.x) * 0.35; this.spot.y += (y * k - this.spot.y) * 0.35; this.awake = 1; return; } let dx = x - this.grab.x, dy = y - this.grab.y; const l = Math.hypot(dx, dy), m = this.R * 1.55, k = l > 0 ? (m * (1 - Math.exp(-l / m))) / l : 1; this.pull.tx = dx * k; this.pull.ty = dy * k; this.awake = 1; }
  up() { if (!this.grab) return; this.grab = null; this.pull.tx = this.pull.ty = 0; this.awake = 1; }
  /** the pin runs from z0 to z1; returns how much of the sheet is open (0..1) */
  finishRoll() { const n = this.next!; this.setSheet(n); this.bump(0, 0, 0.35, 2.4); }
  poof(px: number, py: number, n: number, p = 1) { const q = this.toWorld(px, py, 0); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = (0.5 + Math.random() * 2) * p; this.dust.add(q.x + Math.cos(a) * 0.4, 0.2, q.y + Math.sin(a) * 0.4, Math.cos(a) * s, 0.5 + Math.random() * 1.6 * p, Math.sin(a) * s, 0.7 + Math.random() * 0.9, 0.07 + Math.random() * 0.2); } this.awake = 1; }
  step(dt: number) {
    dt = Math.min(dt, 0.033); const live = this.dust.step(dt); this.awake -= dt * 0.6; if (this.awake <= 0 && !live && !this.grab && this.mode !== 'gather' && this.mode !== 'roll' && this.mode !== 'spread' && this.mode !== 'heap') return false;
    const { d, v, h, pull: P, c } = this, sub = 2, q = dt / sub;
    if (this.mode !== 'none') {
      for (let s = 0; s < sub; s++) {
        let e = 0; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i, lap = d[k - 1]! + d[k + 1]! + d[k - N]! + d[k + N]! - 4 * d[k]!; v[k]! += q * (lap * 900 - d[k]! * 150 - v[k]! * 9); e += Math.abs(v[k]!); } for (let k = 0; k < d.length; k++) d[k] = clamp(d[k]! + v[k]! * q, -0.5, 0.35); if (e > 60) this.awake = Math.max(this.awake, 0.2);
        const K = this.grab ? 190 : 130, D = this.grab ? 20 : 8.5; P.vx += q * ((P.tx - P.x) * K - P.vx * D); P.vy += q * ((P.ty - P.y) * K - P.vy * D); P.x += P.vx * q; P.y += P.vy * q;
        c.vx += q * ((P.x * 0.16 - c.x) * 90 - c.vx * 8); c.vy += q * ((P.y * 0.16 - c.y) * 90 - c.vy * 8); c.x += c.vx * q; c.y += c.vy * q;
        this.pressV += q * (((this.grab ? (this.gentle ? 0.62 : 0.55) : 0) - this.press) * 210 - this.pressV * (this.gentle && !this.grab ? 7 : 11)); this.press += this.pressV * q;
      }
      if (Math.abs(P.vx) + Math.abs(P.vy) + Math.abs(this.pressV) + Math.abs(P.x) + Math.abs(P.y) > 0.02) this.awake = Math.max(this.awake, 0.15);
      if (this.mode === 'gather') { this.t = Math.min(1, this.t + dt / 0.62); }
      const z = 1 - Math.exp(-5 * dt); this.blend += (this.blendTo - this.blend) * z; this.swirl += (this.swirlTo - this.swirl) * z; this.melt += (this.meltTo - this.melt) * z; this.U.melt!.value = this.melt; if (Math.abs(this.swirlTo - this.swirl) + Math.abs(this.blendTo - this.blend) + Math.abs(this.meltTo - this.melt) > 0.01) this.awake = Math.max(this.awake, 0.2);
      if (this.mode === 'spread') this.spread = lerp(this.ballSpread, 1, smooth(this.open!.done)); if (this.mode === 'roll') { let a = 0; for (const r of this.row) a += r; this.spread = lerp(this.ballSpread, 1, smooth(a / N)); } this.U.blend!.value = this.blend; this.U.swirl!.value = this.swirl; this.U.spread!.value = this.spread;
      this.shape(h); this.upload();
    }
    this.r.render(this.scene, this.cam); return true;
  }
  shape(h: Float32Array) {
    const { d, R, mode, pull: P, c, spot: S, fold: F } = this, silk = this.silk, amp = 0.05 + 0.27 * (1 - silk), r2 = 2 * (R * 0.52) ** 2, gx = S.x + P.x, gy = S.y + P.y, len = Math.hypot(P.x, P.y), press = this.press, wide = 1 + press * (this.gentle ? 0.15 : 0.10), H0 = R * 0.92 * (1 - press * (this.gentle ? 0.24 : 0.16) + this.rise), Hp = this.t, far2 = mode === 'ball' ? (R * 1.25 + len + 0.3) ** 2 : 0, pr = 2 * (R * 0.36) ** 2;
    const DD = this.D; if (mode === 'sheet') { DD.set(this.to!); this.rw.fill(0.30); this.rh.fill(FLAT); const b = this.base; for (let k = 0; k < h.length; k++) { const o = b[k]!; h[k] = o > 0 ? o + d[k]! * Math.min(1, o * 3) : o; } return; }
    if (mode === 'spread') { this.mixT = Math.min(1, this.mixT + 0.03); this.shapeSpread(h, H0); return; }
    if (mode === 'heap') { this.shapeHeap(h); return; }
    const star = (l: number) => (this.free ? Math.min(1, (l / R) ** 2) : 1), ballD = (x: number, y: number) => { const w = Math.exp(-((x - gx) ** 2 + (y - gy) ** 2) / r2), u = (x - c.x - (P.x - c.x) * w) / wide, z = (y - c.y - (P.y - c.y) * w) / wide, a = Math.atan2(z, u); return R * (1 + (1 - silk) * star(Math.hypot(u, z)) * (this.free ? 0.055 * Math.sin(a * 3 + F.x) + 0.03 * Math.sin(a * 7 + F.y) : 0.07 * Math.sin(a * 5 + F.x) + 0.05 * Math.sin(a * 9 + F.y)) + 0.012 * Math.sin(a * 3 + 1)) - Math.hypot(u, z); };
    const wr = (x: number, y: number, e: number) => { const a = lump(x + F.x, y + F.y), b = lump(x * 0.7 - F.y, y * 0.7 + F.x); return amp * e * (a * 0.8 - 0.55 * Math.exp(-((b * 9) ** 2)) * (1 - silk * 0.8)); };
    for (let j = 0; j < N; j++) {
      const y = at(j), kr = mode === 'roll' ? smooth(this.row[j]!) : 0, tg = mode === 'gather' ? smooth(Hp) : 1; this.rw[j] = mode === 'roll' ? lerp(R, 0.30, kr) : lerp(0.30, R, tg); this.rh[j] = mode === 'roll' ? lerp(H0, FLAT, Math.sqrt(kr)) : lerp(FLAT, H0, tg);
      for (let i = 0; i < N; i++) {
        const x = at(i), k = j * N + i; let o: number, D = -9;
        if (far2 > 0 && (x - c.x) ** 2 + (y - c.y) ** 2 > far2) o = FLOOR;
        else if (mode === 'ball') { D = ballD(x, y); o = D < -0.6 ? FLOOR : dome(D, R, H0); if (D > 0) { const e = Math.min(1, D * 3); o += wr(x - c.x, y - c.y, e); if (press > 0.01) o -= press * R * 0.62 * Math.exp(-((x - gx) ** 2 + (y - gy) ** 2) / pr) * e; o -= Math.min(0.25, len * 0.10) * (1 - Math.exp(-((x - gx) ** 2 + (y - gy) ** 2) / r2)) * e; } }
        else if (mode === 'gather') { const t = smooth(Hp), s = 1 / (1 - 0.35 * Math.sin(Math.min(1, Hp * 1.4) * 1.57)), gx_ = (x * s) / STEP + (N - 1) / 2, gy_ = (y * s) / STEP + (N - 1) / 2, X = Math.floor(gx_), Y = Math.floor(gy_), A = this.from!, q = Y * N + X, fx = gx_ - X, fy = gy_ - Y, Da = X >= 0 && Y >= 0 && X < N - 1 && Y < N - 1 ? lerp(lerp(A[q]!, A[q + 1]!, fx), lerp(A[q + N]!, A[q + N + 1]!, fx), fy) / s : -2; D = lerp(Da, ballD(x, y), t); o = dome(D, lerp(0.30, R, t), lerp(FLAT, H0, t)); if (D > 0) o += wr(x, y, Math.min(1, D * 3)) * Math.sin(Math.min(1, t * 1.3) * 1.57); }
        else { D = lerp(R - Math.hypot(x, y * 1.02), this.to![k]!, kr); o = dome(D, lerp(R, 0.30, kr), lerp(H0, FLAT, Math.sqrt(kr))); if (D > 0) o += wr(x, y, Math.min(1, D * 3)) * (1 - kr); }
        DD[k] = D; h[k] = o > 0 ? o + d[k]! * Math.min(1, o * 3) : o;
      }
    }
  }
  /** flat pieces, balls in the hand and the lump in the middle; where they come near each other they run together */
  private shapeHeap(h: Float32Array) {
    const O = this.heap!, DD = this.D, d = this.d, F = this.fold, mv = this.mv, t = smooth(O.t / 0.4), silk = this.silk, amp = 0.05 + 0.27 * (1 - silk), run = (a: number, b: number, k: number) => { const e = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + e * e * k * 0.25; }, cell = (v: number) => clamp(Math.round(v / STEP + (N - 1) / 2), 0, N - 1);
    const wr = (x: number, y: number, e: number) => { const a = lump(x + F.x, y + F.y), b = lump(x * 0.7 - F.y, y * 0.7 + F.x); return amp * e * (a * 0.8 - 0.55 * Math.exp(-((b * 9) ** 2)) * (1 - silk * 0.8)); }; DD.fill(-9); h.fill(FLOOR); mv.fill(0); this.rw.fill(0.42); this.rh.fill(0.42);
    /** adds one body of dough: `at_` gives its edge distance; the flecks of the higher one win */
    const add = (x0: number, x1: number, y0: number, y1: number, W: number, H: number, mx: number, my: number, wk: number, at_: (x: number, y: number) => number) => { const a = cell(x0), b = cell(x1), c = cell(y0), e = cell(y1); for (let j = c; j <= e; j++) for (let i = a; i <= b; i++) { const k = j * N + i, x = at(i), y = at(j), D = at_(x, y), was = DD[k]!; if (D < -0.7) { if (D > was) DD[k] = D; continue; } let o = dome(D, W, H); if (D > 0) o += wr(x - mx, y - my, Math.min(1, D * 3)) * wk + 0.03 * lump((x - mx) * 0.8, (y - my) * 0.8) * Math.min(1, D * 3) * (1 - wk); const u = h[k]!, m = was < -1 ? 1 : smooth((o - u) / 0.12 + 0.5); mv[k * 2] = lerp(mv[k * 2]!, mx, m); mv[k * 2 + 1] = lerp(mv[k * 2 + 1]!, my, m); const T = run(was, D, 0.30); DD[k] = T; h[k] = o > 0 && u > 0 ? run(u, o, 0.16) : T > 0 ? Math.max(o, u, dome(T, 0.30, FLAT)) : Math.max(o, u); } };
    const ball = (X: number, Y: number, R: number, ph: number, ux: number, uy: number, st: number) => (x: number, y: number) => { const a0 = x - X, b0 = y - Y, p = (a0 * ux + b0 * uy) / (1 + st), q = (b0 * ux - a0 * uy) * (1 + st * 0.55), l = Math.hypot(p, q), a = Math.atan2(b0, a0), z = Math.min(1, (l / R) ** 2); return R * (1 + z * (1 - silk) * (0.055 * Math.sin(a * 3 + F.x + ph) + 0.03 * Math.sin(a * 7 + F.y + ph)) + z * 0.012 * Math.sin(a * 3 + 1)) - l; };
    const r = O.r; if (r > 0.03) { const s = r * 1.5 + 0.7; add(O.x - s, O.x + s, O.y - s, O.y + s, r, r * 0.92 * (1 + O.sq * 0.55), O.x, O.y, 1, ball(O.x, O.y, r, 0, Math.cos(O.dir), Math.sin(O.dir), -O.sq)); }
    for (const p of O.P) {
      const X = p.x + p.dx, Y = p.y + p.dy, R = Math.max(0.05, O.rad(p.vol)), c = smooth(p.c), v = Math.hypot(p.vx, p.vy), st = Math.min(0.42, v * 0.055) * (p.eaten ? 0.5 : 1), B = ball(X, Y, R, p.turn, v > 0.05 ? p.vx / v : 1, v > 0.05 ? p.vy / v : 0, st), sc = Math.max(0.3, Math.cbrt(p.vol / p.area)); p.s = sc * (1 - 0.25 * c);
      const g = (k: number, i0: number, m: number, M: number) => (at(clamp(i0 + k, 0, N - 1)) - m) * p.s + M, w = c < 0.99, s = R * 1.7 + 0.6; add(Math.min(X - s, w ? g(0, p.i0, p.x, X) : 9), Math.max(X + s, w ? g(p.w - 1, p.i0, p.x, X) : -9), Math.min(Y - s, w ? g(0, p.j0, p.y, Y) : 9), Math.max(Y + s, w ? g(p.h - 1, p.j0, p.y, Y) : -9), lerp(0.30, R, c), lerp(FLAT + 0.05 * t, R * 0.92, c), p.dx, p.dy, c, w ? (x, y) => lerp(Math.max(-2, pieceAt(p, x, y)), Math.max(-2, B(x, y)), c) : B);
    }
    if (t < 1) for (let k = 0; k < N * N; k++) { const D = lerp(O.from[k]!, Math.max(DD[k]!, -2), t), b = this.base[k]!; h[k] = D > 0 ? lerp(Math.max(b, 0.02), Math.max(h[k]!, 0.02), t) : Math.min(-0.01, lerp(b, h[k]!, t)); DD[k] = D; }
    for (let k = 0; k < N * N; k++) { const o = h[k]!; if (o > 0) h[k] = o + d[k]! * Math.min(1, o * 3); } this.g.attributes.mv!.needsUpdate = true;
  }
  /** half lump, half sheet: flat and spread where the pin has been, still thick and round where it has not */
  private shapeSpread(h: Float32Array, H0: number) {
    const O = this.open!, DD = this.D, d = this.d; O.smooth(); const t = smooth(Math.max(this.mixT * 0.6, O.done * 3)); this.rw.fill(lerp(this.R, 0.30, smooth(O.done))); this.rh.fill(lerp(H0, FLAT, Math.sqrt(O.done)));
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = at(i), y = at(j), k = j * N + i, s = O.scale(x, y), u = x / s, v = y / s; let D = Math.abs(u) > O.size + 0.3 || Math.abs(v) > O.size + 0.3 ? -2 : sample(O.D, u, v) * s; if (D <= -0.6) { DD[k] = D; h[k] = FLOOR; continue; } D = lerp(this.R - Math.hypot(x, y), D, t); const f = D > 0 ? O.flatAt(u, v) : 0, g = smooth(f); let o = dome(D, lerp(Math.min(this.R, 1.1), 0.30, g), lerp(H0 * (1 - 0.35 * O.done), FLAT, g)); if (D > 0) o += 0.05 * lump(x * 0.8, y * 0.8) * Math.min(1, D * 3); DD[k] = D; h[k] = o > 0 ? o + d[k]! * Math.min(1, o * 3) : o; }
  }
  upload() {
    const { h, D } = this, p = this.g.attributes.position!.array as Float32Array, n = this.g.attributes.normal!.array as Float32Array, k = 1 / (2 * STEP);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const q = j * N + i, L = i ? q - 1 : q, r = i < N - 1 ? q + 1 : q, u = j ? q - N : q, w = j < N - 1 ? q + N : q; let a = (h[L]! - h[r]!) * k, b = (h[u]! - h[w]!) * k, x = at(i), z = at(j), y = h[q]!; const d0 = D[q]!;
      // the points near the outline slide onto lines that run along it: outline, one step in, two steps in ... fading out further inside
      if (d0 > -1.6 * STEP && d0 < 5 * STEP) {
        const gx = (D[r]! - D[L]!) * k, gz = (D[w]! - D[u]!) * k, g = Math.hypot(gx, gz);
        if (g > 0.25) {
          /* on a ridge or in a fold there is no clear way to the outline: the points stay where they are */ const f = (1 - smooth((d0 / STEP - 2) / 3)) * (this.free && d0 > 0.8 * STEP ? smooth((g - 0.55) / 0.35) : 1), d1 = d0 + (Math.round(d0 / STEP) * STEP - d0) * f, m = clamp((d1 - d0) / Math.max(g, 0.6), -0.8 * STEP, 0.8 * STEP) / g, W = this.rw[j]!, H = this.rh[j]!; x += gx * m; z += gz * m;
          /* outside, the height is the mirror image: where a triangle steps over the outline it is cut exactly on it */ y = d1 < 0 ? -dome(-d1, W, H) : dome(d1, W, H) + (d0 > 0 && d1 > 0 ? (y - dome(d0, W, H)) * Math.min(1, d1 / d0) : 0);
          const e = Math.max(d1, STEP * 0.35), s = ((dome(e + 0.004, W, H) - dome(e - 0.004, W, H)) / 0.008) * f * 0.85; a = a * (1 - f * 0.85) - (gx / g) * s; b = b * (1 - f * 0.85) - (gz / g) * s;
        }
      }
      const l = 1 / Math.sqrt(a * a + b * b + 1); p[q * 3] = x; p[q * 3 + 1] = y; p[q * 3 + 2] = z; n[q * 3] = a * l; n[q * 3 + 1] = l; n[q * 3 + 2] = b * l;
    }
    this.g.attributes.position!.needsUpdate = this.g.attributes.normal!.needsUpdate = true; this.U.silk!.value = this.silk; (this.U.off!.value as THREE.Vector2).set(this.c.x + this.pull.x * 0.3, this.c.y + this.pull.y * 0.3);
  }
}
class Dust {
  p: number[][]; i = 0; g = new THREE.BufferGeometry(); u = { value: 100 }; on = 0;
  constructor(scene: THREE.Scene, public n: number) { this.p = Array.from({ length: n }, () => [0, 0, 0, 0, 0, 0, 0, 1, 0]); this.g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); this.g.setAttribute('q', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); const o = new THREE.Points(this.g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { u: this.u }, vertexShader: 'attribute vec2 q;varying float a;uniform float u;void main(){a=q.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=q.x*u;}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.1,d)*a;if(k<.01)discard;gl_FragColor=vec4(1.,.95,.85,k);}' })); o.frustumCulled = false; scene.add(o); }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, l: number, s: number) { this.p[(this.i = (this.i + 1) % this.n)] = [x, y, z, vx, vy, vz, l, l, s]; this.on = 2; }
  step(dt: number) { if (this.on <= 0) return false; this.on -= dt; const P = this.g.attributes.position!, Q_ = this.g.attributes.q!; this.p.forEach((p, i) => { if (p[6]! <= 0) { Q_.setXY(i, 0, 0); return; } p[6]! -= dt; const k = Math.exp(-2.8 * dt); p[3]! *= k; p[5]! *= k; p[4] = p[4]! * k - 2.2 * dt; p[0]! += p[3]! * dt; p[1] = Math.max(0.02, p[1]! + p[4]! * dt); p[2]! += p[5]! * dt; P.setXYZ(i, p[0]!, p[1]!, p[2]!); const f = p[6]! / p[7]!; Q_.setXY(i, p[8]! * (2 - f), 0.34 * Math.min(1, f * 2)); }); P.needsUpdate = Q_.needsUpdate = true; return true; }
}
