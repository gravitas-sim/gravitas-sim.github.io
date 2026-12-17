// =============================================================================
// Canvas helpers shared by the lesson instruments
// -----------------------------------------------------------------------------
// Nothing here knows any physics. It exists so a widget can ask for a crisp
// drawing surface and the current theme's colors without repeating the
// device-pixel-ratio arithmetic in every file.
// =============================================================================

/**
 * Read a CSS custom property, with a fallback.
 * @param {string} name - Custom property name
 * @param {string} fallback - Value to use when the token is missing
 * @returns {string} A CSS color
 */
export function token(name, fallback) {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return v || fallback;
}

/**
 * Set up a canvas for crisp drawing at a chosen CSS height.
 * @param {HTMLCanvasElement} canvas - The target
 * @param {number} height - CSS pixels
 * @returns {{ctx: CanvasRenderingContext2D, w: number, h: number}} Context and size
 */
export function surface(canvas, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 420;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, height);
  return { ctx, w, h: height };
}

/**
 * A drawing height that fits the window it is in.
 *
 * The instrument panels are docked into a fixed column between the lesson and
 * the transport bar, so on a short window the tallest of them runs out of room
 * and starts scrolling inside itself. Giving up some canvas is a better trade
 * than hiding the controls underneath it.
 *
 * @param {number} base - Height on a tall window
 * @param {number} min - Height on a short one
 * @returns {number} Height in CSS pixels
 */
export function responsiveHeight(base, min) {
  const w = window.innerWidth || 1400;
  const h = window.innerHeight || 900;
  // On a phone the instrument shares the screen with the lesson sheet rather
  // than sitting in a column beside it, so there is far less room than the
  // window height suggests: take the smallest useful picture straight away.
  if (w <= 900) return min;

  // A measurement screen stacks the instrument above its plot in the same
  // column, so the instrument has about three fifths of the height it normally
  // gets. Without allowing for that the picture pushes the widget's own slider
  // and presets below the fold, and a step that says "set the slider" opens
  // with no slider in view. The same viewport-height curve still applies, just
  // over a lower pair of bounds.
  const split =
    typeof document !== 'undefined' &&
    document.body?.classList.contains('investigation-split');
  const top = split ? Math.max(190, min - 60) : base;
  const floor = split ? Math.max(180, min - 70) : min;

  if (h >= 900) return top;
  if (h <= 700) return floor;
  return Math.round(floor + ((top - floor) * (h - 700)) / 200);
}

/** The monospaced face the readouts and axis labels use. */
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/**
 * How big a label on an instrument canvas is allowed to be.
 *
 * These panels had grown a habit of 8 and 9 pixel type: axis numbers, unit
 * strings, the names of stars, the strain on a detector arm. Nine pixels of
 * monospace is about 4.5 px of x-height, which is below the size at which
 * most readers can take a number off a screen at arm's length, and it is the
 * numbers that the whole panel exists to deliver. Anything a reader has to
 * read to answer the question in front of them is now `TICK` or larger.
 *
 * The scale is deliberately short. A canvas has no cascade and no rem, so
 * every size in it is a magic number somewhere; four of them, named, is the
 * difference between a decision and a habit.
 *
 *   MIN    the floor every family is held to, and nothing goes below it
 *   TICK   axis numbers, unit suffixes, anything in a dense row
 *   LABEL  axis titles, object names, values called out beside a mark
 *   NOTE   a sentence on the canvas - rare, and usually better in HTML
 *   TITLE  the one heading a canvas is allowed
 *
 * MIN is the floor e2e/canvasLegibility.spec.js holds every instrument panel
 * to, 11 like TICK since the plots went to reading size (it was 10); the
 * series chart (js/plot/chart.js) takes its tick and title sizes from here.
 *
 * Where a canvas cannot fit its labels at this size the answer is fewer
 * labels, not smaller ones.
 */
export const TYPE = { MIN: 11, TICK: 11, LABEL: 12, NOTE: 12, TITLE: 13 };

/**
 * A canvas font string at one of the sizes above.
 * @param {number} [size] - From TYPE
 * @param {string} [weight] - e.g. '600 '
 * @returns {string} A value for ctx.font
 */
export const typeAt = (size = TYPE.TICK, weight = '') =>
  `${weight}${Math.max(TYPE.TICK, size)}px ${MONO}`;

/**
 * The theme colors a widget normally needs.
 * @returns {Object} ink, muted, grid, accent, warn, good
 */
export const palette = () => ({
  ink: token('--text-primary', '#e9edf7'),
  muted: token('--text-muted', '#8a8f9e'),
  grid: token('--border-subtle', '#2a2f3d'),
  accent: token('--accent', '#38bdf8'),
  warn: '#f2a65a',
  good: '#8de08a',
});

/**
 * One number at the place its uncertainty sets (the uncertainty to two
 * significant figures), so a reading is never printed finer than its "±". The
 * display is corrected, not the stored reading. `fx` is `fixed` from
 * js/format.js, passed in so this module stays free of imports.
 * @param {Function} fx - `fixed(value, decimals)`
 * @param {number} value
 * @param {number} sigma - The uncertainty; without one the value gets two places
 * @returns {string}
 */
export const atErr = (fx, value, sigma) => {
  const p = sigma > 0 ? Math.floor(Math.log10(sigma)) - 1 : -2;
  return fx(Math.round(value / 10 ** p) * 10 ** p, Math.max(0, -p));
};

/** Whether a step withholds `id` (`withhold: [ids]`): a prediction step keeps the readings that answer it off the panel. */
export const holds = (spec, id) => Boolean(spec?.withhold?.includes(id));

/** The rows a step shows: those it does not withhold by id. */
export const unheld = (spec, rows) => rows.filter(r => !holds(spec, r.id));

/** "value ± error", both at the place the error sets. */
export const withErr = (fx, value, sigma) =>
  `${atErr(fx, value, sigma)} ± ${atErr(fx, sigma, sigma)}`;
