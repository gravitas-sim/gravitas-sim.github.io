// The three passes of measure.sh, for each tree measured, as figures.json
// (median and spread of the passes for every cell).
//
//   node docs/performance/reference-page-costs/aggregate.mjs before=<dir> tip=<dir> repair=<dir> > figures.json
//
// Each <dir> is the output directory of one measure.sh run on that tree.
import { readFileSync } from 'node:fs';

const trees = Object.fromEntries(
  process.argv.slice(2).map(a => a.split('=', 2))
);
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const out = [];
for (const [tree, dir] of Object.entries(trees)) {
  const runs = new Map();
  for (const pass of [1, 2, 3])
    for (const row of ['page_validation', 'page_glossary']) {
      const doc = JSON.parse(
        readFileSync(`${dir}/pass${pass}/${row}.json`, 'utf8')
      );
      for (const r of doc.rows) {
        const k = `${r.row}|${r.viewport}|${r.locale}`;
        if (!runs.has(k)) runs.set(k, []);
        runs.get(k).push(r);
      }
    }
  for (const [k, rs] of runs) {
    const [row, viewport, locale] = k.split('|');
    const stat = f => {
      const v = rs.map(r => r[f]).filter(x => x != null);
      return v.length
        ? { med: median(v), spread: Math.max(...v) - Math.min(...v) }
        : null;
    };
    out.push({
      tree,
      row,
      viewport,
      locale,
      runs: rs.length,
      height_viewports: stat('height_viewports'),
      keyboard_tabs: stat('keyboard_tabs'),
      primary_y_px: stat('primary_y_px'),
      scroll_viewports: stat('scroll_viewports'),
      words: stat('words'),
      error: rs.map(r => r.error).find(Boolean) ?? null,
    });
  }
}
console.log(JSON.stringify(out, null, 2));
