/* Işık, yansıma, malzemeler ve sinematik son işlem (parlama + kenar bulanıklığı + vinyet) */
'use strict';
const MAT = {};
function makeStudio(renderer) {
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 16, 12), new THREE.MeshBasicMaterial({ color: 0x2c3446, side: THREE.BackSide })));
  const panel = (x, y, z, w, h, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0, 30, 0, 26, 26, 0xc9d6ee); panel(-30, 8, 6, 30, 7, 0xffa668); panel(30, 8, -6, 30, 7, 0x5fb4e8); panel(0, 7, -30, 24, 4, 0x9fb6c8);
  const pm = new THREE.PMREMGenerator(renderer);
  const envMap = pm.fromScene(env, .03).texture;
  pm.dispose();
  const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, envMap, ...o });
  MAT.plastic = std({ roughness: .24, metalness: .08, envMapIntensity: .85 });
  MAT.world = std({ roughness: .55, metalness: .04, envMapIntensity: .4 });
  MAT.road = std({ roughness: .16, metalness: .4, envMapIntensity: .9 });
  MAT.dirt = std({ roughness: .7, metalness: .05, envMapIntensity: .3 });
  MAT.metal = std({ roughness: .18, metalness: .92, envMapIntensity: 1.3 });
  MAT.glass = std({ roughness: .04, metalness: .5, envMapIntensity: 1.6, transparent: true, opacity: .5 });
  MAT.glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  MAT.far = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false });
  MAT.farGlow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false });
}
function addLights(scene, th) {
  scene.add(new THREE.HemisphereLight(th.hemiSky, th.hemiGround, th.hemi));
  const sun = new THREE.DirectionalLight(th.sun, th.sunPower);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 160 });
  sun.shadow.bias = -.0005; sun.shadow.normalBias = .04;
  scene.add(sun, sun.target);
  return sun;
}
function skyTexture(stops) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach((s, i) => gr.addColorStop([0, .28, .46, 1][i], s));
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  /* fırtına bulutları */
  for (let i = 0; i < 90; i++) {
    const x = (i * 97.3) % 512, y = 20 + (i * 53.7) % 200, r = 20 + (i * 31) % 60;
    const dark = i % 3 ? 'rgba(10,14,22,' : 'rgba(190,200,215,';
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, dark + (i % 3 ? '.22)' : '.09)')); rg.addColorStop(1, dark + '0)');
    g.fillStyle = rg; g.save(); g.translate(x, y); g.scale(2.2, .55); g.translate(-x, -y); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  return t;
}

/* ---------- Son işlem ---------- */
function makePost(renderer) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); scene.add(quad);
  const gl2 = renderer.capabilities.isWebGL2;
  const target = (ms) => {
    const t = ms && gl2 ? new THREE.WebGLMultisampleRenderTarget(4, 4) : new THREE.WebGLRenderTarget(4, 4);
    t.texture.encoding = THREE.sRGBEncoding; return t;
  };
  const main = target(true), a = target(false), b = target(false);
  const vert = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const pass = (uniforms, frag) => new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: 'varying vec2 v; ' + frag, depthTest: false, depthWrite: false });
  const bright = pass({ t: { value: null } }, 'uniform sampler2D t; void main(){ vec3 c=texture2D(t,v).rgb; float l=max(c.r,max(c.g,c.b)); float s=l-min(c.r,min(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.7,1.,l)*(.2+s),1.); }');
  const blur = pass({ t: { value: null }, d: { value: new THREE.Vector2() } }, 'uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.070; gl_FragColor=vec4(c,1.); }');
  const final = pass({ t: { value: null }, g: { value: null }, px: { value: new THREE.Vector2() }, speed: { value: 0 }, rain: { value: 0 }, time: { value: 0 } },
    `uniform sampler2D t,g; uniform vec2 px; uniform float speed,rain,time;
     float h(float n){ return fract(sin(n)*43758.5453); }
     void main(){
       vec2 q=v-.5; float edge=smoothstep(.33,.52,abs(q.y));
       vec3 c=texture2D(t,v).rgb;
       float k=edge*1.5; if(k>0.){ c=(c+texture2D(t,v+px*vec2(k,k)*2.).rgb+texture2D(t,v-px*vec2(k,k)*2.).rgb+texture2D(t,v+px*vec2(-k,k)*2.).rgb+texture2D(t,v+px*vec2(k,-k)*2.).rgb)/5.; }
       if(speed>0.01){ float r=smoothstep(.2,.7,length(q))*speed; vec3 s=c; for(int i=1;i<5;i++) s+=texture2D(t,v-q*float(i)*.018*r).rgb; c=mix(c,s/5.,min(1.,r*2.)); }
       c+=texture2D(g,v).rgb*1.4;
       c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
       c=mix(c,c*c*(3.-2.*c),.3);
       if(rain>0.){ for(int i=0;i<2;i++){ float f=float(i); vec2 p=v*vec2(90.+f*50.,7.+f*3.); p.x+=p.y*.9; p.y+=time*(17.+f*6.); vec2 id=floor(p); vec2 fr=fract(p);
           float drop=step(.86,h(id.x*12.9+id.y*78.2+f))*smoothstep(.12,0.,abs(fr.x-.5))*smoothstep(0.,.5,fr.y)*smoothstep(1.,.5,fr.y); c+=vec3(.5,.6,.72)*drop*rain*.45; } }
       c*=1.-.55*smoothstep(.32,.8,length(q*vec2(1.,.9)));
       gl_FragColor=vec4(c,1.);
     }`);
  const run = (mat, to) => { quad.material = mat; renderer.setRenderTarget(to); renderer.render(scene, cam); };
  return {
    setSize(w, h) {
      main.setSize(w, h); const sw = Math.max(4, w >> 2), sh = Math.max(4, h >> 2);
      a.setSize(sw, sh); b.setSize(sw, sh); final.uniforms.px.value.set(1 / w, 1 / h);
    },
    render(sc, camera, speed = 0, rain = 0, time = 0) {
      renderer.setRenderTarget(main); renderer.render(sc, camera);
      bright.uniforms.t.value = main.texture; run(bright, a);
      for (const k of [1, 2]) {
        blur.uniforms.t.value = a.texture; blur.uniforms.d.value.set(k / a.width, 0); run(blur, b);
        blur.uniforms.t.value = b.texture; blur.uniforms.d.value.set(0, k / a.height); run(blur, a);
      }
      final.uniforms.t.value = main.texture; final.uniforms.g.value = a.texture;
      final.uniforms.speed.value = speed; final.uniforms.rain.value = rain; final.uniforms.time.value = time % 100;
      run(final, null);
    }
  };
}
