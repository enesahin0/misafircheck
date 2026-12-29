/* Plastik tuğla geometrisi ve malzemeleri. Birim: 1 = bir düğme aralığı, plaka yüksekliği = 0.4 */
'use strict';
const PH = 0.4;

function roundedBox(w, h, d, r = 0.09) {
  const g = new THREE.BoxGeometry(w, h, d, 5, 5, 5).toNonIndexed();
  const p = g.attributes.position, n = g.attributes.normal;
  const half = [w / 2, h / 2, d / 2];
  r = Math.min(r, w / 2, h / 2, d / 2);
  const v = [0, 0, 0], c = [0, 0, 0];
  for (let i = 0; i < p.count; i++) {
    const src = [p.getX(i), p.getY(i), p.getZ(i)];
    for (let k = 0; k < 3; k++) {
      /* 5 bölmeli ızgarayı köşe yuvarlamasına göre yeniden dağıt */
      const step = Math.round((src[k] / half[k] + 1) * 2.5);
      const inner = half[k] - r;
      v[k] = [-half[k], -inner - r * .5, -inner, inner, inner + r * .5, half[k]][step];
      c[k] = Math.max(-inner, Math.min(inner, v[k]));
    }
    let dx = v[0] - c[0], dy = v[1] - c[1], dz = v[2] - c[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;
    p.setXYZ(i, c[0] + dx * r, c[1] + dy * r, c[2] + dz * r);
    n.setXYZ(i, dx, dy, dz);
  }
  return g;
}

const GEO = {};
const cached = (key, make) => GEO[key] || (GEO[key] = make());
const boxGeo = (w, h, d, r) => cached(`b${w},${h},${d},${r}`, () => roundedBox(w, h, d, r));
const studGeo = () => cached('stud', () => {
  const pts = [[0, .22], [.24, .22], [.29, .19], [.3, .14], [.3, 0]].map(p => new THREE.Vector2(p[0], p[1])).reverse();
  return new THREE.LatheGeometry(pts, 14).toNonIndexed();
});
const cylGeo = (rt, rb, h, seg = 18) => cached(`c${rt},${rb},${h},${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg).toNonIndexed());
const sphGeo = (r, half) => cached(`s${r},${half}`, () => new THREE.SphereGeometry(r, 20, 14, 0, Math.PI * 2, 0, half ? Math.PI / 2 : Math.PI).toNonIndexed());
/* Eğimli tuğla: -z (ön) tarafa alçalır */
const slopeGeo = (w, h, d) => cached(`sl${w},${h},${d}`, () => {
  const x = w / 2, z = d / 2, lip = Math.min(.28, h * .4), back = z - Math.min(1, d * .35);
  const prof = [[-z, 0], [z, 0], [z, h], [back, h], [-z, lip]];
  const pos = [];
  const tri = (a, b, c) => pos.push(...a, ...b, ...c);
  for (let i = 0; i < prof.length; i++) {
    const [z1, y1] = prof[i], [z2, y2] = prof[(i + 1) % prof.length];
    tri([-x, y1, z1], [x, y2, z2], [x, y1, z1]); tri([-x, y1, z1], [-x, y2, z2], [x, y2, z2]);
  }
  for (let i = 1; i < prof.length - 1; i++) {
    const a = prof[0], b = prof[i], c = prof[i + 1];
    tri([x, a[1], a[0]], [x, c[1], c[0]], [x, b[1], b[0]]);
    tri([-x, a[1], a[0]], [-x, b[1], b[0]], [-x, c[1], c[0]]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
});

/* Çok sayıda parçayı tek çizime birleştirir */
class Builder {
  constructor() { this.pos = []; this.nor = []; this.col = []; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = null) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
    if (parent) m.premultiply(parent);
    const nm = new THREE.Matrix3().getNormalMatrix(m);
    const c = new THREE.Color(color).convertSRGBToLinear();
    const p = geo.attributes.position, n = geo.attributes.normal, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); this.pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); this.nor.push(v.x, v.y, v.z);
      this.col.push(c.r, c.g, c.b);
    }
  }
  get empty() { return !this.pos.length; }
  mesh(material, shadow = true) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, material);
    mesh.castShadow = shadow; mesh.receiveShadow = shadow;
    return mesh;
  }
  /* uzak manzara için hafif tuğla */
  low(color, x, y, z, w, hPlates, d, studs = false, parent = null) {
    const h = hPlates * PH;
    this.add(cached(`l${w},${h},${d}`, () => new THREE.BoxGeometry(w - .05, h - .03, d - .05).toNonIndexed()), color, x, y + h / 2, z, 0, 0, 0, parent);
    if (studs) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++)
      this.add(cylGeo(.3, .3, .2, 7), color, x - w / 2 + .5 + i, y + h + .06, z - d / 2 + .5 + j, 0, 0, 0, parent);
  }
  /* köşesi (cx, y, cz) merkezli, düğmeli tuğla */
  brick(color, x, y, z, w, hPlates, d, studs = true, parent = null) {
    const h = hPlates * PH;
    this.add(boxGeo(w - .03, h - .015, d - .03, .09), color, x, y + h / 2, z, 0, 0, 0, parent);
    if (studs) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++)
      this.add(studGeo(), color, x - w / 2 + .5 + i, y + h - .02, z - d / 2 + .5 + j, 0, 0, 0, parent);
  }
}
