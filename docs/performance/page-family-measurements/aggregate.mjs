// The three passes of measure.sh against the record before the tranche's page
// changes, written as figures.json (median and spread of the passes).
//
//   node docs/performance/page-family-measurements/aggregate.mjs <measure.sh output directory> <before record>
//
// The before record is `git show 9191da18e^:docs/surface-measurements.json`: the
// committed record as it stood before the labs' own rows were rewritten.
import { readFileSync, writeFileSync } from 'node:fs';

const [, , dir, beforeFile] = process.argv;
const before = JSON.parse(readFileSync(beforeFile, 'utf8'));
const states = readFileSync(`${dir}/states.txt`, 'utf8')
  .trim()
  .split('\n')
  .map(l => {
    const [owner, row] = l.split('|');
    return { owner: Number(owner), row };
  });
const key = r => `${r.row}|${r.viewport}|${r.locale}`;
const bmap = new Map(before.rows.map(r => [key(r), r]));
const runs = new Map();
for (const pass of [1, 2, 3])
  for (const s of states) {
    const file = `${dir}/pass${pass}/${s.row.replace(':', '_')}.json`;
    for (const r of JSON.parse(readFileSync(file, 'utf8')).rows) {
      if (!runs.has(key(r))) runs.set(key(r), []);
      runs.get(key(r)).push(r);
    }
  }
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const own = new Map(states.map(s => [s.row, s.owner]));
const out = [];
for (const [k, rs] of runs) {
  const [row, viewport, locale] = k.split('|');
  const stat = f => {
    const v = rs.map(r => r[f]).filter(x => x != null);
    return v.length
      ? { med: median(v), spread: Math.max(...v) - Math.min(...v) }
      : null;
  };
  const b = bmap.get(k);
  const h = stat('height_viewports');
  const t = stat('keyboard_tabs');
  const p = stat('primary_y_px');
  const s = stat('scroll_viewports');
  out.push({
    prompt: own.get(row),
    row,
    viewport,
    locale,
    runs: rs.length,
    before: b
      ? {
          h: b.height_viewports,
          tabs: b.keyboard_tabs,
          py: b.primary_y_px,
          sv: b.scroll_viewports,
          words: b.words,
          err: b.error || null,
        }
      : null,
    after: {
      height_viewports: h?.med ?? null,
      keyboard_tabs: t?.med ?? null,
      primary_y_px: p?.med ?? null,
      scroll_viewports: s?.med ?? null,
      words: stat('words')?.med ?? null,
    },
    spread: {
      height_viewports: h?.spread ?? null,
      keyboard_tabs: t?.spread ?? null,
      primary_y_px: p?.spread ?? null,
      scroll_viewports: s?.spread ?? null,
    },
    error: rs.find(r => r.error)?.error ?? null,
  });
}
writeFileSync(`${dir}/figures.json`, `${JSON.stringify(out, null, 1)}\n`);
console.log(`${out.length} cells`);
