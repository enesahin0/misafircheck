// Sahne: masa, lamba, modüller, hortumlar, yemler. Her modül karıncaların yürüyeceği noktaları da verir.
import * as THREE from 'three';
import * as S from './sim.js';
import { YEMLER } from './veri.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const YUKARI = V(0, 1, 0), ONE = V(0, 0, 1);
export const slotKonum = i => V((i % 2 - 0.5) * 17, 0, (Math.floor(i / 2) - 1.5) * 13);
export const CIFTLIK_KONUM = V(0, 0, -34);

function doku(boy, ciz, tekrar) {
  const c = document.createElement('canvas'); c.width = c.height = boy;
  ciz(c.getContext('2d'), boy);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (tekrar) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...tekrar); }
  return t;
}
const benek = (g, b, taban, renkler, n, r) => {
  g.fillStyle = taban; g.fillRect(0, 0, b, b);
  for (let i = 0; i < n; i++) {
    g.fillStyle = renkler[i % renkler.length];
    g.beginPath(); g.arc(Math.random() * b, Math.random() * b, Math.random() * r + 0.4, 0, 7); g.fill();
  }
};

let ortak;
function malzemeler() {
  if (ortak) return ortak;
  const std = o => new THREE.MeshStandardMaterial(o);
  ortak = {
    cam: std({ color: 0xbfe0e6, transparent: true, opacity: 0.13, roughness: 0.05, metalness: 0.4, depthWrite: false, side: THREE.DoubleSide }),
    hortum: std({ color: 0xcfe8ee, transparent: true, opacity: 0.22, roughness: 0.15, metalness: 0.3, depthWrite: false }),
    kenar: std({ color: 0x23282a, roughness: 0.35, metalness: 0.7 }),
    pirinc: std({ color: 0xb08a45, roughness: 0.3, metalness: 0.85 }),
    ahsap: std({ color: 0x6b4426, roughness: 0.6 }),
    kum: std({ map: doku(256, (g, b) => benek(g, b, '#b49a70', ['#8d7652', '#d0bb92', '#a08861'], 2600, 1.6)), roughness: 1 }),
    pamuk: std({ color: 0xf2efe6, roughness: 1 }),
    su: std({ color: 0x78b7da, transparent: true, opacity: 0.55, roughness: 0.05, depthWrite: false }),
    seramik: std({ color: 0xe9e4d8, roughness: 0.25 }),
    kuf: std({ color: 0x7f9a6c, roughness: 1 })
  };
  return ortak;
}
const kutu = (w, h, d, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.receiveShadow = true; return m;
};

