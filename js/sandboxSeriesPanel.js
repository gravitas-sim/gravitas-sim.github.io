// =============================================================================
// The plot against time: the sandbox's panel for it
// -----------------------------------------------------------------------------
// Fetched by the first press of "Plot over time" and by nothing else, so no
// route loads it unless it is used. It draws the buffer of js/sandboxSeries.js
// with the shared plot component (js/plot/: one plot, one table, one selection)
// and adds nothing to it: no chart type, no brush.
//
// What ties it to the scene (the linked views of 322):
//   - the plotted body is the selected body, and selecting another restarts the
//     plot for it;
//   - choosing a point or a table row selects that time: the world is parked on
//     the recorded frame nearest it (Return to live and Replay are the
//     transport's; this never rewinds, so nothing after it is dropped);
//   - while the world is parked on a recorded frame, the plot's focus follows
//     the clock.
//
// The view is held while it is being read: a plot that moved under a reader's
// keyboard would lose their place, so while focus is in the plot or table the
// panel counts the newer points and offers Update.
// =============================================================================

import { formatNumber, fixed } from './format.js';
import {
  getLocale,
  onLocaleChange,
  registerMessages,
  t,
} from './i18n/index.js';
import { command, state } from './appState.js';
import { prefersReducedMotion } from './quality.js';
import {
  getSimulationTime,
  getWorldGeneration,
  onPhysicsStep,
  planets,
  gas_giants,
  asteroids,
  comets,
  stars,
  neutron_stars,
  white_dwarfs,
  bh_list,
} from './physics.js';
import { typedNumber } from './answerParse.js';
import { keepReading, parsePrinted } from './sandboxReading.js';
import { primaryFor } from './inspectorOrbit.js';
import { isScrubbing, offsetAt, scrubTo, startReplay } from './timeline.js';
import { PAD, createPlot } from './plot/plot.js';
import { createSelection, interact } from './plot/select.js';
import { createTable } from './plot/table.js';
import {
  CAPACITY,
  QUANTITIES,
  SeriesBuffer,
  clockToDays,
  errorPlaces,
  sampleOf,
  seriesData,
  spanStats,
} from './sandboxSeries.js';
import { EN_PLOTTIME } from './i18n/en.plotTime.js';
import { ES_PLOTTIME } from './i18n/es.plotTime.js';

registerMessages('en', EN_PLOTTIME, true);
registerMessages('es', ES_PLOTTIME, true);

/**
 * The one number format of the plot's labels, its table, a kept point and the
 * CSV header: six significant figures, which is the most the integrator's own
 * step error leaves meaningful and fewer than a double holds.
 */
export const SERIES_SIG = 6;
const show = v => formatNumber(v, { sig: SERIES_SIG });

const NS_ID = 'timePlotContainer';
const REFRESH_MS = 250;

let panel = null;
let view = null;

const make = (tag, attrs = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else if (v === false || v === null || v === undefined) continue;
    else node.setAttribute(k, v === true ? '' : v);
  }
  node.append(...kids);
  return node;
};

const everyBody = () =>
  [
    planets,
    gas_giants,
    asteroids,
    comets,
    stars,
    neutron_stars,
    white_dwarfs,
    bh_list,
  ].flatMap(list => list.filter(b => b && b.alive !== false && b.pos));

const nameOf = b => b?.name || t('keep.unnamed');

/** @returns {boolean} Whether the panel is open */
export const isPlotOpen = () => Boolean(panel && !panel.hidden);

/**
 * The data the panel is showing, for tests and for the CSV header.
 * @returns {?object} The view, or null when closed
 */
export const plotView = () => view;

