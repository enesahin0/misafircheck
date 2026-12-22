/** Game time: tweens and delayed calls. Everything stops while the app is hidden. */
export const ease = {
  linear: (t: number) => t,
  outQuad: (t: number) => 1 - (1 - t) ** 2,
  inCubic: (t: number) => t ** 3,
  outCubic: (t: number) => 1 - (1 - t) ** 3,
  inOutSine: (t: number) => 0.5 - Math.cos(t * Math.PI) / 2,
  outBack: (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2,
  outElastic: (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1),
};
export interface TweenOptions { ms: number; delay?: number; ease?: (t: number) => number; yoyo?: boolean; loop?: boolean; step?: (t: number) => void; done?: () => void }
interface Tween extends TweenOptions { target: any; to: Record<string, number>; from: Record<string, number> | null; t: number; dead: boolean }

export class Clock {
  private tweens: Tween[] = [];
  private calls: { t: number; f: () => void; dead: boolean }[] = [];
  /** Moves the given numeric fields of `target`. Start values are read when the tween really starts. */
  to(target: any, to: Record<string, number>, o: TweenOptions): { stop: () => void } {
    const w: Tween = { ...o, target, to, from: null, t: -(o.delay ?? 0), dead: false };
    this.tweens.push(w);
    return { stop: () => { w.dead = true; } };
  }
  kill(target: any): void { for (const w of this.tweens) if (w.target === target) w.dead = true; }
  after(ms: number, f: () => void): void { this.calls.push({ t: ms, f, dead: false }); }
  /** same name as before, so game flow code reads the same */
  delayedCall(ms: number, f: (v?: any) => void): void { this.after(ms, f); }
  step(ms: number): void {
    for (const c of [...this.calls]) { c.t -= ms; if (c.t <= 0 && !c.dead) { c.dead = true; c.f(); } }
    this.calls = this.calls.filter((c) => !c.dead);
    for (const w of [...this.tweens]) {
      if (w.dead) continue;
      w.t += ms;
      if (w.t < 0) continue;
      w.from ??= Object.fromEntries(Object.keys(w.to).map((k) => [k, w.target[k] as number]));
      let k = w.ms ? w.t / w.ms : 1, end = false;
      if (w.loop) { k %= 2; if (k > 1) k = 2 - k; }
      else if (w.yoyo) { end = k >= 2; k = end ? 0 : k > 1 ? 2 - k : k; }
      else { end = k >= 1; k = Math.min(1, k); }
      const e = (w.ease ?? ease.linear)(k);
      for (const p in w.to) w.target[p] = w.from[p] + (w.to[p] - w.from[p]) * e;
      w.step?.(k);
      if (end) { w.dead = true; w.done?.(); }
    }
    this.tweens = this.tweens.filter((w) => !w.dead);
  }
}
