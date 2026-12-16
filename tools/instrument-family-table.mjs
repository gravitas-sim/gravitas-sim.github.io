// =============================================================================
// The instrument family table: what each lesson instrument offers a student
// who cannot use the picture or a pointer
// -----------------------------------------------------------------------------
// One row for every instrument id the lessons can open (the families of
// js/widgets.js, one per js/*Widgets.js file). Generated, never written by
// hand: the table is evidence for a pull request, not a committed file, and
// tests/instrumentAccess.test.js holds the rules to it, not its text.
//
//   node tools/instrument-family-table.mjs             a Markdown table
//   node tools/instrument-family-table.mjs --json      the rows as JSON
//   node tools/instrument-family-table.mjs --summary   counts by family
//   node tools/instrument-family-table.mjs --compact   the same rows, one short line each
//   node tools/instrument-family-table.mjs --check     exit 1 if a table or a number is owed and unrecorded
//
// How a row is made. Each widget is drawn in Node on a recording canvas at its
// bare spec, then at every spec a lesson step gives it (English), at the step's
// defaults and at both ends of each control, and its readout rows are read at
// the same values. What is measured, not inferred:
//
//   controls     sliders, buttons (`actions`) and presets, as the panel builds them
//   pointing     the widget declares `pick`: pointing at the canvas moves
//                controls; `pointing-only` is the controls it sets that have no
//                slider the reader can reach (none do, in this tree)
//   readouts     the rows under the canvas, at the opening values
//   absent       the numbers the drawing paints as text (axis ticks, labels at
//                marks) that no readout row, slider value or title prints
//   drawn        `chart` when the widget builds a series chart with the plot
//                component, else `canvas` with the counts of arcs, rectangles
//                and path segments one draw makes
//   description  the plot component's bounded description is on (charts only)
//   table        the widget offers a table of what it draws
//
// A `plot` is a drawing whose painted text carries at least four numbers (axis
// ticks): it is the case a table is owed for. A drawing with fewer is a
// diagram; its readout rows are what it says.
// =============================================================================

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = rel => import(pathToFileURL(path.join(ROOT, rel)).href);

const NUMBER = /\d+(?:[.,]\d+)?/g;

/** The numbers in a text, as the digits that were written. */
const numbersIn = text => [...String(text).matchAll(NUMBER)].map(m => m[0]);

/** A context that counts the calls a draw makes and keeps its text. */
function countingContext(inner, counts, texts) {
  return new Proxy(inner, {
    get(target, key) {
      const value = Reflect.get(target, key);
      if (typeof key !== 'string' || typeof value !== 'function') return value;
      return (...args) => {
        counts[key] = (counts[key] || 0) + 1;
        if (key === 'fillText' || key === 'strokeText')
          texts.push(String(args[0]));
        return value.apply(target, args);
      };
    },
    set(target, key, value) {
      target[key] = value;
      return true;
    },
  });
}

const strip = html => String(html ?? '').replace(/<[^>]*>/g, '');
const listOf = (x, spec) => (typeof x === 'function' ? x(spec) : x) || [];

/**
 * Build the rows.
 * @param {object} [opts]
 * @param {string[]} [opts.only] - Family keys to read, for a quick run
 * @returns {Promise<object[]>} One row per instrument id
 */