// ---------- ızgara oyukları (toprak ve alçı) ----------
// acik: kazılmış hücreler. dikey=true ise yüzey +z'ye, değilse +y'ye bakar.
class Oyuk {
  constructor(W, H, gen, yuk, derin, dikey, renk) {
    Object.assign(this, { W, H, gen, yuk, derin, dikey, renk });
    this.acik = new Uint8Array(W * H);
    this.geo = new THREE.PlaneGeometry(gen, yuk, W * 2 - 1, H * 2 - 1);
    if (!dikey) this.geo.rotateX(-Math.PI / 2);
    this.geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.geo.attributes.position.count * 3), 3));
    this.mesh = new THREE.Mesh(this.geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    this.mesh.receiveShadow = true;
    this.ebeveyn = new Int32Array(W * H); this.liste = [];
  }
  // Hücre merkezinin yüzeye göre yerel konumu (derinlik 0 = ön yüz).
  nokta(i, derinlik) {
    const u = ((i % this.W) + 0.5) / this.W * this.gen - this.gen / 2;
    const v = (Math.floor(i / this.W) + 0.5) / this.H * this.yuk - this.yuk / 2;
    return this.dikey ? V(u, -v, -derinlik) : V(u, -derinlik, v);
  }
  kur(hucreler, giris) {
    const { W, H } = this;
    this.acik.fill(0); for (const i of hucreler) this.acik[i] = 1;
    const a = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : this.acik[y * W + x];
    const pos = this.geo.attributes.position, col = this.geo.attributes.color, c = new THREE.Color();
    for (let j = 0; j < H * 2; j++) for (let i = 0; i < W * 2; i++) {
      const fx = i / (W * 2 - 1) * W - 0.5, fy = j / (H * 2 - 1) * H - 0.5;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const d = (a(x0, y0) * (1 - tx) + a(x0 + 1, y0) * tx) * (1 - ty) + (a(x0, y0 + 1) * (1 - tx) + a(x0 + 1, y0 + 1) * tx) * ty;
      const o = THREE.MathUtils.smoothstep(d, 0.2, 0.75);
      const n = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453, gurultu = n - Math.floor(n);
      const k = j * W * 2 + i, cukur = -o * this.derin + (gurultu - 0.5) * 0.05;
      if (this.dikey) pos.setZ(k, cukur); else pos.setY(k, cukur);
      this.renk(c, j / (H * 2), i / (W * 2), o, gurultu);
      col.setXYZ(k, c.r, c.g, c.b);
    }
    pos.needsUpdate = col.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    this.agac(giris);
  }
  agac(giris) {
    const { W, H } = this;
    this.ebeveyn.fill(-2); this.ebeveyn[giris] = -1; this.liste = [giris];
    for (let q = 0; q < this.liste.length; q++) {
      const u = this.liste[q], x = u % W, y = (u / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const nx = x + dx, ny = y + dy, v = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || !this.acik[v] || this.ebeveyn[v] !== -2) continue;
        this.ebeveyn[v] = u; this.liste.push(v);
      }
    }
  }
  // İki hücre arasındaki yol, ağacın ortak atasından geçer.
  yol(a, b) {
    const A = []; for (let u = a; u >= 0; u = this.ebeveyn[u]) A.push(u);
    const sira = new Map(A.map((u, i) => [u, i]));
    const B = []; let u = b; while (u >= 0 && !sira.has(u)) { B.push(u); u = this.ebeveyn[u]; }
    return [...A.slice(0, (sira.get(u) ?? A.length - 1) + 1), ...B.reverse()];
  }
}

// ---------- modül görünümleri ----------
class Gorunum {
  constructor(m, olcek) {
    this.m = m; this.olcek = olcek; this.grup = new THREE.Group();
    this.grup.position.copy(slotKonum(m.slot));
    this.isitici = kutu(10, 0.12, 6, new THREE.MeshStandardMaterial({ color: 0x55200c, emissive: 0xd2501a, emissiveIntensity: 0.9 }), 0, 0.07, 0.8);
    this.grup.add(this.isitici);
  }
  d(p, n = YUKARI, ek) { return { p: p.clone().add(this.grup.position), n, mod: this.m.id, ...ek }; }
  guncelle() { this.isitici.visible = this.m.aksesuar.includes('isitici'); }
  yol(a, b) { return [b]; }
}

class TupGorunum extends Gorunum {
  constructor(m) {
    super(m, 0.95);
    const M = malzemeler(), g = this.grup;
    const boru = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 12, 24, 1, true).rotateZ(Math.PI / 2), M.cam);
    boru.position.y = 2; g.add(boru);
    const dip = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(Math.PI / 2), M.cam);
    dip.position.set(-6, 2, 0); g.add(dip);
    this.su = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 1, 20).rotateZ(Math.PI / 2), M.su);
    g.add(this.su);
    const pamuk = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 2).scale(0.6, 1, 1), M.pamuk);
    pamuk.position.set(-2.2, 2, 0); g.add(pamuk);
    const tapa = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.14, 8, 28).rotateY(Math.PI / 2), M.pirinc);
    tapa.position.set(6, 2, 0); g.add(tapa);
    g.add(kutu(1, 0.6, 3.4, M.ahsap, -4.5, 0.3), kutu(1, 0.6, 3.4, M.ahsap, 4.5, 0.3));
  }
  guncelle() {
    super.guncelle();
    const boy = Math.max(0.05, this.m.nem * 3.6);
    this.su.scale.x = boy; this.su.position.set(-6 + boy / 2, 2, 0); this.su.visible = this.m.nem > 0.01;
  }
  giris() { return this.d(V(6, 1, 0)); }
  rasgele(rol) {
    const x = rol === 'ic' ? -1.3 + Math.random() * 2.6 : -1.3 + Math.random() * 6.8;
    return this.d(V(x, 0.62, (Math.random() - 0.5) * 1.5));
  }
}

