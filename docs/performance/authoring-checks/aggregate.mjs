// The passes of measure.sh on two trees, written as figures.json (median and
// spread of the three passes, before and after).
//
//   node docs/performance/authoring-checks/aggregate.mjs <before dir> <after dir> <out.json>
//
// <before dir> and <after dir> are measure.sh outputs: the tree before the
// checks line (c312c0f^) and the tree measured.
import { readFileSync, writeFileSync } from 'node:fs';

const [, , beforeDir, afterDir, outFile] = process.argv;
const FIELDS = [
  'height_viewports',
  'keyboard_tabs',
  'primary_y_px',
  'scroll_viewports',
  'words',
];
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

function load(dir) {
  const states = readFileSync(`${dir}/states.txt`, 'utf8')
    .trim()
    .split('\n')
    .map(l => l.split('|').slice(1, 3));
  const runs = new Map();
  for (const pass of [1, 2, 3])
    for (const [row, id] of states) {
      const file = `${dir}/pass${pass}/${`${row}_${id}`.replace(':', '_')}.json`;
      for (const r of JSON.parse(readFileSync(file, 'utf8')).rows) {
        const k = `${r.id}|${r.viewport}|${r.locale}`;
        if (!runs.has(k)) runs.set(k, []);
        runs.get(k).push(r);
      }
    }
  const out = new Map();
  for (const [k, rs] of runs) {
    const cell = { runs: rs.length, error: rs[0].error ?? null };
    for (const f of FIELDS) {
      const v = rs.map(r => r[f]).filter(x => x != null);
      cell[f] = v.length
        ? { med: median(v), spread: Math.max(...v) - Math.min(...v) }
        : null;
    }
    out.set(k, cell);
  }
  return out;
}

const before = load(beforeDir);
const after = load(afterDir);
const cells = [];
for (const [k, a] of after) {
  const [id, viewport, locale] = k.split('|');
  const [row, state] = id.split('#');
  cells.push({
    row,
    state,
    viewport,
    locale,
    before: before.get(k) ?? null,
    after: a,
  });
}
writeFileSync(outFile, JSON.stringify({ cells }, null, 1) + '\n');
console.log(`${cells.length} cells`);
