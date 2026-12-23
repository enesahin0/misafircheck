// The tool in your hand: a photographed brush on a flexible strip, with a soft shadow and falling powder
import { LIN, hex } from './engine.js';
const SEG = 28;
export class Tools {
  constructor(eng) {
    this.e = eng; const a = []; for (let i = 0; i < SEG; i++) for (const [x, y] of [[0, i], [1, i], [0, i + 1], [1, i], [1, i + 1], [0, i + 1]]) a.push(x, y / SEG); this.strip = eng.vao(a);
    this.x = this.y = 0; this.vx = this.vy = 0; this.bx = this.by = this.bvx = this.bvy = 0; this.press = 0; this.pv = 0; this.show = 0; this.ang = .5; this.tx = {}; this.P = [];
    const gl = eng.gl; this.pb = gl.createBuffer(); this.pva = gl.createVertexArray(); gl.bindVertexArray(this.pva); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, 200 * 32, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
  }
  step(dt, gx, gy, down, sp, snap) {                       // spring-held hand, bristles lag behind it
    if (snap) { this.x = gx; this.y = gy; } const k = down ? 1 - Math.exp(-dt * 60) : 1 - Math.exp(-dt * 12), ox = this.x, oy = this.y; this.x += (gx - this.x) * k; this.y += (gy - this.y) * k;
    const vx = (this.x - ox) / Math.max(dt, .004), vy = (this.y - oy) / Math.max(dt, .004), lim = v => Math.max(-26, Math.min(26, v)), tx = down ? lim(-vx * .035) : 0, ty = down ? lim(-vy * .035) : 0, n = 4, h = dt / n;
    for (let i = 0; i < n; i++) { this.bvx += ((tx - this.bx) * 520 - this.bvx * 26) * h; this.bvy += ((ty - this.by) * 520 - this.bvy * 26) * h; this.bx += this.bvx * h; this.by += this.bvy * h; this.pv += (((down ? 1 : 0) - this.press) * 300 - this.pv * 24) * h; this.press += this.pv * h; }
  }
  emit(x, y, vx, vy, c, n) { for (let i = 0; i < n && this.P.length < 190; i++) { const a = Math.random() * 6.283, r = Math.random() * 14; this.P.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, vx: vx * .10 + (Math.random() - .5) * 34, vy: vy * .06 - Math.random() * 16, t: 0, l: .7 + Math.random() * 1.1, s: .8 + Math.random() * 2.2, c }); } }
  draw(W, H, dpr, cat, len, tip, item, light, dt, t) {
    const gl = this.e.gl, tex = this.tx[cat.sprite || 't_' + cat.id]; gl.enable(gl.BLEND);
    if (tex && this.show > .01) {
      const P = this.e.prog('tool', `#version 300 es
in vec2 p; out vec2 u; uniform vec2 uPos,uRes,uBend,uAn,uSh; uniform float uLen,uAspT,uAng,uTip,uPress;
void main(){ u=p; float k=clamp(1.-(p.y-uAn.y)/uTip,0.,1.3); float y=(p.y-uAn.y)*uLen, x=(p.x-uAn.x)*uLen*uAspT; x*=1.+uPress*.16*k; y*=1.-uPress*.10*k; y-=uPress*0.;
  float c=cos(uAng),s=sin(uAng); vec2 q=vec2(c*x+s*y,-s*x+c*y); q+=uBend*(k*k-1.)*(1.-0.)*step(0.,1.); q+=uSh*(.18+.9*max(0.,p.y-uAn.y)); q+=uPos; gl_Position=vec4(q.x/uRes.x*2.-1.,1.-q.y/uRes.y*2.,0.,1.); }`, `#version 300 es
precision highp float; in vec2 u; out vec4 o; ${LIN} uniform sampler2D tS; uniform float uShadow,uA,uTip,uLod; uniform vec2 uAn; uniform vec3 uC,uL; uniform int uMode;
void main(){ if(uShadow>.5){ float a=0.; float l=2.+3.2*clamp(u.y-uAn.y,0.,1.); for(int i=0;i<5;i++) a+=textureLod(tS,u+vec2(float(i-2)*.035,0.),l).a; o=vec4(0.,0.,0.,a/5.*.30*uA*(1.-.6*u.y)); return; }
  vec4 c=texture(tS,u); vec3 x=lin(c.rgb/max(c.a,.02)); float t=(u.y-uAn.y)/uTip; float L=lum(x);
  if(uMode==1){ float red=smoothstep(.04,.16,x.r-max(x.g,x.b)); x=mix(x,uC*clamp(L/.105,0.,1.5)+vec3(smoothstep(.16,.5,L))*.35,red); }            // the bullet takes the shade
  if(uMode==2){ float a=(1.-smoothstep(.05,.62,t))*.92; x=mix(x,uC*(.25+L*1.15),a); }                                                          // pigment on the bristles
  x*=uL; o=vec4(pow(x,vec3(1./2.2)),1.)*c.a*uA; }`);
      const o = { tS: tex.t, uRes: [W, H], uLen: len, uAspT: tex.asp, uAng: this.ang, uTip: tip, uAn: tex.an, uPress: this.press, uC: hex(item).map(v => v ** 2.2), uL: light, uA: Math.min(1, this.show), uMode: cat.id === 'lip' ? 1 : cat.id === 'cheek' || cat.id === 'eye' || cat.id === 'glow' ? 2 : 0, uBend: [this.bx, this.by], uPos: [this.x + (1 - this.press) * 3, this.y + (1 - this.press) * 9] };
      gl.bindVertexArray(this.strip.v); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      for (const s of [1, 0]) { this.e.use(P, { ...o, uShadow: s, uSh: s ? [len * .07, len * .10] : [0, 0] }); gl.drawArrays(gl.TRIANGLES, 0, this.strip.n); }
    }
    if (this.P.length) {
      const a = new Float32Array(200 * 8); let n = 0; for (const p of this.P) { p.t += dt; p.vx += (Math.sin(p.y * .03 + t * 2.1) * 22 - p.vx * 1.9) * dt; p.vy += (46 - p.vy * 1.5) * dt; p.x += p.vx * dt; p.y += p.vy * dt; const f = Math.min(1, p.t * 8) * Math.max(0, 1 - p.t / p.l); a.set([p.x, p.y, p.s * dpr * 1.6, f * .55, ...p.c, 0], n++ * 8); } this.P = this.P.filter(p => p.t < p.l);
      const Q = this.e.prog('dust', `#version 300 es
layout(location=0) in vec4 p; layout(location=1) in vec4 q; out vec4 c; uniform vec2 uRes; void main(){ c=vec4(q.rgb,p.w); gl_PointSize=p.z; gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.); }`, `#version 300 es
precision highp float; in vec4 c; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(c.rgb,1.)*c.a*exp(-d*d*2.6)*step(d,1.); }`);
      gl.bindVertexArray(this.pva); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, a); this.e.use(Q, { uRes: [W, H] }); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, n);
    }
    gl.disable(gl.BLEND);
  }
}
