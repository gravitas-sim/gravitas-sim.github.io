// =============================================================================
// The instrument panel's access layer
// -----------------------------------------------------------------------------
// What js/investigations.js used to write inline for the instrument a lesson
// step opens, in one place so that no instrument writes its own:
//
//   wireToolPointer   pointing at the canvas of an instrument that declares
//                     `pick`: one press moves the controls it names, and the
//                     arrow keys step the same two controls (Shift is ten
//                     steps), so the canvas is reached by Tab and the sliders
//                     remain as the plain way
//   labelToolCanvas   the canvas's accessible name: the instrument, and how
//                     many readout rows say what it shows
//   syncToolTable     a disclosure under the readout with a table of what the
//                     canvas draws, for an instrument that declares `table`
//                     (a chart an instrument draws offers its own, through
//                     js/plot/access.js)
//
// The table lists what is drawn and nothing about what it means, at the three
// figures a readout uses; it does not know whether the step holds a prediction
// or asks for a reading, because it can say no more than the picture does.
// =============================================================================

import { t } from '../i18n/index.js';

/**
 * Let a widget be driven by pointing at its canvas, if it declares `pick`: the
 * hook gets a position in CSS pixels, writes into the values and goes through
 * paintTool like a slider. It names the two controls the arrow keys step, and
 * the canvas becomes focusable.
 * @param {Object} els - The panel's elements
 * @param {Object} widget - The widget being shown
 * @param {Object} spec - The step's tool spec
 * @param {Object} values - The control values, written in place
 * @param {Function} applied - The runner's own "a control moved" path
 */
export function wireToolPointer(els, widget, spec, values, applied) {
  const canvas = els.toolCanvas;
  if (!canvas || typeof widget.pick !== 'function') {
    canvas?.removeAttribute('tabindex');
    canvas?.removeAttribute('role');
    canvas?.removeAttribute('aria-label');
    return null;
  }
  const pointer = new window.AbortController();
  const { signal } = pointer;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', t('inv.tool.pickable'));

  const at = event => {
    const box = canvas.getBoundingClientRect();
    return {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      width: box.width,
      height: box.height,
    };
  };
  const send = event => {
    if (widget.pick(values, at(event), spec)) {
      els.toolPresetNote.textContent = '';
      applied();
    }
  };

  let dragging = false;
  canvas.addEventListener(
    'pointerdown',
    event => {
      dragging = true;
      canvas.setPointerCapture?.(event.pointerId);
      canvas.focus({ preventScroll: true });
      send(event);
      event.preventDefault();
    },
    { signal }
  );
  canvas.addEventListener(
    'pointermove',
    event => {
      if (dragging) send(event);
    },
    { signal }
  );
  for (const end of ['pointerup', 'pointercancel']) {
    canvas.addEventListener(end, () => (dragging = false), { signal });
  }

  // An axis can run backwards on the canvas - the H-R diagram's temperature
  // increases to the LEFT - and the arrow keys have to follow the picture
  // rather than the slider, or pressing left makes the star cooler on a
  // diagram whose left-hand side is the hot one.
  const axes = widget.pickAxes || {};
  const xWay = axes.flipX ? -1 : 1;
  const yWay = axes.flipY ? -1 : 1;
  const STEPS = {
    ArrowLeft: [axes.x, -xWay],
    ArrowRight: [axes.x, xWay],
    ArrowDown: [axes.y, -yWay],
    ArrowUp: [axes.y, yWay],
  };
  canvas.addEventListener(
    'keydown',
    event => {
      const move = STEPS[event.key];
      if (!move || !move[0]) return;
      const control = widget.controls.find(c => c.id === move[0]);
      if (!control) return;
      // Shift is the coarse move, the way it is on a slider.
      const by = control.step * move[1] * (event.shiftKey ? 10 : 1);
      const next = Math.min(
        control.max,
        Math.max(control.min, Number(values[control.id]) + by)
      );
      if (next === values[control.id]) return;
      values[control.id] = next;
      els.toolPresetNote.textContent = '';
      applied();
      event.preventDefault();
    },
    { signal }
  );
  return pointer;
}

/**
 * Name the canvas after the instrument, and say where the numbers on it are.
 * @param {HTMLCanvasElement} canvas
 * @param {Object} widget - The widget being shown
 * @param {Array} rows - Its readout rows now
 */
export function labelToolCanvas(canvas, widget, rows) {
  const title = String(widget.title || '').replace(/<[^>]*>/g, '');
  const named = rows.length
    ? t('inv.tool.canvasLabel', { title, n: rows.length })
    : title;
  // A canvas that can be pointed at says so, in the name a screen reader reads.
  canvas.setAttribute(
    'aria-label',
    typeof widget.pick === 'function'
      ? `${named} ${t('inv.tool.pickable')}`
      : named
  );
}

const WORDS = {
  en: 'Table of what the picture draws',
  es: 'Tabla de lo que dibuja la imagen',
};

let box = null;
let view = null;
let lastDrawn = 0;
let signature = '';
let latest = null;

/** Take the table away (the instrument changed, or the step has none). */
export function clearToolTable() {
  view?.destroy();
  view = null;
  signature = '';
  box?.remove();
  box = null;
}

/**
 * Keep the table under the readout in step with the instrument.
 * @param {Object} els - The panel's elements
 * @param {Object} widget - The widget being shown
 * @param {Object} values - Its control values
 * @param {?Object} ctx - The live context, for a widget that asks for it
 * @param {Object} spec - The step's tool spec
 */
export function syncToolTable(els, widget, values, ctx, spec) {
  if (typeof widget.table !== 'function') return clearToolTable();
  latest = [els, widget, values, ctx, spec];
  const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  if (!box) {
    box = document.createElement('details');
    box.className = 'inv-tool-table';
    const summary = document.createElement('summary');
    box.append(summary);
    box.addEventListener('toggle', () => {
      signature = '';
      if (box?.open) syncToolTable(...latest);
    });
    els.toolReadout.after(box);
  }
  box.firstChild.textContent = WORDS[lang];
  // An animated instrument repaints every frame: the table follows a few times
  // a second, and not at all while it is closed.
  const now = Date.now();
  if (!box.open || (widget.animated && now - lastDrawn < 400)) return;
  const tables = widget.table(values, ctx, spec);
  const sig = `${lang}|${JSON.stringify(tables)}`;
  if (sig === signature) return;
  signature = sig;
  lastDrawn = now;
  const draw = v => v.drawTables(tables, lang);
  if (view) draw(view);
  else
    import('../plot/seriesTable.js')
      .then(m => draw((view = m.mountSeriesTable(box))))
      .catch(() => {});
}