/** The panel's own few rules, added once. */
function styles() {
  if (document.getElementById('timePlotStyle')) return;
  document.head.append(
    make(
      'style',
      { id: 'timePlotStyle' },
      `
#${NS_ID} { backdrop-filter: none; }
#${NS_ID} .tp-body { display: grid; gap: var(--space-2); padding: 0 var(--space-3); }
#${NS_ID} .tp-row { display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: end; }
#${NS_ID} label { display: grid; gap: 2px; font-size: var(--text-xs); color: var(--text-secondary); }
#${NS_ID} select, #${NS_ID} input { min-height: 36px; }
#${NS_ID} .tp-rule, #${NS_ID} .tp-hold { font-size: var(--text-xs); color: var(--text-secondary); margin: 0; }
#${NS_ID} svg { width: 100%; height: auto; touch-action: pan-y; }
#${NS_ID} .ow-pt { r: 2px; }
#${NS_ID} .ow-pt.is-selected { r: 4px; }
#${NS_ID} .ow-overlay { stroke-dasharray: none; stroke-width: 1.5; opacity: 0.55; }
#${NS_ID} svg:focus-visible, #${NS_ID} table:focus-visible { outline: 2px solid var(--accent, #6cf); outline-offset: 2px; }
#${NS_ID} .tp-table { max-height: 220px; overflow: auto; }
#${NS_ID} table { width: 100%; border-collapse: collapse; font-size: var(--text-xs); font-variant-numeric: tabular-nums; }
#${NS_ID} th, #${NS_ID} td { text-align: right; padding: 2px 6px; border-bottom: 1px solid var(--border-subtle); }
#${NS_ID} tr[aria-selected="true"] { background: var(--surface-2); font-weight: 600; }
`
    )
  );
}

/** Build the panel's markup once. */
function build() {
  styles();
  const title = make('span', {
    class: 'obs-panel-title',
    id: 'timePlotTitle',
    text: t('plot.title'),
  });
  const status = make('span', {
    class: 'obs-panel-status',
    id: 'timePlotStatus',
  });
  const close = make('button', {
    type: 'button',
    class: 'obs-panel-btn',
    id: 'timePlotClose',
    'aria-label': t('plot.close'),
    text: '✕',
  });
  const quantity = make('select', { id: 'timePlotQuantity' });
  for (const k of Object.keys(QUANTITIES))
    quantity.append(make('option', { value: k, text: t(`plot.q.${k}`) }));
  const body = make('output', { id: 'timePlotBody' });
  const relative = make('select', { id: 'timePlotRelative' });
  const rule = make('p', { class: 'tp-rule', id: 'timePlotRule' });
  const hold = make('p', {
    class: 'tp-hold',
    role: 'status',
    id: 'timePlotHold',
  });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('role', 'group');
  svg.setAttribute('tabindex', '0');
  // The lesson plot's look (css/components.css): one set of rules for the component.
  svg.setAttribute('class', 'inv-plot-svg');
  const desc = make('p', { class: 'visually-hidden', id: 'timePlotDesc' });
  const live = make('p', { class: 'visually-hidden', role: 'status' });
  svg.setAttribute('aria-describedby', 'timePlotDesc');
  const update = make('button', {
    type: 'button',
    class: 'ui-button',
    id: 'timePlotUpdate',
    hidden: true,
    text: t('plot.update'),
  });
  const keep = make('button', {
    type: 'button',
    class: 'ui-button',
    id: 'timePlotKeep',
    text: t('plot.keepPoint'),
  });
  const replay = make('button', {
    type: 'button',
    class: 'ui-button secondary',
    id: 'timePlotReplay',
    text: t('plot.replay'),
  });
  const run = make('button', {
    type: 'button',
    class: 'ui-button secondary',
    'data-run-for': 'timePlotTable',
    'aria-pressed': 'false',
    text: t('plot.run'),
  });
  const table = make('table', { id: 'timePlotTable', tabindex: '0' });
  const from = make('input', {
    type: 'number',
    step: 'any',
    id: 'timePlotFrom',
    inputmode: 'decimal',
  });
  const to = make('input', {
    type: 'number',
    step: 'any',
    id: 'timePlotTo',
    inputmode: 'decimal',
  });
  const spanOut = make('p', {
    class: 'tp-rule',
    role: 'status',
    id: 'timePlotSpan',
  });
  const spanKeep = make('button', {
    type: 'button',
    class: 'ui-button',
    id: 'timePlotSpanKeep',
    text: t('plot.span.keep'),
  });
  const root = make(
    'div',
    {
      id: NS_ID,
      class: 'obs-panel',
      role: 'region',
      'aria-labelledby': 'timePlotTitle',
      hidden: true,
    },
    make(
      'div',
      { class: 'obs-panel-toolbar' },
      make('div', { class: 'obs-panel-meta' }, title, status),
      make('div', { class: 'obs-panel-actions' }, close)
    ),
    make(
      'div',
      { class: 'tp-body' },
      make(
        'div',
        { class: 'tp-row' },
        make('label', {}, t('plot.quantity'), quantity),
        make('label', {}, t('plot.body'), body),
        make('label', {}, t('plot.relative'), relative)
      ),
      rule,
      svg,
      desc,
      live,
      hold,
      make('div', { class: 'tp-row' }, update, keep, replay),
      make(
        'details',
        { open: true },
        make('summary', { text: t('plot.table') }),
        make('div', { class: 'tp-row' }, run),
        make('div', { class: 'tp-table' }, table)
      ),
      make(
        'details',
        {},
        make('summary', { text: t('plot.span') }),
        make(
          'div',
          { class: 'tp-row' },
          make('label', {}, t('plot.span.from'), from),
          make('label', {}, t('plot.span.to'), to),
          spanKeep
        ),
        spanOut
      )
    )
  );
  (
    document.getElementById('rvContainer')?.parentElement ?? document.body
  ).append(root);
  return {
    root,
    quantity,
    relative,
    body,
    rule,
    hold,
    svg,
    desc,
    live,
    update,
    keep,
    replay,
    table,
    from,
    to,
    spanOut,
    spanKeep,
    status,
    close,
  };
}

