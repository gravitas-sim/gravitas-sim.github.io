// =============================================================================
// What each part of a black hole picture is
// -----------------------------------------------------------------------------
// The renderer states its own limits in its comments: a projection and not
// lensing, illustrative colors, a bounded qualitative Doppler weight. This
// module says the same things in the interface, once, in one list, so the
// overlay, the inspector, the canvas description and the pull request that
// introduced it cannot disagree.
//
// Every part of the picture is one of three things:
//
//   modeled        the simulation computes it (the mass, the Schwarzschild
//                  radius in the inspector's table, the shape of the flow)
//   scale          drawn to a scale the picture states, which may be a
//                  compression of the physical one
//   illustration   a drawing choice that stands for nothing measured
//
// Nothing relativistic is computed here or drawn as modeled. The list says
// what is not shown as well as what is.
//
// This module is loaded with the renderer, the first time a black hole is
// drawn, and not at start-up: its words are in js/i18n/en.bhConventions.js and
// es.bhConventions.js, registered below. It reads no state of its own; the
// callers hand in the tier, the drawn size and the choice of disc.
//
// The to-scale disc
// -----------------------------------------------------------------------------
// Today's disc is compressed: it runs from 1.05 to 4.4 drawn radii. A hole
// whose horizon is drawn 12 px across or more can instead show the disc at its
// physical proportions: the inner edge at the innermost stable circular orbit
// of a non-rotating hole (6 GM/c^2, which is 3 horizon radii) and the outer
// edge at the renderer's outer bound (60 GM/c^2, 30 horizon radii). It is a
// drawing of that orbit. It is not a calculation of the scene's matter, and no
// body in the scene is placed or moved by it. The choice is a drawing option
// held here and not a setting: nothing saved or shared carries it.
// =============================================================================

import { t, registerMessages } from '../i18n/index.js';
import { EN_BHCONVENTIONS } from '../i18n/en.bhConventions.js';
import { ES_BHCONVENTIONS } from '../i18n/es.bhConventions.js';
import { BH_RADIUS_BASE } from '../physics.js';
import { TINT_REACH_RADII } from '../utils.js';

registerMessages('en', EN_BHCONVENTIONS);
registerMessages('es', ES_BHCONVENTIONS);

/** How a part of the picture is held. */
export const STATUS = Object.freeze({
  SCALE: 'scale',
  MODELED: 'modeled',
  ILLUSTRATION: 'illustration',
});

/** Which disc is drawn. */
export const DISC_SCALE = Object.freeze({
  COMPRESSED: 'compressed',
  TO_SCALE: 'toScale',
});

/** Horizon radii are half the Schwarzschild-radius multiples: 2GM/c^2 is one. */
const GM_PER_HORIZON_RADIUS = 2;

/**
 * The disc's edges in gravitational radii: the innermost stable orbit and the
 * outer edge. Held here, not imported, so this module shares no code with the
 * drawing and the two load apart; a test pins them to geometry.js.
 */
const ISCO_GRAVITATIONAL_RADII = 6;
const DISK_OUTER_GRAVITATIONAL_RADII = 60;

/** The to-scale disc's edges in drawn horizon radii: 3 and 30. */
export const TO_SCALE_EDGES = Object.freeze({
  inner: ISCO_GRAVITATIONAL_RADII / GM_PER_HORIZON_RADIUS,
  outer: DISK_OUTER_GRAVITATIONAL_RADII / GM_PER_HORIZON_RADIUS,
});

/** The smallest drawn horizon, in pixels of radius, that may show the to-scale disc. */
export const MIN_TO_SCALE_HORIZON_PX = 12;

/**
 * The floor of the star displacement around a black hole, in screen pixels
 * (js/render.js distortionRegions). Held here so the words state the number the
 * drawing uses; tests/blackHoleConventions.test.js reads the source for it.
 */
export const DISPLACEMENT_FLOOR_PX = 24;

/** The bounds of the Doppler weight (js/blackHole/geometry.js dopplerWeight). */
const DOPPLER_BOUNDS = Object.freeze({ low: 0.35, high: 2.2 });

