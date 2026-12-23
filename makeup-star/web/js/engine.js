// Photographic make-up engine. The face is a photograph; pigment is laid over it in linear light,
// keyed to the photo's own shading, so pores, lashes and highlights stay where the camera saw them.
export const PW = 768, PH = 1152;                                  // paint resolution (image space)
export const LAYERS = ['base', 'cheek', 'glow', 'eye', 'lip', 'aux']; // aux: r lashes, g liner, b brow

const VS = `#version 300 es
in vec2 p; out vec2 u; void main(){ u=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;
const LIN = `vec3 lin(vec3 c){ return pow(c,vec3(2.2)); } float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p),hash(p+17.17)); }`;
// eyelid geometry: per eye a strip of (upper open, lower open, closed, crease/brow) heights along s
const LID = `uniform sampler2D tLid; uniform vec4 uEye[2]; uniform float uLidY; // x inner, x outer, unused, unused
vec4 lidAt(int e,float s){ return textureLod(tLid,vec2((clamp(s,0.,1.)*63.+.5)/64.,(float(e)+.5)/2.),0.)+uLidY; }
float sOf(int e,float x){ return (x-uEye[e].x)/(uEye[e].y-uEye[e].x); }`;

export class Engine {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) throw Error('webgl2');
    this.canvas = canvas; this.half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear'); this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    this.quad = this.vao([-1, -1, 3, -1, -1, 3]); this.progs = {}; this.undoStack = [];
    this.L = {}; for (const n of LAYERS) this.L[n] = this.target(PW, PH);
    this.tmp = this.target(PW, PH);
  }
  vao(a) { const gl = this.gl, v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return { v, n: a.length / 2 }; }
  prog(k, vs, fs) {
    if (this.progs[k]) return this.progs[k]; const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(k + ': ' + gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(k + ': ' + gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i); u[n.name.replace('[0]', '')] = { l: gl.getUniformLocation(p, n.name), t: n.type, s: n.size }; } return this.progs[k] = { p, u };
  }
  use(P, o) {
    const gl = this.gl; gl.useProgram(P.p); let unit = 0;
    for (const k in P.u) { const { l, t, s } = P.u[k], v = o[k]; if (v === undefined) continue;
      if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); }
      else if (t === gl.INT) gl.uniform1i(l, v); else if (t === gl.FLOAT) s > 1 ? gl.uniform1fv(l, v) : gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else if (t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(l, false, v); }
  }
  target(w, h) { const gl = this.gl, t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); this.half ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); this.par(gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, f, w, h }; }
  par(min) { const gl = this.gl; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
  image(src, mip) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) { gl.generateMipmap(gl.TEXTURE_2D); } this.par(mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return t; }
  // a woman's head: position (3 floats), normal (4 bytes), which photograph covers it best (4 bytes)
  head(buf, nv, nt) { const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); const b = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(buf, 0, nv * 24), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(buf, nv * 24, nt * 12), gl.STATIC_DRAW);
    for (const [k, n, t, m, o] of [[0, 3, gl.FLOAT, false, 0], [1, 3, gl.BYTE, true, 12], [2, 4, gl.UNSIGNED_BYTE, true, 16], [3, 4, gl.BYTE, true, 20]]) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, n, t, m, 24, o); } gl.bindVertexArray(null); return { v, n: nt * 3, free: () => { gl.deleteVertexArray(v); gl.deleteBuffer(b); gl.deleteBuffer(i); } }; }
  floats(w, h, a) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, a); this.par(gl.LINEAR); return t; }

  // ---- painting -------------------------------------------------------------------------------------
  clear(names = LAYERS) { const gl = this.gl; for (const n of names) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.L[n].f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  copy(a, b) { const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, a.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, b.f); gl.blitFramebuffer(0, 0, PW, PH, 0, 0, PW, PH, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  snapshot(names, note) { let s; if (this.undoStack.length > 5) { s = this.undoStack.shift(); } s = s || { pool: [] }; const pool = [...(s.pool || []), ...(s.saved || []).map(x => x[1])]; s = { note, pool, saved: names.map(n => { const t = pool.pop() || this.target(PW, PH); this.copy(this.L[n], t); return [n, t]; }) }; this.undoStack.push(s); }
  undo() { const s = this.undoStack.pop(); if (!s) return null; for (const [n, t] of s.saved) this.copy(t, this.L[n]); (this.free = this.free || []).push(...s.saved.map(x => x[1]), ...s.pool); return s; }
  // segment a→b between two points on the skin (3D), so the brush keeps its size round the cheek and over the nose
  stroke(layer, w, a, b, o) {
    const gl = this.gl, P = this.prog('stroke', VS, `#version 300 es
