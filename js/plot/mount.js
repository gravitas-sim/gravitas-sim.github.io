// =============================================================================
// js/plot/: the series chart with the application's words
// -----------------------------------------------------------------------------
// What js/observationChart.js fetches the first time a live chart is built: the
// chart (./chart.js) and the catalogs of what a screen reader hears from it
// (../i18n/en.chart.js, ../i18n/es.chart.js), registered here, in one chunk
// and so one request, and in neither start-up catalog (js/i18n/en.js is read by
// the instructor materials, and a string added there makes their bundle stale).
// =============================================================================

import { registerMessages } from '../i18n/index.js';
import { EN_CHART } from '../i18n/en.chart.js';
import { ES_CHART } from '../i18n/es.chart.js';

registerMessages('en', EN_CHART);
registerMessages('es', ES_CHART);

import { fixed } from '../format.js';
import { createChart } from './chart.js';

export { createChart };

const hosts = new WeakMap();

/** An axis number: `big` decimals from 100, `mid` from 1, `small` below (read from the size, or from the signed value when `abs` is false). */
export const sized =
  (big, mid, small, abs = true) =>
  v => {
    const m = abs ? Math.abs(v) : v;
    return fixed(v, m >= 100 ? big : m >= 1 ? mid : small);
  };

/**
 * The chart an instrument draws on, mounted beside its tool canvas (which it
 * hides) and made once per canvas: one place for what twenty instrument files
 * each wrote. Its legend toggles are controls, so they are 24 px tall (WCAG 2.2
 * target size), and it offers a table of every series it draws (`table`).
 * @param {HTMLCanvasElement} canvas - The tool canvas the panel hands the widget
 * @param {string} label - The legend's name
 * @param {number} height - CSS pixels
 * @param {Function} number - Writes a tick or a readout number
 * @param {Function} [made] - Called once with the host and the canvas
 * @returns {{el: HTMLElement, chart: object}}
 */
export function chartHost(canvas, label, height, number, made) {
  let h = hosts.get(canvas);
  if (!h) {
    h = { el: document.createElement('div') };
    canvas.after(h.el);
    canvas.style.display = 'none';
    h.chart = createChart(h.el, {
      height,
      legendMinHeight: 24,
      number,
      labels: { legend: label },
      theme: true,
      table: true,
    });
    made?.(h, canvas);
    hosts.set(canvas, h);
  }
  return h;
}
