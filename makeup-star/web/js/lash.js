// Lashes and brow hairs are real strands: rooted on the lid edge, closing with it, thickened by the mascara you brush on
import { DIST } from './face.js';
import { LIN, LID } from './engine.js';
const SEG = 8;
export class Lashes {
  constructor(eng) { this.e = eng; this.n = 0; }
  fit(W, mk) {
    const a = []; let seed = 11; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, row = (e, s, k) => { const x = Math.max(0, Math.min(62.999, s * 63)), i = x | 0, f = x - i, r = W.rows; return r[e * 64 + i][k] * (1 - f) + r[e * 64 + i + 1][k] * f; };
    const strand = (ro, rs, kind, e, L, sp, u, v, sd) => { for (let i = 0; i < SEG; i++) for (const [t, q] of [[i, -1], [i, 1], [i + 1, -1], [i, 1], [i + 1, 1], [i + 1, -1]]) a.push(...ro, ...rs, t / SEG, q, sd, kind * 2 + e, L, sp, u, v); };
    for (let e = 0; e < 2; e++) {
      const x0 = W.eye[e * 4], x1 = W.eye[e * 4 + 1], out = Math.sign(x1 - x0), X = s => x0 + (x1 - x0) * s;
      for (const [kind, N] of [[0, 104], [1, 44]]) for (let i = 0; i < N; i++) {
        const s = kind ? .20 + .80 * (i + R() * .9) / N : .07 + .95 * (i + R() * .9) / N, c = Math.min(1, s), G = Math.floor(i / 3 + .2), g = ((G * 37) % 101) / 101, x = X(s), yo = row(e, c, kind ? 1 : 0) + (s > 1 ? (s - 1) * .01 : 0) + (kind ? .0008 : .0006), ys = row(e, c, 2) + (kind ? .0022 : .0002), up = Math.sin(Math.PI * Math.pow(c, .75) * .92 + .08), jit = .72 + R() * .42;
        const L = kind ? (.0085 + .0095 * Math.pow(c, .8)) * (.55 + R() * .6) : (.0150 + .0170 * Math.pow(c, .9) + .006 * up) * (R() < .25 ? .5 + R() * .3 : .8 + R() * .32); strand(W.at(x, yo), W.at(x, ys), kind, e, L, out * ((c - .38) * 1.15 + (g - .5) * .30 + (R() - .5) * .20), x, row(e, c, 2), g + R() * .02);
      }
    }
    // brows: short hairs leaning the way they grow
    const br = []; for (let j = 0; j < 312; j++) for (let i = 0; i < 208; i++) if (mk[(j * 208 + i) * 4 + 2] > 175) br.push([(i + .5) / 208, (j + .5) / 312]);
    for (let k = 0; k < 420 && br.length; k++) { const p = br[R() * br.length | 0], u = p[0] + (R() - .5) / 208, v = p[1] + (R() - .5) / 312, e = u < W.mid ? 0 : 1, out = e ? 1 : -1, f = Math.min(1, Math.abs(u - W.mid) / .24); if (f < .4 && R() < .6) continue; const P = W.at(u, v); strand(P, P, 2, e, (.010 + R() * .011) * (1 - .35 * f), out * (.25 + 1.45 * Math.pow(f, .8) + (R() - .5) * .35), u, v, R()); }
    const gl = this.e.gl; if (this.v) { gl.deleteVertexArray(this.v); gl.deleteBuffer(this.b); } this.v = gl.createVertexArray(); this.b = gl.createBuffer(); gl.bindVertexArray(this.v); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); [[3, 0], [3, 12], [4, 24], [4, 40]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 56, o); }); gl.bindVertexArray(null); this.n = a.length / 14;
  }
  draw(o) {
    if (!this.n) return; const gl = this.e.gl, P = this.e.prog('lash', `#version 300 es
layout(location=0) in vec3 aO; layout(location=1) in vec3 aS; layout(location=2) in vec4 aT; layout(location=3) in vec4 aL; uniform mat4 uM; uniform vec4 uView,uPressP,uPressV; uniform float uAsp1,uPx,uBefore; uniform vec2 uBlink; uniform sampler2D tAux; out vec4 v; out float w;
vec3 curve(float t,float a0,float a1,float sp,float L,vec3 r){ float n=max(abs(a1-a0),.01),k=a0+(a1-a0)*t; float so=(sin(k)-sin(a0))/(a1-a0+sign(a1-a0)*.0001),su=-(cos(k)-cos(a0))/(a1-a0+sign(a1-a0)*.0001); return r+L*vec3(sin(sp)*so,-su-0.,-cos(sp)*so); }
void main(){ int kind=int(aT.w+.1)/2,e=int(aT.w+.1)%2; float bk=e==0?uBlink.x:uBlink.y; vec4 ax=textureLod(tAux,kind==2?aL.zw:vec2(aL.z,aL.w),0.)*(1.-uBefore); float m=kind==2?ax.b:clamp(ax.r*1.1,0.,1.); if(kind==1) m*=.75; float t=aT.x,L=aL.x,sp=aL.y; vec3 r=mix(aO,aS,kind<2?bk:0.); float a0,a1;
  if(kind==0){ a0=mix(-.30,-.95,bk); a1=mix(1.05+.45*fract(aT.z*17.3)+.25*m,.10+.2*m,bk); L*=1.+.32*m; sp+=(fract(aT.z*42.67)-.5)*-.10*m; } else if(kind==1){ a0=-.35; a1=-1.35; L*=1.+.2*m; } else { a0=0.; a1=0.; }
  vec3 p,q; if(kind==2){ vec3 d=vec3(sin(sp),-cos(sp),0.); float h=sin(min(1.,t*1.1)*2.6)*.0032; p=r+d*L*t+vec3(0.,0.,-h-.0008); q=r+d*L*(t+.05)+vec3(0.,0.,-sin(min(1.,(t+.05)*1.1)*2.6)*.0032-.0008); p.z+=abs(sp)*.0; } else { p=curve(t,a0,a1,sp,L,r); q=curve(t+.05,a0,a1,sp,L,r); p.z-=.0012; q.z-=.0012; }
  vec3 dd=r-uPressP.xyz; vec3 mv=uPressV.xyz*exp(-dot(dd,dd)/(uPressP.w*uPressP.w)); p+=mv; q+=mv;
  vec4 A=uM*vec4(p,1.),B=uM*vec4(q,1.); vec2 g=normalize(B.xy/B.z-A.xy/A.z+1e-7); float wd=(kind==2?.00036:(kind==1?.00026:.00036))*(1.-.88*t*t)*(1.+(kind==2?.7:1.0)*m*(1.-.4*t)); float mn=uPx*.55; w=min(1.,wd/mn); wd=max(wd,mn); A.xy+=vec2(-g.y,g.x)*aT.y*wd; v=vec4(t,m,aT.z,float(kind));
  vec2 E=vec2(A.x/A.z*${DIST}+.5,A.y/A.z*${DIST}*uAsp1+.5); vec2 s=(E-uView.xy)/uView.zw; gl_Position=vec4(s.x*A.z,-s.y*A.z,(A.z-${DIST}-.003)*.5*A.z,A.z); }`, `#version 300 es
precision highp float; in vec4 v; in float w; out vec4 o; ${LIN} uniform vec3 uHairC,uLashC,uBrowC,uKeyC,uAmbC,uGrade; uniform float uK,uExpo; void main(){ bool brow=v.w>1.5; vec3 c=brow?mix(uHairC*1.5,uBrowC*.55,min(1.,v.y)*.8):mix(uHairC*.8+.004,uLashC*.5+.0025,smoothstep(.05,.5,v.y)); c*=mix(vec3(1.),uAmbC+uKeyC*.6,uK)*uExpo*uGrade; float a=(brow?mix(.38,.75,min(1.,v.y)):mix(.80,.97,v.y))*w*(1.-smoothstep(.80,1.,v.x)*.8)*(brow?smoothstep(0.,.2,v.x):1.); o=vec4(pow(c,vec3(1./2.2))*a,a); }`);
    this.e.use(P, o); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindVertexArray(this.v); gl.drawArrays(gl.TRIANGLES, 0, this.n); gl.depthMask(true); gl.disable(gl.BLEND);
  }
}
