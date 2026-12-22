/** Game flow: connects rules, scene, interface, economy and services. */
import economy from '../config/economy.json';
import levelsJson from '../data/levels.json';
import { generateLevel } from '../core/generator';
import { makeRng, shuffle } from '../core/rng';
import {
  CAP, FINALE_CHAIN, LEFTOVER_POINTS, HIDDEN, addTube, applyMove, canPour, cloneState, colorOf, createState,
  isPointless, isStuck, isWon, starsFor, type LevelDef, type MoveResult, type State,
} from '../core/rules';
import { solve } from '../core/solver';
import { buildShow, shareText, showNumber } from '../core/show';
import { maybeInterstitial, watchRewarded } from '../services/ads';
import { track } from '../services/analytics';
import { audio } from '../services/audio';
import { buzz } from '../services/haptics';
import { setMovesHandler } from '../services/iap';
import { persist, save, today, type Booster } from '../services/save';
import type { UI } from '../ui/ui';
import { cityOf, setPin, stopOf } from './city';
import { PAINTS } from './textures';
import type { Stage } from './stage';

const levels = levelsJson as unknown as LevelDef[];
const cache = new Map<number, LevelDef>();
export function levelDef(n: number): LevelDef {
  if (n <= levels.length) return levels[n - 1];
  let d = cache.get(n);
  if (!d) { d = generateLevel(n, { runs: 24, width: 80, tries: 4 }).def; cache.set(n, d); }
  return d;
}

/** After a loss the streak slides back to the start of the previous bonus step, never to zero at once. */
export function streakAfterLoss(streak: number): number {
  const m = economy.winStreak.movesAt, i = Math.min(streak, m.length - 1), now = m[i];
  if (now === 0) return 0;
  for (let k = i - 1; k >= 0; k--) if (m[k] < now) return m.indexOf(m[k]);
  return 0;
}
export const streakMoves = (streak: number) => economy.winStreak.movesAt[Math.min(streak, economy.winStreak.movesAt.length - 1)];

export class App {
  mode: 'home' | 'play' | 'over' = 'home';
  state!: State;
  def!: LevelDef;
  isShow = false;
  usedContinues = 0;
  usedAdMoves = false;
  private history: State[] = [];
  private launches: { color: number; chain: number }[] = [];
  private selected = -1;
  private flying = 0;
  private queued: [number, number] | null = null;
  private usedBooster = false;
  private startedAt = 0;
  private failPending = false;

  constructor(public stage: Stage, public ui: UI) {
    stage.onTap = (x, y) => this.tap(x, y);
    setMovesHandler((n) => {
      if (this.mode !== 'over' || !this.failPending) return false;
      this.revive('moves', n);
      return true;
    });
  }

  // ---------- navigation ----------
  /** Keeps the tour on one stop (gallery page and screenshots). */
  pin(id: string | null): void { setPin(id); }
  goHome(): void {
    this.mode = 'home';
    this.stage.board.clear(); this.stage.setFuse(0); this.stage.setAura(false);
    const stop = stopOf(save.level), arrive = () => { this.stage.setCity(stop, ((save.level - 1) % 10) / 10); this.stage.ambient = 'slow'; this.ui.home(); };
    if (this.stage.changes(stop)) this.ui.travel(stop, arrive); else arrive();
  }
  play(): void {
    if (save.run.level === save.level && save.run.json) {
      try {
        const s = JSON.parse(save.run.json) as State;
        const def = levelDef(save.level);
        const count = s.tubes.reduce((a, t) => a + t.length, 0);
        if (count === (s.total - s.launched) * CAP && s.moves > 0 && !isStuck(s)) { this.begin(def, false, s); return; }
      } catch { /* damaged snapshot: start fresh */ }
    }
    this.begin(levelDef(save.level), false);
  }
  playShow(): void { this.begin(buildShow(showNumber(today())), true); }