// --- The data ---------------------------------------------------------------

/** The plotted body, from the selection; null until something is selected. */
const subjectNow = () => {
  const o = state.selectedObject?.object;
  return o && o.alive !== false ? o : null;
};

/** The reference body: the chosen one, else the shared primary rule's. */
function referenceOf(subject) {
  const chosen =
    view.refId === 'auto'
      ? null
      : command('sandboxTools')().bodyById(Number(view.refId));
  return chosen || (subject ? primaryFor(subject) : null);
}

/** One physics step: keep a point if the rule says one is due. */
function onStep(step, clock) {
  const gen = getWorldGeneration();
  const last = view.buf.t[view.buf.t.length - 1];
  // A rebuilt world, or a clock set back (a rewind), starts a new run.
  if (gen !== view.generation || (last !== undefined && clock < last)) {
    view.generation = gen;
    view.buf.clear();
    view.version++;
  }
  // A step no point is due at costs this test and nothing else: the bodies
  // and the primary are looked up only for a step that is kept.
  if (!view.buf.due(clock, step)) {
    view.buf.steps++;
    return;
  }
  const A = command('sandboxTools')().bodyById(view.subjectId);
  if (!A || !(step > 0)) return;
  const B = referenceOf(A);
  if (!B || B === A) return;
  if (view.buf.offer(clock, step, () => sampleOf(A, B))) view.version++;
}

/** The names of a plot's columns, with their units. */
const seriesName = (quantity, column) => {
  const c = seriesData(view.buf, quantity).columns.find(x => x.id === column);
  const unit = c?.symbol ? ` (${c.symbol})` : '';
  return `${t(`plot.c.${column}`)}${unit}`;
};

/** The table equal to the plot: time in days, then each column the quantity has. */
function dataTable() {
  const q = view.quantity;
  const d = seriesData(view.buf, q);
  const cols = [
    {
      id: 't',
      name: t('plot.col.time'),
      role: 'x',
      unit: null,
      values: d.days,
    },
    ...d.columns.map(c => ({
      id: c.id,
      name: seriesName(q, c.id),
      role: c.id === QUANTITIES[q].column ? 'value' : 'value',
      unit: null,
      values: c.values,
    })),
  ];
  return { kind: 'table', columns: cols };
}

/** What the plotted quantity's point `i` says, in words. */
const describeRow = i => {
  const o = view.shown;
  if (!o || i < 0 || i >= o.n) return '';
  return t('plot.read', {
    n: i + 1,
    xl: t('plot.col.time'),
    x: show(o.days[i]),
    yl: o.yName,
    y: show(o.y[i]),
  });
};

// --- Drawing -----------------------------------------------------------------

function holdingFocus() {
  return Boolean(
    view.els.root.contains(document.activeElement) &&
    document.activeElement !== view.els.root.querySelector('select') &&
    document.activeElement?.tagName !== 'BUTTON' &&
    document.activeElement?.tagName !== 'SELECT'
  );
}

/** Statement of the sampling rule: interval, horizon, buffer. */
function ruleText() {
  const r = view.buf.rule();
  if (!r.n) return t('plot.rule.none', { max: CAPACITY });
  const days = v => `${show(clockToDays(v))} d`;
  return t('plot.rule', {
    interval: days(r.interval),
    horizon: days(r.horizon),
    n: r.n,
    max: CAPACITY,
  });
}

