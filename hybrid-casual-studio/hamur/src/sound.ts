// Plays the kitchen sounds: real recordings (src/snd, cut by art/sounds.py), a few takes of each so nothing repeats exactly, and loops that follow the finger.
const FILES = import.meta.glob<string>('./snd/*.mp3', { eager: true, query: '?url', import: 'default' });
export type Name = 'squish' | 'peel' | 'slap' | 'stretch' | 'rolling' | 'cutter' | 'pop' | 'tray' | 'slide' | 'no' | 'tick' | 'tock' | 'ring' | 'door' | 'shut' | 'oven' | 'icing' | 'plop' | 'paper' | 'wood' | 'note' | 'coin' | 'till';
export const LOOPS = ['stretch', 'rolling', 'oven'] as const; type Loop = (typeof LOOPS)[number];
const isLoop = (k: string): k is Loop => (LOOPS as readonly string[]).includes(k);
/** in the one-page build the sounds are inside the page, so nothing is fetched */
async function bytes(u: string) { if (!u.startsWith('data:')) return (await fetch(u)).arrayBuffer(); const s = atob(u.slice(u.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; }
/** cuts the silence that mp3 puts before a hit; a loop also gets its end folded over its start, so there is no seam */
export function tidy(x: Float32Array, sr: number, looped: boolean) {
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); let a = 0; while (a < x.length && Math.abs(x[a]!) < m * 0.02) a++;
  if (!looped) return x.slice(Math.max(0, a - 40)); const cut_ = Math.round(sr * 0.06), y = x.subarray(cut_, x.length - cut_), f = Math.round(sr * 0.15), n = y.length - f, q = new Float32Array(n); for (let i = 0; i < n; i++) { const k = i / f; q[i] = i < f ? y[i]! * Math.sqrt(k) + y[n + i]! * Math.sqrt(1 - k) : y[i]!; } return q;
}
class Kitchen {
  on = true; ac: AudioContext | null = null; out!: GainNode; wet!: GainNode; bank = new Map<Name, AudioBuffer[]>(); loops = new Map<Loop, { s: AudioBufferSourceNode; g: GainNode; v: number }>(); last = new Map<Name, number>();
  /** decoding needs no touch, so the sounds are ready before the first one */
  async load() {
    try { const o = new OfflineAudioContext(1, 1, 44100); await Promise.all(Object.entries(FILES).sort(([a], [b]) => (a < b ? -1 : 1)).map(async ([p, u]) => { const k = /([a-z]+)\d*\.mp3$/.exec(p)![1] as Name, d = await o.decodeAudioData(await bytes(u)), x = tidy(d.getChannelData(0), d.sampleRate, isLoop(k)), b = o.createBuffer(1, x.length, d.sampleRate); b.copyToChannel(x, 0); this.bank.set(k, [...(this.bank.get(k) ?? []), b]); })); } catch { /* the game also works without sound */ }
  }
  /** browsers only allow sound after a touch */
  wake() {
    if (this.ac) { if (this.ac.state !== 'running') void this.ac.resume(); return; }
    try {
      const a = (this.ac = new AudioContext()), c = a.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 3; this.out = a.createGain(); this.out.gain.value = this.on ? 1 : 0; this.out.connect(c).connect(a.destination);
      // a little of the same room around every recording
      const n = Math.round(a.sampleRate * 0.4), ir = a.createBuffer(2, n, a.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += (Math.random() * 2 - 1 - lp) * (0.4 - 0.3 * t); d[i] = lp * (1 - t) ** 3.5; } }
      const v = a.createConvolver(); v.buffer = ir; this.wet = a.createGain(); this.wet.gain.value = 0.09; this.wet.connect(v).connect(this.out);
    } catch { this.ac = null; }
  }
  play(k: Name, { v = 1, rate = 1, at = 0, vary = 0.06 } = {}) { const b = this.bank.get(k); if (!this.on || !this.ac || !b) return; let i = Math.floor(Math.random() * b.length); if (b.length > 1 && i === this.last.get(k)) i = (i + 1) % b.length; this.last.set(k, i); const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = b[i]!; s.playbackRate.value = rate * (1 + (Math.random() - 0.5) * vary); g.gain.value = v; s.connect(g); g.connect(this.out); g.connect(this.wet); s.start(this.ac.currentTime + at); }
  /** v = 0 fades the loop out and then really stops it, so nothing can keep humming */
  loop(k: Loop, v: number, rate = 1) {
    if (!this.ac) return; let l = this.loops.get(k); const t = this.ac.currentTime; if (!v || !this.on) { if (l) { this.loops.delete(k); l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, 0.06); l.s.stop(t + 0.5); } return; }
    if (!l) { const b = this.bank.get(k); if (!b) return; const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = b[0]!; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(this.out); g.connect(this.wet); s.start(0, Math.random() * b[0]!.duration); l = { s, g, v }; this.loops.set(k, l); }
    l.v = v; l.g.gain.setTargetAtTime(v, t, 0.04); l.s.playbackRate.setTargetAtTime(rate, t, 0.06);
  }
  /** every change of screen: no loop may outlive the thing that makes it */
  hush() { for (const k of LOOPS) this.loop(k, 0); }
  tune(n: number[], gap = 0.09, v = 0.5) { n.forEach((q, i) => this.play('note', { rate: 2 ** (q / 12), at: i * gap, v, vary: 0 })); }
  mute(m: boolean) { this.on = !m; if (m) this.hush(); if (this.ac) this.out.gain.setTargetAtTime(m ? 0 : 1, this.ac.currentTime, 0.02); }
}
export const snd = new Kitchen();
export const feel = { on: true };
export function buzz(ms: number) { if (!feel.on) return; try { navigator.vibrate?.(ms); } catch { /* not on this device */ } }
