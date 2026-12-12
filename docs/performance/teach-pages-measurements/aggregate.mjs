// The three passes of measure.sh on the three trees, written as figures.json
// (the median of the passes and their spread, one cell for each state, tree,
// width and language).
//
//   node docs/performance/teach-pages-measurements/aggregate.mjs <measure.sh output directory>
//
// A figure is the common value of the three passes when the spread is 0, which
// the page states; a spread above 0 is kept in figures.json beside the median.
import { readFileSync, writeFileSync } from 'node:fs';

const [, , dir] = process.argv;
const states = readFileSync(`${dir}/states.txt`, 'utf8').trim().split('\n');
const trees = readFileSync(`${dir}/trees.txt`, 'utf8')
  .trim()
  .split('\n')
  .map(l => l.split('|')[0]);
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const out = [];
for (const state of states) {
  const file = state.replace(/[:#]/g, '_');
  for (const tree of trees) {
    const runs = new Map();
    for (const pass of [1, 2, 3]) {
      const text = readFileSync(
        `${dir}/pass${pass}/${tree}/${file}.json`,
        'utf8'
      );
      for (const r of JSON.parse(text).rows) {
        const k = `${r.viewport}|${r.locale}`;
        if (!runs.has(k)) runs.set(k, []);
        runs.get(k).push(r);
      }
    }
    for (const [k, rs] of runs) {
      const [viewport, locale] = k.split('|');
      const stat = f => {
        const v = rs.map(r => r[f]).filter(x => x != null);
        return v.length
          ? { med: median(v), spread: Math.max(...v) - Math.min(...v) }
          : null;
      };
      const fields = {
        height_viewports: stat('height_viewports'),
        keyboard_tabs: stat('keyboard_tabs'),
        primary_y_px: stat('primary_y_px'),
        scroll_viewports: stat('scroll_viewports'),
        words: stat('words'),
      };
      out.push({
        state,
        tree,
        viewport,
        locale,
        runs: rs.length,
        selector: rs[0].primary_selector,
        figure: Object.fromEntries(
          Object.entries(fields).map(([f, s]) => [f, s?.med ?? null])
        ),
        spread: Object.fromEntries(
          Object.entries(fields).map(([f, s]) => [f, s?.spread ?? null])
        ),
        error: rs.find(r => r.error)?.error ?? null,
      });
    }
  }
}
writeFileSync(`${dir}/figures.json`, `${JSON.stringify(out, null, 1)}\n`);
console.log(`${out.length} cells`);