function draw(force = false) {
  const { els } = view;
  const subject = subjectNow();
  const reference = subject ? referenceOf(subject) : null;
  els.body.textContent = nameOf(subject);
  if (view.shownVersion === view.version && !force) return;
  if (!force && holdingFocus() && view.shown?.n) {
    const newer = view.buf.length - view.shown.n;
    els.hold.textContent = t('plot.held', { n: Math.max(0, newer) });
    els.update.hidden = false;
    return;
  }
  els.update.hidden = true;
  els.hold.textContent = '';
  view.shownVersion = view.version;

  const o = dataTable();
  const n = o.columns[0].values.length;
  const yId = QUANTITIES[view.quantity].column;
  const yCol = o.columns.find(c => c.id === yId);
  view.shown = {
    n,
    days: o.columns[0].values,
    y: yCol.values,
    yName: yCol.name,
    columns: o.columns,
    clocks: view.buf.t.slice(),
  };

  // The selection outlives a redraw: it is kept by the clock of the point.
  view.selection?.unsub?.();
  const sel = createSelection(n);
  view.selection = sel;
  if (view.pickClock !== null) {
    const at = nearestClock(view.pickClock);
    if (at >= 0) {
      view.quiet = true;
      sel.set([at]);
      sel.moveFocus(at);
      view.quiet = false;
    }
  }
  sel.unsub = sel.subscribe(({ source }) => changed(source));

  els.rule.textContent = ruleText();
  els.svg.setAttribute(
    'aria-label',
    t('plot.canvasLabel', {
      what: `${t(`plot.q.${view.quantity}`)}, ${nameOf(subject)}${reference ? ` / ${nameOf(reference)}` : ''}`,
      n,
    })
  );
  els.desc.textContent = n
    ? t('plot.described', {
        n,
        lo: show(Math.min(...o.columns[0].values)),
        hi: show(Math.max(...o.columns[0].values)),
      })
    : t(subject ? (reference ? 'plot.wait' : 'plot.noReference') : 'plot.none');
  els.status.textContent = n ? t('plot.points', { n }) : '';
  view.plot.draw(
    { kind: 'table', columns: o.columns.map(c => ({ ...c })) },
    {
      xColumn: 't',
      yColumn: yId,
      selection: sel,
      overlays:
        n > 1
          ? [
              {
                label: 'line',
                points: o.columns[0].values.map((x, i) => [x, yCol.values[i]]),
              },
            ]
          : [],
    }
  );
  if (n)
    view.table.draw(o, {
      selection: sel,
      caption: t('plot.tableCaption', {
        what: `${t(`plot.q.${view.quantity}`)}, ${nameOf(subject)}`,
        n,
      }),
    });
  else els.table.replaceChildren();
  els.keep.disabled = !n;
  els.replay.disabled = !n;
  spanBoundsFromSelection();
}

const nearestClock = clock => {
  const t0 = view.shown?.clocks;
  if (!t0?.length) return -1;
  let best = 0;
  for (let i = 1; i < t0.length; i++)
    if (Math.abs(t0[i] - clock) < Math.abs(t0[best] - clock)) best = i;
  return best;
};

/** A choice in the plot or the table: tell the scene, say what it is. */
function changed(source) {
  view.plot.update();
  view.table.update();
  if (view.quiet) return;
  const sel = view.selection;
  const f = sel.has(sel.focus) ? sel.focus : sel.rows()[0];
  if (f === undefined || f < 0) return;
  view.pickClock = view.shown.clocks[f];
  view.els.live.textContent = describeRow(f);
  spanBoundsFromSelection();
  if (source === 'scene') return;
  linkTime(view.pickClock);
}

/** Select that time in the scene: park on the nearest recorded frame. Never rewind. */
function linkTime(clock) {
  const off = offsetAt(clock);
  if (off < 0) {
    view.els.hold.textContent = t('plot.link.gone');
    return false;
  }
  view.linking = true;
  scrubTo(off);
  view.linking = false;
  view.els.hold.textContent = t('plot.link.parked', {
    time: `${show(clockToDays(clock))} d`,
  });
  return true;
}

// --- Span reading ------------------------------------------------------------