const KAP_YERI = { sekerKabi: V(-4, 0.62, -2), suKabi: V(-4, 0.62, 2), yemTabagi: V(2.2, 0.62, 0.8) };

function yemModeli(tip) {
  const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const g = new THREE.Group(), renk = YEMLER[tip].renk, mat = std(renk);
  const top = (r, sx, sy, sz, x, y, z, m = mat) => {
    const o = new THREE.Mesh(new THREE.SphereGeometry(r, 9, 7), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); o.castShadow = true; g.add(o);
  };
  if (tip === 'unkurdu') for (let i = 0; i < 9; i++) top(0.17, 1, 1, 1.15, Math.sin(i * 0.4) * 0.25, 0.16, (i - 4) * 0.2, std(i % 2 ? renk : 0xb07c2c));
  else if (tip === 'circir') {
    top(0.3, 0.8, 0.8, 1.9, 0, 0.3, 0); top(0.2, 1, 1, 1, 0, 0.36, 0.65);
    for (const s of [-1, 1]) { top(0.07, 1, 1, 9, s * 0.38, 0.22, -0.25); top(0.025, 1, 1, 18, s * 0.2, 0.55, 1); }
  } else if (tip === 'elma') {
    const e = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.35, 18, 1, false, 0, Math.PI * 0.8), mat);
    e.position.y = 0.2; e.castShadow = true; g.add(e);
  } else if (tip === 'yumurta') { top(0.55, 1, 0.55, 1, 0, 0.28, 0, std(0xfbf8ee)); top(0.25, 1, 0.7, 1, 0, 0.5, 0); }
  else if (tip === 'tohum') for (let i = 0; i < 40; i++) {
    const a = i * 2.4, r = Math.sqrt(i) * 0.13;
    top(0.11, 0.7, 0.7, 1.4, Math.cos(a) * r, 0.1 + (40 - i) * 0.004, Math.sin(a) * r, i % 3 ? mat : std(0x6e5a2e));
  }
  return g;
}