  private begin(def: LevelDef, isShow: boolean, resume?: State): void {
    const stop = stopOf(isShow ? save.level : def.id);
    if (this.stage.changes(stop)) { this.mode = 'home'; this.stage.board.clear(); this.stage.setFuse(0); this.stage.setAura(false); this.stage.ambient = 'off'; this.ui.travel(stop, () => { this.stage.setCity(stop, 0); this.begin(def, isShow, resume); }); return; }
    this.def = def; this.isShow = isShow;
    this.state = resume ?? createState(def);
    this.history = []; this.launches = []; this.selected = -1; this.flying = 0; this.queued = null;
    this.usedContinues = 0; this.usedAdMoves = false; this.usedBooster = false; this.failPending = false;
    this.startedAt = Date.now();
    const bonus = isShow || resume ? 0 : streakMoves(save.winStreak);
    this.state.moves += bonus;
    this.mode = 'play';
    this.stage.ambient = 'off'; this.stage.fx.clear(); this.stage.setAura(false); this.stage.setFuse(this.state.fuse);
    const lvl = isShow ? save.level : def.id;
    this.stage.setCity(stop, ((lvl - 1) % 10) / 10);
    this.stage.board.show(this.state, true);
    this.ui.level(this, bonus);
    this.snapshot();
    track('level_start', { level: def.id, show: isShow, moves: this.state.moves, streak: save.winStreak, resumed: !!resume });
    this.tutorial('start');
  }
  private snapshot(): void {
    if (this.isShow) return;
    save.run = this.mode === 'play' && !isWon(this.state) ? { level: this.def.id, json: JSON.stringify(this.state) } : { level: 0, json: '' };
    persist();
  }

  // ---------- input ----------
  tap(x: number, y: number): void {
    audio.unlock();
    if (this.mode !== 'play' || this.ui.blocked()) return;
    const b = this.stage.board, i = b.tubeAt(x, y);
    if (i < 0) { if (this.selected >= 0) { b.deselect(); this.selected = -1; audio.drop(); } return; }
    if (this.state.soaked[i]) { b.shake(i); audio.nope(); buzz('error'); this.ui.toast('tWet'); return; }
    if (this.selected < 0) {
      if (!this.state.tubes[i].length || this.state.moves <= 0) return;
      if (b.isBusy(i)) return;
      this.selected = i; b.select(i); audio.pick(this.state.chain); buzz('light'); this.tutorial('picked');
      return;
    }
    if (i === this.selected) { b.deselect(); this.selected = -1; audio.drop(); return; }
    if (!canPour(this.state, this.selected, i) || isPointless(this.state, this.selected, i)) {
      if (this.state.tubes[i].length && !b.isBusy(i)) { this.selected = i; b.select(i); audio.pick(this.state.chain); buzz('light'); }
      else { b.shake(i); audio.nope(); buzz('error'); }
      return;
    }
    const from = this.selected; this.selected = -1;
    if (b.isBusy(i) || b.isBusy(from)) { b.deselect(); this.queued = [from, i]; return; }
    this.pour(from, i);
  }

  private pour(from: number, to: number): void {
    const before = cloneState(this.state), chainBefore = this.state.chain;
    const r = applyMove(this.state, from, to);
    if (r.launched) { this.history = []; this.launches.push({ color: r.color, chain: r.chain }); } else this.history.push(before);
    this.flying++;
    this.ui.moves(this.state.moves - r.refund);
    this.stage.board.pour(from, to, r, chainBefore, () => {
      if (r.launched) this.launch(to, r); else this.settled(r);
    });
    this.snapshot();
    this.ui.boosters(this);
  }

