// Tatli Tezgahi: a soft dessert whose inside is a 3D pattern, so every cut shows a true cross-section.
import { THREE, mesh, mat, tex, label, Dust, Snd, sunLight, clamp, lerp, smooth, out3, rng, calm, GLSL_NOISE, TAU } from './core.js';
const LV = [
  { kind: 0, name: 'Meyveli jöle', bg: '#7a2b3f', order: [200, 150, 250], tol: 0.16, h: () => 1 },
  { kind: 1, name: 'Fıstıklı lokum', bg: '#2c6656', order: [120, 260, 180], tol: 0.13, h: (u) => 0.78 + 0.26 * Math.sin(u * 7.5) },
  { kind: 2, name: 'Ahududulu pasta', bg: '#4a2f5c', order: [90, 300, 140], tol: 0.12, h: (u) => 1.12 - 0.62 * u },
];
const LEN = 4.9, WD = 1.32, HT = 1.75, GRAM = 1000;
const FRAG = GLSL_NOISE + `
varying vec3 vP;varying vec3 vE;varying float vCap;uniform int kind;float gel;uniform float topY;
vec3 fruit(vec3 q,vec3 base,inout float ro,float keep){ // berries set in 3D cells
  vec3 c=floor(q-.5),best=base;float md=9.;
  for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){vec3 o=c+vec3(x,y,z),r=h33(o+7.3);if(r.x>keep)continue;vec3 p=o+.5+(r-.5)*.55;float rad=.30+.13*r.y;vec3 d=q-p;float l=length(d);if(l<rad&&l<md){md=l;float k=l/rad,an=atan(d.y,d.x+d.z*.4);
    if(kind==1){best=mix(vec3(.62,.68,.16),vec3(.30,.40,.07),smoothstep(.55,1.,k)+.25*vn(q*9.));}
    else if(r.z<.36){float s=smoothstep(.75,.98,sin(an*11.))*step(.32,k)*step(k,.62);best=mix(vec3(.50,.68,.12),vec3(.90,.93,.62),smoothstep(.34,.18,k));best=mix(best,vec3(.03,.02,.02),s);best=mix(best,vec3(.34,.24,.10),smoothstep(.93,1.,k));}
    else if(r.z<.7){best=mix(vec3(.98,.62,.55),vec3(.82,.03,.05),smoothstep(.1,.75,k+.12*sin(an*9.)));}
    else{best=mix(vec3(.25,.08,.35),vec3(.09,.03,.20),smoothstep(.5,1.,k));}
    ro=.24;gel=0.;}}
  return best;}
vec3 dessert(vec3 p,out float ro){ro=.12;gel=1.;float y=p.y/topY,w=.018*sin(p.z*3.+p.x*4.)+.012*sin(p.x*9.);vec3 c;
  if(kind==0){float a=y+w;vec3 red=vec3(.80,.035,.07),org=vec3(1.,.36,.03),grn=vec3(.30,.62,.10),crm=vec3(.98,.88,.76);
    if(a<.33)c=fruit(p*2.1,red,ro,.62);else if(a<.41){c=crm;ro=.35;gel=-1.;}else if(a<.70)c=fruit(p*2.1+9.,org,ro,.62);else if(a<.78){c=crm;ro=.35;gel=-1.;}else c=fruit(p*2.5+3.,grn,ro,.4);}
  else if(kind==1){vec3 rose=mix(vec3(.90,.22,.33),vec3(.97,.42,.44),vn(p*2.));if(abs(p.x)<.62&&y<.72&&y>.28)rose=mix(vec3(.98,.60,.16),vec3(1.,.72,.3),vn(p*3.));c=fruit(p*3.1,rose,ro,.72);ro=max(ro,.2);}
  else{float a=y*5.+w*3.,i=floor(a),f=fract(a);float pore=smoothstep(.62,.8,vn(p*17.))*.5+vn(p*40.)*.2;vec3 sp=mod(i,2.)<.5?vec3(.40,.17,.075):vec3(.86,.56,.26);c=sp*(1.-pore*.6);ro=.85;
    if(f>.70){c=mod(i,2.)<.5?vec3(.97,.85,.74):vec3(.74,.03,.10);ro=mod(i,2.)<.5?.4:.16;if(mod(i,2.)>.5)c=mix(c,vec3(.35,0.,.05),smoothstep(.55,.75,vn(p*11.)));}
    if(y>.93){c=vec3(.13,.045,.025);ro=.08;}}
  return c;}
vec3 deep(vec3 p,vec3 e,out float ro){ // look a little way into the jelly
  vec3 c=dessert(p,ro);if(kind==2||gel<.5)return c;float r2,T=1.;vec3 acc=vec3(0.),tint=normalize(c+.02)*1.25;
  for(int i=0;i<4;i++){float d=float(i)*.085;vec3 s=i==0?c:dessert(p+e*d,r2);float g=i==0?1.:gel;if(g<-.5)continue;float op=g>.5?(kind==0?.26:.5):1.;s*=mix(vec3(1.),tint,min(1.,d*3.2));acc+=T*op*s;T*=1.-op;if(T<.02)break;}
  return acc+T*c*.55;}
`;
export default function (stage) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(), U = { kind: { value: 0 }, topY: { value: HT } };
  scene.environment = stage.env({ top: '#fff6ea', mid: '#d9b7ab', low: '#5b4038', panels: [[-7, 8, -6, 8, 5, '#fff1dc', 9], [9, 6, 2, 3, 9, '#ffe0e6', 5], [0, 5, 11, 7, 2, '#ffffff', 3]] }); scene.environmentIntensity = 0.36;
  const key = sunLight(scene, '#ffe4c4', 3.1, [-6, 9, -5], 8); key.shadow.radius = 7; const fill = new THREE.DirectionalLight('#ffd8e0', 0.7); fill.position.set(5, 6, 8); scene.add(fill);
  // marble table with gold and grey veins
  const marble = tex(1024, 1024, (c, w, h) => { c.fillStyle = '#12302b'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = 0.7 + r() * 0.5; const g = r() < 0.22; c.strokeStyle = g ? '#e0b45c' : '#3f7a6c'; c.globalAlpha = g ? 0.75 : 0.12 + r() * 0.25; c.lineWidth = g ? 1.6 : 1 + r() * 6; c.filter = g ? 'none' : 'blur(2px)'; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 60; k++) { a += (r() - 0.5) * 0.6; x += Math.cos(a) * 16; y += Math.sin(a) * 16; c.lineTo(x, y); } c.stroke(); } }, { repeat: 1.4 });
  const table = mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshPhysicalMaterial({ map: marble, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.08 }), 0, 0, 0, 2); table.rotation.x = -Math.PI / 2; scene.add(table);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshBasicMaterial({ fog: false })); wall.position.set(0, 10, -16); scene.add(wall); scene.fog = new THREE.Fog('#fff', 13, 25);
  // porcelain plate with a cobalt rim
  const rim = tex(1024, 1024, (c, w) => { c.fillStyle = '#fdfbf7'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.strokeStyle = c.fillStyle = '#1f49a8'; for (const [r, l] of [[506, 9], [404, 5], [392, 2]]) { c.lineWidth = l; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } for (let i = 0; i < 30; i++) { c.save(); c.rotate(i / 30 * TAU); c.translate(0, -455); for (let k = 0; k < 6; k++) { c.rotate(TAU / 6); c.beginPath(); c.ellipse(0, -14, 6.5, 13, 0, 0, TAU); c.fill(); } c.fillStyle = '#e4b44c'; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); c.fillStyle = '#1f49a8'; c.lineWidth = 3; c.beginPath(); c.arc(46, 4, 24, -2.4, -0.4); c.stroke(); c.restore(); } });
  const pg = new THREE.LatheGeometry([[0, 0.05], [1.5, 0.05], [1.62, 0.09], [2.1, 0.2], [2.16, 0.22], [2.15, 0.17], [1.6, 0.02], [0, 0]].map((p) => new THREE.Vector2(...p)), 96), puv = pg.attributes.uv, pp = pg.attributes.position; for (let i = 0; i < puv.count; i++) puv.setXY(i, 0.5 + pp.getX(i) / 4.34, 0.5 + pp.getZ(i) / 4.34); const plate = mesh(pg, new THREE.MeshPhysicalMaterial({ map: rim, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide }), 0, 0, 3.15); scene.add(plate);
  // knife
  const knife = new THREE.Group(), bs = new THREE.Shape(); bs.moveTo(-1.9, 0); bs.quadraticCurveTo(-1.75, 0.5, -1.1, 0.56); bs.lineTo(1.75, 0.56); bs.lineTo(1.75, 0.02); bs.lineTo(-1.9, 0); const blade = mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.018, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01 }), new THREE.MeshPhysicalMaterial({ color: '#eef3f8', metalness: 0.82, roughness: 0.2, envMapIntensity: 3, emissive: '#8b98a8', emissiveIntensity: 0.22 }), 0, 0, -0.01, 1); const grip = mesh(new THREE.CapsuleGeometry(0.15, 1.3, 8, 20), mat('#3a1d12', 0.35, { clearcoat: 1 }), 2.5, 0.36, 0, 1); grip.rotation.z = Math.PI / 2; grip.scale.z = 0.7; for (const x of [2.1, 2.5, 2.9]) { const n = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 16), mat('#d9b25a', 0.25, { metalness: 1 }), x, 0.36, 0, 0); n.rotation.x = Math.PI / 2; knife.add(n); } knife.add(blade, grip); scene.add(knife);
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.028), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff').multiplyScalar(2.2), transparent: true, opacity: 0.9 })); beam.rotation.x = -Math.PI / 2; scene.add(beam);
  // scattered garnish
  const r = rng(21), leafG = new THREE.SphereGeometry(0.2, 20, 12); leafG.scale(1, 0.12, 0.55); const berryG = new THREE.IcosahedronGeometry(0.15, 3), bp = berryG.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), k = 1 + 0.11 * Math.sin(x * 55) * Math.sin(y * 55) * Math.sin(z * 55 + 1); bp.setXYZ(i, x * k, y * k, z * k); } berryG.computeVertexNormals();
  const gar = [mat('#c8102e', 0.35, { clearcoat: 0.5 }), mat('#2f8a3a', 0.45), mat('#a5b83a', 0.6), mat('#2b1f57', 0.35, { clearcoat: 0.3 })]; for (const [x, z] of [[-2.35, 1.1], [-2.7, 1.45], [2.45, 0.7], [2.7, 4.7], [-2.6, 4.6], [-2.3, -1.6], [2.5, -2.4], [2.2, 1.35], [-2.9, 3.0], [2.95, 2.7]]) for (let i = 0; i < 3; i++) { const k = (r() * 4) | 0, o = mesh(k === 1 ? leafG : berryG, gar[k], x + (r() - 0.5) * 0.7, k === 1 ? 0.06 : 0.13, z + (r() - 0.5) * 0.7); o.scale.setScalar(k === 2 ? 0.6 : 0.8 + r() * 0.5); o.rotation.set(k === 1 ? 0.3 : r() * 3, r() * 6, 0); scene.add(o); }
  const sugar = new Dust(scene, 700, { size: 1 }), tag = label('0 g', { size: 0.62 }); scene.add(tag);
  const M = 44, ring = Array.from({ length: M }, (_, i) => { const a = i / M * TAU, c = Math.cos(a), s = Math.sin(a), n = 5, k = (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n); return [c * k * WD, (s * k + 1) / 2 * HT]; });
  let L = LV[0]; const prof = (z) => { const u = clamp(-z / LEN); return L.h(u); }, edge = (z) => { const d = Math.min(-z, z + LEN); return d > 0.22 ? 1 : 0.8 + 0.2 * Math.sqrt(1 - (1 - clamp(d / 0.22)) ** 2); };
  const area = (z) => prof(z) * edge(z) ** 2; let total = 1; const weigh = (a, b) => { let s = 0; const n = 200; for (let i = 0; i < n; i++) s += area(lerp(a, b, (i + 0.5) / n)); return s * (b - a) / n; }; const grams = (a, b) => weigh(a, b) / total * GRAM;
  function geo(a, b) { // solid piece between depths a (far) and b (near)
    const N = Math.max(5, Math.ceil((b - a) * 11)), P = [], C = [], I = [], pt = (z, j, k = 1) => { const e = edge(z), h = prof(z); return [ring[j][0] * e * k, lerp(HT * 0.45, ring[j][1], k) * h * (0.5 + 0.5 * e), z]; };
    for (let i = 0; i <= N; i++) for (let j = 0; j < M; j++) { P.push(...pt(lerp(a, b, i / N), j)); C.push(0); }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = i * M + j, w = i * M + (j + 1) % M; I.push(q, w, q + M, w, w + M, q + M); }
    for (const [z, f] of [[a, -1], [b, 1]]) { const s = P.length / 3, K = 9; for (let k = 0; k <= K; k++) for (let j = 0; j < M; j++) { P.push(...pt(z, j, k / K)); C.push(f); } for (let k = 0; k < K; k++) for (let j = 0; j < M; j++) { const q = s + k * M + j, w = s + k * M + (j + 1) % M; if (f > 0) I.push(q, q + M, w, w, q + M, w + M); else I.push(q, w, q + M, w, w + M, q + M); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('cap', new THREE.Float32BufferAttribute(C, 1)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  function skin() { const u = { sway: { value: new THREE.Vector4() }, mid: { value: 0 } }, m = new THREE.MeshPhysicalMaterial({ color: '#fff', clearcoat: L.kind === 2 ? 0.25 : 1, clearcoatRoughness: 0.06, roughness: 0.3, ior: 1.42 }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U, u); s.vertexShader = 'attribute float cap;varying vec3 vP;varying vec3 vE;varying float vCap;uniform vec4 sway;uniform float mid;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;vP=position;vCap=cap;vE=position-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;float hh=clamp(position.y/1.75,0.,1.3),b=hh*hh*.6+hh*.4;transformed.x+=sway.x*b+sway.w*sin(position.y*4.+position.z*2.)*.5*hh;transformed.z+=sway.y*b;transformed.y*=1.+sway.z;transformed.x*=1.-sway.z*.5;transformed.z=mid+(transformed.z-mid)*(1.-sway.z*.35);`); s.fragmentShader = FRAG + s.fragmentShader.replace('#include <color_fragment>', `float dro;vec3 dc=deep(vP,normalize(vE),dro);float outside=1.-abs(vCap);float powder=0.;if(kind==1){powder=outside*smoothstep(.28,.62,fbm(vP*5.)+.12)*.93+abs(vCap)*smoothstep(.70,.80,vn(vP*26.))*.7;dc=mix(dc,vec3(.97,.94,.93),powder);dro=mix(dro,.95,powder);}if(kind==0&&outside>.5){dc*=.92;}diffuseColor.rgb=dc;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=dro;').replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>').replace('#include <emissivemap_fragment>', `float vv=clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);float soft=kind==2?.05:(1.-powder);totalEmissiveRadiance+=dc*soft*(.16+.55*pow(1.-vv,2.)+.22*smoothstep(0.,1.,vP.y/topY));`); }; m.customProgramCacheKey = () => 'dessert'; return { m, u }; }
  const pieces = []; let loaf = null, front = 0, queue = [], got = [], api = null, aim = -0.8, wantAim = -0.8, cutT = 0, cutZ = 0, busy = 0, auto = false, wait = 0, done = false, show = 0;
  const add = (a, b) => { const s = skin(), o = mesh(geo(a, b), s.m); s.u.mid.value = (a + b) / 2; const p = { o, a, b, u: s.u, x: [0, 0, 0, 0], v: [0, 0, 0, 0], t: 0, mode: 'rest', g: grams(a, b) }; scene.add(o); pieces.push(p); return p; };
  const kick = (p, a, b, c, d = 0) => { p.v[0] += a; p.v[1] += b; p.v[2] += c; p.v[3] += d; };
  const snow = (x, y, z, n, w = 1.2, up = 1) => { if (!calm) for (let i = 0; i < n; i++) sugar.add(x + (Math.random() - 0.5) * w * 2, y, z + (Math.random() - 0.5) * w * 0.5, { v: [(Math.random() - 0.5) * 2.4, Math.random() * 2.2 * up, (Math.random() - 0.5) * 2.4], g: 3.4, l: 1.2 + Math.random(), s: 0.028 + Math.random() * 0.035, c: '#fff', a: 0.9, floor: 0.02 }); };
  const goal = () => api.goal(queue.length ? `Sıradaki müşteri: ${queue[0]} gram` : 'Tabaklar hazır!');
  const spot = () => { let lo = loaf.a, hi = loaf.b; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (grams(m, loaf.b) > queue[0]) lo = m; else hi = m; } return lo; };
  function cut() { if (busy || cutT || done || !queue.length) return; cutZ = clamp(aim, loaf.a + 0.25, loaf.b - 0.12); cutT = 0.001; Snd.hiss(0.18, 5200, 0.1); }
  function split() { const z = cutZ, old = loaf; scene.remove(old.o); old.o.geometry.dispose(); pieces.splice(pieces.indexOf(old), 1); loaf = add(old.a, z); const s = add(z, old.b); loaf.o.position.z = s.o.position.z = old.o.position.z; loaf.x = old.x.slice(); s.x = old.x.slice(); kick(loaf, 0.5, -2.4, -1.4, 1.5); kick(s, -0.4, 2.2, -1, 1.5); s.mode = 'fall'; s.t = 0; busy = 1; const w = Math.round(s.g), want = queue[0], err = Math.abs(w - want) / want; got.push({ w, want, err }); s.err = err; snow(0, prof(z) * HT, z + old.o.position.z, 60); Snd.note(150, 0.35, { v: 0.3, to: 70 }); Snd.note(420, 0.16, { type: 'triangle', v: 0.08, to: 240 }); }
  function settle(s) { const q = got[got.length - 1], good = q.err <= L.tol; tag.set(`${q.w} g`); show = 1; Snd.bell(good ? 12 + got.length * 3 : 3); snow(0, 1, 3.1, 70, 1.4, 1.4); queue.shift(); api.goal(q.err < 0.03 ? `Tam isabet! ${q.want} g istedi, ${q.w} g kestin.` : good ? `Güzel! ${q.want} g istedi, ${q.w} g kestin.` : `${q.want} g istedi, ${q.w} g kestin.`); api.later(() => { if (queue.length) { pieces.filter((p) => p.mode === 'plate').forEach((p) => { p.mode = 'leave'; p.t = 0; }); show = 0; goal(); const front0 = loaf.o.position.z; loaf.slide = { from: front0, to: -loaf.b, t: 0 }; } else { done = true; const n = got.filter((g) => g.err <= L.tol).length, av = Math.round(100 - got.reduce((a, g) => a + g.err, 0) / got.length * 100); if (n >= 2) api.win(av > 95 ? 'Usta bıçak!' : 'Afiyet olsun!', `Ortalama isabetin %${av}`); else api.lose('Müşteriler şaşkın', 'En az iki dilim doğru gramajda olmalı.'); } }, 1.5); }
  const v = {
    scene, camera, levels: LV.length, post: { exposure: 0.92, bloom: [0.1, 0.6, 1.5], tilt: [0.52, 0.2, 7], vig: 0.3, sat: 1.12 }, view: { fov: 27, dir: [0.12, 1.05, 1.2], at: [0, 0.45, 0.12], w: 5.2, h: 9, fog: [6, 17] }, drift: (t) => [Math.sin(t * 0.4) * 0.16, 0, 0],
    load(i, a) { api = a; L = LV[i]; U.kind.value = L.kind; total = 1; total = weigh(-LEN, 0); pieces.splice(0).forEach((p) => { scene.remove(p.o); p.o.geometry.dispose(); }); loaf = add(-LEN, 0); kick(loaf, 0, 0, -2.6, 0); queue = L.order.slice(); got = []; aim = wantAim = -1; cutT = busy = 0; auto = done = false; show = 0; wall.material.color.set(L.bg); scene.fog.color.set(L.bg); goal(); api.goal(`${L.name}. Parmağını kaydırıp yeri seç, bırakınca kes. İlk müşteri: ${queue[0]} gram`); },
    probe: () => (queue.length && !busy && !cutT ? [[0, HT * 0.9, spot() + loaf.o.position.z + 0.6], [0, HT * 0.9, spot() + loaf.o.position.z]] : null),
    down(p) { this.move(p); this.hold = true; }, move(p, type) { if (busy || done || auto || (type !== 'mouse' && type !== undefined && !this.hold)) return; const z = p.on(HT * 0.9).z - loaf.o.position.z; wantAim = clamp(z, loaf.a + 0.25, loaf.b - 0.12); }, up() { if (this.hold && !auto) { aim = wantAim; cut(); } this.hold = false; },
    solve() { auto = true; wait = 0.8; },
    update(dt, t) {
      sugar.step(dt); aim = lerp(aim, wantAim, 1 - Math.exp(-18 * dt)); const lz = loaf.o.position.z, top = prof(aim) * HT;
      if (auto && !busy && !cutT && queue.length && !done && (wait -= dt) < 0) { wantAim = spot(); if (Math.abs(aim - wantAim) < 0.004) { aim = wantAim; cut(); wait = 0.7; } }
      if (cutT) { const o = cutT; cutT += dt; if (o < 0.16 && cutT >= 0.16) split(); if (cutT > 0.5) cutT = 0; }
      const k = cutT ? (cutT < 0.16 ? (cutT / 0.16) ** 2 : 1 - smooth((cutT - 0.2) / 0.3)) : 0, hide = busy && !cutT ? 1 : 0; knife.position.set(lerp(knife.position.x, 0.15 + (hide ? 5 : 0), 1 - Math.exp(-7 * dt)), lerp(top + 0.55 + Math.sin(t * 2.4) * 0.04, 0.03, k), (cutT ? cutZ : aim) + lz); knife.rotation.z = lerp(0.1, 0, k); beam.visible = !busy && !done; beam.position.set(0, top + 0.012, aim + lz);
      for (const p of [...pieces]) {
        const st = [130, 120, 210, 190], da = [4.2, 4.2, 6.5, 5]; const n = 2; for (let s = 0; s < n; s++) for (let i = 0; i < 4; i++) { p.v[i] += (-st[i] * p.x[i] - da[i] * p.v[i]) * dt / n; p.x[i] = clamp(p.x[i] + p.v[i] * dt / n, -0.4, 0.4); } const f = L.kind === 2 ? 0.45 : 1; p.u.sway.value.set(p.x[0] * f, p.x[1] * f, p.x[2] * f, p.x[3] * f); p.t += dt;
        if (p.slide) { p.slide.t += dt / 0.5; p.o.position.z = lerp(p.slide.from, p.slide.to, out3(p.slide.t)); if (p.slide.t >= 1) { p.slide = null; kick(p, 0.4, -1.6, 0); busy = 0; aim = wantAim = p.b - 0.8; api.button(); } }
        if (p.mode === 'fall') { // tip over and glide to the plate, cut face up
          const q = clamp((p.t - 0.12) / 0.75), e = smooth(q), th = p.b - p.a; p.pz ??= p.o.position.z; const ang = -Math.PI / 2 * e; const hs = prof((p.a + p.b) / 2) * HT / 2; const cx = lerp(p.pz + (p.a + p.b) / 2, 3.15, e), cy = lerp(hs, th / 2 + 0.06, e) + Math.sin(q * Math.PI) * 0.75; p.o.rotation.x = ang; const v0 = new THREE.Vector3(0, hs, (p.a + p.b) / 2).applyAxisAngle(new THREE.Vector3(1, 0, 0), ang); p.o.position.set(0, cy - v0.y, cx - v0.z); if (q >= 1) { p.mode = 'plate'; p.t = 0; kick(p, 0.7, 1.6, 0, 3); stage.shake(0.03); settle(p); } }
        if (p.mode === 'leave') { p.o.position.x += dt * 14 * Math.min(1, p.t * 3); plate.position.x = p.o.position.x; if (p.o.position.x > 8) { scene.remove(p.o); pieces.splice(pieces.indexOf(p), 1); plate.position.x = -8; } }
      }
      if (!pieces.some((p) => p.mode === 'leave')) plate.position.x = lerp(plate.position.x, 0, 1 - Math.exp(-9 * dt));
      tag.visible = show > 0; tag.position.set(0, 0.35 + Math.sin(t * 3) * 0.04, 5.0); tag.fit(0.62);
      if (done && got.length && !calm && Math.random() < dt * 40) snow(0, 4, 1 + Math.random() * 3, 1, 2, 0);
    },
  };
  return v;
}