class YasamGorunum extends Gorunum {
  constructor(m) {
    super(m, 1);
    const M = malzemeler(), g = this.grup;
    g.add(kutu(13.4, 0.5, 9.4, M.kenar, 0, 0.25), kutu(13, 0.12, 9, M.kum, 0, 0.55));
    for (const [w, d, x, z] of [[13.2, 0.1, 0, -4.6], [13.2, 0.1, 0, 4.6], [0.1, 9.2, -6.6, 0], [0.1, 9.2, 6.6, 0]]) {
      g.add(kutu(w, 3.2, d, M.cam, x, 2.1, z), kutu(w + 0.1, 0.16, d + 0.1, M.kenar, x, 3.75, z));
    }
    const cakil = new THREE.MeshStandardMaterial({ color: 0x7c7266, roughness: 0.9, flatShading: true });
    for (const [x, z, r] of [[5, -3, 0.8], [4.1, -3.5, 0.45], [-1, -3.4, 0.35], [5.4, 3.4, 0.5]]) {
      const t = new THREE.Mesh(new THREE.DodecahedronGeometry(r), cakil); t.position.set(x, 0.6 + r * 0.4, z); t.scale.y = 0.6; t.castShadow = true; g.add(t);
    }
    this.kaplar = new THREE.Group(); this.yemler = new THREE.Group(); this.kirinti = null; g.add(this.kaplar, this.yemler);
    this.anahtar = '';
  }
  guncelle(s) {
    super.guncelle();
    const M = malzemeler(), yem = s.yemler.filter(y => y.modul === this.m.id);
    const anahtar = this.m.aksesuar.join() + yem.map(y => `${y.id}${y.kuf}${Math.ceil(y.kalan * 6)}`).join();
    if (anahtar === this.anahtar) return;
    this.anahtar = anahtar; this.kaplar.clear(); this.yemler.clear();
    for (const tip of this.m.aksesuar) {
      const yer = KAP_YERI[tip]; if (!yer) continue;
      const r = tip === 'yemTabagi' ? 2.4 : 1.2;
      const kap = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, 0.14, 28), M.seramik);
      kap.position.copy(yer); kap.receiveShadow = true; this.kaplar.add(kap);
      const agiz = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 6, 32).rotateX(Math.PI / 2), tip === 'sekerKabi' ? M.pirinc : M.seramik);
      agiz.position.copy(yer).y += 0.1; this.kaplar.add(agiz);
    }
    let n = 0;
    for (const y of yem) {
      const Y = YEMLER[y.tip], yer = KAP_YERI[Y.kap].clone(); yer.y += 0.1;
      let o;
      if (Y.kap === 'yemTabagi') {
        o = yemModeli(y.tip); const a = n * 1.9; if (n) { yer.x += Math.cos(a) * 1.3; yer.z += Math.sin(a) * 1.3; } n++;
        o.rotation.y = y.id; o.scale.setScalar(0.45 + 0.55 * y.kalan);
      } else {
        o = new THREE.Mesh(new THREE.SphereGeometry(1.05, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: Y.renk, transparent: true, opacity: 0.75, roughness: 0.05, metalness: 0.2 }));
        o.scale.set(0.35 + 0.65 * y.kalan, 0.18, 0.35 + 0.65 * y.kalan);
      }
      if (y.kuf) o.traverse(c => { if (c.isMesh) c.material = M.kuf; });
      o.position.copy(yer); this.yemler.add(o);
    }
  }
  giris() { return this.d(V(-6.2, 0.62, 0)); }
  rasgele() { return this.d(V((Math.random() - 0.5) * 12, 0.62, (Math.random() - 0.5) * 8)); }
  yemNoktasi(y) {
    const k = KAP_YERI[YEMLER[y.tip].kap], a = Math.random() * 7, r = YEMLER[y.tip].kap === 'yemTabagi' ? 1 + Math.random() : 1.25;
    return this.d(V(k.x + Math.cos(a) * r, 0.72, k.z + Math.sin(a) * r), YUKARI, { renk: YEMLER[y.tip].renk });
  }
  // Kazılan toprak topakları köşede birikir.
  kirintiGuncelle(adet) {
    if (!this.kirinti) {
      this.kirinti = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.17), new THREE.MeshStandardMaterial({ color: 0x5e3b22, roughness: 1 }), 220);
      const o = new THREE.Object3D();
      for (let i = 0; i < 220; i++) {
        const a = i * 2.4, r = Math.sqrt(i) * 0.14;
        o.position.set(-4.4 + Math.cos(a) * r, 0.7 + Math.max(0, 1.6 - r) * (i / 220) * 0.6, -3.4 + Math.sin(a) * r * 0.5);
        o.rotation.set(a, i, 0); o.updateMatrix(); this.kirinti.setMatrixAt(i, o.matrix);
      }
      this.grup.add(this.kirinti);
    }
    this.kirinti.count = Math.min(220, adet);
  }
}

const toprakRengi = (c, v, u, o, g) => {
  const kat = Math.sin(v * 17 + Math.sin(u * 9) * 1.2) * 0.5 + 0.5;
  c.setHSL(0.068 + kat * 0.012, 0.48 - v * 0.1, 0.27 - v * 0.09 + kat * 0.04 + (g - 0.5) * 0.09);
  if (g > 0.975) c.setHSL(0.1, 0.2, 0.5);
  if (o > 0.05) c.lerp(new THREE.Color(o > 0.8 ? 0x2a170d : 0xc49560), o > 0.8 ? 0.75 : 0.45);
};

class IzgaraGorunum extends Gorunum {
  hucreNoktasi(i) { return this.d(this.oyuk.nokta(i, this.iz).add(this.oyuk.mesh.position), this.normal, { hucre: i }); }
  rasgele() {
    const l = this.oyuk.liste;
    return this.hucreNoktasi(l[Math.floor(Math.random() * l.length)]);
  }
  kazCephesi() {
    const l = this.oyuk.liste;
    return this.hucreNoktasi(l[Math.max(0, l.length - 1 - Math.floor(Math.random() * 25))]);
  }
  yol(a, b) {
    if (a.hucre == null && b.hucre == null) return [b];
    const bas = a.hucre ?? this.girisHucre, son = b.hucre ?? this.girisHucre;
    const yol = this.oyuk.yol(bas, son).filter((_, i, d) => i % 2 === 0 || i === d.length - 1).map(i => this.hucreNoktasi(i));
    if (b.hucre == null) yol.push(b);
    return yol;
  }
  giris() { return this.d(this.girisYeri, YUKARI); }
}