  private launch(tube: number, r: MoveResult): void {
    this.stage.board.dry(r.dried);
    this.stage.setFuse(this.state.fuse);
    this.stage.board.launch(tube, r, (x, y) => {
      const size = Math.min(1.45, 0.92 + r.chain * 0.09);
      this.stage.fx.burst(x, y, r.color, size);
      audio.boom(Math.min(r.chain, 8), Math.min(1, 0.6 + r.chain * 0.08));
      buzz(r.chain >= 3 ? 'heavy' : 'medium');
      this.stage.shake(Math.min(r.chain, 6));
      if (r.finale) for (let k = 1; k <= Math.min(4, r.chain - 2); k++) this.stage.time.delayedCall(k * 130, () => { const p = this.stage.skySpot(); this.stage.fx.burst(p.x, p.y, (r.color + k * 2) % 9, 0.62); });
      if (r.chain === FINALE_CHAIN) { audio.finale(); this.stage.setAura(true); this.stage.ambient = 'finale'; }
      this.ui.hype(r, x, y);
      this.ui.moves(this.state.moves, r.refund);
      this.ui.score(this.state);
      this.tutorial('launched');
      this.settled(r);
    });
    if (this.queued) this.runQueue();
  }

  private runQueue(): void {
    const q = this.queued; if (!q) return;
    const b = this.stage.board;
    if (b.isBusy(q[0]) || b.isBusy(q[1])) { this.stage.time.delayedCall(60, () => this.runQueue()); return; }
    this.queued = null;
    if (this.mode === 'play' && this.state.moves > 0 && canPour(this.state, q[0], q[1])) this.pour(q[0], q[1]); else this.check();
  }

  private settled(r: MoveResult): void {
    this.flying--;
    if (!r.launched) {
      this.stage.setFuse(this.state.fuse);
      if (this.state.chain > 0) audio.fuseTick(this.state.fuse);
      if (r.chainBroken) { audio.fizzle(); this.stage.setAura(false); this.stage.ambient = 'off'; }
      this.ui.chain(this.state);
      if (this.def.id === 1 && !this.queued) this.tutorial('start'); // keep pointing until the first launch
    }
    this.check();
  }
  /** Win or fail, but only once every animation has finished. */
  private check(): void {
    if (this.queued) { this.runQueue(); return; }
    if (this.flying > 0 || this.mode !== 'play') return;
    if (isWon(this.state)) void this.win();
    else if (this.state.moves <= 0) this.fail('moves');
    else if (isStuck(this.state)) this.fail('stuck');
  }

  // ---------- end of level ----------
  private async win(): Promise<void> {
    this.mode = 'over';
    const s = this.state, left = s.moves, isShow = this.isShow, level = this.def.id;
    s.score += left * LEFTOVER_POINTS;
    const stars = isShow ? 3 : starsFor(this.def, s.score);
    let gems = 0, chest = false;
    // Rewards are saved before the celebration, so closing the app never loses them.
    if (isShow) {
      const first = save.show.date !== today();
      if (first) gems = economy.dailyShow.gems;
      if (first || s.score > save.show.score) save.show = { date: today(), score: s.score, result: shareText(showNumber(today()), this.launches, s.score, true) };
    } else {
      gems = economy.win[this.def.tag] + economy.win.perStar * stars;
      save.stars[level - 1] = Math.max(save.stars[level - 1] ?? 0, stars);
      save.level = Math.max(save.level, level + 1);
      save.winStreak++; save.bestStreak = Math.max(save.bestStreak, save.winStreak);
      save.piggy = Math.min(economy.piggy.full, save.piggy + economy.piggy.perWin + economy.piggy.perStar * stars);
      save.winsSinceAd++; save.lossesHere = 0;
      const city = cityOf(level);
      if (level % 10 === 0 && !save.chests.includes(city)) {
        chest = true; save.chests.push(city);
        save.gems += economy.cityChest.gems; save.remix += economy.cityChest.remix; save.undo += economy.cityChest.undo;
      }
    }
    save.gems += gems; save.run = { level: 0, json: '' }; persist();
    track('level_complete', { level, show: isShow, stars, score: s.score, movesLeft: left, maxChain: s.maxChain, seconds: Math.round((Date.now() - this.startedAt) / 1000), booster: this.usedBooster });
    if (gems) track('gems_earn', { n: gems, source: isShow ? 'show' : 'level' });

    this.stage.setFuse(0); this.ui.chain({ ...s, chain: 0 });
    if (!isShow) this.stage.setCity(stopOf(level), (((level - 1) % 10) + 1) / 10);
    audio.win(); buzz('success');
    await this.salute(left);
    if (!isShow) await maybeInterstitial(level); // natural break, before the result card; never at level start
    this.stage.ambient = 'finale';
    window.setTimeout(() => { if (this.stage.ambient === 'finale' && this.mode === 'over') this.stage.ambient = 'slow'; }, 2600);
    this.ui.win(this, { stars, gems, left, chest, city: cityOf(level) });
    if (!isShow && save.level > levels.length) window.setTimeout(() => levelDef(save.level), 400); // build the next endless level ahead of time
  }

