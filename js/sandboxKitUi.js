// =============================================================================
// The measure kit's buttons, made when the Tools section is first opened
// -----------------------------------------------------------------------------
// The buttons that keep a reading (shown with their tool) and the one that
// opens the plot against time. They are not in the page's markup, whose words
// and catalogue are the instructor bundle's to read, and they are not in the
// start-up code either: js/captureMeasure.js fetches this file the first time
// the rail's Tools section is opened, so a page that never opens it (a lesson
// route, say) does not carry the buttons or their words.
//
// Each tool's button says when the code that keeps a reading is in hand
// (`aria-disabled` until the notebook is loaded too), and a press before then
// keeps nothing and says so (js/sandboxKit.js).
// =============================================================================

import { onLocaleChange, t } from './i18n/index.js';
import { command } from './appState.js';
import { keepNow, kitReady, loadKit } from './sandboxKit.js';

const isToolActive = name => command('sandboxTools')().isToolActive(name);

/** The buttons that keep a reading, each shown with its tool. */
const KEEP_BUTTONS = [
  ['keepRuler', 'ruler', 'keep.btn.ruler', k => k.rulerSpec()],
  [
    'keepProtractor',
    'protractor',
    'keep.btn.protractor',
    k => k.protractorSpec(),
  ],
  ['keepStopwatch', 'stopwatch', 'keep.btn.stopwatch', k => k.stopwatchSpec()],
];

/** Show each keep button with its tool, and say whether a press would be kept. */
function sync() {
  for (const [id, name] of KEEP_BUTTONS) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.hidden = !isToolActive(name);
    el.setAttribute('aria-disabled', String(!kitReady()));
  }
}

/**
 * Make the buttons once. The plot's button sits with the tools it belongs to,
 * in the Measure row (two to a row, css/chrome.css), so it adds no row to a
 * rail that has none to spare.
 */
export function makeKit() {
  const anchor = document.getElementById('stopwatchControls');
  const measure = document.getElementById('toggleStopwatch')?.parentElement;
  if (!anchor || !measure || document.getElementById('keepTools')) return;
  const group = document.createElement('div');
  group.id = 'keepTools';
  group.className = 'measure-tools';
  group.setAttribute('role', 'group');
  const make = (id, key, hidden, into) => {
    const b = document.createElement('button');
    b.id = id;
    b.type = 'button';
    b.className = 'ui-button secondary measure-btn';
    b.dataset.keepKey = key;
    b.hidden = hidden;
    into.append(b);
    return b;
  };
  const label = () => {
    group.setAttribute('aria-label', t('keep.group'));
    for (const b of document.querySelectorAll('[data-keep-key]'))
      b.textContent = t(b.dataset.keepKey);
  };
  for (const [id, , key, spec] of KEEP_BUTTONS)
    make(id, key, true, group).onclick = () => keepNow(spec);
  const plot = make('togglePlotTime', 'keep.btn.plot', false, measure);
  plot.setAttribute('aria-pressed', 'false');
  plot.onclick = async () => {
    const m = await import('./sandboxSeriesPanel.js');
    const open = m.isPlotOpen() ? m.closePlot() : m.openPlot();
    plot.setAttribute('aria-pressed', String(open));
  };
  anchor.after(group);
  label();
  onLocaleChange(label);

  // A tool switched on fetches the reading code and the notebook; the buttons
  // follow the tools. These listeners run after the rail's own (set first).
  for (const [, name, , ,] of KEEP_BUTTONS) {
    const toggle = document.getElementById(
      `toggle${name[0].toUpperCase()}${name.slice(1)}`
    );
    toggle?.addEventListener('click', () => {
      if (isToolActive(name)) loadKit(true).then(sync, sync);
      sync();
    });
  }
  // A tool already on, or the code already in, when the buttons are made.
  if (KEEP_BUTTONS.some(([, name]) => isToolActive(name)))
    loadKit(true).then(sync, sync);
  sync();
}
