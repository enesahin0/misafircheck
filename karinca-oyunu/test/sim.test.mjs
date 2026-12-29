import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../www/js/sim.js';

const bakim = (s, gun) => {
  const y = s.moduller.find(m => m.tip === 'yasam');
  for (let g = 0; g < gun; g++) {
    if (y) {
      S.temizle(s, y.id);
      S.yemKoy(s, y.id, 'seker', true); S.yemKoy(s, y.id, 'su', true); S.yemKoy(s, y.id, 'circir', true);
    }
    for (const m of s.moduller) S.sula(s, m.id);
    S.ilerlet(s, 1);
  }
};

test('kurucu kraliçe yem almadan ilk işçilerini çıkarır', () => {
  const s = S.yeniOyun('lasius', 'kralice', 5);
  S.ilerlet(s, 40);
  assert.equal(S.isciSayisi(s), 0, '40 günde henüz işçi yok (14+15+18 = 47 gün)');
  S.ilerlet(s, 20);
  assert.ok(S.isciSayisi(s) >= 5, `işçi: ${S.isciSayisi(s)}`);
});

test('bakılan koloni büyür, toprağı kazar ve göç eder', () => {
  const s = S.yeniOyun('lasius', 'koloni', 7);
  const t = s.moduller.find(m => m.tip === 'toprak');
  const ilk = t.kazi;
  bakim(s, 120);
  assert.ok(S.isciSayisi(s) > 100, `işçi: ${S.isciSayisi(s)}`);
  assert.ok(t.kazi > ilk + 300);
  assert.equal(s.koloni.ev, t.id);
});

test('yemsiz koloni ölür', () => {
  const s = S.yeniOyun('messor', 'koloni', 3);
  s.yemler = []; s.koloni.karb = 0;
  S.ilerlet(s, 60);
  assert.ok(S.isciSayisi(s) < 10, `işçi: ${S.isciSayisi(s)}`);
});

test('bağlantısı kesilen yaşam alanından yem gelmez', () => {
  const s = S.yeniOyun('lasius', 'koloni', 3);
  s.baglantilar = []; s.koloni.karb = 0;
  S.ilerlet(s, 1);
  assert.equal(s.koloni.karb, 0);
});

test('un kurdu çiftliği kendini sürdürür ve hasat verir', () => {
  const s = S.yeniOyun('lasius', 'koloni', 3);
  for (let i = 0; i < 200; i++) { s.puan = 100; S.ciftlikBesle(s, 'kepek'); S.ciftlikBesle(s, 'havuc'); S.ilerlet(s, 1); }
  assert.ok(S.olgunKurt(s) > 10, `olgun: ${S.olgunKurt(s)}`);
});

test('kazı planı bağlantılıdır', () => {
  const p = S.kaziPlani(11), var_ = new Set([p[0]]);
  let kopuk = 0;
  for (const i of p.slice(1)) {
    const komsu = [-1, 1, -S.KAZI_W, S.KAZI_W, -S.KAZI_W - 1, -S.KAZI_W + 1, S.KAZI_W - 1, S.KAZI_W + 1];
    if (!komsu.some(d => var_.has(i + d))) kopuk++;
    var_.add(i);
  }
  assert.ok(kopuk < p.length * 0.02, `kopuk ${kopuk}/${p.length}`);
  assert.ok(p.length > 900, `uzunluk ${p.length}`);
});