/**
 * The renderer (js/blackHole/render.js), handed over by the code that loads
 * both: importing it here would make it a chunk shared with this module and add
 * a start-up request for the stub in front of it.
 */
let render = null;
export function useRenderer(renderer) {
  render = renderer;
}

let requested = DISC_SCALE.COMPRESSED;

/** Choose the disc to draw where it is allowed; compressed unless told. */
export function setDiscScale(mode) {
  requested =
    mode === DISC_SCALE.TO_SCALE ? DISC_SCALE.TO_SCALE : DISC_SCALE.COMPRESSED;
}

/** The choice, whether or not a given hole can show it. */
export const getDiscScale = () => requested;

/**
 * The disc one hole is drawn with.
 *
 * @param {number} horizonPx - The drawn horizon's radius on screen, in pixels
 * @param {string} [choice] - A DISC_SCALE value; the held choice by default
 * @returns {{mode: string, edges: ?{inner: number, outer: number}, tooSmall: boolean}}
 *   `edges` is null for the compressed disc, which the renderer draws by default
 */
export function discFor(horizonPx, choice = requested) {
  if (choice !== DISC_SCALE.TO_SCALE)
    return { mode: DISC_SCALE.COMPRESSED, edges: null, tooSmall: false };
  if (!(horizonPx >= MIN_TO_SCALE_HORIZON_PX))
    return { mode: DISC_SCALE.COMPRESSED, edges: null, tooSmall: true };
  return { mode: DISC_SCALE.TO_SCALE, edges: TO_SCALE_EDGES, tooSmall: false };
}

/**
 * The rows, in the order they are read. `status` is how the part is held; the
 * disc row's status is a scale in both of its drawings.
 */
export const CONVENTIONS = Object.freeze([
  { key: 'horizon', status: STATUS.SCALE },
  { key: 'disk', status: STATUS.SCALE },
  { key: 'brightSide', status: STATUS.MODELED },
  { key: 'look', status: STATUS.ILLUSTRATION },
  { key: 'displacement', status: STATUS.ILLUSTRATION },
  { key: 'flow', status: STATUS.MODELED },
  { key: 'tint', status: STATUS.ILLUSTRATION },
]);

/** The key of the row that says what is not drawn. It has no status of its own. */
export const NOT_SHOWN = 'notShown';

/** A number to a few decimals, without trailing zeros. */
const fixed = (n, digits) =>
  String(Math.round(n * 10 ** digits) / 10 ** digits);

/** The parameters each row's words are filled from. */
function params(disc) {
  return {
    base: BH_RADIUS_BASE,
    inner: fixed(disc?.edges ? disc.edges.inner : render.DRAWN.innerEdge, 2),
    outer: fixed(disc?.edges ? disc.edges.outer : render.DRAWN.outerEdge, 1),
    ratio: fixed(render.DRAWN.drawnRatio, 1),
    isco: ISCO_GRAVITATIONAL_RADII / GM_PER_HORIZON_RADIUS,
    model: render.DRAWN.modelRatio,
    px: MIN_TO_SCALE_HORIZON_PX,
    low: DOPPLER_BOUNDS.low,
    high: DOPPLER_BOUNDS.high,
    floor: DISPLACEMENT_FLOOR_PX,
    reach: TINT_REACH_RADII,
  };
}

/** The words of one row, for the disc that is on screen. */
function rowText(key, disc) {
  if (key === 'disk') {
    const toScale = disc?.mode === DISC_SCALE.TO_SCALE;
    const form = disc?.tooSmall
      ? 'tooSmall'
      : toScale
        ? 'toScale'
        : 'compressed';
    // Only the to-scale disc has other numbers than the drawn ones.
    return t(`bhConv.row.disk.${form}`, params(toScale ? disc : null));
  }
  return t(`bhConv.row.${key}.text`, params(disc));
}

/**
 * The convention list, in words.
 *
 * @param {object} [disc] - From discFor, for the disc row; compressed if omitted
 * @returns {Array<{key: string, label: string, status: string, statusLabel: string, text: string}>}
 *   The rows, then the row that says what is not shown (its status is empty)
 */
