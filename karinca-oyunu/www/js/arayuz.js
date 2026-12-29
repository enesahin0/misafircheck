// Dokunmatik arayüz: üst bilgi, alt sekmeler ve açılış ekranı.
import * as S from './sim.js';
import { TURLER, HIZLAR, MODULLER, AKSESUARLAR, YEMLER, SLOT_SAYISI } from './veri.js';

const $ = id => document.getElementById(id);
const SEKMELER = [['koloni', 'Koloni'], ['masa', 'Masa'], ['besle', 'Besle'], ['kurt', 'Un kurdu'], ['defter', 'Defter']];
const HIZ_AD = ['Dur', 'Gerçek', '10 dk', '1 saat', '6 saat', '1 gün'];

export class Arayuz {
  constructor(oyun) {
    this.oyun = oyun; this.sekme = null; this.slot = null;
    this.onbellek = {};
    document.addEventListener('click', e => {
      const b = e.target.closest('button[data-is]');
      if (b && !b.disabled) this.islem(b.dataset.is, b.dataset);
    });
  }
  get s() { return this.oyun.durum; }
  yazHTML(id, html) { if (this.onbellek[id] !== html) { this.onbellek[id] = html; $(id).innerHTML = html; } }

  bildir(metin) {
    const b = $('bildirim'); b.textContent = metin; b.classList.add('gor');
    clearTimeout(this.sure); this.sure = setTimeout(() => b.classList.remove('gor'), 4500);
  }

  ciz() {
    const s = this.s, k = s.koloni;
    this.yazHTML('ust', `<div class="ustsatir"><h1>Karınca Defteri</h1><span>Gün <b>${Math.floor(s.t)}</b></span><span>Puan <b>${Math.floor(s.puan)}</b></span></div>
      <div class="hizlar" aria-label="Oyun hızı: saniyede geçen süre">${HIZ_AD.map((ad, i) => `<button data-is="hiz" data-n="${i}" aria-pressed="${i === this.oyun.hiz}" title="${HIZLAR[i].ad}">${ad}</button>`).join('')}</div>
      <div class="sayac"><span><b>${S.isciSayisi(s)}</b> işçi</span><span><b>${S.toplam(k.yumurta)}</b> yumurta</span><span><b>${S.toplam(k.larva)}</b> larva</span><span><b>${S.toplam(k.pupa)}</b> pupa</span></div>`);
    this.yazHTML('sekmeler', SEKMELER.map(([id, ad]) => `<button data-is="sekme" data-n="${id}" aria-pressed="${this.sekme === id}">${ad}</button>`).join(''));
    this.yazHTML('kisayol', [['genel', 'Tüm masa'], ...s.moduller.map(m => [m.id, MODULLER[m.tip].ad + (m.id === k.ev ? ' ♛' : '')]), ['kurt', 'Un kurdu kutusu'], ['takip', 'Karınca takip et']]
      .map(([id, ad]) => `<button data-is="bak" data-n="${id}" aria-pressed="${String(this.oyun.odak) === String(id)}">${ad}</button>`).join(''));
    $('panel').hidden = !this.sekme;
    if (this.sekme) this.yazHTML('panel', this[this.sekme]());
  }