/** Two chosen rows (two taps on the table) fill the bounds. */
function spanBoundsFromSelection() {
  const b = view.selection?.bounds?.();
  if (!b || b[0] === b[1] || !view.shown) return;
  view.els.from.value = String(view.shown.days[b[0]]);
  view.els.to.value = String(view.shown.days[b[1]]);
  spanResult();
}

/** The statistic over the typed bounds, said in words; null if not yet a span. */
function spanResult() {
  const { from, to, spanOut } = view.els;
  if (!view.shown?.n || from.value === '' || to.value === '') {
    spanOut.textContent = t('plot.span.pick');
    return null;
  }
  // A number field's text is always written with a point.
  const s = spanStats(
    view.shown.days,
    view.shown.y,
    typedNumber(from.value),
    typedNumber(to.value)
  );
  if (!s.ok) {
    spanOut.textContent = t('plot.span.few');
    return null;
  }
  const places = errorPlaces(s.se);
  const unit = QUANTITIES[view.quantity].symbol;
  const text = {
    mean: fixed(s.mean, places),
    se: fixed(s.se, places),
    n: String(s.n),
  };
  spanOut.textContent = [
    t('plot.span.result', { ...text, unit: unit || '' }),
    s.clipped && t('plot.span.clip'),
    t('plot.span.note'),
  ]
    .filter(Boolean)
    .join(' ');
  return { ...s, text, unit };
}

// --- Actions -------------------------------------------------------------------

async function keepPoint() {
  const f = view.selection?.focus ?? -1;
  if (f < 0 || !view.shown?.n) return;
  const subject = subjectNow();
  const reference = subject ? referenceOf(subject) : null;
  const unit = QUANTITIES[view.quantity].symbol;
  await keepReading({
    tool: 'plot',
    label: t('plot.keep.label', {
      q: t(`plot.q.${view.quantity}`),
      body: nameOf(subject),
    }),
    what: t('plot.keep.what', {
      body: nameOf(subject),
      ref: nameOf(reference),
      time: `${show(view.shown.days[f])} d`,
    }),
    printed: [{ printed: `${show(view.shown.y[f])}${unit ? ` ${unit}` : ''}` }],
    at: view.shown.clocks[f],
  });
}

async function keepSpan() {
  const r = spanResult();
  if (!r) return;
  const subject = subjectNow();
  await keepReading({
    tool: 'plot',
    label: t('plot.keep.mean', {
      q: t(`plot.q.${view.quantity}`),
      body: nameOf(subject),
    }),
    what: t('plot.keep.span', {
      n: r.n,
      from: `${show(r.lo)} d`,
      to: `${show(r.hi)} d`,
    }),
    printed: [{ printed: `${r.text.mean}${r.unit ? ` ${r.unit}` : ''}` }],
    uncertainty: parsePrinted(r.text.se)?.value ?? null,
  });
}

/** Fill the "relative to" menu: the shared primary first, then every body. */
function fillRelative() {
  const subject = subjectNow();
  const { relative } = view.els;
  const primary = subject ? primaryFor(subject) : null;
  relative.replaceChildren(
    make('option', {
      value: 'auto',
      text: primary
        ? t('plot.relative.auto', { name: nameOf(primary) })
        : t('plot.relative.noPrimary'),
    }),
    ...everyBody()
      .filter(b => b !== subject)
      .map(b => make('option', { value: String(b.id), text: nameOf(b) }))
  );
  relative.value = view.refId;
  if (relative.value !== view.refId) {
    view.refId = 'auto';
    relative.value = 'auto';
  }
}

/** Follow the selection: another body is another plot. Then repaint. */
function tick() {
  if (!isPlotOpen()) return;
  const subject = subjectNow();
  const id = subject?.id ?? null;
  if (id !== view.subjectId) {
    view.subjectId = id;
    view.refId = 'auto';
    view.buf.clear();
    view.version++;
    view.pickClock = null;
    fillRelative();
    draw(true);
    return;
  }
  // The world parked on a frame (the transport's scrub or Replay): the focus
  // follows the clock, without telling the scene.
  if (isScrubbing() && view.shown?.n && !view.linking) {
    const at = nearestClock(getSimulationTime());
    if (at >= 0 && at !== view.selection.focus) {
      view.quiet = true;
      view.selection.set([at]);
      view.selection.moveFocus(at);
      view.quiet = false;
      view.pickClock = view.shown.clocks[at];
      view.plot.update();
      view.table.update();
      view.els.live.textContent = describeRow(at);
    }
  }
  draw();
}

