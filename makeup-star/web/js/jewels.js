// Earrings hang from the lobes on a real pendulum: they lag, swing and settle as the head turns
import { DIST } from './face.js';
import { LIN } from './engine.js';
const ring = (R, r, n = 72, k = 14) => { const v = [], t = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { const a = i / n * 6.28318, b = j / k * 6.28318, c = R + r * Math.cos(b); v.push(r * Math.sin(b), R - c * Math.cos(a), c * Math.sin(a), Math.sin(b), -Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a)); } for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const p = i * (k + 1) + j; t.push(p, p + k + 1, p + 1, p + 1, p + k + 1, p + k + 2); } return [v, t]; };
const ball = (r, y, n = 28) => { const v = [], t = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const a = i / n * 3.14159, b = j / n * 6.28318, x = Math.sin(a) * Math.cos(b), z = Math.sin(a) * Math.sin(b), q = Math.cos(a); v.push(x * r, y - q * r, z * r, x, -q, z); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const p = i * (n + 1) + j; t.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2); } return [v, t]; };
export class Jewels {
  constructor(eng) { this.e = eng; this.k = { hoop: this.mesh(...ring(.040, .0036)), pearl: this.mesh(...ball(.0135, .0135)) }; this.s = [0, 1].map(() => ({ x: 0, z: 0, vx: 0, vz: 0, p: null, pv: null })); }
  mesh(v, t) { const gl = this.e.gl, a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(t), gl.STATIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); } gl.bindVertexArray(null); return { v: a, n: t.length }; }
  fit(W) { this.W = W; for (const s of this.s) { s.x = s.z = s.vx = s.vz = 0; s.p = s.pv = null; } }
  step(dt, { R, t }) {
    if (!this.W?.jewel) return; this.W.lobe.forEach((l, i) => { const s = this.s[i], p = R.map((r, j) => r[0] * l[0] + r[1] * l[1] + r[2] * l[2] + t[j]), v = s.p ? p.map((x, j) => (x - s.p[j]) / dt) : [0, 0, 0], a = s.pv ? v.map((x, j) => (x - s.pv[j]) / dt) : [0, 0, 0]; s.p = p; s.pv = v; const lim = x => Math.max(-60, Math.min(60, x)), n = 4, h = dt / n; for (let k = 0; k < n; k++) { s.vx += (-lim(a[0]) * 9 - s.x * 170 - s.vx * 3.2) * h; s.vz += (-lim(a[2]) * 9 - s.z * 170 - s.vz * 3.2) * h; s.x += s.vx * h; s.z += s.vz * h; } s.x = Math.max(-1, Math.min(1, s.x)); s.z = Math.max(-1, Math.min(1, s.z)); });
  }
  draw(o) {
    const W = this.W, m = this.k[W?.jewel]; if (!m) return; const gl = this.e.gl, P = this.e.prog('jewel', `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat4 uM; uniform vec4 uView; uniform float uAsp1; uniform vec3 uAt,uSw; out vec3 n,v;
void main(){ mat3 R=mat3(uM); vec3 p=aP,m=aN; float c=cos(uSw.z),s=sin(uSw.z); p.xz=mat2(c,s,-s,c)*p.xz; m.xz=mat2(c,s,-s,c)*m.xz; vec3 q=R*p; n=R*m; float ax=uSw.x,az=uSw.y; q.xy=mat2(cos(ax),-sin(ax),sin(ax),cos(ax))*q.xy; n.xy=mat2(cos(ax),-sin(ax),sin(ax),cos(ax))*n.xy; q.zy=mat2(cos(az),-sin(az),sin(az),cos(az))*q.zy; n.zy=mat2(cos(az),-sin(az),sin(az),cos(az))*n.zy;
  vec3 w=(uM*vec4(uAt,1.)).xyz+q; v=w; vec2 e=vec2(w.x/w.z*${DIST}+.5,w.y/w.z*${DIST}*uAsp1+.5); vec2 k=(e-uView.xy)/uView.zw; gl_Position=vec4(k.x*w.z,-k.y*w.z,(w.z-${DIST})*.5*w.z,w.z); }`, `#version 300 es
precision highp float; in vec3 n,v; out vec4 o; ${LIN} uniform vec3 uKeyD,uKeyC,uAmbC,uGrade,uBg; uniform float uK,uExpo,uPearl;
vec3 env(vec3 d,float r){ vec3 k=normalize(mix(vec3(-.35,.45,.82),uKeyD,uK)); float s=smoothstep(.80-r*.5,.93+r*.05,dot(d,k)); vec3 c=mix(uBg*.55,uBg*1.5,smoothstep(-.6,.9,d.y))*mix(vec3(1.),uAmbC*1.8,uK); c*=mix(1.,.25,smoothstep(.55,.2,abs(d.x))*(1.-r)); return c+s*mix(vec3(3.2),uKeyC*2.6,uK); }
void main(){ vec3 N=normalize(vec3(n.x,-n.y,-n.z)),V=normalize(vec3(-v.x,v.y,v.z)); if(dot(N,V)<0.) N=-N; vec3 R=reflect(-V,N); float f=pow(1.-max(dot(N,V),0.),5.); vec3 c;
  if(uPearl>.5){ vec3 k=normalize(mix(vec3(-.35,.45,.82),uKeyD,uK)); float d=max(0.,dot(N,k)*.6+.4); c=vec3(.80,.74,.68)*(d*mix(vec3(1.),uKeyC,uK)*.8+mix(vec3(.2),uAmbC*.5,uK)); c+=vec3(.10,.04,.08)*pow(1.-dot(N,V),2.); c+=env(R,.5)*(.05+.5*f)+env(R,0.)*.07; } else c=env(R,.12)*mix(vec3(.95,.62,.25),vec3(1.),f);
  c*=uExpo*uGrade; c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.4,lum(c))); o=vec4(pow(max(c,0.),vec3(1./2.2)),1.); }`);
    gl.bindVertexArray(m.v); W.lobe.forEach((l, i) => { const s = this.s[i]; this.e.use(P, { ...o, uAt: l, uSw: [s.x, s.z, (i ? -1 : 1) * .35], uPearl: W.jewel === 'pearl' ? 1 : 0 }); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); });
  }
}
