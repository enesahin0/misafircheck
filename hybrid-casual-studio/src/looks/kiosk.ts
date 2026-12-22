/** Look "Fişekçi Dükkânı": a wooden festival stall. Painted opaque wall, crates on shelves, striped awning, soft evening sky. */
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, ShaderMaterial, Shape, SphereGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FLASH, NOISE } from '../gfx/glsl';
import { dropGeometry, dropMaterial, shells } from '../gfx/props';
import { merge, paint } from '../gfx/trace';
import type { Look } from './look';
import { slotFill, slotRim } from './parts';
import './kiosk.css';

export function kiosk(): Look {
/** Hand-painted boards: long soft strokes and thin gaps, never high contrast. */
function boards(base: string, dark: string, light: string, gaps: number, seed: number): CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d')!; x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  let s = seed; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 150; i++) { const y = r() * 512, a = 1 + r() * 4, f = 0.0245 / (1 + Math.floor(r() * 2)), o = r() * 9; x.strokeStyle = r() < 0.6 ? dark : light; x.globalAlpha = 0.05 + r() * 0.11; x.lineWidth = 1 + r() * 4; x.beginPath(); for (let q = 0; q <= 512; q += 16) x.lineTo(q, y + Math.sin(q * f + o) * a); x.stroke(); }
  for (let i = 0; i < gaps; i++) { const y = ((i + 0.5) / gaps) * 512; x.globalAlpha = 0.5; x.fillStyle = dark; x.fillRect(0, y - 2, 512, 4); x.globalAlpha = 0.28; x.fillStyle = light; x.fillRect(0, y + 2, 512, 2); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4; return t;
}
const woodTex = boards('#bb9067', '#7a5232', '#e2c094', 0, 7), wallTex = boards('#4a7f7b', '#2d5a59', '#69a099', 4, 11);
const matt = (o: object) => new MeshStandardMaterial({ roughness: 0.85, metalness: 0, envMapIntensity: 0.25, ...o });
const wood = matt({ map: woodTex }), front = matt({ map: wallTex, color: '#7c9c98' }), wall = matt({ map: wallTex }), sign = matt({ color: '#234f50' }), cream = matt({ color: '#f3dfba' }), cloth = matt({ vertexColors: true, side: DoubleSide, roughness: 0.95 });
const brassy = matt({ color: '#e0a548', roughness: 0.5, metalness: 0.3, envMapIntensity: 0.5 });
/** Box whose texture runs along its longer side. */
function plank(w: number, h: number, d: number, r = 0.06): BufferGeometry {
  const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, h / 2.2, w / 2.2, d / 2.2)), p = g.attributes.position, uv = g.attributes.uv, wide = w > h, o = Math.abs(Math.sin(w * 12.9 + h * 4.1));
  for (let i = 0; i < p.count; i++) { const a = wide ? p.getX(i) : p.getY(i), b = (wide ? p.getY(i) : p.getX(i)) + p.getZ(i); uv.setXY(i, a * 0.13 + o, b * 0.3 + o * 3); }
  return g;
}
const flat = (w: number, h: number, scale: number) => { const g = new PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * h * scale, uv.getX(i) * w * scale); return g; };

/** Striped awning: a rounded roof cloth with a scalloped edge that hangs down. Origin in the middle of the front edge. */
function awning(width: number, rise: number, z0: number, z1: number): { g: BufferGeometry; n: number } {
  const n = Math.max(9, Math.round(width / 0.92) | 1), sw = width / n, parts: BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const x = -width / 2 + i * sw, col = i % 2 ? '#fff0d2' : '#cf3434', pos: number[] = [], idx: number[] = [], seg = 7;
    for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI / 2, y = Math.cos(a) * rise, z = z0 + Math.sin(a) * (z1 - z0); for (let j = 0; j <= 4; j++) pos.push(x + (j / 4) * sw, y, z + Math.sin((j / 4) * Math.PI) * 0.05); }
    for (let k = 0; k < seg; k++) for (let j = 0; j < 4; j++) { const a = k * 5 + j; idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); }
    const roof = new BufferGeometry(); roof.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); roof.setIndex(idx); roof.computeVertexNormals(); parts.push(paint(roof, col));
    const s = new Shape(), r = sw / 2; s.moveTo(-r, 0); s.lineTo(-r, -0.16); s.bezierCurveTo(-r, -0.16 - r * 1.02, r, -0.16 - r * 1.02, r, -0.16); s.lineTo(r, 0); s.closePath();
    const lip = new ExtrudeGeometry(s, { depth: 0.05, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 10 }); lip.translate(x + r, 0.01, z1 - 0.02); parts.push(paint(lip, col, 0.97));
  }
  return { g: merge(parts), n };
}

