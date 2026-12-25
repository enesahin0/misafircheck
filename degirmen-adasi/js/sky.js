// Günün saatine göre renk ve ışık. [saat, güneş, ortam, gök üst, gök alt]
const DAY = [
  [0, 0x4668b4, 0x3a4a80, 0x101a44, 0x2c4278], [4.6, 0x4668b4, 0x3e4e84, 0x141e4c, 0x3c5088], [6, 0xf0a080, 0x7a70a0, 0x6a78c0, 0xffbe9c], [7.6, 0xffd8a4, 0x8c9cc0, 0x6cb8ec, 0xffe6c0], [11, 0xfff4d8, 0x96acce, 0x58b4f0, 0xc6ecf8],
  [15, 0xffecc4, 0x96a8c8, 0x5cb2ec, 0xd6eef2], [17.3, 0xffc684, 0x8e94b8, 0x70a4dc, 0xffd8a0], [18.8, 0xff9464, 0x7870a4, 0x605cac, 0xffa884], [20, 0x6470c0, 0x4e5896, 0x2a2e6c, 0x8a62a0], [21.3, 0x4668b4, 0x3a4a80, 0x121c48, 0x304680], [24, 0x4668b4, 0x3a4a80, 0x101a44, 0x2c4278]
];
const _c1 = new THREE.Color, _c2 = new THREE.Color;
function sky(saat, cloudy) {
  const hour = iklim.gunes(saat), I = iklim, kis = I.w[3], yaz = I.w[1], gz = (hour > 5.6 && hour < 19.4) ? 1 : .25;
  let i = 0; while (i < DAY.length - 2 && DAY[i + 1][0] <= hour) i++; const a = DAY[i], b = DAY[i + 1], t = (hour - a[0]) / (b[0] - a[0]);
  ['uSunC', 'uAmb', 'uSky0', 'uSky1'].forEach((k, j) => { _c1.set(a[j + 1]).lerp(_c2.set(b[j + 1]), t); if (cloudy) { const g = (_c1.r + _c1.g + _c1.b) / 3; _c1.lerp(_c2.setRGB(g * .8, g * .9, g * 1.05), cloudy * .7); if (!j) _c1.multiplyScalar(1 - cloudy * .55); if (j > 1) _c1.multiplyScalar(1 - cloudy * .25); } if (kis && !j) { _c1.r *= 1 - .07 * kis; _c1.b *= 1 + .1 * kis; } if (yaz && !j) { _c1.r *= 1 + .05 * yaz; _c1.b *= 1 - .05 * yaz; }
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
