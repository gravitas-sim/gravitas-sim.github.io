// The sweep's cells (sweep.mjs) and the axe runs (axe-sweep.mjs), reduced to
// the figures the page-family record quotes, written as summary.json.
//
//   node docs/performance/teaching-pages/aggregate.mjs sweep.json axe.json summary.json
import { readFileSync, writeFileSync } from 'node:fs';

const [, , sweepFile, axeFile, outFile] = process.argv;
const sweep = JSON.parse(readFileSync(sweepFile, 'utf8'));
const axe = JSON.parse(readFileSync(axeFile, 'utf8'));
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const range = a =>
  a.length ? [Math.min(...a), median(a), Math.max(...a)] : null;

const groups = new Map();
for (const c of sweep.cells) {
  const k = `${c.page.split('/')[0]} ${c.viewport} ${c.locale}`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(c);
}
const summary = {
  measuredAt: sweep.measuredAt,
  conditions: sweep.conditions,
  cells: {},
  startNotWhollyInFirstScreen: sweep.cells
    .filter(c => !c.start?.whole)
    .map(c => ({
      page: c.page,
      viewport: c.viewport,
      locale: c.locale,
      startTop: c.start.y,
      startBottom: c.start.bottom,
      viewportHeight: Number(c.viewport.split('x')[1]),
    })),
  axe: {
    tags: axe.tags,
    cells: axe.cells,
    pages: axe.pages,
    runs: axe.runs.length,
    withViolation: axe.runs.filter(r => r.violations?.length).length,
    withError: axe.runs.filter(r => r.error).length,
  },
};
const f = (cs, pick) => cs.map(pick).filter(v => v != null);
for (const [k, cs] of groups)
  summary.cells[k] = {
    pages: cs.length,
    startWhollyInFirstScreen: cs.filter(c => c.start?.whole).length,
    startBottomPx: range(f(cs, c => c.start?.bottom)),
    startTabs: range(f(cs, c => c.start_tabs)),
    handoutPages: f(cs, c => c.handout).length,
    handoutTopPx: range(f(cs, c => c.handout?.y)),
    handoutTabs: range(f(cs, c => c.handout_tabs)),
    heightViewports: range(f(cs, c => c.height_viewports)),
    sidewaysScroll: cs.filter(c => c.hscroll).length,
    contentsLinksAllReach: cs.filter(c => c.toc_links === c.toc_reached).length,
    duplicateIds: cs.filter(c => c.duplicate_ids).length,
    notOneH1: cs.filter(c => c.h1 !== 1).length,
    wrongLanguage: cs.filter(c => c.lang !== c.locale).length,
    pictureDrawn: cs.filter(c => c.picture?.drawn).length,
    pictureDrawnNotLoaded: cs.filter(c => c.picture?.drawn && !c.picture.loaded)
      .length,
    withErrors: cs.filter(c => c.errors.length || c.error).length,
  };
writeFileSync(outFile, `${JSON.stringify(summary, null, 1)}\n`);
console.log(`wrote ${outFile}`);