  /** Every leftover move becomes a bonus rocket. */
  private async salute(left: number): Promise<void> {
    const n = Math.min(left, 12), b = this.stage.board;
    const wait = (ms: number) => new Promise((r) => this.stage.time.delayedCall(ms, r));
    await wait(250);
    for (let i = 0; i < n; i++) {
      const p = b.position(i % b.tubes.length), q = this.stage.skySpot(), c = Math.floor(Math.random() * 9);
      this.stage.fx.rocket(p.x, p.y, q.x, q.y, c, 330, () => { this.stage.fx.burst(q.x, q.y, c, 0.6); audio.coin(i); buzz('light'); });
      this.ui.moves(left - i - 1);
      await wait(95);
    }
    await wait(n ? 620 : 350);
  }

  private fail(why: 'moves' | 'stuck'): void {
    this.mode = 'over'; this.failPending = true;
    this.stage.board.deselect(); this.selected = -1;
    audio.lose(); buzz('error');
    track('level_fail', { level: this.def.id, show: this.isShow, why, left: this.state.total - this.state.launched, rockets: this.state.launched, attempt: save.lossesHere + 1 });
    this.ui.fail(this, why);
  }
  /** Player continues the same board. */
  revive(how: 'moves' | 'tube', n = 1): void {
    this.failPending = false; this.mode = 'play';
    if (how === 'moves') {
      this.state.moves += n;
      if (isStuck(this.state)) this.giveTube();
    } else this.giveTube();
    this.ui.closeAll(); this.ui.moves(this.state.moves, n); this.ui.boosters(this);
    this.snapshot();
  }
  continueWithGems(why: 'moves' | 'stuck'): boolean {
    const cost = economy.continue.cost[this.usedContinues];
    if (cost === undefined || save.gems < cost) return false;
    save.gems -= cost; this.usedContinues++; persist();
    track('gems_spend', { n: cost, on: 'continue' }); track('level_continue', { level: this.def.id, how: 'gems' });
    if (why === 'moves') this.revive('moves', economy.continue.moves); else this.revive('tube');
    return true;
  }
  async continueWithAd(why: 'moves' | 'stuck'): Promise<boolean> {
    if (!(await watchRewarded('continue'))) return false;
    this.usedAdMoves = true;
    track('level_continue', { level: this.def.id, how: 'ad' });
    if (why === 'moves') this.revive('moves', economy.rewardedMoves); else this.revive('tube');
    return true;
  }
  /** Leaves a level that was started: costs streak progress unless a shield is available. */
  giveUp(): 'shield' | 'drop' | 'none' {
    this.failPending = false;
    if (this.isShow) return 'none';
    save.lossesHere++; save.run = { level: 0, json: '' };
    let out: 'shield' | 'drop' | 'none' = 'none';
    if (streakMoves(save.winStreak) > 0) {
      if (save.shields > 0) { save.shields--; out = 'shield'; } else { save.winStreak = streakAfterLoss(save.winStreak); out = 'drop'; }
    } else save.winStreak = 0;
    persist();
    return out;
  }
  again(): void { this.begin(this.def, this.isShow); }

