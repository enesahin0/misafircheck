/** New York as a pop-art comic: ink lines, printed dots, flat colours. The board is a page, every container a panel. */
import { Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry } from 'three';
import { makeRng } from '../core/rng';
import { cityAt } from '../game/city';
import { PAINTS } from '../game/textures';
import { merge, paint } from '../gfx/trace';
import { dots, dropGeo, flatInk, flatShape, hang, hideCity, layer, lined, mark, plate, polygon, round, sheet, soak, solid, type Ctx } from './flat';
import type { Look } from './look';
import './comic.css';

const INK = '#11122b', CUT = 0.66;
export function comicLook(): Look {
  // ---------- shells: inked stickers with one hard shadow ----------
  const FACE = ['#ff3b4a', '#ffc811', '#1fc06a', '#1eb6ff', '#8f55f5', '#ff66bd', '#ff7d12', '#ffffff', '#2f5bff'], SHADE = ['#c4122f', '#e08d00', '#0c8a4d', '#0a7fd0', '#5e2cc4', '#d43290', '#cc4d00', '#b9c6ea', '#1734c2'];
  const sticker = (face: string, shade: string, extra: ReturnType<typeof mark>) => merge([
    paint(plate(0.99, 0.95, 0.27, 0.5), INK), paint(plate(0.85, 0.81, 0.2, 0.04).translate(0, 0, 0.27), shade), paint(solid(round(0.79, 0.72, 0.18), 0.03).translate(-0.03, 0.045, 0.3), face),
    paint(solid(polygon([-0.34, 0.2, -0.34, 0.27, -0.24, 0.355, -0.13, 0.355, -0.22, 0.31, -0.29, 0.25]), 0.02).translate(0, 0, 0.33), '#ffffff'), ...extra]);
  const shells = {
    colors: PAINTS.map((p, i) => sticker(FACE[i], SHADE[i], p.symbol === 'ring' ? mark('ring', 0.29, 0.335, 0.03, INK) : [...mark(p.symbol, p.symbol === 'triangle' || p.symbol === 'star' ? 0.37 : 0.335, 0.33, 0.02, INK, 0, p.symbol === 'triangle' ? -0.04 : 0), ...mark(p.symbol, 0.255, 0.355, 0.03, '#ffffff', 0, p.symbol === 'triangle' ? -0.04 : 0)])),
    hidden: sticker('#3a3f7c', '#23265a', [...mark('q', 0.29, 0.34, 0.1, INK, 0.015, 0.02), ...mark('q', 0.25, 0.37, 0.08, '#ffd21f', 0, 0.045)]),
    mat: flatInk(), hot: new MeshBasicMaterial({ color: new Color('#fff3b0').multiplyScalar(1.5) }),
  };
  const ink = new MeshBasicMaterial({ color: INK }), red = new MeshBasicMaterial({ color: '#ef3340' }), white = new MeshBasicMaterial({ color: '#fff9ea' }), blue = new MeshBasicMaterial({ color: '#2b6cf0' });
  // printed page: flat yellow with a few orange dots running out of two corners
  const page = new ShaderMaterial({ uniforms: { size: { value: [1, 1] } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 p;uniform vec2 size;void main(){vec2 q=p/.27;q.x+=mod(floor(q.y),2.)*.5;float k=smoothstep(.15,1.,p.x/size.x*.55-p.y/size.y*.75+.42);float r=.46*k,d=length(fract(q)-.5),w=fwidth(d);float n=smoothstep(r+w,r-w,d)*step(.05,r);gl_FragColor=vec4(mix(vec3(1.10,.715,.085),vec3(1.06,.53,.05),n*.62),1.);}' });

  // ---------- one panel, frame and drop shadow in a single quad ----------
  const panelGeo = new PlaneGeometry(2.1, 5.5), dropG = merge(dropGeo(INK, '#22a8ff', '#ffffff'));
  const panel = () => new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { g: { value: 0 }, tint: { value: new Color() }, t: { value: 0 }, wet: { value: 0 }, rays: { value: 1 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;uniform float g,t,wet,rays;uniform vec3 tint;float box(vec2 q,vec2 b){vec2 d=abs(q)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){const vec2 B=vec2(.67,2.37);float d=box(p,B),s=box(p-vec2(.10,-.10),B),w=fwidth(d)*.8;vec3 ink=vec3(.0055,.006,.024);
float halo=.17*g+.02*g*sin(t*9.);vec4 c=vec4(ink,smoothstep(w,-w,min(s,d)));if(g>.01){float h=smoothstep(w,-w,d-halo);c=mix(c,vec4(tint,1.),h);c=mix(c,vec4(ink,1.),smoothstep(w,-w,d-.012));c=mix(c,vec4(ink,1.),smoothstep(w*1.4,0.,abs(d-halo)-.022)*step(.4,g));}
vec3 f=vec3(.96,.92,.80);vec2 q=p/.165;q.x+=mod(floor(q.y),2.)*.5;float r=.44*smoothstep(1.1,-2.6,p.y),e=length(fract(q)-.5),ew=fwidth(e);f=mix(f,mix(vec3(.60,.74,.86),vec3(.25,.62,.95),wet),smoothstep(r+ew,r-ew,e)*step(.05,r)*.75);
float a=atan(p.x,p.y+.2)*2.5465+t*.12,st=abs(fract(a)-.5),sw=2.6*fwidth(p.x)/max(length(p+vec2(0.,.2)),.03);vec3 ray=mix(tint,vec3(1.,.97,.86),mix(.80,smoothstep(.25-sw,.25+sw,st)*.72,rays));f=mix(f,ray,smoothstep(.05,.5,g));
c=mix(c,vec4(f,1.),smoothstep(w,-w,d+.085));if(c.a<.01)discard;gl_FragColor=c;}` });

  return {
    id: 'comic', burst: { shape: 'spike', wide: 1.5, line: 1, ink: '#11122b', light: 0, inner: '#ffd21f', tips: ['#ffffff', '#ff3b4a', '#1eb6ff'] }, skin: true, shells, bead: red,
    light: { key: ['#fff6ea', 2.2], hemi: ['#ffffff', '#9aa6ff', 1.4], rim: ['#ffffff', 0], env: 0.2, bloom: 0.14, flash: 0.2 },
    ground: 'void main(){vec3 c=texture2D(bg,v).rgb;c+=boom*.02;gl_FragColor=vec4(c,1.);}',
    dress(back, q) {
      hideCity(back); const s = sheet(q, CUT), { c, W, H, k, R } = s, rng = makeRng(q.index * 91 + 7), base = q.vh * 0.378 * R;
      // sky: flat blue, printed dots melt into violet and pink towards the roofs
      c.fillStyle = '#141b63'; c.fillRect(0, 0, W, H);
      c.save(); c.translate(W / 2, base - 40 * k); c.fillStyle = '#1b2478'; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 900 * k, Math.sin(a) * 900 * k); c.lineTo(Math.cos(a + 0.175) * 900 * k, Math.sin(a + 0.175) * 900 * k); c.fill(); } c.restore();
      dots(c, W, base + 20 * k, 9.5 * k, '#3d2f9e', (_, y) => (y / base - 0.42) * 1.9); dots(c, W, base + 20 * k, 9.5 * k, '#7a3aa8', (_, y) => (y / base - 0.68) * 2.6);
      c.fillStyle = '#fff6d8'; for (let i = 0; i < 15; i++) { const x = rng() * W, y = rng() * base * 0.55, r = (2 + rng() * 3.4) * k; c.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2, d = j % 2 ? r * 0.34 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); }
      const mx = W * 0.15, my = base * 0.52, mr = 27 * k;
      layer(s, (a) => { a.fillStyle = '#ffd42a'; a.beginPath(); a.arc(mx, my, mr, 0, 7); a.fill(); }, INK, 2.4 * k, (a) => { dots(a, W, base, 6 * k, '#ff9a1f', (x, y) => ((x - mx) * 0.7 + (y - my)) / mr * 0.75 - 0.02); }, [mx - mr * 1.3, my - mr * 1.3, mr * 2.6, mr * 2.6]);
      const cloud = (x: number, y: number, z: number) => layer(s, (a) => { a.fillStyle = '#5d6be0'; a.beginPath(); a.arc(x - 24 * z, y - 8 * z, 12 * z, 0, 7); a.arc(x - 4 * z, y - 16 * z, 17 * z, 0, 7); a.arc(x + 19 * z, y - 9 * z, 13 * z, 0, 7); a.rect(x - 24 * z, y - 10 * z, 43 * z, 14 * z); a.fill(); }, INK, 2.2 * k, (a) => dots(a, W, base, 6 * k, '#3a45b8', (_, yy) => (yy - y + 14 * z) / (22 * z)), [x - 44 * z, y - 40 * z, 88 * z, 56 * z]);
      cloud(W * 0.87, base * 0.5, 1.05 * k); cloud(W * 0.04, base * 0.77, 0.9 * k);
      hang(back, s, CUT, -9, 0.6);

      // roofs in front of the fireworks
      const f = sheet(q, CUT), tower = (a: Ctx, x: number, y: number, z: number) => { a.fillStyle = '#b4533f'; a.fillRect(x - 9 * z, y - 30 * z, 18 * z, 17 * z); a.beginPath(); a.moveTo(x - 11 * z, y - 30 * z); a.lineTo(x, y - 41 * z); a.lineTo(x + 11 * z, y - 30 * z); a.fill(); a.lineWidth = 2 * z; a.strokeStyle = INK; for (const d of [-7, 0, 7]) { a.beginPath(); a.moveTo(x + d * z, y - 13 * z); a.lineTo(x + d * z, y); a.stroke(); } a.beginPath(); a.moveTo(x - 9 * z, y - 24 * z); a.lineTo(x + 9 * z, y - 24 * z); a.moveTo(x - 9 * z, y - 18 * z); a.lineTo(x + 9 * z, y - 18 * z); a.lineWidth = z; a.stroke(); };
      const row = (lo: number, hi: number, cols: string[], win: boolean) => {
        for (let x = -12 * k; x < W;) {
          const w = (24 + rng() * 22) * k, mid = Math.abs(x + w / 2 - W / 2) < 74 * k, h = (lo + rng() * (hi - lo)) * k * (win && mid ? 0.4 : 1), y = base - h, col = cols[Math.floor(rng() * cols.length)], t = rng(), X = x;
          layer(f, (a) => { if (win && t < 0.4 && !mid) tower(a, X + w * 0.45, y, 0.85 * k); a.fillStyle = col; a.fillRect(X, y, w, base - y + 60 * k); if (t > 0.72) a.fillRect(X + w * 0.25, y - 8 * k, w * 0.5, 9 * k); }, INK, 1.7 * k, (a) => {
            a.fillStyle = 'rgba(14,14,60,.42)'; a.fillRect(X + w * 0.74, y, w, h + 60 * k); if (!win) return;
            for (let yy = y + 7 * k; yy < base - 4 * k; yy += 11 * k) for (let xx = X + 5 * k; xx < X + w * 0.74 - 6 * k; xx += 8.5 * k) { a.fillStyle = rng() < 0.22 + q.lit * 0.4 ? '#ffd42a' : 'rgba(14,14,60,.5)'; a.fillRect(xx, yy, 4.6 * k, 6.4 * k); }
          }, [X - 12 * k, y - 44 * k, w + 24 * k, H]); x += w;
        }
      };
      row(44, 96, ['#4a3aa6', '#5a3fae', '#40389a'], false);
      const city = cityAt(q.index), S = 1.18 * k;
      layer(f, (a) => { a.translate(W / 2, base + 3 * k); a.scale(S, S); a.fillStyle = a.strokeStyle = q.lit > 0.95 ? '#ffd42a' : '#ffb32e'; lined(a, INK, 1.7, (z) => city.landmark(z, '#fff')); }, INK, 2.6 * k, (a) => { dots(a, W, base + 10 * k, 5.6 * k, '#f0592b', (x, y) => ((y - base) / (110 * k) + 1) * 0.55 + (((x - W / 2) / (24 * k)) % 2) * 0.1 - 0.08); a.fillStyle = 'rgba(17,18,43,.8)'; for (let y = base - 8 * k; y > base - 98 * k; y -= 9 * k) for (let x = W / 2 - 66 * k; x < W / 2 + 70 * k; x += 7 * k) a.fillRect(x, y, 2.4 * k, 4.4 * k); });
      row(16, 54, ['#2a5fd0', '#3a4cc4', '#7b3fb8', '#c23b7c'], true);
      // the street, seen on the menu: kerb, road and a cab
      const z = f.c, y0 = base + 6 * k; z.fillStyle = INK; z.fillRect(0, y0, W, 3 * k); z.fillStyle = '#5a62b8'; z.fillRect(0, y0 + 3 * k, W, 15 * k); z.fillStyle = INK; z.fillRect(0, y0 + 18 * k, W, 3 * k); z.fillStyle = '#262a6e'; z.fillRect(0, y0 + 21 * k, W, H);
      dots(z, W, H, 9.5 * k, '#1c1f58', (_, y) => (y < y0 + 26 * k ? 0 : (y - y0 - 40 * k) / (150 * k))); z.fillStyle = '#ffd42a'; for (let i = 0; i < 7; i++) { z.save(); z.translate((i * 58 + 26) * k, y0 + 84 * k); z.transform(1, 0, -0.5, 1, 0, 0); z.fillRect(0, 0, 32 * k, 6 * k); z.restore(); }
      layer(f, (a) => {
        a.translate(W * 0.3, y0 + 62 * k); a.scale(k * 1.12, k * 1.12); a.fillStyle = '#ffd21f'; a.beginPath(); a.moveTo(-58, 0); a.lineTo(-58, -17); a.quadraticCurveTo(-56, -23, -40, -24); a.lineTo(-27, -40); a.quadraticCurveTo(-24, -43, -18, -43); a.lineTo(14, -43); a.quadraticCurveTo(21, -43, 25, -38); a.lineTo(36, -24); a.quadraticCurveTo(57, -22, 59, -14); a.lineTo(59, 0); a.closePath(); a.fill(); a.fillStyle = '#fff'; a.fillRect(-12, -51, 20, 8);
        a.fillStyle = INK; for (const x of [-34, 34]) { a.beginPath(); a.arc(x, 0, 12, 0, 7); a.fill(); } a.fillStyle = '#e8ecff'; for (const x of [-34, 34]) { a.beginPath(); a.arc(x, 0, 5.5, 0, 7); a.fill(); }
        a.fillStyle = '#9fe0ff'; a.strokeStyle = INK; a.lineWidth = 2; for (const p of [[-30, -25, -20, -38, -4, -38, -4, -25], [1, -25, 1, -38, 15, -38, 25, -25]]) { a.beginPath(); for (let i = 0; i < 8; i += 2) a.lineTo(p[i], p[i + 1]); a.closePath(); a.fill(); a.stroke(); }
        a.fillStyle = INK; for (let i = 0; i < 15; i++) a.fillRect(-52 + i * 7, i % 2 ? -17 : -14, 3.5, 3); a.fillStyle = '#ff5a3c'; a.fillRect(-58, -14, 5, 6); a.fillStyle = '#fff'; a.fillRect(53, -14, 6, 6);
      }, INK, 2.4 * k);
      { const u = z.createLinearGradient(0, H * 0.8, 0, H - 3); u.addColorStop(0, 'rgba(26,28,80,0)'); u.addColorStop(1, 'rgb(26,28,80)'); z.fillStyle = u; z.fillRect(0, H * 0.8, W, H); }
      hang(back, f, CUT, 6, 0.32);
    },
    tube(wet) {
      const group = new Group(), m = panel(), body = new Mesh(panelGeo, m); body.position.z = -0.56; body.renderOrder = -1; group.add(body);
      const water = wet ? soak({ col: '#1787f5', line: INK, waves: false, half: 0.55, low: -2.2, high: 1.66, alpha: 0.5, y: 1.85, drop: dropG, dropMat: shells.mat }) : null; if (water) group.add(water.group);
      const hint = new Color('#ff3d6e'), sky = new Color('#5f8bff');
      return { group, update(f) {
        // the pale hint is invisible on a yellow page, so it is printed in hot pink; the white shell gets a blue ray
        const pale = f.tint.r > 0.95 && f.tint.g > 0.6 && f.tint.b > 0.15, ring = f.tint.b > 0.95 && f.tint.g > 0.8, u = m.uniforms;
        u.g.value = Math.min(1.3, f.glow * (pale ? 1.5 : 1)); (u.tint.value as Color).copy(ring ? sky : pale ? hint : f.tint); u.rays.value = pale ? 0 : 1; u.t.value = f.time; u.wet.value = f.wet; water?.set(f.wet, f.time, f.index);
      } };
    },
    rack(c) {
      const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 18, c.wide + 0.55 * s), W = w / s, y0 = top - 0.98 * s, y1 = top + h + 0.42 * s, cy = (y0 + y1) / 2, a = W / 2, b = (y1 - y0) / s / 2;
      const quad = (e: number) => flatShape(polygon([-a - e, -b - e + 0.02, a + e, -b - e - 0.1, a + e, b + e - 0.02, -a - e, b + e + 0.12]));
      const star = (n: number, r: number, q: number) => { const p: number[] = []; for (let i = 0; i < n * 2; i++) { const t = (i / n) * Math.PI, d = i % 2 ? q : r * (i % 4 ? 0.86 : 1); p.push(Math.cos(t) * d, Math.sin(t) * d); } return flatShape(polygon(p)); };
      // bursts that peek out behind two corners
      for (const [x, y, k, m] of [[cx + w / 2 - 0.5 * s, y0 + 0.1 * s, 1, red], [cx - w / 2 + 0.55 * s, y1 - 0.12 * s, 0.8, blue]] as const) { c.add(star(13, 1.66 * k, 1.16 * k), ink, x, y, -1.2); c.add(star(13, 1.5 * k, 1.04 * k), m, x, y, -1.16); c.add(star(13, 1.16 * k, 0.8 * k), white, x, y, -1.12); }
      c.add(quad(0.13), ink, cx + 0.13 * s, cy + 0.13 * s, -1.05); c.add(quad(0.12), ink, cx, cy, -1); page.uniforms.size.value = [a * 2, b * 2]; c.add(quad(0), page, cx, cy, -0.96);
      const rx = w / 2 - 0.42 * s, y = y0 + 0.3 * s, ball = new SphereGeometry(0.21, 18, 12);
      for (const q of [-1, 1]) { c.add(ball.clone(), ink, cx + q * rx, y, -0.46); c.add(ball.clone().scale(0.72, 0.72, 0.72), red, cx + q * rx, y, -0.36); } ball.dispose();
      return { rope: { x0: cx - rx, x1: cx + rx, y } };
    },
  };
}
