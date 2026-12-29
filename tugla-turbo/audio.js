/* WebAudio ile üretilen motor sesi, efektler ve karanlık bir synth müziği */
'use strict';
const Sound = (() => {
  let ac, master, timer, step = 0, muted = false, track = null, engine = null;
  function init() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .55; master.connect(ac.destination);
      const a = ac.createOscillator(), b = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      a.type = 'sawtooth'; b.type = 'square'; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = 0;
      a.connect(f); b.connect(f); f.connect(g); g.connect(master); a.start(); b.start();
      engine = { a, b, f, g };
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
    click: () => tone(420, .05, 'square', .06),
    snap: () => { noise(.05, .5, 3500); tone(180, .08, 'square', .1, -60); },
    remove: () => tone(300, .12, 'square', .09, -200),
    coin: () => tone(1100, .07, 'triangle', .1, 500),
    pickup: () => [520, 780].forEach((f, i) => tone(f, .12, 'square', .08, 0, i * .06)),
    boost: () => { noise(.6, .25, 1800); tone(120, .5, 'sawtooth', .1, 260); },
    jump: () => tone(220, .25, 'triangle', .14, 300),
    land: () => noise(.15, .35, 400),
    bump: () => noise(.08, .2, 600),
    smash: () => { noise(.35, .5, 2400); tone(110, .2, 'sawtooth', .14, -70); },
    crash: () => { noise(.8, .6, 1400); tone(200, .7, 'sawtooth', .16, -170); for (let i = 0; i < 8; i++) tone(500 + Math.random() * 900, .04, 'square', .05, 0, .1 + i * .08); },
    shot: () => tone(800, .35, 'sawtooth', .1, -600),
    count: () => tone(440, .18, 'square', .12),
    go: () => tone(880, .5, 'square', .12),
    lap: () => [660, 990].forEach((f, i) => tone(f, .2, 'triangle', .14, 0, i * .12)),
    finish: () => [392, 523, 659, 784].forEach((f, i) => tone(f, .35, 'sawtooth', .09, 0, i * .13)),
    unlock: () => [523, 622, 784, 1046, 1244].forEach((f, i) => tone(f, .3, 'triangle', .13, 0, .5 + i * .1))
  };
  /* Re minör üzerinde yürüyen bas + seyrek ezgi */
  const BASS = [73.4, 73.4, 58.3, 65.4];
  const LEAD = [293, 0, 0, 349, 0, 0, 440, 0, 392, 0, 0, 349, 0, 329, 0, 0, 293, 0, 0, 440, 0, 0, 523, 0, 466, 0, 440, 0, 0, 349, 392, 0];
  function beat() {
    if (!track) return;
    const fast = track !== 'menu';
    if (ac && !muted && ac.state === 'running') {
      const bar = (step / 16 | 0) % 4;
      if (fast) { tone(BASS[bar] * (step % 8 === 6 ? 2 : 1), .12, 'sawtooth', .07); if (step % 4 === 0) tone(110, .12, 'sine', .3, -70); if (step % 8 === 4) noise(.12, .14, 4000); if (step % 2) noise(.03, .05, 9000); }
      else if (step % 8 === 0) tone(BASS[bar] * 2, .9, 'triangle', .1);
      if (LEAD[step % 32] && (fast ? (step / 64 | 0) % 2 : true)) tone(LEAD[step % 32] * (fast ? 2 : 1), fast ? .1 : .5, fast ? 'square' : 'sine', fast ? .022 : .05);
    }
    step++;
    timer = setTimeout(beat, track === 'fast' ? 108 : track === 'race' ? 124 : 190);
  }
  return {
    init, sfx: n => SFX[n] && SFX[n](),
    music(name) { if (name === track) return; track = name; clearTimeout(timer); if (name) beat(); },
    engine(u, boost) {
      if (!engine || !ac) return;
      const t = ac.currentTime;
      if (!u) { engine.g.gain.setTargetAtTime(0, t, .05); return; }
      const gear = u * 4, f = 48 + (gear % 1) * 46 + Math.floor(gear) * 14 + (boost ? 26 : 0);
      engine.a.frequency.setTargetAtTime(f, t, .05); engine.b.frequency.setTargetAtTime(f * .505, t, .05);
      engine.f.frequency.setTargetAtTime(280 + u * 900 + (boost ? 700 : 0), t, .08);
      engine.g.gain.setTargetAtTime(.035 + u * .025, t, .1);
    },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .55; return muted; }
  };
})();