const crateGeo = merge([paint(slotRim(0.125, 1.02, 0.03, 1.34, 4.66, 0.2), '#ffffff'), paint(new RoundedBoxGeometry(1.36, 0.13, 1.1, 3, 0.05).translate(0, -2.3, 0), '#e9d5bb')]);
const fillGeo = slotFill(1.2, 4.58, 0.16), glowGeo = slotFill(1.62, 4.98, 0.36), waterGeo = (() => { const s = new Shape(), w = 0.53; s.moveTo(-w, 1.72); for (let i = 1; i <= 16; i++) s.lineTo(-w + (i / 16) * 2 * w, 1.72 + Math.sin((i / 16) * Math.PI * 4) * 0.06); s.lineTo(w, -2.17); s.lineTo(-w, -2.17); s.closePath(); return new ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false }); })();
const rest = new Color('#c4925f'), inside = new Color('#173a3c'), hot = new Color(), warm = new Color('#fff0c8');
const shadowTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const x = c.getContext('2d')!; const im = x.createImageData(128, 32); for (let j = 0; j < 32; j++) for (let i = 0; i < 128; i++) { const u = Math.min(1, Math.min(i, 127 - i) / 26), v = 1 - j / 31; im.data[(j * 128 + i) * 4 + 3] = 150 * u * u * (3 - 2 * u) * v * v; } x.putImageData(im, 0, 0); return new CanvasTexture(c); })();
const shade = new MeshBasicMaterial({ map: shadowTex, color: '#08191b', transparent: true, depthWrite: false });
const softTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d')!, im = x.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const a = Math.min(1, Math.min(i, 63 - i) / 13), b = Math.min(1, Math.min(j, 127 - j) / 13), k = a * b; im.data[(j * 64 + i) * 4 + 3] = 125 * k * k * (3 - 2 * k); } x.putImageData(im, 0, 0); return new CanvasTexture(c); })();
const castGeo = new PlaneGeometry(1.95, 5.1), cast = new MeshBasicMaterial({ map: softTex, color: '#08191b', transparent: true, depthWrite: false });
const bulbCols = ['#ffd08a', '#ffe3ad'].map((c) => new Color(c));