  cubuk(ad, deger, maks, yazi) {
    const o = Math.max(0, Math.min(1, deger / maks));
    return `<div class="satir"><div>${ad} <span class="soluk">${yazi}</span><div class="cubuk"><i class="${o < 0.2 ? 'az' : ''}" style="width:${o * 100}%"></i></div></div></div>`;
  }
  koloni() {
    const s = this.s, k = s.koloni, T = TURLER[s.tur], isci = S.isciSayisi(s), ev = S.modul(s, k.ev);
    const evre = (ad, dizi, gun) => {
      const n = S.toplam(dizi), en = Math.max(0, ...dizi.map(c => c.p));
      return this.cubuk(`<b>${n}</b> ${ad}`, en, 1, n ? `evre ${gun} gün, en öndekine ${Math.ceil((1 - en) * gun / S.sicaklikCarpani(S.sicaklik(s, k.ev)))} gün` : `evre ${gun} gün`);
    };
    const uyari = [k.aclik > 1 && 'Koloni aç. Yaşam alanına şekerli su koy.', k.susuz > 1 && 'Koloni susuz. Yuvayı sula veya su kabı doldur.',
      isci > 0 && ![...S.erisim(s, k.ev).keys()].some(id => S.modul(s, id).tip === 'yasam') && 'Yuvadan yaşam alanına hortum yok, yem taşınamıyor.'].filter(Boolean);
    return `<h2>${T.ad}</h2><p class="soluk"><i>${T.latin}</i>. ${T.not}</p>${uyari.map(u => `<p class="uyari">${u}</p>`).join('')}
      <p>Yuva: <b>${MODULLER[ev.tip].ad}</b>, ${S.sicaklik(s, ev.id)} °C</p>
      ${this.cubuk('Karbonhidrat', k.karb, Math.max(40, isci * 2), Math.floor(k.karb))}
      ${isci ? this.cubuk('Protein', k.prot, Math.max(30, isci), Math.floor(k.prot)) : this.cubuk('Kraliçenin yedeği', k.rezerv, 40, Math.floor(k.rezerv))}
      ${this.cubuk('Yuva nemi', ev.nem, 1, `%${Math.round(ev.nem * 100)}`)}
      <h3>Gelişim</h3>${evre('yumurta', k.yumurta, T.yumurta)}${evre('larva', k.larva, T.larva)}${evre(T.koza ? 'koza (pupa)' : 'çıplak pupa', k.pupa, T.pupa)}
      <p class="soluk">Toplam doğan işçi: ${k.dogan}. Ölen: ${k.olen}. İşçi ömrü yaklaşık ${T.omur} gün.</p>
      <div class="dizi"><button class="d ikinci" data-is="yeni">Yeni koloni kur</button></div>`;
  }
  masa() {
    const s = this.s, secili = s.moduller.find(m => m.slot === this.slot);
    let h = `<h2>Masa düzeni</h2><div class="slotlar">${Array.from({ length: SLOT_SAYISI }, (_, i) => {
      const m = s.moduller.find(m => m.slot === i);
      return `<button data-is="slot" data-n="${i}" class="${m ? '' : 'bos'}" aria-pressed="${this.slot === i}">${m ? MODULLER[m.tip].ad + (m.id === s.koloni.ev ? ' ♛' : '') : '+ Boş yer'}</button>`;
    }).join('')}</div>`;
    if (this.slot == null) return h + '<p class="soluk">Bir yere dokun: boşsa modül ekle, doluysa bağla, taşı ya da donat. ♛ kraliçenin yuvası.</p>';
    if (!secili) return h + '<h3>Buraya ne koyalım?</h3>' + Object.entries(MODULLER).map(([tip, M]) =>
      `<div class="satir"><div><b>${M.ad}</b><div class="soluk">${M.aciklama}</div></div><button class="d" data-is="ekle" data-n="${tip}" ${s.puan < M.fiyat ? 'disabled' : ''}>${M.fiyat} puan</button></div>`).join('');
    const M = MODULLER[secili.tip];
    h += `<h3>${M.ad}</h3>`;
    if (M.yuva) h += `<p class="soluk">Kapasite ${S.yuvaKapasitesi(secili)}, nem %${Math.round(secili.nem * 100)}${secili.tip === 'toprak' ? `, ${secili.kazi} birim toprak kazıldı` : ''}</p><div class="dizi"><button class="d" data-is="sula">${secili.tip === 'tup' ? 'Su haznesini doldur' : 'Yuvayı sula'}</button></div>`;
    h += '<h3>Hortum bağlantıları</h3>';
    const digerleri = s.moduller.filter(m => m !== secili);
    h += digerleri.length ? digerleri.map(m => {
      const b = S.bagliMi(s, secili.id, m.id);
      return `<div class="satir"><div>${MODULLER[m.tip].ad} <span class="soluk">(yer ${m.slot + 1})</span></div><button class="d ${b ? 'ikinci' : ''}" data-is="bagla" data-n="${m.id}">${b ? 'Hortumu çıkar' : 'Bağla'}</button></div>`;
    }).join('') : '<p class="soluk">Bağlanacak başka modül yok.</p>';
    const uygun = Object.entries(AKSESUARLAR).filter(([t]) => t === 'isitici' ? M.yuva : secili.tip === 'yasam');
    h += '<h3>Aksesuarlar</h3>' + uygun.map(([t, A]) => {
      const var_ = secili.aksesuar.includes(t);
      return `<div class="satir"><div>${A.ad}${t === 'isitici' ? ' <span class="soluk">+5 °C, gelişim hızlanır, nem çabuk azalır</span>' : ''}</div><button class="d" data-is="aksesuar" data-n="${t}" ${var_ || s.puan < A.fiyat ? 'disabled' : ''}>${var_ ? 'Takılı' : `${A.fiyat} puan`}</button></div>`;
    }).join('');
    const bos = Array.from({ length: SLOT_SAYISI }, (_, i) => i).filter(i => !s.moduller.some(m => m.slot === i));
    h += `<h3>Yerini değiştir</h3><div class="dizi">${bos.map(i => `<button class="d ikinci" data-is="tasi" data-n="${i}">Yer ${i + 1}</button>`).join('')}</div>`;
    h += `<div class="dizi"><button class="d ikinci" data-is="kaldir" ${secili.id === s.koloni.ev ? 'disabled' : ''}>Modülü kaldır (yarı puan geri)</button></div>`;
    return h;
  }
  besle() {
    const s = this.s, alanlar = s.moduller.filter(m => m.tip === 'yasam');
    if (!alanlar.length) return '<h2>Besle</h2><p>Yem koymak için Masa sekmesinden bir yaşam alanı ekle, içine kap tak ve yuvaya bağla.</p>';
    if (!alanlar.some(m => m.id === this.alan)) this.alan = alanlar[0].id;
    const m = S.modul(s, this.alan);
    let h = '<h2>Besle</h2>';
    if (alanlar.length > 1) h += `<div class="dizi">${alanlar.map(a => `<button class="d ${a.id === this.alan ? '' : 'ikinci'}" data-is="alan" data-n="${a.id}">Alan (yer ${a.slot + 1})</button>`).join('')}</div>`;
    h += Object.entries(YEMLER).filter(([, Y]) => !Y.sadeceTohumcu || TURLER[s.tur].tohum).map(([t, Y]) => {
      const kap = m.aksesuar.includes(Y.kap);
      const bilgi = !kap ? `${AKSESUARLAR[Y.kap].ad} gerekli` : Y.ciftlik ? `kutuda hazır: ${S.olgunKurt(s)}` : Y.su ? 'susuzluğu giderir' : `${Y.prot > Y.karb ? 'protein, kraliçe ve larvalar için' : 'karbonhidrat, işçiler için'}`;
      return `<div class="satir"><div><b>${Y.ad}</b><div class="soluk">${bilgi}</div></div><button class="d" data-is="yem" data-n="${t}" ${kap ? '' : 'disabled'}>${Y.fiyat ? `Koy, ${Y.fiyat} puan` : 'Koy'}</button></div>`;
    }).join('');
    h += `<div class="dizi"><button class="d ikinci" data-is="temizle">Tabağı ve küfleri temizle</button></div>`;
    return h;
  }
  kurt() {
    const c = this.s.ciftlik;
    return `<h2>Un kurdu kutusu</h2><p class="soluk">Yumurta 7 gün, larva 10 hafta, pupa 10 gün, sonra böcek. Böcekler yeni yumurta bırakır.</p>
      <p><b>${S.toplam(c.yumurta)}</b> yumurta, <b>${S.toplam(c.larva)}</b> larva (${S.olgunKurt(this.s)} tanesi verilecek boyda), <b>${S.toplam(c.pupa)}</b> pupa, <b>${S.toplam(c.bocek)}</b> böcek</p>
      ${this.cubuk('Kepek', c.kepek, 200, c.kepek > 0 ? Math.ceil(c.kepek) : 'bitti, gelişim durdu')}
      ${this.cubuk('Havuç (nem)', c.havuc, 12, c.havuc > 0 ? '' : 'bitti, gelişim yavaşladı')}
      <div class="dizi"><button class="d" data-is="ciftlik" data-n="kepek">Kepek ekle, 3 puan</button><button class="d" data-is="ciftlik" data-n="havuc">Havuç koy, 1 puan</button></div>`;
  }
  defter() {
    return '<h2>Koloni defteri</h2>' + this.s.defter.map(d => `<div class="satir"><div><span class="soluk">Gün ${d.gun}</span><br>${d.metin}</div></div>`).join('');
  }

