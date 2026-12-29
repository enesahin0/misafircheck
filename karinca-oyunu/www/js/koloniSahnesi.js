// Simülasyondaki koloniyi görünür karıncalara ve yavrulara dönüştürür.
import * as THREE from 'three';
import * as S from './sim.js';
import { TURLER, MODULLER } from './veri.js';
import { KarincaGorunumu, yonMatrisi } from './karinca.js';

const MAKS = 220;
const rast = (a, b) => a + Math.random() * (b - a);

export class KoloniSahnesi {
  constructor(sahne, dunya) {
    this.sahne = sahne; this.dunya = dunya; this.ajanlar = []; this.gorunum = null;
    const inst = (geo, renk, n) => {
      const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: renk, roughness: 0.45 }), n);
      m.frustumCulled = false; m.count = 0; sahne.add(m); return m;
    };
    this.yumurta = inst(new THREE.SphereGeometry(0.1, 8, 6).scale(1, 0.9, 1.5), 0xfbf7ea, 90);
    this.larva = inst(new THREE.TorusGeometry(0.17, 0.1, 7, 10, Math.PI * 1.25).rotateX(Math.PI / 2), 0xf1e4c4, 90);
    this.pupa = inst(new THREE.SphereGeometry(0.17, 10, 8).scale(1, 0.95, 2), 0xffffff, 90);
    this.yavruAnahtar = '';
  }
  turAyarla(tur) {
    this.gorunum?.sil();
    const T = TURLER[tur];
    this.gorunum = new KarincaGorunumu(this.sahne, T.renk, tur === 'messor' ? 1.35 : 1, MAKS);
    this.pupa.material.color.setHex(T.koza ? 0xd2ab72 : 0xf3ead2);
    this.sifirla();
  }
  sifirla() { this.ajanlar = []; this.yavruAnahtar = ''; this.kraliceYer = null; }

  dogur(s) {
    const ev = this.dunya.gorunumler.get(s.koloni.ev);
    const nokta = ev.rasgele('ic');
    return { mod: ev.m.id, nokta, p: nokta.p.clone(), n: nokta.n.clone(), ileri: new THREE.Vector3(1, 0, 0), yol: [], i: 0, bekle: Math.random() * 2,
      faz: Math.random(), boy: rast(0.82, 1.12), olcek: 0.1, yuk: null, rol: Math.random(), donus: false };
  }

  // a ajanını hedef noktaya, gerekiyorsa hortumlardan geçirerek yönlendirir.
  git(s, a, hedef) {
    const zincir = S.modulYolu(s, a.mod, hedef.mod);
    if (!zincir) return false;
    let simdi = a.nokta; const yol = [];
    for (let k = 0; k < zincir.length; k++) {
      const v = this.dunya.gorunumler.get(zincir[k]);
      const son = k === zincir.length - 1 ? hedef : v.giris();
      yol.push(...v.yol(simdi, son));
      if (k < zincir.length - 1) {
        yol.push(...this.dunya.hortumNoktalari(zincir[k], zincir[k + 1]));
        simdi = this.dunya.gorunumler.get(zincir[k + 1]).giris(); yol.push(simdi);
      }
    }
    a.yol = yol; a.i = 0; a.nokta = hedef;
    return true;
  }

  karar(s, a) {
    const d = this.dunya.gorunumler, k = s.koloni, ev = d.get(k.ev), ulas = S.erisim(s, k.ev);
    if (a.donus) { // yükü bırak
      a.donus = false;
      const yukRengi = a.yuk;
      if (this.git(s, a, a.evHedef)) { a.yuk = yukRengi; a.bosalt = true; return; }
    }
    if (a.bosalt) { a.bosalt = false; a.yuk = null; }
    const yemler = s.yemler.filter(y => ulas.has(y.modul) && !y.kuf && y.tip !== 'su');
    const kaziM = s.moduller.find(m => m.tip === 'toprak' && ulas.has(m.id) && m.kaziBirikim > 0);
    let hedef;
    if (a.rol < 0.34 && yemler.length) { // toplayıcı
      const y = yemler[Math.floor(Math.random() * yemler.length)];
      hedef = d.get(y.modul).yemNoktasi(y);
      if (this.git(s, a, hedef)) { a.yuk = null; a.donus = true; a.evHedef = ev.rasgele(); a.alinacak = hedef.renk; return; }
    } else if (a.rol < 0.52 && kaziM) { // kazıcı
      const t = d.get(kaziM.id);
      if (this.git(s, a, t.kazCephesi())) {
        const arena = s.moduller.find(m => m.tip === 'yasam' && ulas.has(m.id));
        a.donus = true; a.alinacak = 0x7a4a28;
        a.evHedef = arena ? d.get(arena.id).rasgele() : t.giris();
        return;
      }
    } else if (a.rol > 0.8) { // kaşif
      const gezilen = [...ulas.keys()].filter(id => ['yasam', 'toprak', 'alci'].includes(S.modul(s, id).tip));
      if (gezilen.length) hedef = d.get(gezilen[Math.floor(Math.random() * gezilen.length)]).rasgele();
    }
    this.git(s, a, hedef ?? ev.rasgele(a.rol < 0.8 ? 'ic' : undefined));
  }

  yuru(s, a, dt, hiz) {
    let kalan = dt * hiz;
    if (a.bekle > 0) { a.bekle -= dt; a.faz = (a.faz + dt * 0.15) % 1; return; }
    if (a.i >= a.yol.length) { this.karar(s, a); a.bekle = a.yol.length ? 0 : 1; return; }
    const fark = new THREE.Vector3();
    while (kalan > 0 && a.i < a.yol.length) {
      const h = a.yol[a.i];
      fark.subVectors(h.p, a.p);
      const u = fark.length(), olcek = this.dunya.gorunumler.get(h.mod)?.olcek ?? 1;
      const adim = kalan * (h.hortum ? 1.7 : olcek);
      if (u <= adim) { a.p.copy(h.p); kalan -= u / (h.hortum ? 1.7 : olcek); a.i++; }
      else { a.p.addScaledVector(fark, adim / u); kalan = 0; }
      if (u > 0.01) a.ileri.lerp(fark.normalize(), 0.35).normalize();
      a.n.lerp(h.n, 0.25).normalize(); a.mod = h.mod;
    }
    a.faz = (a.faz + dt * hiz * 0.75) % 1;
    if (a.i >= a.yol.length) {
      a.bekle = rast(0.2, 2.2);
      if (a.donus) { a.yuk = a.alinacak; a.bekle = rast(0.4, 1.2); }
    }
  }

  yavrular(s) {
    const k = s.koloni, ev = this.dunya.gorunumler.get(k.ev);
    const say = [S.toplam(k.yumurta), S.toplam(k.larva), S.toplam(k.pupa)];
    const anahtar = `${k.ev}|${say}|${ev.m.slot}|${ev.m.tip === 'toprak' ? Math.floor(ev.m.kazi / 40) : 0}`;
    if (anahtar === this.yavruAnahtar) return;
    this.yavruAnahtar = anahtar;
    // Yuvadaki sabit bir köşede öbek
    let merkez, yay;
    if (ev.oyuk) {
      const l = ev.oyuk.liste; merkez = l[Math.floor(l.length * 0.72)];
      yay = l.filter(i => Math.hypot(i % ev.oyuk.W - merkez % ev.oyuk.W, ((i / ev.oyuk.W) | 0) - ((merkez / ev.oyuk.W) | 0)) < 7);
    }
    const yer = (tur, i) => {
      const r = n => { const x = Math.sin((i + 1) * n + tur * 31.7) * 43758.5453; return x - Math.floor(x); };
      if (yay) {
        const q = ev.hucreNoktasi(yay[Math.floor(r(12.9) * yay.length)]);
        q.p.x += (r(4.1) - 0.5) * 0.2; q.p.y += (r(8.3) - 0.5) * 0.2; return q;
      }
      const tup = ev.m.tip === 'tup';
      return ev.d(new THREE.Vector3((tup ? -0.9 + tur * 0.8 : -2 + tur * 2) + (r(12.9) - 0.5) * 1, 0.7, (r(4.1) - 0.5) * 1.3 - (tup ? 0 : 0)));
    };
    const ileri = new THREE.Vector3();
    [this.yumurta, this.larva, this.pupa].forEach((m, tur) => {
      m.count = Math.min(say[tur], 90);
      for (let i = 0; i < m.count; i++) {
        const q = yer(tur, i), a = i * 2.4;
        ileri.set(Math.cos(a), ev.oyuk?.dikey ? Math.sin(a) : 0, ev.oyuk?.dikey ? 0 : Math.sin(a));
        m.setMatrixAt(i, yonMatrisi(q.p, ileri, q.n, ev.olcek * (tur === 1 ? 0.75 + (i % 4) * 0.15 : 1)));
      }
      m.instanceMatrix.needsUpdate = true;
    });
    this.kraliceYer = yay ? ev.hucreNoktasi(merkez) : ev.d(new THREE.Vector3(ev.m.tip === 'tup' ? 1.9 : 3.5, 0.66, 0));
    this.kraliceOlcek = ev.olcek * 1.5;
  }

  ciz(s, dt, t, hizli) {
    const isci = S.isciSayisi(s), hedef = Math.min(isci, MAKS);
    while (this.ajanlar.length < hedef) this.ajanlar.push(this.dogur(s));
    this.ajanlar.length = hedef;
    const T = TURLER[s.tur], hiz = dt === 0 ? 0 : (hizli ? 2.6 : 1.7);
    for (const a of this.ajanlar) {
      if (!this.dunya.gorunumler.has(a.mod)) Object.assign(a, this.dogur(s));
      this.yuru(s, a, dt, hiz);
      const v = this.dunya.gorunumler.get(a.mod);
      a.olcek += ((v?.olcek ?? 1) * T.boy * a.boy - a.olcek) * 0.2;
    }
    this.yavrular(s);
    this.gorunum.ciz(this.ajanlar);
    const q = this.kraliceYer, kr = this.gorunum.kralice;
    kr.visible = s.koloni.kralice && !!q;
    if (q) {
      const ileri = new THREE.Vector3(1, Math.sin(t * 0.4) * 0.15, Math.cos(t * 0.3) * 0.25);
      yonMatrisi(q.p, ileri, q.n, this.kraliceOlcek * T.boy, kr.matrix); kr.matrixWorldNeedsUpdate = true;
    }
  }
}
