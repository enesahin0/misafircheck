// Oyunun sabit verileri. Süreler gün cinsinden, yaklaşık 24 °C içindir.
export const TURLER = {
  lasius: {
    ad: 'Kara bahçe karıncası', latin: 'Lasius niger',
    yumurta: 14, larva: 15, pupa: 18, omur: 365, maksYumurta: 25, koza: true,
    renk: 0x1c1512, boy: 1.0, tohum: false,
    not: 'Dayanıklı ve hızlı büyür. Yeni başlayanlar için en uygun tür.'
  },
  messor: {
    ad: 'Hasatçı karınca', latin: 'Messor barbarus',
    yumurta: 15, larva: 17, pupa: 16, omur: 450, maksYumurta: 18, koza: false,
    renk: 0x3a1a10, boy: 1.25, tohum: true,
    not: 'Tohum toplar, ambar kurar. Büyük başlı asker işçiler çıkarır.'
  },
  camponotus: {
    ad: 'Marangoz karınca', latin: 'Camponotus ligniperda',
    yumurta: 21, larva: 24, pupa: 22, omur: 700, maksYumurta: 9, koza: true,
    renk: 0x5a2412, boy: 1.45, tohum: false,
    not: 'İri ve sakin. Yavaş gelişir, izlemesi keyiflidir.'
  }
};

export const HIZLAR = [
  { ad: 'Dur', gunSn: 0 },
  { ad: 'Gerçek', gunSn: 1 / 86400 },
  { ad: '1 sn = 10 dk', gunSn: 1 / 144 },
  { ad: '1 sn = 1 saat', gunSn: 1 / 24 },
  { ad: '1 sn = 6 saat', gunSn: 1 / 4 },
  { ad: '1 sn = 1 gün', gunSn: 1 }
];

export const MODULLER = {
  tup:   { ad: 'Deney tüpü', fiyat: 10, yuva: true,  kapasite: 80,  aciklama: 'Pamuk arkasında su haznesi. İlk yuva.' },
  yasam: { ad: 'Yaşam alanı', fiyat: 30, yuva: false, kapasite: 0,  aciklama: 'Kum zeminli cam kutu. Kaplar ve yemler burada durur.' },
  toprak:{ ad: 'Toprak formikaryum', fiyat: 70, yuva: true, kapasite: 0, aciklama: 'İki cam arası toprak. Tünelleri karıncalar kazar.' },
  alci:  { ad: 'Alçı formikaryum', fiyat: 60, yuva: true, kapasite: 500, aciklama: 'Hazır odalı geniş yuva. Büyük koloniler için.' }
};

export const AKSESUARLAR = {
  sekerKabi: { ad: 'Şeker kabı', fiyat: 5 },
  suKabi:    { ad: 'Su kabı', fiyat: 5 },
  yemTabagi: { ad: 'Yem tabağı', fiyat: 5 },
  isitici:   { ad: 'Isıtıcı ped', fiyat: 25 }
};

export const YEMLER = {
  seker:  { ad: 'Şekerli su', kap: 'sekerKabi', karb: 60, prot: 0,  fiyat: 0, bozulma: 12, renk: 0xf2d68a },
  bal:    { ad: 'Bal damlası', kap: 'sekerKabi', karb: 90, prot: 0, fiyat: 2, bozulma: 20, renk: 0xd8901c },
  su:     { ad: 'Temiz su', kap: 'suKabi', karb: 0, prot: 0, su: 1, fiyat: 0, bozulma: 999, renk: 0x8fc8e8 },
  elma:   { ad: 'Elma dilimi', kap: 'yemTabagi', karb: 25, prot: 1, fiyat: 1, bozulma: 4, renk: 0xe8e0a8 },
  unkurdu:{ ad: 'Un kurdu', kap: 'yemTabagi', karb: 3, prot: 30, fiyat: 0, bozulma: 3, renk: 0xc8933c, ciftlik: true },
  circir: { ad: 'Cırcır böceği', kap: 'yemTabagi', karb: 4, prot: 45, fiyat: 5, bozulma: 3, renk: 0x6b4a22 },
  yumurta:{ ad: 'Haşlanmış yumurta', kap: 'yemTabagi', karb: 1, prot: 14, fiyat: 2, bozulma: 2, renk: 0xf7e9a0 },
  tohum:  { ad: 'Karışık tohum', kap: 'yemTabagi', karb: 50, prot: 25, fiyat: 3, bozulma: 90, renk: 0xa9864e, sadeceTohumcu: true }
};

// Un kurdu (Tenebrio molitor) evreleri, gün
export const UNKURDU = { yumurta: 7, larva: 70, pupa: 10, bocek: 80 };

export const SLOT_SAYISI = 8;