  islem(is, { n }) {
    const s = this.s, o = this.oyun;
    const secili = s?.moduller.find(m => m.slot === this.slot);
    if (is === 'tur') { this.secTur = n; return this.acilis(this.kayitVar); }
    if (is === 'mod') { this.secMod = n; return this.acilis(this.kayitVar); }
    if (is === 'basla') { $('acilis').hidden = true; return o.yeni(this.secTur, this.secMod); }
    if (is === 'devam') { $('acilis').hidden = true; return; }
    if (is === 'hiz') o.hiz = +n;
    else if (is === 'sekme') { this.sekme = this.sekme === n ? null : n; $('panel').scrollTop = 0; if (this.sekme === 'kurt') o.bak('kurt'); }
    else if (is === 'bak') o.bak(n);
    else if (is === 'slot') { this.slot = +n; const m = s.moduller.find(m => m.slot === +n); if (m) o.bak(m.id); }
    else if (is === 'ekle') { const m = S.modulEkle(s, n, this.slot); if (m) { o.bak(m.id); this.bildir(`${MODULLER[n].ad} masaya kondu. Hortumla bağlamayı unutma.`); } }
    else if (is === 'bagla') { if (S.bagliMi(s, secili.id, +n)) S.ayir(s, secili.id, +n); else S.baglan(s, secili.id, +n); }
    else if (is === 'aksesuar') S.aksesuarEkle(s, secili.id, n);
    else if (is === 'tasi') { if (S.modulTasi(s, secili.id, +n)) { this.slot = +n; o.bak(secili.id); } }
    else if (is === 'kaldir') { S.modulKaldir(s, secili.id); o.bak('genel'); }
    else if (is === 'sula') S.sula(s, secili.id);
    else if (is === 'alan') this.alan = +n;
    else if (is === 'yem') { const hata = S.yemKoy(s, this.alan, n); if (hata) this.bildir(hata); else o.bak(this.alan); }
    else if (is === 'temizle') S.temizle(s, this.alan);
    else if (is === 'ciftlik') { if (!S.ciftlikBesle(s, n)) this.bildir('Puan yetmiyor.'); }
    else if (is === 'yeni') return this.acilis(true);
    o.kaydet(); this.ciz();
  }

