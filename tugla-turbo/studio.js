/* Malzemeler, kapalı hava ışığı ve hafif son işlem */
'use strict';
const MAT = {};
function makeStudio(renderer) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  /* bulutlu gökyüzü yansıması: ıslak asfalt ve parlak tuğla buradan ışık alır */
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 16, 12), new THREE.MeshBasicMaterial({ color: 0x77838d, side: THREE.BackSide })));
  const panel = (x, y, z, w, h, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0, 30, 0, 34, 34, 0xe4ebf0); panel(-30, 9, 8, 30, 8, 0xc9d2d8); panel(30, 7, -8, 30, 8, 0xaab6c0); panel(0, -30, 0, 70, 70, 0x3a3f34);
  const pm = new THREE.PMREMGenerator(renderer);
  const envMap = pm.fromScene(env, .03).texture;
  pm.dispose();
  MAT.envMap = envMap;
  const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, envMap, ...o });
  MAT.plastic = std({ roughness: .26, metalness: .06, envMapIntensity: .8 });
  MAT.world = std({ roughness: .85, metalness: 0, envMapIntensity: .25 });
  MAT.metal = std({ roughness: .22, metalness: .9, envMapIntensity: 1.2 });
  MAT.glass = std({ roughness: .05, metalness: .5, envMapIntensity: 1.4, transparent: true, opacity: .5 });
  MAT.glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
}
function addLights(scene, th) {
  scene.add(new THREE.HemisphereLight(th.hemiSky, th.hemiGround, th.hemi));
  const sun = new THREE.DirectionalLight(th.sun, th.sunPower);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 140 });
  sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
  scene.add(sun, sun.target);
  return sun;
}

/* ---------- Son işlem: doğrusal HDR → pozlama, yumuşak tepe, sRGB, renk düzenleme ---------- */
function makePost(renderer) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); scene.add(quad);
  const gl2 = renderer.capabilities.isWebGL2;
  const main = gl2 ? new THREE.WebGLMultisampleRenderTarget(4, 4, { type: THREE.HalfFloatType }) : new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const final = new THREE.ShaderMaterial({
    uniforms: { t: { value: null }, rain: { value: 0 }, time: { value: 0 }, exposure: { value: 1 }, tint: { value: new THREE.Vector3(1, 1, 1) } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D t; uniform float rain,time,exposure; uniform vec3 tint;
     float h(float n){ return fract(sin(n)*43758.5453); }
     void main(){
       vec2 q=v-.5; vec3 c=texture2D(t,v).rgb*exposure;
       vec3 over=max(c-.55,0.); c=min(c,.55)+.45*(1.-exp(-over/.6));
       c=pow(max(c,0.),vec3(1./2.2));
       c=mix(c,c*c*(3.-2.*c),.3);
       float l=dot(c,vec3(.3,.59,.11));
       c=mix(vec3(l),c,.96);
       c*=mix(vec3(.93,1.,1.07),tint,smoothstep(.1,.65,l));
       if(rain>0.){ vec2 p=v*vec2(120.,8.); p.x+=p.y*.6; p.y+=time*19.; vec2 id=floor(p); vec2 fr=fract(p);
         float drop=step(.9,h(id.x*12.9+id.y*78.2))*smoothstep(.1,0.,abs(fr.x-.5))*smoothstep(0.,.5,fr.y)*smoothstep(1.,.5,fr.y); c+=vec3(.6,.66,.72)*drop*rain*.3; }
       c*=1.-.45*smoothstep(.3,.85,length(q*vec2(1.,1.15)));
       c+=(h(dot(v,vec2(91.7,373.1)))-.5)/255.;
       gl_FragColor=vec4(c,1.);
     }`
  });
  quad.material = final;
  return {
    setSize(w, h) { main.setSize(w, h); },
    render(sc, camera, rain = 0, time = 0, grade = null) {
      renderer.setRenderTarget(main); renderer.render(sc, camera);
      const u = final.uniforms;
      u.t.value = main.texture; u.rain.value = rain; u.time.value = time % 100;
      u.exposure.value = grade ? grade.exposure : 1; u.tint.value.fromArray(grade ? grade.tint : [1.02, 1, .98]);
      renderer.setRenderTarget(null); renderer.render(scene, cam);
    }
  };
}