export async function familyTable({ only = null } = {}) {
  const harness = await load('tests/labelGolden/widgets.mjs');
  const record = await load('tests/labelGolden/record.mjs');
  await harness.ensureBrowser();
  globalThis.fetch = harness.localFetch;
  // Any canvas the widgets or their data loaders make gets a recording context.
  const proto = globalThis.window.HTMLCanvasElement.prototype;
  const realGetContext = proto.getContext;
  let current = { counts: {}, texts: [] };
  proto.getContext = function getContext() {
    return countingContext(
      harness.fakeContext([], () => this),
      current.counts,
      current.texts
    );
  };
  const i18n = await load('js/i18n/index.js');
  const deferred = await load('js/i18n/deferredMessages.js');
  const widgets = await load('js/widgets.js');
  const pointer = await load('js/investigations/toolPointer.js');
  await widgets.whenWidgetsReady();
  await i18n.setLocale('en', { persist: false });
  await deferred.awaitDeferredMessages();
  const contexts = await record.syntheticContexts();
  const specsBy = (await harness.harvestSpecs()).en;

  // Which lessons use which instrument: tool.id over every step, every depth.
  const reg = await load('js/data/investigations/registry.js');
  const { withDepth } = await load('js/investigations/depth.js');
  const steps = new Map();
  for (const id of [...reg.investigationIds()].sort()) {
    const lesson = await withDepth(await reg.loadInvestigation(id, 'en'), 'en');
    for (const step of lesson.steps)
      if (step.tool?.id)
        steps.set(step.tool.id, (steps.get(step.tool.id) || 0) + 1);
  }

  const rows = [];
  try {
    for (const [family, entry] of Object.entries(widgets.LAZY_FAMILIES)) {
      if (only && !only.includes(family)) continue;
      const file = `js/${entry.path.replace(/^\.\//, '')}`;
      const source = readFileSync(path.join(ROOT, file), 'utf8');
      const usesChart = /\b(?:createChart|chartHost)\b/.test(source);
      for (const id of entry.ids) {
        const widget = widgets.getWidget(id);
        const specs = [{ id }, ...(specsBy.get(id) ?? []).map(s => s.spec)];
        const live = widget.live ? contexts : [undefined];
        const row = {
          id,
          family,
          file,
          steps: steps.get(id) || 0,
          sliders: (widget.controls || []).length,
          actions: 0,
          presets: 0,
          pointing: typeof widget.pick === 'function',
          pickControls: [],
          readoutRows: 0,
          canvasNumbers: 0,
          absent: [],
          drawn: usesChart ? 'chart' : 'canvas',
          arcs: 0,
          rects: 0,
          segments: 0,
          plot: false,
          description: usesChart,
          table: usesChart || typeof widget.table === 'function',
          threw: 0,
        };
        row.actions = listOf(widget.actions, specs[0]).length;
        row.presets = listOf(widget.presets, specs[0]).length;
        if (row.pointing) {
          const axes = pointer.pickAxesOf(widget);
          row.pickControls = [axes.x, axes.y].filter(Boolean);
        }
        // Read the instrument at the bare spec and at each step's spec.
        const absent = new Set();
        let most = 0;
        for (const spec of specs.slice(0, 12)) {
          const defaults = widgets.widgetDefaults(widget, spec.values);
          const sets = harness.valueSets(widget, spec, defaults, false);
          for (const ctx of live) {
            for (const v of sets) {
              const texts = [];
              const counts = {};
              current = { counts, texts };
              const canvas = document.createElement('canvas');
              document.body.append(canvas);
              let rowsNow = null;
              try {
                widget.reset?.(
                  { ...v },
                  { autorun: true, spec, fromControl: true }
                );
                widget.draw(canvas, { ...v }, ctx, spec);
                rowsNow = widget.readout({ ...v }, ctx, spec);
              } catch {
                row.threw++;
              }
              // The chart's own marks, when the widget built one.
              const svg =
                canvas.nextElementSibling?.querySelector?.('svg[tabindex]');
              if (svg) {
                for (const t of svg.querySelectorAll('text'))
                  texts.push(t.textContent);
                counts.arc =
                  (counts.arc || 0) + svg.querySelectorAll('circle').length;
                counts.lineTo =
                  (counts.lineTo || 0) + svg.querySelectorAll('path').length;
              }
              canvas.nextElementSibling?.remove();
              canvas.remove();
              if (!rowsNow) continue;
              const printed = new Set([
                ...rowsNow.flatMap(r => numbersIn(`${r.label} ${r.value}`)),
                ...(widget.controls || []).flatMap(c =>
                  numbersIn(
                    c.format
                      ? c.format(Number(v[c.id]))
                      : `${Number(v[c.id]).toFixed(c.decimals ?? 2)} ${c.unit ?? ''}`
                  )
                ),
                ...numbersIn(strip(widget.title)),
              ]);
              const drawnNumbers = texts.flatMap(numbersIn);
              if (spec === specs[0] && v === sets[0]) {
                row.readoutRows = rowsNow.length;
                row.canvasNumbers = drawnNumbers.length;
              }
              const score = drawnNumbers.length;
              if (score >= most) {
                most = score;
                row.plot = score >= 4 || usesChart;
                row.arcs = counts.arc || 0;
                row.rects = (counts.fillRect || 0) + (counts.rect || 0);
                row.segments = counts.lineTo || 0;
              }
              for (const n of drawnNumbers) if (!printed.has(n)) absent.add(n);
            }
          }
        }
        row.absent = [...absent].slice(0, 8);
        row.absentCount = absent.size;
        rows.push(row);
      }
    }
  } finally {
    proto.getContext = realGetContext;
  }
  return rows;
}

/**
 * What the table owes, read against tools/instrument-access.json: a drawing
 * with plotted points and no table, and a drawing with numbers no readout
 * prints, must each be listed there (as deferred, with its reason and owner),
 * and nothing listed may have been closed since.
 * @returns {string[]} Problems, empty when the record is the table
 */
