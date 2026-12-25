// Parçacıklar: damla, duman, kıvılcım, yaprak, ateşböceği, nota... + yağmur + adadan dökülen şelale
const PCOL = { 1: 0xcdeef2, 2: 0xd8d2cf, 3: 0xffa53d, 4: 0x9db04a, 5: 0xd9b27c, 6: 0xe8ff8a, 7: 0xfff0c0, 8: 0xe4f4f5 };
const fx = {
  M: 1600, head: 0, init(scene) {
    const M = this.M; for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'life', 'max', 'size', 'ty', 'seed']) this[k] = new Float32Array(M); this.pos = new Float32Array(M * 3); this.c = new Float32Array(M * 4); this.s = new Float32Array(M * 2);
    const g = this.g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('aC', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('aS', new THREE.BufferAttribute(this.s, 2));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { ...U, tD: { value: R.A.depthTexture } },
      vertexShader: GL_COMMON + `in vec4 aC; in vec2 aS; out vec4 vC; out vec3 vP; flat out float vT,vS; void main(){ vC=aC; vT=aS.y; vP=position; gl_Position=aC.a<=0.?vec4(9.,9.,9.,1.):projectionMatrix*viewMatrix*vec4(position,1.); vS=max(1.,floor(aS.x/uUpp+.5)); gl_PointSize=vS; }`,
      fragmentShader: GL_COMMON + GL_LIGHT + `uniform highp sampler2D tD; in vec4 vC; in vec3 vP; flat in float vT,vS; out vec4 o; void main(){ if(texelFetch(tD,ivec2(gl_FragCoord.xy),0).r<gl_FragCoord.z-.002) discard; vec2 q=gl_PointCoord*2.-1.; int t=int(vT+.5);
if(vS>2.5&&dot(q,q)>1.) discard; float b=bayer(); if(t==2||t==8){ if(vC.a*(1.15-dot(q,q)*.45)<b*1.02) discard; } else if(vC.a<b*.5) discard;
vec3 c=vC.rgb; bool glow=t==3||t==6||t==9; if(!glow){ c=light(c,normalize(vec3(uSun.x*.4+q.x*.5,.8-q.y*.5,uSun.z*.4)),vP,0.,.1); } if(t==9){ float r=1.-length(q); r=floor(r*4.+b)/4.; if(r<=0.) discard; o=vec4(c*r*vC.a,0.); return; } o=vec4(c,1.); }`,
      transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation })); m.frustumCulled = false; scene.add(m);
    // yağmur
    const n = 420, a = new Float32Array(n * 6), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = rr(-13, 13), z = rr(-13, 13), y = rnd(); a.set([x, 0, z, x, 1, z], i * 6); s.set([y, y], i * 2); }
    const rg = new THREE.BufferGeometry; rg.setAttribute('position', new THREE.BufferAttribute(a, 3)); rg.setAttribute('aO', new THREE.BufferAttribute(s, 1));
    this.rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, transparent: true, uniforms: { ...U, tD: { value: R.A.depthTexture } }, vertexShader: GL_COMMON + `in float aO; void main(){ float t=fract(aO-uTime*1.15); float y=t*15.-.5; vec3 p=vec3(position.x,0.,position.z)+vec3(uWind.x,0.,uWind.y)*(-y*.16*uWind.w)+vec3(-uWind.x*.1*position.y*uWind.w,y+position.y*.62,-uWind.y*.1*position.y*uWind.w); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: GL_COMMON + `uniform highp sampler2D tD; out vec4 o; void main(){ if(texelFetch(tD,ivec2(gl_FragCoord.xy),0).r<gl_FragCoord.z) discard; o=vec4(uAmb*.9+vec3(.3,.36,.4),.5); }` })); this.rain.frustumCulled = false; this.rain.visible = false; scene.add(this.rain);
  },
  spawn(ty, x, y, z, vx, vy, vz, life, size, col) { const i = this.head; this.head = (i + 1) % this.M; this.x[i] = x; this.y[i] = y; this.z[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz; this.life[i] = this.max[i] = life; this.size[i] = size; this.ty[i] = ty; this.seed[i] = Math.random() * 99; _c1.set(ty === 3 || ty === 6 || ty === 9 ? col ?? PCOL[ty] : boya.hex(col ?? PCOL[ty])); this.c[i * 4] = _c1.r; this.c[i * 4 + 1] = _c1.g; this.c[i * 4 + 2] = _c1.b; },
  splash(x, y, z, k) { const n = Math.min(26, 3 + k * 5 | 0); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = Math.random() * (.4 + k * .28); this.spawn(1, x + Math.cos(a) * .08, y + .04, z + Math.sin(a) * .08, Math.cos(a) * s, 1 + Math.random() * (.8 + k * .5), Math.sin(a) * s, 1.4, .05 + Math.random() * .06); } snd.plop(k); },
  glow(i, x, y, z, r, c, a) { this.x[i] = x; this.y[i] = y; this.z[i] = z; },
  step(dt) {
    const { M, x, y, z, vx, vy, vz, life, max, size, ty, seed, pos, c, s } = this, T = time.t;
    for (let i = 0; i < M; i++) {
      if (life[i] <= 0) { c[i * 4 + 3] = 0; continue; } life[i] -= dt; const t = ty[i], f = life[i] / max[i]; let a = 1, sz = size[i];
      if (t === 1 || t === 5) { vy[i] -= 9.8 * dt; if (t === 1 && vy[i] < 0 && y[i] < 3) { const q = water.sample(x[i], z[i]); if (Math.abs(x[i]) < 13 && Math.abs(z[i]) < 13 && y[i] < Math.max(q.y, landS(x[i], z[i]))) { if (q.d > .06 && Math.random() < .5) water.splash(x[i], z[i], .18, .012); life[i] = 0; } } if (t === 5 && y[i] < landS(clamp(x[i], -12.9, 12.9), clamp(z[i], -12.9, 12.9)) + .03) { vx[i] = vy[i] = vz[i] = 0; } }
      else if (t === 2) { const w = wind.at(x[i], z[i]); vx[i] += (w * wind.dx * .55 + Math.sin(T * 1.7 + seed[i]) * .3 - vx[i]) * dt * 1.1; vz[i] += (w * wind.dz * .55 + Math.cos(T * 1.4 + seed[i]) * .3 - vz[i]) * dt * 1.1; vy[i] += (.75 - vy[i]) * dt * .7; sz *= 1 + (1 - f) * 2.6; a = f * .85; }
      else if (t === 3) { const w = wind.at(x[i], z[i]); vx[i] += (w * wind.dx * .4 + Math.sin(T * 6 + seed[i]) * 1.2 - vx[i]) * dt * 2; vz[i] += (w * wind.dz * .4 + Math.cos(T * 5 + seed[i]) * 1.2 - vz[i]) * dt * 2; a = f > .2 ? 1 : .3; }
      else if (t === 4) { // yaprak: dönerek süzülür, suya konunca akıntıyla gider
        const g = Math.abs(x[i]) < 13 && Math.abs(z[i]) < 13 ? water.sample(x[i], z[i]) : null; if (g && g.d > .03 && y[i] <= g.y + .05) { y[i] = g.y + .03; vy[i] = 0; vx[i] += (g.vx - vx[i]) * dt * 4; vz[i] += (g.vz - vz[i]) * dt * 4; } else if (g && y[i] <= g.y + .04) { vx[i] *= .8; vz[i] *= .8; vy[i] = 0; } else { const w = wind.at(x[i], z[i]); vx[i] += (w * wind.dx * .7 + Math.sin(T * 3.1 + seed[i]) * 1.3 - vx[i]) * dt * 2.2; vz[i] += (w * wind.dz * .7 + Math.cos(T * 2.7 + seed[i]) * 1.3 - vz[i]) * dt * 2.2; vy[i] += (-.75 - Math.sin(T * 6.2 + seed[i] * 2) * .7 - vy[i]) * dt * 4; } }
      else if (t === 6) { vx[i] += (Math.sin(T * .9 + seed[i]) * .6 - vx[i]) * dt; vz[i] += (Math.cos(T * .7 + seed[i] * 1.7) * .6 - vz[i]) * dt; vy[i] = Math.sin(T * 1.3 + seed[i]) * .22; a = Math.sin(T * 2.2 + seed[i] * 3) > -.1 ? Math.min(1, f * 5) : 0; }
      else if (t === 7) { vy[i] = .5; vx[i] = Math.sin(T * 4 + seed[i]) * .4; a = f; }
      else if (t === 8) { a = f * .6; sz *= 1 + (1 - f) * 1.4; vy[i] -= 1.5 * dt; }
      x[i] += vx[i] * dt; y[i] += vy[i] * dt; z[i] += vz[i] * dt; pos[i * 3] = x[i]; pos[i * 3 + 1] = y[i]; pos[i * 3 + 2] = z[i]; c[i * 4 + 3] = a; s[i * 2] = sz; s[i * 2 + 1] = t;
    }
    for (const k of ['position', 'aC', 'aS']) this.g.attributes[k].needsUpdate = true;
  }
};
// Işık haleleri (toplamalı)
const halo = { n: 14, init(scene) { const g = this.g = new THREE.BufferGeometry; this.p = new Float32Array(42); this.c = new Float32Array(56); this.s = new Float32Array(28); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('aC', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('aS', new THREE.BufferAttribute(this.s, 2)); const m = new THREE.Points(g, scene.children[0].material); m.frustumCulled = false; scene.add(m); }, set(i, v, r, col, a) { this.p.set([v.x, v.y, v.z], i * 3); _c1.set(col); this.c.set([_c1.r, _c1.g, _c1.b, a], i * 4); this.s.set([r, 9], i * 2); }, flush() { for (const k in this.g.attributes) this.g.attributes[k].needsUpdate = true; } };

function buildFall(scene) {             // debisi simülasyondan gelen, parabol çizen su perdesi
  const P = [], I = [], nx = 14, ny = 20; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) P.push(i / nx * 2 - 1, j / ny, 0); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; I.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
  const g = new THREE.BufferGeometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const u = { uFall: { value: new THREE.Vector4(0, 0, 0, 0) }, tD: { value: R.A.depthTexture } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: { ...U, ...u }, vertexShader: GL_COMMON + `uniform vec4 uFall; out vec3 vP; out vec2 vQ; void main(){ float t=position.y*1.45,s=position.x; float w=(.45+.5*uFall.w)*(1.+t*.22); vec3 p=vec3(${HALF}.-.12+uFall.x*t*(1.-.25*s*s),uFall.y-4.9*t*t+(t<.05?.03:0.),uFall.z+s*w+sin(t*5.-uTime*3.+s*2.)*.05*t); vP=p; vQ=vec2(s,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: GL_COMMON + GL_LIGHT + `uniform highp sampler2D tD; uniform vec4 uFall; in vec3 vP; in vec2 vQ; out vec4 o; void main(){ if(texelFetch(tD,ivec2(gl_FragCoord.xy),0).r<gl_FragCoord.z-.003) discard; float t=vQ.y,b=bayer(); float n=vn(vec2(vQ.x*7.,t*4.5-uTime*4.6))*.6+vn(vec2(vQ.x*15.+3.,t*8.-uTime*7.))*.4;
float d=(1.-pow(abs(vQ.x),3.))*(1.25-t*.72)*smoothstep(0.,.35,uFall.w); if(d*.75+n*.5<.52+b*.12+t*.12) discard; vec3 L=uAmb*1.1+uSunC*.75; vec3 c=n>.6?${boyaGL('selale1')}:n>.42?${boyaGL('selale2')}:${boyaGL('selale3')}; o=vec4(c*L,1.); }` }));
  m.frustumCulled = false; scene.add(m); this_fall = u.uFall.value;
}
let this_fall;