export function conventionRows(disc = discFor(0, DISC_SCALE.COMPRESSED)) {
  const rows = CONVENTIONS.map(({ key, status }) => ({
    key,
    status,
    label: t(`bhConv.row.${key}.label`),
    statusLabel: t(`bhConv.status.${status}`),
    text: rowText(key, disc),
  }));
  rows.push({
    key: NOT_SHOWN,
    status: '',
    label: t(`bhConv.row.${NOT_SHOWN}.label`),
    statusLabel: '',
    text: t(`bhConv.row.${NOT_SHOWN}.text`),
  });
  return rows;
}

/**
 * The list as sentences, for the canvas description.
 *
 * @param {object} [disc] - From discFor
 * @returns {string[]} One sentence per row, each ending in a full stop
 */
export function conventionSentences(disc) {
  return conventionRows(disc).map(row =>
    row.status
      ? t('bhConv.summary.row', {
          label: row.label,
          status: row.statusLabel,
          text: row.text,
        })
      : `${row.label}: ${row.text}`
  );
}

/** The line the "Explain this view" overlay draws for what is not shown. */
export const notShownCaption = () => t('bhConv.caption.notShown');

/** The one sentence a scene with black holes gets when none is selected. */
export const shortSentence = () => `${t('bhConv.summary.short')}.`;

/**
 * The short tag the "Explain this view" labels carry on the canvas, by mark.
 *
 * @param {string} markKey - 'horizon', 'disk', 'approaching' or 'jet'
 * @param {object} [disc] - From discFor
 * @returns {string} e.g. "compressed scale"; empty for a mark with no row
 */
export function markTag(markKey, disc) {
  switch (markKey) {
    case 'horizon':
      return t('bhConv.tag.scaleCompressed');
    case 'disk':
      return t(
        disc?.mode === DISC_SCALE.TO_SCALE
          ? 'bhConv.tag.scaleTrue'
          : 'bhConv.tag.scaleCompressed'
      );
    case 'approaching':
      return t('bhConv.tag.modeled');
    case 'jet':
      return t('bhConv.tag.illustration');
    default:
      return '';
  }
}

/**
 * The sentence the scene's notes carry at the low quality tier.
 *
 * At the low tier the star displacement around compact objects and the wave
 * overlay are off, and the black hole disc is drawn plainly (no streaks, fewer
 * gradient stops). It used to happen without a word.
 *
 * @param {string} tier - The quality tier
 * @param {number} compact - Black holes, neutron stars and white dwarfs in the scene
 * @returns {string[]} The note, or none
 */
export const lowTierNotes = (tier, compact) =>
  tier === 'low' && compact > 0 ? [t('bhConv.lowTier')] : [];

// --- The "Explain this view" overlay ------------------------------------------

/** The overlay's type, in CSS pixels: the same size at every zoom and pixel ratio. */
const OVERLAY_FONT_PX = 12;
const OVERLAY_LINE_PX = 17;

/**
 * Draw the labels of the "Explain this view" overlay.
 *
 * The context is the world's, which is scaled by the zoom and flipped in y, so
 * text drawn into it directly is upside down and as large as the hole is. Each
 * line is drawn through its own transform instead: upright, in screen pixels,
 * with a dark halo so it reads over the disc. The labels stand in a column
 * beside the hole, each joined to the part it names, top to bottom in the
 * order of the parts, and the last line says what is not shown. The column is
 * on the right of the hole, or on its left where the right has less room and
 * would not hold the text.
 *
 * @param {CanvasRenderingContext2D} ctx - The world's context
 * @param {object} spec
 * @param {{x: number, y: number}} spec.at - The hole's centre, world units
 * @param {number} spec.unit - The drawn radius, world units
 * @param {number} spec.zoom - Canvas pixels per world unit
 * @param {number} [spec.scale] - Canvas pixels per CSS pixel; 1 if omitted
 * @param {{x: number, y: number}} spec.screen - The centre on the canvas, pixels
 * @param {number} spec.width - The canvas width, pixels
 * @param {number} spec.height - The canvas height, pixels
 * @param {object} spec.appearance - The hole's appearance as drawn
 * @param {object} [spec.disc] - From discFor
 */