class ToprakGorunum extends IzgaraGorunum {
  constructor(m, tohum) {
    super(m, 0.6);
    const M = malzemeler(), g = this.grup;
    this.plan = S.kaziPlani(tohum + m.id);
    this.oyuk = new Oyuk(S.KAZI_W, S.KAZI_H, 13, 8.4, 0.7, true, toprakRengi);
    this.oyuk.mesh.position.set(0, 5, 0.8);
    this.normal = ONE; this.iz = 0.55; this.girisHucre = this.plan[0];
    this.girisYeri = this.oyuk.nokta(this.girisHucre, 0).add(this.oyuk.mesh.position).setY(9.45).setZ(0.2);
    g.add(this.oyuk.mesh, kutu(13.2, 8.4, 0.9, new THREE.MeshStandardMaterial({ color: 0x3a2314, roughness: 1 }), 0, 5, -0.4));
    g.add(kutu(14.4, 0.8, 3.4, M.ahsap, 0, 0.4), kutu(13.4, 0.2, 2, M.kenar, 0, 9.3));
    for (const x of [-6.75, 6.75]) g.add(kutu(0.3, 8.6, 2, M.ahsap, x, 5));
    const cam = kutu(13.2, 8.4, 0.05, M.cam, 0, 5, 1); cam.renderOrder = 2; g.add(cam);
    const delik = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.14, 8, 20).rotateX(Math.PI / 2), M.pirinc);
    delik.position.copy(this.girisYeri); g.add(delik);
    this.kazi = -1;
  }
  guncelle() {
    super.guncelle();
    if (this.m.kazi !== this.kazi) { this.kazi = this.m.kazi; this.oyuk.kur(this.plan.slice(0, this.kazi), this.girisHucre); }
  }
}

class AlciGorunum extends IzgaraGorunum {
  constructor(m) {
    super(m, 0.75);
    const M = malzemeler(), W = 64, H = 44;
    this.oyuk = new Oyuk(W, H, 13, 9, 0.6, false, (c, v, u, o, g) => {
      c.setHSL(0.11, 0.2, 0.74 + (g - 0.5) * 0.08); if (o > 0.05) c.lerp(new THREE.Color(0x8a7459), o * 0.75);
    });
    this.oyuk.mesh.position.set(0, 1.5, 0);
    const hucre = new Set();
    const daire = (cx, cy, rx, ry) => {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) hucre.add(y * W + x);
    };
    const odalar = [[9, 22], [20, 10], [33, 14], [50, 9], [53, 26], [39, 33], [23, 32], [33, 23]];
    odalar.forEach(([x, y], i) => daire(x, y, 7 - (i % 3), 5.5 - (i % 2)));
    for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [2, 7], [7, 5]])
      for (let t = 0; t <= 1; t += 0.03) daire(odalar[a][0] + (odalar[b][0] - odalar[a][0]) * t, odalar[a][1] + (odalar[b][1] - odalar[a][1]) * t, 1.6, 1.6);
    this.normal = YUKARI; this.iz = 0.55; this.girisHucre = 22 * W + 9;
    this.girisYeri = this.oyuk.nokta(this.girisHucre, -0.6).add(this.oyuk.mesh.position);
    this.oyuk.kur([...hucre], this.girisHucre);
    const g = this.grup;
    g.add(this.oyuk.mesh, kutu(13.6, 0.9, 9.6, M.seramik, 0, 0.4));
    for (const [w, d, x, z] of [[13.6, 0.3, 0, -4.65], [13.6, 0.3, 0, 4.65], [0.3, 9.6, -6.65, 0], [0.3, 9.6, 6.65, 0]]) g.add(kutu(w, 0.9, d, M.seramik, x, 1.2, z));
    const cam = kutu(13.4, 0.05, 9.4, M.cam, 0, 1.68, 0); cam.renderOrder = 2; g.add(cam);
  }
}

const GORUNUM = { tup: TupGorunum, yasam: YasamGorunum, toprak: ToprakGorunum, alci: AlciGorunum };

