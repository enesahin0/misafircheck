/**
 * npm run levels           -> rebuilds src/data/levels.json and docs/bolum-dengesi.md
 * Splits the work over CPU cores. Same seed = same levels.
 */
import { execFile } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { mkdirSync, writeFileSync } from 'node:fs';
import { generateLevel } from '../src/core/generator';
import { paramsFor } from '../src/core/curve';

const COUNT = 200;
const RUNS = 120;

function row(level: number) {
  const g = generateLevel(level, { runs: RUNS, width: 200, tries: 50 });
  const p = paramsFor(level);
  const m = g.def.moves;
  const wins = g.runs.filter((r) => r.won && r.need <= m).length;
  const outOfMoves = g.runs.filter((r) => r.need > m);
  const left = outOfMoves.map((r) => { let k = 0; while (k < 12 && !(r.needBySetsLeft[k] <= m)) k++; return k; });
  return {
    def: g.def,
    stat: {
      level, tag: p.tag, colors: p.colors, sets: p.sets, tubes: g.def.tubes.length,
      hidden: g.def.tubes.flat().filter((s) => s & 16).length, soaked: g.def.soaked.length,
      par: g.par, moves: m, target: p.target, win: wins / RUNS, stuck: g.stuckRate,
      losses: outOfMoves.length, near: left.filter((k) => k <= 2).length,
      chain: g.runs.reduce((a, r) => a + r.maxChain, 0) / RUNS,
    },
  };
}
export type Row = ReturnType<typeof row>;

const shard = process.argv.find((a) => a.startsWith('--shard='));
if (shard) {
  const [i, n] = shard.slice(8).split('/').map(Number);
  const out: Row[] = [];
  for (let l = 1; l <= COUNT; l++) if (l % n === i) out.push(row(l));
  process.stdout.write(JSON.stringify(out));
} else {
  const n = Math.max(1, Math.min(8, availableParallelism()));
  const parts = await Promise.all(Array.from({ length: n }, (_, i) => new Promise<Row[]>((ok, bad) =>
    execFile(process.execPath, [...process.execArgv, process.argv[1], `--shard=${i}/${n}`], { maxBuffer: 1e8 },
      (e, so) => (e ? bad(e) : ok(JSON.parse(so)))))));
  const rows = parts.flat().sort((a, b) => a.def.id - b.def.id);
  writeFileSync('src/data/levels.json', '[\n' + rows.map((r) => JSON.stringify(r.def)).join(',\n') + '\n]\n');
  mkdirSync('docs', { recursive: true });
  const pct = (v: number) => `%${Math.round(v * 100)}`;
  const L = rows.reduce((a, r) => a + r.stat.losses, 0), N = rows.reduce((a, r) => a + r.stat.near, 0);
  writeFileSync('docs/bolum-dengesi.md',
    `# Bölüm dengesi (otomatik üretilir: \`npm run levels\`)\n\nHer bölüm ${RUNS} kez "ortalama oyuncu" botuna oynatıldı. Bu bir ayar aletidir, gerçek oyuncu verisi değildir.\n\n` +
    `Botun kaybettiği turların ${pct(N / L)} kadarı en fazla 2 roket kala bitti.\n\n` +
    `| Bölüm | Tür | Renk | Roket | Tüp | Gizli fişek | Islak tüp | Çözücü yolu | Hamle hakkı | Hedef kazanma | Bot kazanma | Tıkanma | Ort. en uzun zincir |\n|--:|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|\n` +
    rows.map(({ stat: s }) => `| ${s.level} | ${s.tag} | ${s.colors} | ${s.sets} | ${s.tubes} | ${s.hidden} | ${s.soaked} | ${s.par} | ${s.moves} | ${pct(s.target)} | ${pct(s.win)} | ${pct(s.stuck)} | ${s.chain.toFixed(1)} |`).join('\n') + '\n');
  console.log(`${rows.length} levels, near-miss share ${pct(N / L)}, worst dead-end rate ${pct(Math.max(...rows.map((r) => r.stat.stuck)))}`);
}