export function drawOverlay(ctx, spec) {
  const { at, unit, zoom, screen, width, height, appearance, disc } = spec;
  const k = spec.scale > 0 ? spec.scale : 1;
  // One canvas pixel, and one CSS pixel, in world units.
  const cv = 1 / zoom;
  const px = k * cv;
  ctx.save();
  // The one boundary the picture is allowed to show, and only here: a dashed
  // line at the silhouette's edge (drawHorizonBoundary says why).
  render.drawHorizonBoundary(ctx, at, unit, cv);

  // A part of a to-scale disc can lie off the canvas; its mark is brought in
  // along the same ray, no nearer than the disc's inner edge. Top of the
  // screen first: the world's y runs up the screen.
  const reach = 0.4 * Math.min(width, height);
  const inner = (disc?.edges?.inner ?? render.DRAWN.innerEdge) * unit * zoom;
  const marks = render
    .annotations(appearance, unit, disc?.edges ?? undefined)
    .map(mark => {
      const d = Math.hypot(mark.x, mark.y) * zoom;
      const pull = d > reach && reach > inner ? reach / d : 1;
      return pull < 1 ? { ...mark, x: mark.x * pull, y: mark.y * pull } : mark;
    })
    .sort((a, b) => b.y - a.y);
  const lines = marks.map(mark => {
    const word = t(`inspector.bh.label.${mark.key}`);
    const tag = markTag(mark.key, disc);
    return { mark, text: tag ? `${word} \u00b7 ${tag}` : word };
  });
  const notShown = notShownCaption();

  ctx.font = `${OVERLAY_FONT_PX * k}px ui-monospace, monospace`;
  const widest = Math.max(
    ...lines.map(l => ctx.measureText(l.text).width),
    ctx.measureText(notShown).width
  );
  // The column goes to the right of the hole if the text fits there, else to
  // the left, else above it, centered as far as the canvas allows.
  const gap = 18 * k;
  const roomRight = width - (screen.x + unit * zoom);
  const roomLeft = screen.x - unit * zoom;
  const place =
    roomRight >= widest + gap
      ? 'right'
      : roomLeft >= widest + gap
        ? 'left'
        : 'above';
  const rows = lines.length + 1;
  const tall = (rows - 1) * OVERLAY_LINE_PX * px;
  let anchorX;
  let topY;
  if (place === 'above') {
    const edge = 8 * k;
    const left = Math.min(
      Math.max(screen.x - widest / 2, edge),
      Math.max(edge, width - widest - edge)
    );
    anchorX = at.x + (left - screen.x) * cv;
    topY = at.y + unit + 20 * px + tall;
  } else {
    anchorX = at.x + (place === 'right' ? 1 : -1) * (unit + 18 * px);
    topY = at.y + tall / 2;
  }
  const onRight = place !== 'left';

  const text = (str, x, y, fill) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(cv, -cv);
    ctx.font = `${OVERLAY_FONT_PX * k}px ui-monospace, monospace`;
    ctx.textAlign = onRight ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3 * k;
    ctx.strokeStyle = 'rgba(0,0,12,0.8)';
    ctx.strokeText(str, 0, 0);
    ctx.fillStyle = fill;
    ctx.fillText(str, 0, 0);
    ctx.restore();
  };

  ctx.strokeStyle = 'rgba(160,200,255,0.75)';
  ctx.lineWidth = px;
  lines.forEach(({ mark, text: str }, i) => {
    const x = at.x + mark.x;
    const y = at.y + mark.y;
    const ly = topY - i * OVERLAY_LINE_PX * px;
    ctx.beginPath();
    ctx.arc(x, y, 4 * px, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    const toward = anchorX >= x ? 1 : -1;
    ctx.moveTo(x + 4 * px * toward, y);
    ctx.lineTo(anchorX - (onRight ? 4 * px : 0), ly);
    ctx.stroke();
    text(str, anchorX, ly, 'rgba(210,230,255,0.95)');
  });
  text(
    notShown,
    anchorX,
    topY - lines.length * OVERLAY_LINE_PX * px,
    'rgba(255,214,150,0.95)'
  );
  ctx.restore();
}
