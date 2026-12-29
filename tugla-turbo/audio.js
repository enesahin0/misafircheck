/* WebAudio ile üretilen sesler ve küçük bir müzik döngüsü; dış dosya yok. */
'use strict';
const Sound = (() => {
  let ac, master, timer, step = 0, muted = false, musicOn = false;
  function init() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  function tone(f, dur, type = 'square', vol = .12, slide = 0, delay = 0) {
    if (!ac || muted) return;
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, vol = .2, freq = 1200) {
    if (!ac || muted) return;
    const n = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(master); s.start();
  }
  const SFX = {
    jump: () => tone(300, .18, 'square', .1, 320),
    coin: (n = 0) => tone(880 * Math.pow(1.06, n % 12), .09, 'triangle', .14, 300),
    smash: () => { noise(.3, .4, 2200); tone(130, .2, 'sawtooth', .12, -80); },
    hit: () => { noise(.25, .35, 700); tone(220, .35, 'sawtooth', .14, -170); },
    land: () => noise(.1, .15, 500),
    perfect: () => [660, 880, 1320].forEach((f, i) => tone(f, .14, 'triangle', .14, 0, i * .07)),
    power: () => [440, 554, 659, 880].forEach((f, i) => tone(f, .16, 'square', .09, 0, i * .06)),
    fever: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, .3, 'sawtooth', .08, 60, i * .08)),
    slam: () => tone(700, .25, 'sawtooth', .1, -600),
    click: () => tone(520, .06, 'square', .08),
    boss: () => [160, 120, 160, 90].forEach((f, i) => tone(f, .25, 'sawtooth', .16, -20, i * .2))
  };
  const BASS = [131, 131, 196, 196, 175, 175, 147, 196];
  const LEAD = [523, 0, 659, 784, 0, 659, 880, 0, 784, 0, 659, 587, 0, 523, 587, 0, 698, 0, 880, 784, 0, 698, 659, 0, 587, 659, 0, 523, 0, 0, 392, 440];
  function beat(fast) {
    if (ac && !muted && ac.state === 'running') {
      if (step % 2 === 0) tone(BASS[(step / 4 | 0) % 8] * (step % 4 ? 2 : 1), .15, 'triangle', .12);
      if (LEAD[step % 32]) tone(LEAD[step % 32] * (fast ? 1.26 : 1), .12, 'square', .035);
      if (step % 4 === 2) noise(.04, .07, 6000);
    }
    step++;
    if (musicOn) timer = setTimeout(() => beat(api.fast), api.fast ? 110 : 150);
  }
  const api = {
    fast: false, init, sfx: (n, a) => SFX[n] && SFX[n](a),
    music(on) { if (on === musicOn) return; musicOn = on; clearTimeout(timer); if (on) beat(false); },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .5; return muted; },
    get muted() { return muted; }
  };
  return api;
})();