  // ---------- boosters ----------
  async booster(kind: Booster): Promise<void> {
    if (this.mode !== 'play' || this.flying > 0) return;
    if (kind === 'undo' && !this.history.length) { this.ui.nudge('undo'); return; }
    if (save[kind] <= 0) { this.ui.buyBooster(this, kind); return; }
    save[kind]--; this.usedBooster = true;
    track('booster_use', { kind, level: this.def.id });
    this.stage.board.deselect(); this.selected = -1;
    if (kind === 'undo') {
      this.state = this.history.pop()!;
      this.stage.board.rebuild(this.state, false);
      this.stage.setFuse(this.state.fuse); audio.reveal(); buzz('light');
    } else if (kind === 'tube') this.giveTube();
    else this.doRemix();
    this.ui.moves(this.state.moves); this.ui.chain(this.state); this.ui.boosters(this);
    this.snapshot();
  }
  private giveTube(): void {
    this.history = [];
    const i = addTube(this.state);
    this.stage.board.addTube(i); audio.finale(); buzz('medium');
  }
  /** Reshuffles everything that is left until the solver confirms it can be finished. */
  private doRemix(): void {
    this.history = [];
    const rng = makeRng(Date.now() & 0x7fffffff), s = this.state;
    const bag = s.tubes.flat().map(colorOf);
    let best: number[][] | null = null, bestLen = Infinity;
    for (let k = 0; k < 24; k++) {
      shuffle(bag, rng);
      let p = 0;
      const tubes = s.tubes.map((t) => bag.slice(p, (p += t.length)));
      if (tubes.some((t) => t.length === CAP && t.every((c) => c === t[0]))) continue;
      const sol = solve({ ...s, tubes }, 60);
      if (sol && sol.moves.length < bestLen) { bestLen = sol.moves.length; best = tubes; }
      if (bestLen <= s.moves * 0.75) break;
    }
    s.tubes = best ?? s.tubes.map((t) => t.map((c) => c & ~HIDDEN));
    this.stage.board.rebuild(s, true); audio.splash(); buzz('medium');
  }

  // ---------- tutorial ----------
  private tutorial(at: 'start' | 'picked' | 'launched'): void {
    const b = this.stage.board, l = this.def.id;
    const once = (key: string) => { if (save.seen.includes(key)) return false; save.seen.push(key); persist(); track('tutorial_step', { key }); return true; };
    if (l === 1 && !save.seen.includes('t3')) {
      const mv = this.state.launched || isWon(this.state) ? null : solve(this.state, 60)?.moves[0];
      if (at === 'start' && mv) { this.ui.tip('t1'); b.pulse(mv[0]); }
      if (at === 'picked') { b.pulse(null); this.ui.tip('t2'); const s = this.selected; const to = this.state.tubes.findIndex((_, j) => canPour(this.state, s, j) && !isPointless(this.state, s, j)); if (to >= 0) b.pulse(to); }
      if (at === 'launched' && once('t3')) { b.pulse(null); this.ui.tip('t3', 2600); }
      return;
    }
    if (at === 'launched' && l >= 2 && this.state.chain === 1 && !isWon(this.state) && once('chain')) this.ui.tip('tChain', 5200);
    if (at === 'start' && this.def.tubes.flat().some((s) => s & HIDDEN) && once('mystery')) this.ui.tip('tMystery', 4200);
    if (at === 'start' && this.def.soaked.length && once('wet')) { this.ui.tip('tWet', 4800); b.pulse(this.def.soaked[0]); window.setTimeout(() => b.pulse(null), 4800); }
  }
  /** Used by automated tests and the preview video script. */
  hintMove(): [number, number] | null { return solve(this.state, 200)?.moves[0] ?? null; }
  tubePoint(i: number) { const t = this.stage.board.tubes[i]; return { x: t.x, y: t.y }; }
}
export { PAINTS };
