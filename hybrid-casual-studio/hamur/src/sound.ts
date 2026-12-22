// Plays the kitchen sounds: a few takes of each so nothing repeats exactly, and loops that follow the finger.
import { SOUND, SR, rnd, type Name } from './dsp.ts';
const TAKES: Partial<Record<Name, number>> = { squish: 5, peel: 4, slap: 3, cutter: 3, pop: 3, tray: 3, icing: 2, plop: 3, paper: 2, door: 2 };
class Kitchen {
  on = true; ac: AudioContext | null = null; out!: GainNode; wet!: GainNode; bank = new Map<Name, AudioBuffer[]>(); loops = new Map<Name, { s: AudioBufferSourceNode; g: GainNode }>(); last = new Map<Name, number>();
  /** browsers only allow sound after a touch */
  wake() {
    if (this.ac) { if (this.ac.state === 'suspended') void this.ac.resume(); return; }
    try {
      const a = (this.ac = new AudioContext()), c = a.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; this.out = a.createGain(); this.out.gain.value = this.on ? 1 : 0; this.out.connect(c).connect(a.destination);
      // a small tiled kitchen around every sound
      const n = Math.round(a.sampleRate * 0.55), ir = a.createBuffer(2, n, a.sampleRate), r = rnd(9); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += ((r() * 2 - 1) - lp) * (0.55 - 0.4 * t); d[i] = lp * (1 - t) ** 3.2; } }
      const v = a.createConvolver(); v.buffer = ir; this.wet = a.createGain(); this.wet.gain.value = 0.16; this.wet.connect(v).connect(this.out); (Object.keys(SOUND) as Name[]).forEach((k, i) => setTimeout(() => this.get(k), i * 12));
    } catch { this.ac = null; }
  }
  get(k: Name) { let b = this.bank.get(k); if (!b && this.ac) { b = Array.from({ length: TAKES[k] ?? 1 }, (_, i) => { const d = SOUND[k](i * 31 + 11), q = this.ac!.createBuffer(1, d.length, SR); q.copyToChannel(d, 0); return q; }); this.bank.set(k, b); } return b; }
  play(k: Name, { v = 1, rate = 1, at = 0, vary = 0.06 } = {}) { if (!this.on || !this.ac) return; const b = this.get(k)!; let i = Math.floor(Math.random() * b.length); if (b.length > 1 && i === this.last.get(k)) i = (i + 1) % b.length; this.last.set(k, i); const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = b[i]!; s.playbackRate.value = rate * (1 + (Math.random() - 0.5) * vary); g.gain.value = v; s.connect(g); g.connect(this.out); g.connect(this.wet); s.start(this.ac.currentTime + at); }
  /** v = 0 fades the loop out */
  loop(k: Name, v: number, rate = 1) { if (!this.ac) return; let l = this.loops.get(k); if (!l) { if (!v || !this.on) return; const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = this.get(k)![0]!; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(this.out); g.connect(this.wet); s.start(0, Math.random()); l = { s, g }; this.loops.set(k, l); } const t = this.ac.currentTime; l.g.gain.setTargetAtTime(v, t, v ? 0.035 : 0.07); l.s.playbackRate.setTargetAtTime(rate, t, 0.05); }
  tune(n: number[], gap = 0.09, v = 0.5) { n.forEach((q, i) => this.play('note', { rate: 2 ** (q / 12), at: i * gap, v, vary: 0 })); }
  mute(m: boolean) { this.on = !m; if (this.ac) this.out.gain.setTargetAtTime(m ? 0 : 1, this.ac.currentTime, 0.02); }
}
export const snd = new Kitchen();
export const feel = { on: true };
export function buzz(ms: number) { if (!feel.on) return; try { navigator.vibrate?.(ms); } catch { /* not on this device */ } }
