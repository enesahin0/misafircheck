// Loose hairs over the photographed hair: thin strands rooted in the scalp that trail behind the head when it turns
import { DIST } from './face.js';
import { LIN } from './engine.js';
const SEG = 9;
export class Hair {
  constructor(eng) { this.e = eng; this.w = [0, 0, 0]; this.vw = [0, 0, 0]; this.n = 0; }
  fit(W, buf) {
    const gl = this.e.gl, nv = W.nv, f = new Float32Array(buf, 0, nv * 5), b = new Int8Array(buf, 0, nv * 20), ub = new Uint8Array(buf, 0, nv * 20), roots = [], chin = (W.chin - .5) / W.asp, curly = W.hairKind === 'curly'; let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < nv; i++) if (ub[i * 20 + 19] < 12 && f[i * 5 + 1] < chin - .14 && f[i * 5 + 2] < W.pivot[2] + .34 && (f[i * 5 + 2] > W.pivot[2] - .16 || b[i * 20 + 13] < -40)) roots.push(i);
    const N = curly ? 2600 : 1500, a = [], bun = [W.pivot[0], W.pivot[1] + (W.iris[0][1] - .5) / W.asp + .06, W.pivot[2] + .42];
    for (let s = 0; s < N && roots.length; s++) {
      const i = roots[R() * roots.length | 0], p = [f[i * 5], f[i * 5 + 1], f[i * 5 + 2]], n = [b[i * 20 + 12] / 127, b[i * 20 + 13] / 127, b[i * 20 + 14] / 127]; let d = bun.map((x, k) => x - p[k] + (R() - .5) * (curly ? 2 : .34)); const l0 = Math.hypot(...d); d = d.map(x => x / l0); const dn = d[0] * n[0] + d[1] * n[1] + d[2] * n[2]; d = d.map((x, k) => x - n[k] * dn * .96); const l1 = Math.hypot(...d) || 1; d = d.map(x => x / l1);
      let c = [n[1] * d[2] - n[2] * d[1], n[2] * d[0] - n[0] * d[2], n[0] * d[1] - n[1] * d[0]], len = curly ? .012 + R() * .022 : .06 + R() * .13, lift = curly ? .008 + R() * .012 : .001 + R() * R() * R() * .020, bend = (R() - .5) * (curly ? 1.6 : .9), tw = R() * 6.28, sh = .55 + R() * .9;
      if (!curly && p[2] < W.pivot[2] - .08) { len *= .3; lift *= .5; bend *= .3; } const pt = t => { const u = curly ? Math.sin(t * 5 + tw) * .006 : Math.sin(t * 4 + tw) * .0018; return p.map((x, k) => x + d[k] * len * t + c[k] * (bend * len * t * t + u) + n[k] * (lift * Math.sin(Math.min(1, t * 1.15) * 2.4) + .0005)); };
      for (let k = 0; k < SEG; k++) for (const t of [k / SEG, (k + 1) / SEG]) a.push(...pt(t), t, sh);
    }
    if (this.v) { gl.deleteVertexArray(this.v); gl.deleteBuffer(this.b); } this.v = gl.createVertexArray(); this.b = gl.createBuffer(); gl.bindVertexArray(this.v); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12); gl.bindVertexArray(null); this.n = a.length / 5;
  }
  step(dt, turn) { const t = [-turn.vy * .00035, turn.vp * .00035, 0].map(x => Math.max(-.03, Math.min(.03, x))); for (let i = 0; i < 2; i++) { this.vw[i] += ((t[i] - this.w[i]) * 110 - this.vw[i] * 7) * dt; this.w[i] += this.vw[i] * dt; } }
  draw(o, t) {
    if (!this.n) return; const gl = this.e.gl, P = this.e.prog('hair', `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec2 aT; uniform mat4 uM; uniform vec4 uView; uniform float uAsp1,uT; uniform vec3 uW; out vec2 t;
void main(){ vec4 q=uM*vec4(aP,1.); float k=aT.x*aT.x; q.xy+=uW.xy*k+vec2(sin(uT*.9+aP.y*17.),cos(uT*.7+aP.x*13.))*.0009*k; t=aT; vec2 e=vec2(q.x/q.z*${DIST}+.5,q.y/q.z*${DIST}*uAsp1+.5); vec2 s=(e-uView.xy)/uView.zw; gl_Position=vec4(s.x*q.z,-s.y*q.z,(q.z-${DIST})*.5*q.z,q.z); }`, `#version 300 es
precision highp float; in vec2 t; out vec4 o; ${LIN} uniform vec3 uC,uKeyC,uAmbC,uGrade; uniform float uK,uExpo; void main(){ vec3 c=uC*t.y*mix(vec3(1.),uAmbC+uKeyC*.6,uK)*uExpo*uGrade; float a=.42*(1.-smoothstep(.55,1.,t.x))*smoothstep(0.,.08,t.x); o=vec4(pow(c,vec3(1./2.2))*a,a); }`);
    this.e.use(P, { ...o, uW: this.w, uT: t }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindVertexArray(this.v); gl.drawArrays(gl.LINES, 0, this.n); gl.depthMask(true); gl.disable(gl.BLEND);
  }
}
