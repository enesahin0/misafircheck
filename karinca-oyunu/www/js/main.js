import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import * as S from './sim.js';
import { HIZLAR } from './veri.js';
import { Dunya, slotKonum, CIFTLIK_KONUM } from './dunya.js';
import { KoloniSahnesi } from './koloniSahnesi.js';
import { Arayuz } from './arayuz.js';

const ANAHTAR = 'karinca-defteri-v1';
const kap = document.getElementById('sahne');
const cizici = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
cizici.setPixelRatio(Math.min(devicePixelRatio, 1.75));
cizici.shadowMap.enabled = true;
cizici.toneMapping = THREE.ACESFilmicToneMapping;
kap.prepend(cizici.domElement);

const sahne = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(42, 1, 0.3, 400);
kamera.position.set(0, 60, 70);
const kontrol = new OrbitControls(kamera, cizici.domElement);
kontrol.enableDamping = true; kontrol.minDistance = 3; kontrol.maxDistance = 130; kontrol.maxPolarAngle = 1.5;
const dunya = new Dunya(sahne);
const koloni = new KoloniSahnesi(sahne, dunya);

let ucus = null, takip = null;
const oyun = {
  durum: null, hiz: 3, odak: 'genel',
  kaydet() {
    try { localStorage.setItem(ANAHTAR, JSON.stringify({ durum: this.durum, hiz: this.hiz, an: Date.now() })); } catch { /* depolama yoksa kayıtsız devam */ }
  },
  yeni(tur, mod) {
    this.durum = S.yeniOyun(tur, mod);
    this.hiz = mod === 'kralice' ? 4 : 3;
    this.kur(); this.kaydet();
    arayuz.sekme = null; arayuz.slot = null;
    arayuz.bildir(mod === 'kralice' ? 'Kraliçen tüpte. Yumurtaları izle; ilk işçiler çıkınca yem gerekecek.' : 'Koloni hazır. Parmağınla çevir, iki parmakla yakınlaş.');
    arayuz.ciz();
  },
  kur() {
    dunya.esitle({ ...this.durum, moduller: [], baglantilar: [] }, 0);
    dunya.esitle(this.durum, 0); koloni.turAyarla(this.durum.tur);
    this.defterSon = this.durum.defter[0];
    this.bak(this.durum.moduller.length > 1 ? 'genel' : this.durum.koloni.ev, true);
  },
  bak(n, aninda) {
    takip = null;
    if (n === 'takip') {
      const a = koloni.ajanlar;
      if (!a.length) return arayuz.bildir('Henüz takip edecek işçi yok.');
      takip = a[Math.floor(Math.random() * a.length)]; this.odak = 'takip'; ucus = null;
      return;
    }
    const enBoy = kamera.aspect, t = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2));
    const uzaklik = (gen, yuk) => Math.max(gen / (2 * t * enBoy), yuk / (2 * t));
    let hedef, yon, u;
    const m = this.durum && S.modul(this.durum, +n);
    if (n === 'kurt') { hedef = CIFTLIK_KONUM.clone().setY(1); yon = new THREE.Vector3(0, 0.85, 0.55); u = uzaklik(13, 12); }
    else if (m) {
      hedef = slotKonum(m.slot).setY(m.tip === 'toprak' ? 5 : 1.5);
      yon = m.tip === 'toprak' ? new THREE.Vector3(0, 0.1, 1) : new THREE.Vector3(0, 0.82, 0.57);
      u = uzaklik(15, 11);
    } else {
      n = 'genel';
      const kutu = new THREE.Box3();
      for (const x of this.durum.moduller) kutu.expandByPoint(slotKonum(x.slot));
      hedef = kutu.getCenter(new THREE.Vector3()).setY(2);
      const b = kutu.getSize(new THREE.Vector3());
      yon = new THREE.Vector3(0, 0.8, 0.6); u = uzaklik(b.x + 19, (b.z + 14) * 0.85);
    }
    this.odak = n;
    ucus = { hedef, konum: hedef.clone().addScaledVector(yon.normalize(), u) };
    if (aninda) { kamera.position.copy(ucus.konum); kontrol.target.copy(hedef); ucus = null; }
  }
};
const arayuz = new Arayuz(oyun);
kontrol.addEventListener('start', () => { ucus = null; });

// Modüle dokununca odaklan
let basma = null;
cizici.domElement.addEventListener('pointerdown', e => { basma = [e.clientX, e.clientY, performance.now()]; });
cizici.domElement.addEventListener('pointerup', e => {
  if (!basma || Math.hypot(e.clientX - basma[0], e.clientY - basma[1]) > 8 || performance.now() - basma[2] > 400) return;
  const r = cizici.domElement.getBoundingClientRect();
  const isin = new THREE.Raycaster();
  isin.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), kamera);
  const gruplar = [...dunya.gorunumler.values()].map(v => v.grup);
  const carpan = isin.intersectObjects(gruplar, true)[0];
  if (!carpan) return;
  let o = carpan.object; while (o && !gruplar.includes(o)) o = o.parent;
  const v = [...dunya.gorunumler.values()].find(v => v.grup === o);
  if (v && oyun.odak !== v.m.id) { oyun.bak(v.m.id); arayuz.ciz(); }
});

