// Karınca modeli (hazır yürüyüş kareleri) ve tek tek karıncaların davranışı.
import * as THREE from 'three';

const KARE = 6;

function birlestir(parcalar) {
  const pos = [], nor = [];
  for (const g of parcalar) {
    const d = g.index ? g.toNonIndexed() : g;
    pos.push(...d.attributes.position.array); nor.push(...d.attributes.normal.array);
  }
  const b = new THREE.BufferGeometry();
  b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  b.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return b;
}
function elips(rx, ry, rz, x, y, z) {
  return new THREE.SphereGeometry(1, 10, 7).scale(rx, ry, rz).translate(x, y, z);
}
function cubuk(a, b, r) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va);
  const g = new THREE.CylinderGeometry(r * 0.7, r, d.length(), 4, 1, true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  const o = va.add(vb).multiplyScalar(0.5);
  return g.translate(o.x, o.y, o.z);
}

// Baş +z yönünde, ayaklar y=0'da, boy yaklaşık 1 birim.
export function karincaGeometri(evre, { kralice = false, bas = 1 } = {}) {
  const p = [
    elips(0.11 * bas, 0.085 * bas, 0.13 * bas, 0, 0.2, 0.33),
    elips(0.085, 0.08, 0.17, 0, 0.2, 0.08),
    elips(0.04, 0.06, 0.04, 0, 0.2, -0.11),
    kralice ? elips(0.2, 0.17, 0.4, 0, 0.23, -0.52) : elips(0.14, 0.12, 0.21, 0, 0.21, -0.33)
  ];
  if (kralice) p.push(elips(0.11, 0.11, 0.17, 0, 0.23, 0.08));
  for (const y of [-1, 1]) {
    p.push(elips(0.028, 0.028, 0.028, y * 0.095 * bas, 0.23, 0.37));
    const dirsek = [y * 0.17, 0.33, 0.52];
    p.push(cubuk([y * 0.04, 0.24, 0.43], dirsek, 0.016));
    p.push(cubuk(dirsek, [y * 0.25, 0.17 + 0.03 * Math.sin(evre * Math.PI * 2 + y), 0.7], 0.012));
    p.push(cubuk([y * 0.045, 0.17, 0.43], [y * 0.015, 0.14, 0.54], 0.022));
    for (let i = 0; i < 3; i++) {
      // Üçayak yürüyüşü: bir yanın ön-arka bacakları diğer yanın ortasıyla birlikte hareket eder.
      const faz = evre * Math.PI * 2 + ((i + (y > 0 ? 1 : 0)) % 2) * Math.PI;
      const adim = Math.sin(faz) * 0.09, kalk = Math.max(0, Math.cos(faz)) * 0.07;
      const kok = [y * 0.05, 0.18, 0.16 - i * 0.09];
      const diz = [y * 0.27, 0.3 + kalk * 0.5, 0.27 - i * 0.22 + adim * 0.5];
      const ayak = [y * (0.38 + (i === 1 ? 0.06 : 0)), kalk, 0.4 - i * 0.37 + adim];
      p.push(cubuk(kok, diz, 0.026), cubuk(diz, ayak, 0.018));
    }
  }
  return birlestir(p);
}

const _m = new THREE.Matrix4(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _s = new THREE.Vector3();
export function yonMatrisi(pos, ileri, normal, olcek, hedef = _m) {
  _y.copy(normal);
  _z.copy(ileri).addScaledVector(_y, -ileri.dot(_y));
  if (_z.lengthSq() < 1e-6) _z.set(1, 0, 0).addScaledVector(_y, -_y.x);
  _z.normalize(); _x.crossVectors(_y, _z);
  return hedef.makeBasis(_x, _y, _z).scale(_s.setScalar(olcek)).setPosition(pos);
}

export class KarincaGorunumu {
  constructor(sahne, renk, bas = 1, kapasite = 260) {
    this.mat = new THREE.MeshStandardMaterial({ color: renk, roughness: 0.32, metalness: 0.15 });
    this.kareler = Array.from({ length: KARE }, (_, i) => {
      const m = new THREE.InstancedMesh(karincaGeometri(i / KARE, { bas }), this.mat, kapasite);
      m.frustumCulled = false; m.castShadow = true; sahne.add(m); return m;
    });
    this.yuk = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 7, 5), new THREE.MeshStandardMaterial({ roughness: 0.7 }), kapasite);
    this.yuk.frustumCulled = false; this.yuk.setColorAt(0, new THREE.Color()); sahne.add(this.yuk);
    this.kralice = new THREE.Mesh(karincaGeometri(0.1, { kralice: true }), this.mat);
    this.kralice.matrixAutoUpdate = false; this.kralice.castShadow = true; sahne.add(this.kralice);
    this.sahne = sahne;
  }
  ciz(ajanlar) {
    const say = new Array(KARE).fill(0); let y = 0;
    const p = new THREE.Vector3(), renk = new THREE.Color();
    for (const a of ajanlar) {
      const k = Math.floor(a.faz * KARE) % KARE;
      this.kareler[k].setMatrixAt(say[k]++, yonMatrisi(a.p, a.ileri, a.n, a.olcek));
      if (a.yuk != null) {
        p.copy(a.p).addScaledVector(a.ileri, 0.55 * a.olcek).addScaledVector(a.n, 0.2 * a.olcek);
        this.yuk.setMatrixAt(y, yonMatrisi(p, a.ileri, a.n, a.olcek));
        this.yuk.setColorAt(y++, renk.setHex(a.yuk));
      }
    }
    this.kareler.forEach((m, i) => { m.count = say[i]; m.instanceMatrix.needsUpdate = true; });
    this.yuk.count = y; this.yuk.instanceMatrix.needsUpdate = true; this.yuk.instanceColor.needsUpdate = true;
  }
  sil() {
    for (const m of [...this.kareler, this.yuk, this.kralice]) { this.sahne.remove(m); m.geometry.dispose(); }
  }
}
