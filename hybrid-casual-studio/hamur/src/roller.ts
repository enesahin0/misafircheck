/** The rolling pin as plain numbers: where it is and which rows of dough it has flattened. No drawing here, so it can be tested at any frame rate. */
/** how far the pressed zone reaches on each side of the pin, and how flat one full pass makes the dough */
export const REACH = 0.5, PASS = 0.64;
export class Roller {
  z = 0; closing = false; want = 0; idle = 0; dir = -1; auto = false; h = 1; time = 0; row: Float32Array; private at: (j: number) => number;
  constructor(n: number, at: (j: number) => number) { this.row = new Float32Array(n); this.at = at; }
  /** the pin turns back here; past the edge of the sheet */
  get lim() { return this.h / 2 + 0.55; }
  start(h: number, auto: boolean) { this.h = h; this.auto = auto; this.z = this.lim + 1.4; this.want = auto ? this.z : this.lim + 0.1; this.idle = auto ? 9 : 0.3; this.dir = -1; this.time = 0; this.closing = false; this.row.fill(0); }
  drag(d: number) { this.want += d; this.idle = 0; }
  /** moves the pin and returns how much of the sheet is flat, 0 to 1; 1 means finished */
  step(dt: number, held: boolean) {
    if (!held) this.idle += dt; const z0 = this.z, L = this.lim;
    if (this.idle > (this.auto ? 0 : 1.2)) { this.want += this.dir * dt * (this.auto ? 8.5 : 6.5); if (z0 <= -L) this.dir = 1; else if (z0 >= L) this.dir = -1; }
    this.want = Math.max(-L - 0.3, Math.min(L + 1.4, this.want)); if (this.dir > 0 && this.idle > 0) this.want = Math.min(this.want, L + 0.3);
    this.z += (this.want - z0) * (1 - Math.exp(-16 * dt)); const dz = Math.abs(this.z - z0); if (Math.abs(this.z) < L + 0.3 && dz > 0.001) this.time += dt;
    // each row is flattened by the exact length of pin travel over it, so the dough is smooth at any frame rate
    const a = Math.min(z0, this.z), b = Math.max(z0, this.z), edge = this.h / 2, k = PASS / (2 * REACH); let s = 0, n = 0, low = 1;
    for (let j = 0; j < this.row.length; j++) { const z = this.at(j), o = Math.min(b, z + REACH) - Math.max(a, z - REACH); let r = this.row[j]!; if (o > 0) r += o * k; if (this.closing) r += dt * 5; r = this.row[j] = Math.min(1, r); if (r < low) low = r; if (Math.abs(z) < edge) { s += r; n++; } }
    // the player never waits on the pin: a few seconds of rolling is always enough; the last bumps then settle softly
    if (this.time > 4 || s / n > 0.95) this.closing = true;
    return low >= 1 ? 1 : Math.min(0.999, s / n);
  }
}
