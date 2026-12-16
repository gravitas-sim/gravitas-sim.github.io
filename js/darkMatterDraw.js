// =============================================================================
// Drawing helpers shared by the dark matter panels
// -----------------------------------------------------------------------------
// The palette, the canvas helpers (sky, frame, curve, key, bar labels) and the
// mass labels that js/darkMatterWidgets.js draws its panels with. Split out of
// that file so the panels and the words they carry stay under its size ceiling.
// =============================================================================

import { MONO } from './widgetCanvas.js';
import { decimal, fixed, grouped, scientific, withUnit } from './format.js';

// The same fixed dark palette the black hole and tidal panels use, and for the
// same reason: these are pictures of space and plots over it, and theme-colored
// ink on them was unreadable in the two light themes.
export const SKY = '#080b14';
export const INK = '#e9edf7';
export const MUTED = '#9aa3b5';
export const GRID = '#232a3a';

// One color per component, used identically in every panel in this file. A
// student who learns that purple is the halo in one instrument should not have
// to relearn it in the next.
export const C_BULGE = '#ffd37a';
export const C_DISC = '#8fd4ff';
export const C_HALO = '#c08cff';
export const C_TOTAL = '#8de08a';
export const C_VISIBLE = '#ffb057';
export const C_DATA = '#f2748c';
export const WARN = '#ff8f6b';

/** Ground the panel in a dark sky, whatever theme the page is wearing. */
export function sky(ctx, w, h) {
  ctx.fillStyle = SKY;
  ctx.fillRect(0, 0, w, h);
}

/** Text with a dark outline, so it stays readable over anything. */
export function halo(ctx, text, x, y) {
  const fill = ctx.fillStyle;
  ctx.strokeStyle = 'rgba(8,11,20,0.92)';
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

/**
 * A plot box with axes, ticks and labels, and the mapping into it.
 *
 * Returns the two coordinate transforms rather than drawing anything with them,
 * so a caller can plot points, lines and shaded bands into the same frame
 * without any of them repeating the arithmetic.
 *
 * @param {CanvasRenderingContext2D} ctx - Target
 * @param {Object} box - {x, y, w, h} in CSS pixels
 * @param {Object} range - {xMax, yMax, xLabel, yLabel}
 * @returns {{X: Function, Y: Function}} Data-to-pixel transforms
 */
export function frame(ctx, box, range) {
  const { x, y, w, h } = box;
  const {
    xMax,
    yMax,
    xLabel = '',
    yLabel = '',
    xTicks = 6,
    yTicks = 4,
  } = range;
  const X = v => x + (Math.max(0, Math.min(xMax, v)) / xMax) * w;
  const Y = v => y + h - (Math.max(0, Math.min(yMax, v)) / yMax) * h;

  ctx.font = `11px ${MONO}`;
  ctx.lineWidth = 1;

  // Gridlines first, so everything else draws over them.
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let i = 0; i <= xTicks; i++) {
    const v = (xMax * i) / xTicks;
    const px = X(v);
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + h);
    ctx.stroke();
    if (i) ctx.fillText(String(Math.round(v)), px, y + h + 4);
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= yTicks; i++) {
    const v = (yMax * i) / yTicks;
    const py = Y(v);
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
    if (i) ctx.fillText(String(Math.round(v)), x - 5, py);
  }

  // Axis lines, brighter than the grid.
  ctx.strokeStyle = MUTED;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();

  ctx.fillStyle = MUTED;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  if (xLabel) ctx.fillText(xLabel, x + w / 2, y + h + 17);
  if (yLabel) {
    ctx.save();
    ctx.translate(x - 32, y + h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = 'bottom';
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();
  }
  return { X, Y };
}

/**
 * Draw a curve from a function of radius.
 * @param {CanvasRenderingContext2D} ctx - Target
 * @param {Object} t - Transforms from frame()
 * @param {number} rMax - Outer radius
 * @param {Function} fn - r -> value
 * @param {string} color - Stroke
 * @param {Object} [opts] - {width, dash, rMin}
 */