  acilis(kayitVar) {
    this.kayitVar = kayitVar; this.secTur ??= 'lasius'; this.secMod ??= 'koloni';
    const secim = (is, id, secili, baslik, ek, alt) => `<button class="secim" data-is="${is}" data-n="${id}" aria-pressed="${secili}"><b>${baslik}</b>${ek ? `<i>${ek}</i>` : ''}<span>${alt}</span></button>`;
    $('acilis').hidden = false;
    $('acilis').innerHTML = `<div><h1>Karınca Defteri</h1><p>Masanda bir formikaryum kur, koloninin yumurtadan işçiye büyümesini izle.</p>
      ${kayitVar ? '<button class="d ikinci" data-is="devam">Kayıtlı koloniye dön</button>' : ''}
      <h2>Tür seç</h2>${Object.entries(TURLER).map(([id, T]) => secim('tur', id, this.secTur === id, T.ad, T.latin, `${T.not} Yumurtadan işçiye yaklaşık ${T.yumurta + T.larva + T.pupa} gün.`)).join('')}
      <h2>Nasıl başlayalım?</h2>
      ${secim('mod', 'koloni', this.secMod === 'koloni', 'Genç koloni', '', 'Kraliçe, 24 işçi ve yavrular. Tüp, yaşam alanı ve toprak formikaryum hazır.')}
      ${secim('mod', 'kralice', this.secMod === 'kralice', 'Tek kraliçe (gerçekçi)', '', 'Sadece bir tüp ve yeni çiftleşmiş kraliçe. İlk işçiler haftalar sonra çıkar.')}
      <button class="d" data-is="basla">${kayitVar ? 'Kaydı sil ve yeniden başla' : 'Başla'}</button></div>`;
  }
}
