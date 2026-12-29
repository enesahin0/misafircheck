// Uygulama internetsiz çalışsın diye three.js ve yazı tiplerini www/vendor içine kopyalar.
import { cpSync, mkdirSync } from 'node:fs';
const kopyala = (a, b) => cpSync(`node_modules/${a}`, `www/vendor/${b}`, { recursive: true });
mkdirSync('www/vendor/font', { recursive: true });
kopyala('three/build/three.module.js', 'three.module.js');
kopyala('three/build/three.core.js', 'three.core.js');
kopyala('three/examples/jsm/controls/OrbitControls.js', 'OrbitControls.js');
kopyala('three/LICENSE', 'THREE-LICENSE.txt');
for (const [aile, agirlik] of [['alegreya', 700], ['alegreya-sans', 400], ['alegreya-sans', 700]])
  for (const alt of ['latin', 'latin-ext'])
    kopyala(`@fontsource/${aile}/files/${aile}-${alt}-${agirlik}-normal.woff2`, `font/${aile}-${alt}-${agirlik}.woff2`);