export function curve(ctx, t, rMax, fn, color, opts = {}) {
  ctx.strokeStyle = color;
  ctx.lineWidth = opts.width ?? 2;
  ctx.setLineDash(opts.dash || []);
  ctx.beginPath();
  const n = 140;
  // Where to start drawing. A point-mass component diverges at the origin, so a
  // curve drawn from r = 0 puts a spike against the left axis that looks like a
  // rendering fault and is really the model being asked about a radius it does
  // not describe: a galaxy's bulge is not a point, and no rotation curve is
  // measured inside it. Panels whose innermost data sits at 1 kpc start at 0.5.
  const rMin = opts.rMin ?? (rMax * 0.02) / n;
  let started = false;
  for (let i = 0; i <= n; i++) {
    const r = rMin + ((rMax - rMin) * i) / n;
    const v = fn(r);
    if (!Number.isFinite(v)) continue;
    const px = t.X(r);
    const py = t.Y(v);
    if (!started) {
      ctx.moveTo(px, py);
      started = true;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

/**
 * A bar's value, written inside it when it fits and beside it when it does not.
 *
 * The whole point of the cluster panel is that one bar is eleven times longer
 * than the other, so the short one is always too narrow to hold its own label.
 * Written inside regardless, it spilled over the end in dark ink on a dark
 * background and became unreadable at exactly the moment it mattered most.
 *
 * @param {CanvasRenderingContext2D} ctx - Target
 * @param {string} text - The label
 * @param {number} x - Bar left edge
 * @param {number} y - Bar top edge
 * @param {number} barW - Bar width
 * @param {number} barH - Bar height
 * @param {string} inside - Ink to use when the label fits inside
 */
export function barLabel(ctx, text, x, y, barW, barH, inside = '#0b0f18') {
  ctx.font = `bold 11px ${MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const needed = ctx.measureText(text).width + 12;
  if (needed <= barW) {
    ctx.fillStyle = inside;
    ctx.fillText(text, x + 6, y + barH / 2);
  } else {
    ctx.fillStyle = INK;
    halo(ctx, text, x + barW + 6, y + barH / 2);
  }
}

/** A small color key entry. */
export function key(ctx, x, y, color, label, dashed = false) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.setLineDash(dashed ? [4, 3] : []);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 16, y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = MUTED;
  ctx.font = `11px ${MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 21, y);
  return ctx.measureText(label).width + 42;
}

/**
 * A mass, written the way it would be said out loud where that is possible and
 * in scientific notation where it is not.
 *
 * Cluster masses run to 10^15 solar masses and galaxy masses to 10^10, so this
 * has to span five decades without ever printing something like "1.63e+3 ×
 * 10¹²", which is what a single fixed unit produces at the top of the range.
 * The typesetting comes from js/format.js rather than from a local template, so
 * the superscripts and the non-breaking spaces match every other readout in the
 * application.
 *
 * @param {number} solar - Mass in solar masses
 * @returns {string} A formatted mass
 */
export function massLabel(solar) {
  if (!Number.isFinite(solar) || solar <= 0) return '—';
  if (solar >= 1e12) return withUnit(scientific(solar, 3, true), 'M☉');
  // Plain decimals inside the range where the word carries the magnitude:
  // "543 billion" reads, and "5.43 × 10² billion" does not.
  if (solar >= 1e9) return withUnit(decimal(solar / 1e9, 3), 'billion M☉');
  if (solar >= 1e6) return withUnit(decimal(solar / 1e6, 3), 'million M☉');
  return withUnit(grouped(Math.round(solar)), 'M☉');
}

/**
 * A mass in units of 10^10 solar masses, the unit galaxy discs are quoted in.
 *
 * Fixed rather than adaptive on purpose: every mass in the fitting instrument is
 * of this order, and a student comparing a disc with a halo should be reading two
 * numbers in the same unit rather than converting between them.
 *
 * @param {number} solar - Mass in solar masses
 * @returns {string} e.g. "3.35 × 10¹⁰ M☉"
 */
export const e10 = solar =>
  Number.isFinite(solar)
    ? withUnit(`${fixed(solar / 1e10, 2)}\u00a0×\u00a010¹⁰`, 'M☉')
    : '—';