precision highp float; in vec2 u; out vec4 o; ${LIN} ${LID}
uniform sampler2D tMask,tZone,tZ; uniform vec3 uA,uB,uA2,uB2; uniform float uR,uFlow,uHard,uGrain,uSeed; uniform int uKind,uErase; uniform vec3 uC[4]; uniform vec4 uChan; uniform vec2 uAsp;
float seg(vec3 p,vec3 a,vec3 b){ vec3 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-9),0.,1.); return length(p-a-d*t); }
void main(){
  float z=texture(tZ,u).r+4.5; vec3 p=vec3((u.x-.5)*z/4.5,(u.y-.5)/uAsp.x*z/4.5,z); float d=min(seg(p,uA,uB),seg(p,uA2,uB2))/uR; if(d>1.) discard; float f=mix(exp(-d*d*3.2)-.04,1.-smoothstep(.72,1.,d),uHard); f=max(f,0.)*uFlow;
  float n=hash(floor(u*vec2(${PW}.,${PH}.))+uSeed); f*=mix(1.,.35+1.3*n,uGrain);
  vec4 m=texture(tMask,u),zn=texture(tZone,u); vec3 c=uC[0]; float skin=max(m.g,max(m.r,m.b*.7));
  if(uErase==1){ o=vec4(0.,0.,0.,f); return; }
  if(uKind==0||uKind==1) f*=skin; else if(uKind==4) f*=skin;
  else if(uKind==2){ int e=u.x<.5?0:1; if(uEye[1].x<uEye[0].x) e=1-e; float s=sOf(e,u.x); vec4 l=lidAt(e,s); float h=(l.z-u.y)/max(l.z-l.w,.01);     // h 0 lash line .. 1 brow
    vec3 c0=c; vec3 lid=mix(uC[3],uC[0],smoothstep(.02,.34,s)); lid=mix(lid,uC[1],smoothstep(.34,.70,h)*smoothstep(.10,.4,s)); c=mix(lid,uC[2],smoothstep(.58,1.02,s+h*.22-.05)*(1.-smoothstep(.62,1.,h))); c=mix(c0,c,smoothstep(.05,.5,zn.r)); f*=max(skin,zn.r); }
  else if(uKind==5) f*=1.;
  if(uChan.x+uChan.y+uChan.z>0.){ o=uChan*f; return; }
  o=vec4(lin(c)*f,f);
}`);
    const W = this.woman, L = this.L[layer]; gl.bindFramebuffer(gl.FRAMEBUFFER, L.f); gl.viewport(0, 0, PW, PH); gl.enable(gl.BLEND);
    const ch = o.chan || [0, 0, 0, 0], aux = ch[0] + ch[1] + ch[2] > 0;
    if (aux) { gl.colorMask(!!ch[0], !!ch[1], !!ch[2], false); if (o.erase) gl.blendFuncSeparate(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); } else gl.blendFunc(o.erase ? gl.ZERO : gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (aux && o.erase) gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    const cols = o.cols || ['#000']; this.use(P, { tMask: W.mask, tZone: W.zone, tZ: W.tz, uA: W.at(...a), uB: W.at(...b), uA2: o.sym ? W.at(W.mid * 2 - a[0], a[1]) : [9, 9, 9], uB2: o.sym ? W.at(W.mid * 2 - b[0], b[1]) : [9, 9, 9], tLid: W.lid, uEye: W.eye, uLidY: W.lidY, uR: o.r / W.asp, uFlow: o.flow, uHard: o.hard || 0, uGrain: o.grain || 0, uSeed: Math.random() * 90, uKind: o.kind, uErase: o.erase ? 1 : 0, uC: [0, 1, 2, 3].flatMap(i => hex(cols[i] || cols[0])), uChan: ch, uAsp: [W.asp, 1] });
    // only touch the pixels under the brush
    const R = o.r * 1.12, box = (p, q) => { const x0 = (Math.min(p[0], q[0]) - R / W.asp) * PW, x1 = (Math.max(p[0], q[0]) + R / W.asp) * PW, y0 = (Math.min(p[1], q[1]) - R) * PH, y1 = (Math.max(p[1], q[1]) + R) * PH; return [Math.floor(x0), Math.floor(y0), Math.ceil(x1 - x0) + 1, Math.ceil(y1 - y0) + 1]; };
    gl.enable(gl.SCISSOR_TEST); const boxes = [box(a, b)]; if (o.sym) boxes.push(box([W.mid * 2 - a[0], a[1]], [W.mid * 2 - b[0], b[1]])); gl.bindVertexArray(this.quad.v);
    if (o.sym && Math.abs(a[0] - W.mid) < R / W.asp * 1.2 + Math.abs(a[0] - b[0])) boxes.splice(0, 2, [0, Math.min(boxes[0][1], boxes[1][1]), PW, Math.max(boxes[0][3], boxes[1][3])]);
    for (const x of boxes) { gl.scissor(...x); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
}
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export { VS, LIN, LID };
