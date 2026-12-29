/* WebAudio: vitesli motor sesi, lastik kayması, rüzgâr, az sayıda efekt ve sakin menü müziği */
'use strict';
const Sound = (() => {
  let ac, master, timer, step = 0, muted = false, track = null, eng = null;
  function init() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .6; master.connect(ac.destination);
      const a = ac.createOscillator(), b = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      a.type = 'sawtooth'; b.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 400; g.gain.value = 0;
      a.connect(f); b.connect(f); f.connect(g); g.connect(master); a.start(); b.start();
      const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const loop = (type, freq) => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), gn = ac.createGain(); s.buffer = buf; s.loop = true; fl.type = type; fl.frequency.value = freq; gn.gain.value = 0; s.connect(fl).connect(gn).connect(master); s.start(); return gn; };
      eng = { a, b, f, g, skid: loop('bandpass', 1100), wind: loop('lowpass', 500) };
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  function tone(f, dur, type = 'sine', vol = .12, slide = 0, delay = 0) {
    if (!ac || muted) return;
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
    g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.05, dur / 4)); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02);
  }
  const SFX = {
    click: () => tone(420, .06, 'triangle', .08),
    snap: () => tone(240, .09, 'square', .1, -90),
    remove: () => tone(300, .14, 'triangle', .1, -180),
    bump: () => tone(90, .16, 'sine', .3, -40),
    count: () => tone(440, .25, 'sine', .18),
    go: () => tone(880, .6, 'sine', .18),
    lap: () => [660, 880].forEach((f, i) => tone(f, .3, 'sine', .14, 0, i * .14)),
    finish: () => [392, 494, 587, 784].forEach((f, i) => tone(f, .7, 'triangle', .12, 0, i * .16)),
    unlock: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .5, 'triangle', .12, 0, .5 + i * .12))
  };
  const CHORDS = [[146.8, 220, 293.7], [130.8, 196, 261.6], [116.5, 174.6, 293.7], [130.8, 196, 329.6]];
  function beat() {
    if (!track) return;
    if (ac && !muted && ac.state === 'running') {
      if (step % 8 === 0) for (const f of CHORDS[(step / 8 | 0) % 4]) tone(f, 4.2, 'triangle', .035);
      if (step % 8 === 3 || step % 16 === 13) tone(CHORDS[(step / 8 | 0) % 4][2] * 2, 1.6, 'sine', .03);
    }
    step++;
    timer = setTimeout(beat, 520);
  }
  return {
    init, sfx: n => SFX[n] && SFX[n](),
    music(name) { if (name === track) return; track = name; clearTimeout(timer); if (name) beat(); },
    engine(speed, slip) {
      if (!eng || !ac) return;
      const t = ac.currentTime;
      if (!speed && !slip && mode !== 'race') { eng.g.gain.setTargetAtTime(0, t, .05); eng.skid.gain.setTargetAtTime(0, t, .05); eng.wind.gain.setTargetAtTime(0, t, .05); return; }
      const gears = [0, 11, 20, 29, 38, 60];
      let gear = 0; while (gear < 4 && speed > gears[gear + 1]) gear++;
      const rev = (speed - gears[gear]) / (gears[gear + 1] - gears[gear]);
      const f = 42 + rev * 62 + gear * 7;
      eng.a.frequency.setTargetAtTime(f, t, .06); eng.b.frequency.setTargetAtTime(f * .5, t, .06);
      eng.f.frequency.setTargetAtTime(240 + rev * 500 + speed * 8, t, .1);
      eng.g.gain.setTargetAtTime(.05, t, .1);
      eng.skid.gain.setTargetAtTime(slip > .14 ? Math.min(.09, (slip - .14) * .4) : 0, t, .08);
      eng.wind.gain.setTargetAtTime(Math.min(.12, speed * speed * .00005), t, .2);
    },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .6; return muted; }
  };
})();
