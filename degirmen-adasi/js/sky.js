// Günün saatine göre renk ve ışık. [saat, güneş, ortam, gök üst, gök alt]
const DAY1 = [
  [0, 0x34508c, 0x2b3560, 0x0d1230, 0x263463], [4.6, 0x34508c, 0x2f3864, 0x11163a, 0x35406f], [6, 0xd98a72, 0x584f7c, 0x4a4f8f, 0xf0a58c], [7.6, 0xffc58e, 0x67709a, 0x6fa8cf, 0xffd9b0],
  [11, 0xfff0cf, 0x7484a4, 0x62b4d8, 0xcdeee6], [15, 0xffe6b4, 0x74809f, 0x68b2d2, 0xdcebd6], [17.3, 0xffc07a, 0x6d6b94, 0x7299c4, 0xffd09a], [18.8, 0xff8a5c, 0x5c5080, 0x53508f, 0xff9d7e], [20, 0x5a5a9a, 0x3f3f70, 0x231f4e, 0x8a5688], [21.3, 0x34508c, 0x2c3662, 0x0e1333, 0x2b3868], [24, 0x34508c, 0x2b3560, 0x0d1230, 0x263463]
];
// Bozkır göğü: kurşuni bulut, ufukta sıcak ışık, bal rengi güneş, mor yerine toprak gölgesi
const DAY2 = [
  [0, 0x3a4862, 0x2c3140, 0x101217, 0x2a2d35], [4.6, 0x3a4862, 0x30343f, 0x15171c, 0x363941], [6, 0xcf9670, 0x5c5450, 0x4b4a4c, 0xbfa07e], [7.6, 0xf2c193, 0x726b65, 0x75726c, 0xd6c6a2],
  [11, 0xf7e6c4, 0x817b74, 0x85827b, 0xd2cab4], [15, 0xf4d9ab, 0x7c766f, 0x7b7872, 0xcfc4a5], [17.3, 0xefb681, 0x6a625c, 0x656360, 0xcfbb8f], [18.8, 0xd98c5c, 0x534c48, 0x454447, 0xb39c74], [20, 0x625c68, 0x3b3a40, 0x25252b, 0x5a4f4a], [21.3, 0x3a4862, 0x2d323f, 0x111318, 0x2d3038], [24, 0x3a4862, 0x2c3140, 0x101217, 0x2a2d35]
];
const _c1 = new THREE.Color, _c2 = new THREE.Color;
function sky(saat, cloudy) {
  const hour = iklim.gunes(saat), I = iklim, kis = I.w[3], yaz = I.w[1], gz = (hour > 5.6 && hour < 19.4) ? 1 : .25;
  const boz = boya.takim, DAY = GUNLER[tz.gun] || (boz ? DAY2 : DAY1);
  let i = 0; while (i < DAY.length - 2 && DAY[i + 1][0] <= hour) i++; const a = DAY[i], b = DAY[i + 1], t = (hour - a[0]) / (b[0] - a[0]);
  ['uSunC', 'uAmb', 'uSky0', 'uSky1'].forEach((k, j) => { _c1.set(a[j + 1]).lerp(_c2.set(b[j + 1]), t); if (cloudy) { const g = (_c1.r + _c1.g + _c1.b) / 3; _c1.lerp(boz ? _c2.setRGB(g * .9, g * .9, g * .88) : _c2.setRGB(g * .8, g * .9, g * 1.05), cloudy * .7); if (!j) _c1.multiplyScalar(1 - cloudy * .55); if (j > 1) _c1.multiplyScalar(1 - cloudy * .25); } if (kis && !j) { _c1.r *= 1 - .07 * kis; _c1.b *= 1 + .1 * kis; } if (yaz && !j) { _c1.r *= 1 + .05 * yaz; _c1.b *= 1 - .05 * yaz; }
    if (j > 1 && I.T < -3) _c1.lerp(_c2.setRGB(j > 2 ? .74 : .55, j > 2 ? .79 : .63, j > 2 ? .83 : .72), clamp((-I.T - 3) / 9) * .6 * gz * (1 - I.kap * .7));
    if (j > 1 && I.kar > .05) _c1.lerp(_c2.setRGB(.63, .65, .68), Math.min(1, I.kar) * .55 * gz); if (j > 1 && I.isi > .05) _c1.lerp(_c2.setRGB(.93, .86, .70), I.isi * .4 * gz); if (I.kara > .02) _c1.multiplyScalar(1 - I.kara * (j ? .42 : .3)); if (j === 1 && I.kap > .1) _c1.multiplyScalar(1 + I.kap * .16);
    U[k].value.set(_c1.r, _c1.g, _c1.b); });
  time.night = 1 - sstep(5.2, 6.8, hour) + sstep(18, 19.8, hour); U.uNight.value = time.night;
  const day = hour > 5.6 && hour < 19.4, f = day ? (hour - 5.6) / 13.8 : ((hour - 19.4 + 24) % 24) / 10.2, az = lerp(-.55, 2.25, f), el = .42 + Math.sin(f * Math.PI) * lerp(.72, .4, kis);
  // geçişte ışık kısılır, gölge zıplaması görünmez
  const fade = Math.min(1, Math.min(f, 1 - f) * 16); U.uSunC.value.multiplyScalar(fade * (day ? .92 : .8));
  U.uAmb.value.multiplyScalar(1.2 + time.night * .22);
  U.uSun.value.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).normalize();
}