export function owed(rows) {
  const record = JSON.parse(
    readFileSync(path.join(ROOT, 'tools/instrument-access.json'), 'utf8')
  );
  const deferredTable = new Set(record.tables.deferred.ids);
  const deferredNumbers = new Set(record.tables.numbers.ids);
  const diagrams = new Set(record.tables.diagram.ids);
  const problems = [];
  for (const r of rows) {
    if (r.plot && !r.table && !deferredTable.has(r.id) && !diagrams.has(r.id))
      problems.push(`${r.id}: plotted points and no table, and not deferred`);
    if (r.table && deferredTable.has(r.id))
      problems.push(`${r.id}: has a table and is still listed as deferred`);
    if (
      !r.plot &&
      r.absentCount &&
      !r.table &&
      !deferredNumbers.has(r.id) &&
      !diagrams.has(r.id)
    )
      problems.push(
        `${r.id}: numbers on the canvas no readout prints, not listed`
      );
    if (!r.absentCount && deferredNumbers.has(r.id) && !r.table)
      problems.push(
        `${r.id}: listed for numbers on the canvas, and none is left`
      );
    if (r.pointing && !r.pickControls.length)
      problems.push(`${r.id}: pointing moves controls no slider names`);
  }
  return problems;
}

const yes = flag => (flag ? 'yes' : 'no');

/** A Markdown table of the rows. */
export function toMarkdown(rows) {
  const head = [
    'id',
    'file',
    'lesson steps',
    'controls (sliders / buttons / presets)',
    'pointing control',
    'pointing-only controls',
    'readout rows',
    'numbers drawn, absent from readouts',
    'drawn',
    'plot',
    'description (plot component)',
    'table',
  ];
  const lines = [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
  ];
  for (const r of rows)
    lines.push(
      `| ${[
        r.id,
        r.file,
        r.steps,
        `${r.sliders} / ${r.actions} / ${r.presets}`,
        r.pointing
          ? `pick; sliders ${r.pickControls.join(', ') || 'none'}`
          : 'none',
        r.pointing && !r.pickControls.length ? 'unnamed' : 'none',
        r.readoutRows,
        r.absentCount
          ? `${r.absentCount} (${r.absent.slice(0, 4).join(', ')})`
          : '0',
        r.drawn === 'chart'
          ? 'chart'
          : `canvas (${r.arcs} arcs, ${r.rects} rects, ${r.segments} segments)`,
        yes(r.plot),
        yes(r.description),
        yes(r.table),
      ].join(' | ')} |`
    );
  return lines.join('\n');
}

/**
 * The same rows in a form a pull request holds: short cells, one line each.
 * `deferred` is the record's two lists, so a row says what is owed.
 */
export function toCompact(rows, record) {
  const owedTable = new Set(record.tables.deferred.ids);
  const owedNumbers = new Set(record.tables.numbers.ids);
  const lines = [
    '| id | file | steps | sliders/buttons/presets | pointing | rows | numbers absent | drawn | plot | description | table |',
    '|---|---|--:|---|---|--:|--:|---|---|---|---|',
  ];
  for (const r of rows) {
    const table = r.table
      ? 'yes'
      : owedTable.has(r.id)
        ? 'DEFERRED'
        : owedNumbers.has(r.id)
          ? 'DEFERRED (numbers)'
          : 'no (diagram)';
    lines.push(
      `| ${[
        r.id,
        r.file.replace(/^js\//, '').replace(/Widgets\.js$/, ''),
        r.steps,
        `${r.sliders}/${r.actions}/${r.presets}`,
        r.pointing ? `pick (${r.pickControls.join(',')})` : '-',
        r.readoutRows,
        r.absentCount || 0,
        r.drawn,
        yes(r.plot),
        yes(r.description),
        table,
      ].join(' | ')} |`
    );
  }
  return lines.join('\n');
}

/** Counts by file, for a summary line a pull request carries. */
export function summarize(rows) {
  const files = new Map();
  for (const r of rows) {
    const f = files.get(r.file) ?? {
      file: r.file,
      ids: 0,
      withTable: 0,
      plots: 0,
      plotsWithoutTable: 0,
      charts: 0,
    };
    f.ids++;
    if (r.table) f.withTable++;
    if (r.plot) f.plots++;
    if (r.plot && !r.table) f.plotsWithoutTable++;
    if (r.drawn === 'chart') f.charts++;
    files.set(r.file, f);
  }
  return [...files.values()];
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const args = process.argv.slice(2);
  const onlyArg = args.find(a => a.startsWith('--only='));
  const rows = await familyTable({
    only: onlyArg ? onlyArg.slice(7).split(',') : null,
  });
  if (args.includes('--check')) {
    const problems = owed(rows);
    for (const p of problems) console.log(p);
    console.log(
      `${rows.length} instruments read; ${problems.length} owed and not recorded`
    );
    process.exit(problems.length ? 1 : 0);
  }
  if (args.includes('--compact'))
    console.log(
      toCompact(
        rows,
        JSON.parse(
          readFileSync(path.join(ROOT, 'tools/instrument-access.json'), 'utf8')
        )
      )
    );
  else if (args.includes('--json')) console.log(JSON.stringify(rows, null, 2));
  else if (args.includes('--summary'))
    console.log(JSON.stringify(summarize(rows), null, 1));
  else console.log(toMarkdown(rows));
}