new ResizeObserver(() => {
  const { clientWidth: g, clientHeight: y } = kap;
  if (!g || !y) return;
  cizici.setSize(g, y, false); kamera.aspect = g / y; kamera.updateProjectionMatrix();
  if (oyun.durum && oyun.odak !== 'takip') oyun.bak(oyun.odak);
}).observe(kap);

let son = performance.now(), arayuzSaati = 0, kayitSaati = 0, gercek = 0;
cizici.setAnimationLoop(simdi => {
  const dt = Math.min(0.1, Math.max(0, (simdi - son) / 1000)); son = simdi;
  const s = oyun.durum;
  if (!s) return;
  const gunSn = HIZLAR[oyun.hiz].gunSn;
  const isciYoktu = S.isciSayisi(s) === 0;
  const acUyari = s.rozet.aclikUyari, susuzUyari = s.rozet.susuzUyari;
  S.ilerlet(s, dt * gunSn);
  // Tehlike başlayınca hızı düşür ki müdahale edilebilsin.
  if (oyun.hiz > 2 && ((s.rozet.aclikUyari && !acUyari) || (s.rozet.susuzUyari && !susuzUyari))) { oyun.hiz = 2; arayuz.ciz(); }
  gercek += oyun.hiz ? dt : 0;
  if (isciYoktu && S.isciSayisi(s) > 0) { // ilk işçiler: oyuncu kaçırmasın
    oyun.hiz = 2; arayuz.bildir('İlk işçiler çıktı! Yaşam alanı kurup bağla ve şekerli su koy.'); arayuz.ciz();
  }
  dunya.esitle(s, gercek);
  const arena = s.moduller.find(m => m.tip === 'yasam' && S.erisim(s, s.koloni.ev).has(m.id));
  const kazilan = s.moduller.filter(m => m.tip === 'toprak').reduce((a, m) => a + m.kazi - 14, 0);
  for (const v of dunya.gorunumler.values()) v.kirintiGuncelle?.(v.m === arena ? Math.floor(kazilan / 4) : 0);
  koloni.ciz(s, oyun.hiz ? dt : 0, gercek, oyun.hiz >= 4);
  if (takip) {
    const fark = takip.p.clone().sub(kontrol.target).multiplyScalar(Math.min(1, dt * 5));
    kontrol.target.add(fark); kamera.position.add(fark);
    const uzak = kamera.position.clone().sub(kontrol.target), u = uzak.length();
    if (u > 8.5) kamera.position.copy(kontrol.target).addScaledVector(uzak, (u + (8 - u) * Math.min(1, dt * 3)) / u);
  } else if (ucus) {
    const k = Math.min(1, dt * 5);
    kamera.position.lerp(ucus.konum, k); kontrol.target.lerp(ucus.hedef, k);
    if (kamera.position.distanceTo(ucus.konum) < 0.05) ucus = null;
  }
  kontrol.update();
  cizici.render(sahne, kamera);
  if (s.defter[0] !== oyun.defterSon) { oyun.defterSon = s.defter[0]; arayuz.bildir(s.defter[0].metin); }
  if ((arayuzSaati += dt) > 0.4) { arayuzSaati = 0; arayuz.ciz(); }
  if ((kayitSaati += dt) > 4) { kayitSaati = 0; oyun.kaydet(); }
});

// Uygulama kapalıyken zaman gerçek hızda işler.
function yetis(an) {
  S.ilerlet(oyun.durum, Math.min(60, Math.max(0, Date.now() - an) / 86400000));
}
let gizlenme = 0;
document.addEventListener('visibilitychange', () => {
  if (!oyun.durum) return;
  if (document.hidden) { gizlenme = Date.now(); oyun.kaydet(); }
  else if (gizlenme) { yetis(gizlenme); gizlenme = 0; }
});

let kayit = null;
try { kayit = JSON.parse(localStorage.getItem(ANAHTAR)); } catch { /* bozuk kayıt: baştan başla */ }
if (kayit?.durum?.surum === 1) {
  oyun.durum = kayit.durum; oyun.hiz = kayit.hiz; yetis(kayit.an); oyun.kur(); arayuz.ciz();
} else {
  oyun.durum = S.yeniOyun('lasius', 'koloni', 7); oyun.hiz = 3; oyun.kur(); arayuz.ciz(); arayuz.acilis(false);
}
window.__oyun = oyun;
