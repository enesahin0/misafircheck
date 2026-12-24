// Günün saatine göre renk ve ışık. [saat, güneş, ortam, gök üst, gök alt]
const DAY = [
  [0, 0x34508c, 0x2b3560, 0x0d1230, 0x263463], [4.6, 0x34508c, 0x2f3864, 0x11163a, 0x35406f], [6, 0xd98a72, 0x584f7c, 0x4a4f8f, 0xf0a58c], [7.6, 0xffc58e, 0x67709a, 0x6fa8cf, 0xffd9b0],
  [11, 0xfff0cf, 0x7484a4, 0x62b4d8, 0xcdeee6], [15, 0xffe6b4, 0x74809f, 0x68b2d2, 0xdcebd6], [17.3, 0xffc07a, 0x6d6b94, 0x7299c4, 0xffd09a], [18.8, 0xff8a5c, 0x5c5080, 0x53508f, 0xff9d7e], [20, 0x5a5a9a, 0x3f3f70, 0x231f4e, 0x8a5688], [21.3, 0x34508c, 0x2c3662, 0x0e1333, 0x2b3868], [24, 0x34508c, 0x2b3560, 0x0d1230, 0x263463]
];
const _c1 = new THREE.Color, _c2 = new THREE.Color;
function sky(hour, cloudy) {
  let i = 0; while (i < DAY.length - 2 && DAY[i + 1][0] <= hour) i++; const a = DAY[i], b = DAY[i + 1], t = (hour - a[0]) / (b[0] - a[0]);
  ['uSunC', 'uAmb', 'uSky0', 'uSky1'].forEach((k, j) => { _c1.set(a[j + 1]).lerp(_c2.set(b[j + 1]), t); if (cloudy) { const g = (_c1.r + _c1.g + _c1.b) / 3; _c1.lerp(_c2.setRGB(g * .8, g * .9, g * 1.05), cloudy * .7); if (!j) _c1.multiplyScalar(1 - cloudy * .55); if (j > 1) _c1.multiplyScalar(1 - cloudy * .25); } U[k].value.set(_c1.r, _c1.g, _c1.b); });
  time.night = 1 - sstep(5.2, 6.8, hour) + sstep(18, 19.8, hour); U.uNight.value = time.night;
  const day = hour > 5.6 && hour < 19.4, f = day ? (hour - 5.6) / 13.8 : ((hour - 19.4 + 24) % 24) / 10.2, az = lerp(-.55, 2.25, f), el = .42 + Math.sin(f * Math.PI) * .72;
  // geçişte ışık kısılır, gölge zıplaması görünmez
  const fade = Math.min(1, Math.min(f, 1 - f) * 16); U.uSunC.value.multiplyScalar(fade * (day ? .92 : .8));
  U.uAmb.value.multiplyScalar(1.2 + time.night * .22);
  U.uSun.value.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).normalize();
}
