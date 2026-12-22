/**
 * All sound is synthesised with Web Audio: no files, no licences, tiny download.
 * Pitch escalation: every shell of a pour steps up a pentatonic scale, and every link of
 * a chain raises the whole scale, so a good run literally sounds like it is climbing.
 */
import { save } from './save';

const PENTA = [0, 2, 4, 7, 9];
const note = (step: number, base = 392) => base * 2 ** ((Math.floor(step / 5) * 12 + PENTA[((step % 5) + 5) % 5]) / 12);

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private musicTimer = 0;
  private bar = 0;
  private nextBar = 0;

  /** Browsers and WebViews only allow sound after a touch: call this from the first tap. */
  unlock(): void {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as any).webkitAudioContext;
      if (!Ctor) return;
      const ctx: AudioContext = (this.ctx = new Ctor());
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 5;
      this.master = ctx.createGain(); this.master.gain.value = 0.8;
      this.master.connect(comp).connect(ctx.destination);
      this.sfx = ctx.createGain(); this.sfx.connect(this.master);
      this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.refresh();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }
  pause(): void { void this.ctx?.suspend(); }
  resume(): void { void this.ctx?.resume(); }
  /** Applies the sound / music switches. */
  refresh(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfx.gain.setTargetAtTime(save.settings.sound ? 1 : 0, t, 0.02);
    this.music.gain.setTargetAtTime(save.settings.music ? 0.16 : 0, t, 0.4);
    if (save.settings.music && !this.musicTimer) {
      this.nextBar = t + 0.1;
      this.musicTimer = window.setInterval(() => this.playMusic(), 500);
    } else if (!save.settings.music && this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = 0; }
  }

  private tone(f: number, dur: number, vol: number, type: OscillatorType = 'sine', delay = 0, slideTo = 0, out: AudioNode = this.sfx): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + dur + 0.02);
  }
  private hiss(dur: number, vol: number, from: number, to: number, delay = 0, q = 0.8, type: BiquadFilterType = 'lowpass'): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; s.loop = true;
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.sfx);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }

  pick(chain = 0) { this.tone(note(2 + chain), 0.12, 0.16, 'triangle'); }
  drop() { this.tone(note(0), 0.09, 0.08, 'triangle'); }
  /** i-th shell landing in the target tube, `height` shells already there */
  land(height: number, chain: number, delay = 0) {
    const f = note(height + 2 + chain * 2);
    this.tone(f, 0.22, 0.2, 'triangle', delay);
    this.tone(f * 2, 0.14, 0.06, 'sine', delay);
    this.hiss(0.05, 0.05, 2400, 900, delay);
  }
  nope() { this.tone(170, 0.12, 0.16, 'square', 0, 130); }
  whistle(chain: number, dur: number) { this.tone(500 + chain * 60, dur, 0.09, 'sine', 0, 1700 + chain * 120); this.hiss(dur, 0.06, 1200, 5000, 0, 2, 'bandpass'); }
  boom(chain: number, size = 1) {
    this.tone(120, 0.5, 0.5 * size, 'sine', 0, 38);
    this.hiss(0.55, 0.42 * size, 2600, 180);
    for (let i = 0; i < 8; i++) this.hiss(0.05, 0.05 + Math.random() * 0.06, 6000, 3500, 0.22 + Math.random() * 0.55, 1.5, 'bandpass');
    const root = note(chain * 2, 262);
    [1, 1.25, 1.5, 2].forEach((m, i) => this.tone(root * m, 0.55, 0.1, 'triangle', i * 0.045));
  }
  finale() {
    [0, 2, 4, 5, 7, 9].forEach((s, i) => { this.tone(note(s, 523), 0.35, 0.13, 'sawtooth', i * 0.06); this.tone(note(s, 1046), 0.3, 0.06, 'sine', i * 0.06); });
    this.hiss(0.7, 0.12, 700, 7000, 0, 1.2, 'bandpass');
  }
  fuseTick(left: number) { this.tone(left === 1 ? 880 : 660, 0.05, 0.07, 'square'); }
  fizzle() { this.hiss(0.35, 0.12, 3500, 500); this.tone(420, 0.28, 0.07, 'sine', 0, 200); }
  win() { [0, 2, 4, 5, 7].forEach((s, i) => { this.tone(note(s, 392), 0.5, 0.16, 'triangle', i * 0.1); this.tone(note(s, 784), 0.4, 0.07, 'sine', i * 0.1 + 0.02); }); }
  star(i: number) { this.tone(note(5 + i * 2, 523), 0.45, 0.18, 'triangle'); this.tone(note(5 + i * 2, 1046), 0.35, 0.08); }
  lose() { this.tone(330, 0.3, 0.13, 'triangle'); this.tone(277, 0.5, 0.13, 'triangle', 0.18); }
  coin(i = 0) { this.tone(1180 + i * 70, 0.09, 0.09, 'square'); this.tone(1770 + i * 70, 0.14, 0.07, 'square', 0.05); }
  click() { this.tone(700, 0.05, 0.08, 'triangle'); }
  splash() { this.hiss(0.3, 0.16, 5000, 900, 0, 1, 'bandpass'); this.tone(700, 0.2, 0.08, 'sine', 0, 1200); }
  reveal() { this.tone(note(6), 0.14, 0.09, 'sine', 0.05); this.tone(note(8), 0.2, 0.08, 'sine', 0.12); }

  /** Quiet generative lullaby: soft chord pad plus a sparse music-box line. */
  private playMusic(): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    while (this.nextBar < this.ctx.currentTime + 0.8) {
      const roots = [196, 164.81, 130.81, 146.83];
      const minor = [false, true, false, false];
      const i = this.bar % 4, r = roots[i], d = Math.max(0, this.nextBar - this.ctx.currentTime);
      [1, minor[i] ? 1.1892 : 1.2599, 1.4983, 2].forEach((m) => this.pad(r * m, d, 3.6));
      for (let k = 0; k < 6; k++) if (Math.random() < 0.6) this.tone(note(Math.floor(Math.random() * 8), 392), 0.9, 0.22, 'sine', d + k * 0.5, 0, this.music);
      this.bar++;
      this.nextBar += 3;
    }
  }
  private pad(f: number, delay: number, dur: number): void {
    const ctx = this.ctx!, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.16, t + 1.1);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g).connect(this.music);
    o.start(t); o.stop(t + dur + 0.05);
  }
}
export const audio = new AudioEngine();