function wire() {
  const e = view.els;
  e.close.addEventListener('click', () => closePlot());
  e.quantity.addEventListener('change', () => {
    view.quantity = e.quantity.value;
    view.version++;
    draw(true);
  });
  e.relative.addEventListener('change', () => {
    view.refId = e.relative.value;
    view.buf.clear();
    view.version++;
    view.pickClock = null;
    draw(true);
  });
  e.update.addEventListener('click', () => draw(true));
  e.keep.addEventListener('click', keepPoint);
  e.spanKeep.addEventListener('click', keepSpan);
  e.from.addEventListener('input', spanResult);
  e.to.addEventListener('input', spanResult);
  e.replay.addEventListener('click', () => {
    // Replay plays the recorded frames forward from the chosen time to live;
    // Rewind is the transport's, and drops what is after it.
    if (view.pickClock !== null) linkTime(view.pickClock);
    if (!startReplay()) e.hold.textContent = t('plot.link.gone');
  });
  e.root.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !ev.defaultPrevented) {
      closePlot();
      document.getElementById('togglePlotTime')?.focus();
    }
  });
  e.root.addEventListener('focusout', () => setTimeout(() => draw(), 0));
}

function init() {
  const els = build();
  view = {
    els,
    buf: new SeriesBuffer(),
    quantity: 'separation',
    subjectId: null,
    refId: 'auto',
    generation: getWorldGeneration(),
    version: 0,
    shownVersion: -1,
    shown: null,
    selection: null,
    pickClock: null,
    quiet: false,
    linking: false,
    timer: 0,
  };
  const hooks = {
    announce: text => (els.live.textContent = text),
    describe: describeRow,
    number: v => formatNumber(v, { sig: 4, compact: true }),
    labels: { notStated: '' },
  };
  view.plot = createPlot(els.svg, hooks);
  interact(view.plot, els.svg, hooks, { brush: false, pick: true });
  view.table = createTable(els.table, {
    announce: hooks.announce,
    describe: describeRow,
    number: show,
    range: () => '',
    labels: {
      row: t('plot.row'),
      masked: '',
      missing: t('plot.missing'),
      notStated: '',
    },
  });
  wire();
  panel = els.root;
}

/**
 * Open the plot against time. The first press fetches this module.
 * @returns {boolean} True: it is open
 */
export function openPlot() {
  if (!panel) init();
  panel.hidden = false;
  panel.style.display = '';
  view.subjectId = subjectNow()?.id ?? null;
  view.generation = getWorldGeneration();
  view.buf.clear();
  view.version++;
  view.pickClock = null;
  fillRelative();
  run();
  draw(true);
  return true;
}

/** Listen to the steps and repaint a few times a second. */
function run() {
  view.off?.();
  view.off = onPhysicsStep(onStep);
  window.clearTimeout(view.timer);
  const again = () => {
    tick();
    // A data refresh, not an animation: quarter of a second, or once a second
    // where the reader asked for less motion.
    view.timer = window.setTimeout(
      again,
      prefersReducedMotion() ? 1000 : REFRESH_MS
    );
  };
  view.timer = window.setTimeout(again, REFRESH_MS);
}

// The panel's words are written when it is built, so a language change builds
// it again in the new one, keeping the run, the quantity and the choice.
onLocaleChange(() => {
  if (!panel) return;
  const old = view;
  const wasOpen = !panel.hidden;
  old.off?.();
  window.clearTimeout(old.timer);
  panel.remove();
  panel = null;
  init();
  Object.assign(view, {
    buf: old.buf,
    quantity: old.quantity,
    subjectId: old.subjectId,
    refId: old.refId,
    generation: old.generation,
    pickClock: old.pickClock,
  });
  view.els.quantity.value = view.quantity;
  panel.hidden = !wasOpen;
  if (wasOpen) {
    fillRelative();
    run();
    draw(true);
  }
});

/** Close it: the observer is released, so a closed plot costs one null test a step. */
export function closePlot() {
  if (!panel) return false;
  panel.hidden = true;
  view.off?.();
  view.off = null;
  window.clearTimeout(view.timer);
  return false;
}

/** Whether the panel's decimal convention is Spanish (tests). */
export const plotLocale = () => getLocale();

/** The pad the plot leaves, for a test that places a click. */
export const plotPad = PAD;