return {
  id: 'kiosk', burst: { shape: 'drop', wide: 1.0, many: 1.2, light: 0.6, inner: '#ffe0a0', tips: ['#ffe9b8', '#ffb35a', '#ffffff'] }, shells, bead: brassy,
  light: { key: ['#fff1dc', 2.3], hemi: ['#dfeaf0', '#a06a48', 1.15], rim: ['#ffc79a', 0.4], env: 0.75, bloom: 0.16, flash: 0.3 },
  // Everything calm in the sky is read blurred; only what is brighter than its surroundings (fireworks) stays sharp.
  ground: `float roofs(float x,float w,float s){float i=floor(x/w),f=fract(x/w);return mix(h21(vec2(i,s)),h21(vec2(i+1.,s)),smoothstep(.90,1.,f));}
void main(){vec2 q=vec2(v.x,max(v.y,wl+.004));vec3 soft=(textureLod(bg,q+vec2(.0015,.001),1.1).rgb+textureLod(bg,q-vec2(.0015,.001),1.1).rgb)*.5,sharp=texture2D(bg,v).rgb;
vec3 c=soft+max(sharp-soft-.03,0.)*1.5;if(v.y<wl){float d=(wl-v.y)/wl,x=v.x*asp;vec3 town=vec3(.150,.100,.125);c=mix(mix(soft,town,smoothstep(0.,.05,d)),vec3(.060,.040,.070),smoothstep(.0,.55,d));
for(int k=0;k<2;k++){float n=float(k),h=.05+n*.15+.09*roofs(x+n*3.3,.17-.04*n,4.+n),m=smoothstep(-.012,.012,d-h);c=mix(c,mix(vec3(.105,.070,.100),vec3(.055,.038,.068),n),m);
vec2 g=vec2(x,d*.62)/.020,id=floor(g);c+=m*vec3(1.,.58,.24)*.24*step(h21(id+n*9.),.09)*smoothstep(.34,.10,length(fract(g)-.5))*smoothstep(.50,.25,d)*step(h+.03,(id.y+.1)*.020/.62);}
c+=boom*.03*exp(-d*3.);}
gl_FragColor=vec4(c,1.);}`,
  dress(back, i) {
    for (const o of [back.sky, back.far, back.near, back.haze, back.lamps, back.mark]) if (o) o.visible = false;
    const f = (i.camZ + i.camZ * 1.55) / i.camZ, uni = { ...back.u, ...back.flash, seed: { value: i.index * 3.7 + 1 }, k: { value: Math.min(i.vw, i.vh * 0.62) / 390 }, vw: { value: i.vw }, vh: { value: i.vh } };
    const sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: uni, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `${NOISE}${FLASH}varying vec2 v;uniform float t,lit,asp,hor,seed,k,vw,vh;uniform vec3 b,c;
float row(float x,float w,float s){float i=floor(x/w),f=fract(x/w);float a=h21(vec2(i,s)),n=h21(vec2(i+1.,s));return mix(a,n,smoothstep(.86,1.,f));}
void main(){float base=hor+.088,y=clamp((v.y-base)/(1.-base),0.,1.);vec3 lo=mix(vec3(.60,.25,.13),c*1.4+vec3(.35,.14,.06),.25),mid=mix(vec3(.235,.115,.150),b*1.4,.15),hi=mix(vec3(.012,.062,.098),b*.6,.12);
vec3 col=mix(lo,mid,smoothstep(.04,.38,y));col=mix(col,hi,smoothstep(.26,.74,y));float cl=fbm(vec2(v.x*asp*2.2+t*.006,v.y*6.)+seed);col=mix(col,mix(lo,mid,.45),smoothstep(.45,.75,cl)*.28*smoothstep(1.,.35,y));
float px=(v.x-.5)*vw/k,py=(v.y-base)*vh/k;float far=14.+50.*row(px+70.,27.,seed),near=6.+26.*row(px+200.,37.,seed+9.);near*=mix(.45,1.,smoothstep(50.,120.,abs(px)));
col=mix(col,mix(lo,vec3(.20,.15,.22),.60),smoothstep(3.,-3.,py-far));col=mix(col,mix(lo,vec3(.075,.085,.14),.88),smoothstep(3.,-3.,py-near));
vec2 g=vec2(px,py)/vec2(15.,13.),id=floor(g);float h=h21(id+seed),on=step(h,.05+.30*lit)*smoothstep(.0,-4.,py-near+4.);col+=vec3(1.,.62,.26)*on*smoothstep(.36,.05,length(fract(g)-.5))*(.28+.30*lit)*smoothstep(.45,.8,k);
vec3 fl=vec3(0.);for(int q=0;q<4;q++){vec2 d=(v-fp[q].xy)*vec2(asp,1.);float r=length(d);fl+=fc[q]*(exp(-r*7.)*.42+exp(-r*3.)*.10);}col+=fl/(1.+1.6*max(fl.r,max(fl.g,fl.b)));gl_FragColor=vec4(col,1.);}` }));
    sky.frustumCulled = false; sky.renderOrder = -9; back.extra.add(sky);
    if (back.mark) { // the landmark as one soft warm shape
      const m = new Mesh(back.mark.geometry.clone(), new ShaderMaterial({ uniforms: uni, vertexShader: 'varying float y;varying float n;void main(){y=position.y;n=normal.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;varying float n;uniform float lit;void main(){vec3 c=mix(vec3(.15,.075,.10),vec3(.095,.055,.09),step(n,.5));c=mix(c,vec3(.95,.55,.24),(.16+.50*lit)*(.45+.55*smoothstep(110.,0.,y))*(.55+.45*step(.5,n)));gl_FragColor=vec4(c,1.);}' }));
      m.position.copy(back.mark.position); m.rotation.copy(back.mark.rotation); m.scale.copy(back.mark.scale).multiplyScalar(1.12); m.position.y += (0.088 * i.vh - 14 * Math.min(i.vw, i.vh * 0.62) / 390) * f; back.extra.add(m);
    }
  },
  tube(wet) {
    const group = new Group(), rimM = matt({ color: rest, vertexColors: true, roughness: 0.75 }), fillM = new MeshBasicMaterial({ color: inside }), glowM = new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    const rim = new Mesh(crateGeo, rimM), fill = new Mesh(fillGeo, fillM), glow = new Mesh(glowGeo, glowM); rim.position.z = -0.1; rim.castShadow = rim.receiveShadow = true; fill.position.z = -0.56; glow.position.z = -0.6; glow.renderOrder = -1;
    const top = new Mesh(new PlaneGeometry(1.06, 0.9), shade); top.position.set(0, 1.86, -0.54); // depth inside the crate
    const waterM = new MeshBasicMaterial({ color: '#1f8fd6', transparent: true, opacity: 0.58, depthWrite: false }), water = new Mesh(waterGeo, waterM), drop = new Mesh(dropGeometry, dropMaterial); water.position.z = 0.52; drop.position.set(0, -0.05, 0.85); water.renderOrder = 3; drop.renderOrder = 4; water.visible = drop.visible = wet;
    const behind = new Mesh(castGeo, cast); behind.position.set(0.12, -0.05, -0.7); behind.renderOrder = -2;
    group.add(behind, glow, fill, top, rim, water, drop);
    return { group, update(f) {
      const g = Math.min(1, f.glow), k = Math.sqrt(g); hot.copy(f.tint).lerp(warm, 0.12); rimM.color.copy(rest).lerp(hot, k); rimM.emissive.copy(hot).multiplyScalar(g * 0.62); glowM.color.copy(f.tint); glowM.opacity = g * 0.38; fillM.color.copy(inside).lerp(f.tint, g * 0.14);
      water.visible = drop.visible = f.wet > 0.001; waterM.opacity = 0.58 * f.wet; drop.scale.setScalar(Math.max(0.001, f.wet * (1.15 + Math.sin(f.time * 2.4 + f.index) * 0.04)));
    } };
  },
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, w = Math.min(c.vw - 6, c.wide + 0.62 * s), W = w / s, y0 = top - 0.95 * s, end = c.vh + 0.6 * s, th = 0.27;
    c.add(flat(W - 0.2, (end - y0) / s, 0.2), wall, cx, (y0 + end) / 2, -0.95).receiveShadow = false; { const m = c.add(new PlaneGeometry(W - 0.5, 1.5), shade, cx, top - 0.15 * s, -0.93); m.castShadow = m.receiveShadow = false; }
    for (const q of [-1, 1]) c.add(plank(0.3, (end - y0) / s, 0.9, 0.08), wood, cx + q * (w / 2 - 0.15 * s), (y0 + end) / 2, -0.55);
    const contact = (y: number, wide: number) => { const m = c.add(new PlaneGeometry(wide, 0.95), shade, cx, y + 0.2 * s, -0.9); m.castShadow = m.receiveShadow = false; };
    c.perRow.forEach((_, r) => {
      const y = top + r * (rowH + gap) + rowH, last = r === rows - 1;
      c.add(plank(W - 0.34, th, 1.75, 0.07), wood, cx, y + (th / 2 + 0.03) * s, 0.02); contact(y + (th + 0.3) * s, W - 0.5);
      if (last) { c.add(plank(W - 0.02, 0.2, 2, 0.08), cream, cx, y + (th + 0.1) * s, 0.02); const h = (end - y) / s; c.add(flat(W - 0.1, h, 0.16), front, cx, y + (th + 0.2 + h / 2) * s, 0.55); const m = c.add(new PlaneGeometry(W - 0.1, 0.6), shade, cx, y + (th + 0.48) * s, 0.57); m.castShadow = m.receiveShadow = false; }
    });
    // roof: sign beam for the fuse, then the striped cloth
    const rise = 0.62, edge = top - 0.98 * s, a = awning(W + 0.25, rise, -0.8, 0.95), roof = edge - rise * s, beam = 0.62;
    const cl = c.add(a.g, cloth, cx, edge, 0); cl.receiveShadow = false;
    c.add(plank(W + 0.06, beam, 0.34, 0.1), sign, cx, roof - (beam / 2 - 0.08) * s, -0.95); for (const q of [0, 1]) c.add(plank(W + 0.2, 0.1, 0.44, 0.04), cream, cx, roof - (q ? beam - 0.08 : -0.06) * s, -0.93);
    for (const q of [-1, 1]) c.add(new SphereGeometry(0.17, 18, 12), brassy, cx + q * (w / 2 - 0.02 * s), roof - (beam + 0.1) * s, -0.9);
    const n = a.n - 1, m = new Matrix4(), col = new Color(), bulbs = new InstancedMesh(new SphereGeometry(0.095, 14, 10), new MeshBasicMaterial(), n), caps = new InstancedMesh(new CylinderGeometry(0.07, 0.07, 0.07, 10), brassy, n), sw = (W + 0.25) / a.n;
    for (let i = 0; i < n; i++) { const [x, y] = c.world(cx + (-(W + 0.25) / 2 + (i + 1) * sw) * s, edge + 0.27 * s); m.makeScale(s, s, s).setPosition(x, y, 1.02 * s); bulbs.setMatrixAt(i, m); bulbs.setColorAt(i, bulbCols[i % 2]); m.setPosition(x, y + 0.1 * s, 1.0 * s); caps.setMatrixAt(i, m); }
    bulbs.frustumCulled = caps.frustumCulled = false; c.group.add(bulbs, caps);
    return { rope: { x0: cx - w / 2 + 0.16 * s, x1: cx + w / 2 - 0.16 * s, y: roof - (beam / 2 - 0.08) * s - 6 }, dispose() { for (const o of [bulbs, caps]) { o.geometry.dispose(); o.dispose(); } },
      update(time, party) { for (let i = 0; i < n; i++) bulbs.setColorAt(i, col.copy(bulbCols[i % 2]).multiplyScalar(1.05 + party * (0.7 + 0.9 * Math.sin(time * 8 - i * 1.1)))); bulbs.instanceColor!.needsUpdate = true; } };
  },
};
}
