/* Işık, yansıma ortamı ve malzemeler: parlak oyuncak plastiği görünümü */
'use strict';
const MAT = {};
function makeStudio(renderer) {
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  /* yumuşak kutu ışıklı küçük bir stüdyo → plastik parlamaları buradan gelir */
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 16, 12), new THREE.MeshBasicMaterial({ color: 0x8fb4e8, side: THREE.BackSide })));
  const panel = (x, y, z, s, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0, 30, 0, 34, 0xffffff); panel(-30, 10, 10, 18, 0xfff0dc); panel(30, 6, -10, 14, 0xdce9ff); panel(0, -30, 0, 70, 0xc9a98a);
  const pm = new THREE.PMREMGenerator(renderer);
  const envMap = pm.fromScene(env, .04).texture;
  pm.dispose();
  MAT.plastic = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3, metalness: 0, envMap, envMapIntensity: .42 });
  MAT.world = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: 0, envMap, envMapIntensity: .28 });
  MAT.metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .2, metalness: .85, envMap, envMapIntensity: 1 });
  MAT.glass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .05, metalness: .2, envMap, envMapIntensity: 1.3, transparent: true, opacity: .42 });
  return envMap;
}
function addLights(scene, span = 30) {
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x8a6a90, .34));
  const sun = new THREE.DirectionalLight(0xfff1d8, 1.35);
  sun.position.set(-24, 36, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 140 });
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  return sun;
}
function skyTexture(top, mid, low) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(.45, mid); gr.addColorStop(1, low);
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  return t;
}
