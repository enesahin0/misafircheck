// Çanta, su ve açlık. Araba depodur; çantaya sığan kadarı taşınır. Ölmek yok: aç ve susuz olan yavaşlar, koşamaz, ağır iş yapamaz.
// Göl suyu (C.ham) kaynatılmadan içilirse karın ağrıtır. İçme suyu (C.su) bidondan ya da ateşten gelir.
const AZIK = (() => {
  const K = KAMP, { ses, de, yap } = K, KAP = 10, YER = { balta: 2, testere: 2, kurek: 2, tufek: 2 };
  // Yer tutanlar takım ve erzaktır; ormandan toplanan, bulunan, hediye gelen küçük şeyler cebe girer
  const TAKIM = 'balta testere kurek tufek olta caydanlik cezve tava kamera elfeneri durbun kitap mont yagmurluk fisek'.split(' '), YEM = 'su ham ekmek sucuk yumurta patates misir cay kahve konserve peynir bal cikolata mantar bogurtlen temiz'.split(' '), ERZAK = YEM.slice(2, 10);
  const yer = (D, k) => (TAKIM.includes(k) || ERZAK.includes(k)) && D.canta[k] > 0 && D.giy !== k ? YER[k] || 1 : 0;
  const yuk = D => [...TAKIM, ...ERZAK].reduce((a, k) => a + yer(D, k), 0), sigar = (D, k) => D.canta[k] > 0 || yuk(D) + (YER[k] || 1) <= KAP;
  const birak = (g, D, k) => { const n = D.canta[k]; if (!(n > 0)) return; D.canta[k] = 0; D.araba[k] = (D.araba[k] || 0) + n; if (D.giy === k) { D.giy = ''; SN.giyin(D, D.ben); } if (k === 'elfeneri') D.fnr = 0; if (k === 'tufek') D.tfk = 0; ses(g, 'kumas', [D.ben.x, D.ben.y], .35); };
  const su = C => (C.ham || 0) + (C.su || 0), harca = C => { if (C.ham > 0) C.ham--; else C.su--; };
  const midesi = D => D.mide > D.saat, bitkin = D => D.ac > .97 || D.sus > .95, gucsuz = D => D.ac > .88 || D.sus > .85 || midesi(D);
  const hal = D => [midesi(D) ? 'Karnı ağrıyor' : '', D.sus > .85 ? 'Çok susuz' : D.sus > .6 ? 'Susuz' : '', D.ac > .88 ? 'Çok aç' : D.ac > .66 ? 'Aç' : ''].filter(Boolean);
  const soz = (g, D, k, ko, t) => { const S = D.soz1 = D.soz1 || {}; if (ko && !S[k]) { if (g.sozM || D.yat && D.yat.uyku) return; S[k] = 1; de(g, t); } else if (!ko) S[k] = 0; };
  function adim(g, D, p, dh) {
    if (D.gelis) return; const uy = D.yat && D.yat.uyku ? .5 : 1, is = D.is && ['balta', 'testere', 'kurek'].includes(D.is.elde) ? 2 : 1;
    D.ac = Math.min(1, D.ac + dh * .055 * uy * is); D.sus = Math.min(1, D.sus + dh * .062 * uy * is * (midesi(D) ? 1.6 : 1)); if (D.kalor && D.yat) { D.depo -= dh; if (D.depo <= 0) { D.depo = 0; D.kalor = 0; de(g, 'Yakıt azaldı, kapattım. Dönüş yolu var daha.'); } }
    soz(g, D, 'sus', D.sus > .6, D.canta.su > 0 ? 'Ağzım kurudu. Su içeyim.' : 'Susadım. Çantada su kalmamış.'); soz(g, D, 'aç2', D.ac > .88, 'Açlıktan elim ayağım titriyor.'); soz(g, D, 'mide', midesi(D), 'Karnım fena. O suyu kaynatacaktım.');
    // her sabah orman biraz toparlanır: birkaç böğürtlen, bir öbek mantar, geceden düşen dallar
    const n = Math.floor((D.saat - 5) / 24); if (n > (D.gunS || 0)) { D.gunS = n; D.tutGun = 0; for (const q of D.bog) q[2] = Math.min(3, q[2] + 1); const geri = (L, S, k) => { for (const q of S) if (k > 0 && !L.some(e => Math.hypot(e[0] - q[0], e[1] - q[1]) < .1)) { L.push(q.slice()); k--; } }; if (D.hava.sic > 0 && D.hava.kar < .2) geri(D.mantar, g.scene.mantar, 1); geri(D.dallar, g.scene.dallar, 3); }
  }
  const ic = (g, D, p, ham) => yap(g, D, { sn: 2.2, poz: 'yemek', otur: p.o.otur, egil: -.02, ol: [[.3, () => ses(g, 'cay_doldur', [p.x, p.y], .3, { sure: .8 })]], bit: () => { const C = D.canta; if (ham) { C.ham--; if (g.rnd2() < .55) D.mide = D.saat + 2 + g.rnd2() * 2; } else C.su--; D.sus = Math.max(0, D.sus - .5); de(g, ham ? 'Buz gibi. Umarım dokunmaz.' : 'Oh.'); } });
  // Çaydanlıkta kaynayan göl suyu
  const kaynak = (g, D, p, ek, H, yan) => { const c = H.cay, C = D.canta; if (!c.k && yan) return; ek(c.k ? 'Kaynamış suyu al' : 'Çaydanlığı al', () => { H.cay = null; C.caydanlik = 1; if (c.k) C.su = (C.su || 0) + c.su; else C.ham = (C.ham || 0) + c.su; ses(g, 'cay_doldur', [H.x, H.y], .4, { sure: 1.2 }); }, 6.6); };
  const isler = (g, D, p, ek, H, yan) => {
    const C = D.canta; if (H && yan && !H.cay && C.caydanlik > 0 && C.ham > 0) ek('Suyu kaynat', () => yap(g, D, { sn: 1.3, poz: 'uc', otur: p.o.otur, cok: p.o.otur ? 0 : .6, bak: p.o.otur ? undefined : H, ol: [[.7, () => { C.caydanlik--; H.cay = { t: 0, su: C.ham }; C.ham = 0; ses(g, 'tak1', [H.x, H.y], .35); }]] }), C.su > 0 ? 3.6 : 5.6);
    if (C.su > 0 && D.sus > .25) ek('Su iç', () => ic(g, D, p), D.sus > .6 ? 5.4 : 1.25); else if (!(C.su > 0) && C.ham > 0 && D.sus > .6) ek('Göl suyunu iç', () => ic(g, D, p, 1), 2);
  };
  // Bitkinken ağır iş olmaz
  const AGIR = /^(Ağacı kes|Kütü[ğk]|Gövdeyi|Dallarını|Yolu|Kaz|Kardan)/, suz = (g, D, L) => { if (bitkin(D)) for (const e of L) if (AGIR.test(e[0])) { e[1] = () => de(g, D.sus > .95 ? 'Dermanım yok. Önce su.' : 'Dermanım yok. Önce bir şey yemeliyim.'); e[2] = Math.min(e[2], 1); } return L; };
  return { KAP, TAKIM, YEM, yer, yuk, sigar, birak, su, harca, hal, gucsuz, bitkin, adim, isler, kaynak, suz };
})();