// ---------- un kurdu kutusu ----------
function ciftlikKur() {
  const M = malzemeler(), g = new THREE.Group(); g.position.copy(CIFTLIK_KONUM);
  g.add(kutu(12, 0.4, 8, M.kenar, 0, 0.2));
  for (const [w, d, x, z] of [[12, 0.15, 0, -4], [12, 0.15, 0, 4], [0.15, 8, -6, 0], [0.15, 8, 6, 0]]) g.add(kutu(w, 2.6, d, M.cam, x, 1.7, z));
  const kepek = kutu(11.6, 1, 7.6, new THREE.MeshStandardMaterial({ map: doku(256, (c, b) => benek(c, b, '#a98652', ['#cdaa70', '#8a6a3c', '#dcc292'], 1800, 3)), roughness: 1 }), 0, 0.9);
  g.add(kepek);
  const inst = (geo, renk, n) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: renk, roughness: 0.4 }), n);
    m.frustumCulled = false; m.castShadow = true; g.add(m); return m;
  };
  const kurt = inst(new THREE.CapsuleGeometry(0.13, 1, 4, 8).rotateX(Math.PI / 2), 0xc89038, 90);
  const bocek = inst(new THREE.SphereGeometry(0.3, 10, 8).scale(0.7, 0.55, 1.4), 0x1d120c, 30);
  const pupa = inst(new THREE.CapsuleGeometry(0.2, 0.45, 4, 8).rotateX(Math.PI / 2), 0xeedfb4, 30);
  const havuc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.3, 16), new THREE.MeshStandardMaterial({ color: 0xe0701c }));
  havuc.position.set(3.5, 1.55, -2); g.add(havuc);
  const o = new THREE.Object3D();
  const yerlestir = (m, n, hiz, t, y) => {
    m.count = Math.min(n, m.instanceMatrix.count);
    for (let i = 0; i < m.count; i++) {
      const a = i * 12.9898, f = t * hiz * (0.6 + (i % 5) * 0.2);
      o.position.set(Math.sin(a * 3.1) * 5 + Math.sin(f + a) * 0.4, y, Math.sin(a * 7.7) * 3.2 + Math.cos(f * 0.8 + a) * 0.4);
      o.rotation.set(0, a + Math.sin(f + i) * 0.8, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  };
  return {
    grup: g,
    guncelle(c, t) {
      yerlestir(kurt, S.toplam(c.larva), 0.6, t, 1.5);
      yerlestir(bocek, S.toplam(c.bocek), 1.1, t, 1.58);
      yerlestir(pupa, S.toplam(c.pupa), 0.03, t, 1.55);
      havuc.visible = c.havuc > 0; kepek.scale.y = 0.3 + 0.7 * Math.min(1, c.kepek / 100);
    }
  };
}

export class Dunya {
  constructor(sahne) {
    this.sahne = sahne; this.gorunumler = new Map(); this.hortumlar = new Map();
    const M = malzemeler();
    sahne.background = new THREE.Color(0x100c0a);
    sahne.fog = new THREE.Fog(0x100c0a, 90, 190);
    sahne.add(new THREE.HemisphereLight(0xbfd0ff, 0x3a2416, 0.75));
    const gunes = new THREE.DirectionalLight(0xffd29a, 2.3);
    gunes.position.set(-18, 34, 20); gunes.castShadow = true; gunes.shadow.mapSize.set(1024, 1024);
    Object.assign(gunes.shadow.camera, { left: -30, right: 30, top: 45, bottom: -45, far: 110 });
    gunes.shadow.bias = -0.0005; gunes.shadow.normalBias = 0.04;
    const dolgu = new THREE.DirectionalLight(0x8fb4ff, 0.5); dolgu.position.set(20, 12, 30);
    sahne.add(gunes, dolgu);
    const tahta = doku(512, (g, b) => {
      g.fillStyle = '#4a2c18'; g.fillRect(0, 0, b, b);
      for (let i = 0; i < 700; i++) {
        g.strokeStyle = `rgba(${i % 2 ? '22,11,4' : '130,85,46'},${Math.random() * 0.28})`; g.lineWidth = Math.random() * 3;
        const y = Math.random() * b; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(b * 0.3, y + 9, b * 0.6, y - 9, b, y); g.stroke();
      }
      g.fillStyle = '#1c0e06'; for (let y = 0; y < b; y += b / 4) g.fillRect(0, y, b, 2);
    }, [3, 3]);
    const masa = kutu(70, 1, 100, new THREE.MeshStandardMaterial({ map: tahta, roughness: 0.55 }), 0, -0.5, -7);
    sahne.add(masa);
    this.ciftlik = ciftlikKur(); sahne.add(this.ciftlik.grup);
    this.lambaKur(M);
  }
  lambaKur(M) {
    const g = new THREE.Group(); g.position.set(-22, 0, -30);
    const taban = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.4, 0.8, 32), M.pirinc); taban.position.y = 0.4;
    const kol = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 16, 10), M.pirinc); kol.position.set(1.8, 8, 0); kol.rotation.z = -0.22;
    const baslik = new THREE.Mesh(new THREE.ConeGeometry(3.6, 3.6, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x1f4a38, side: THREE.DoubleSide, roughness: 0.3, metalness: 0.4 }));
    baslik.position.set(4.6, 16.4, 0); baslik.rotation.z = 0.5;
    const ampul = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffdc9a })); ampul.position.set(5.2, 15.3, 0);
    const isik = new THREE.PointLight(0xffb25a, 500, 70, 2); isik.position.set(6, 14, 2);
    g.add(taban, kol, baslik, ampul, isik); this.sahne.add(g);
  }
  esitle(s, t) {
    let degisti = false;
    for (const [id, v] of this.gorunumler) {
      const m = S.modul(s, id);
      if (!m || m !== v.m) { this.sahne.remove(v.grup); this.gorunumler.delete(id); degisti = true; }
    }
    for (const m of s.moduller) {
      let v = this.gorunumler.get(m.id);
      if (!v) { v = new GORUNUM[m.tip](m, s.tohum); this.gorunumler.set(m.id, v); this.sahne.add(v.grup); degisti = true; }
      const k = slotKonum(m.slot);
      if (!v.grup.position.equals(k)) { v.grup.position.copy(k); degisti = true; }
      v.guncelle(s);
    }
    const anahtarlar = new Set();
    for (const [a, b] of s.baglantilar) {
      const va = this.gorunumler.get(a), vb = this.gorunumler.get(b);
      if (!va || !vb) continue;
      const A = va.giris().p, B = vb.giris().p, anahtar = `${a}-${b}-${A.toArray()}-${B.toArray()}`;
      anahtarlar.add(anahtar);
      if (this.hortumlar.has(anahtar)) continue;
      const tepe = Math.max(A.y, B.y) + 3.2;
      const egri = new THREE.CatmullRomCurve3([A, A.clone().lerp(B, 0.12).setY(A.y + (tepe - A.y) * 0.8), A.clone().lerp(B, 0.5).setY(tepe), B.clone().lerp(A, 0.12).setY(B.y + (tepe - B.y) * 0.8), B], false, 'centripetal');
      const grup = new THREE.Group();
      grup.add(new THREE.Mesh(new THREE.TubeGeometry(egri, 60, 0.45, 10), malzemeler().hortum));
      for (const p of [A, B]) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), malzemeler().pirinc); h.scale.y = 0.5; h.position.copy(p); grup.add(h); }
      this.sahne.add(grup); this.hortumlar.set(anahtar, { grup, egri, a, b }); degisti = true;
    }
    for (const [k, h] of this.hortumlar) if (!anahtarlar.has(k)) {
      this.sahne.remove(h.grup); h.grup.children[0].geometry.dispose(); this.hortumlar.delete(k); degisti = true;
    }
    this.ciftlik.guncelle(s.ciftlik, t);
    return degisti;
  }
  // a modülünden b modülüne giden hortum boyunca noktalar
  hortumNoktalari(a, b) {
    const h = [...this.hortumlar.values()].find(h => (h.a === a && h.b === b) || (h.a === b && h.b === a));
    if (!h) return [];
    const p = h.egri.getSpacedPoints(28).map(p => ({ p: p.add(V(0, -0.25, 0)), n: YUKARI, mod: b, hortum: true }));
    return h.a === a ? p : p.reverse();
  }
}
