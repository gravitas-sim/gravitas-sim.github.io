// =============================================================================
// Roche limits, a Hill sphere and a grid, drawn for a chosen pair
// -----------------------------------------------------------------------------
// Nothing here is a new formula. The Roche radii are rocheLimitRigid and
// rocheLimitFluid (js/tidalPhysics.js) of the two masses in kilograms and the
// satellite's physical radius; the Hill radius is hillRadius (js/orbital.js),
// the value the primary rule uses, of the current separation. The pair is the
// selected body and its primary (primaryOf). This file only asks whether each
// radius is somewhere the two-body picture holds, and draws.
//
// Domain, for each ring: twoBodyModel is asked about the ring's own radius, not
// the bodies' separation. A ring inside the softening length is not drawn and
// its row gives the point-mass value as text; under MOND there is no ring. A
// body with only a model radius has no Roche ring, and the row says why.
//
// Drawn through registerOverlay (a ring and its label) and registerUnderlay (the
// grid, under the bodies); absent while none of the three is requested.
// =============================================================================

import { state } from './appState.js';
import { registerOverlay, registerUnderlay } from './overlays.js';
import {
  world_to_screen,
  screen_to_world,
  planets,
  gas_giants,
  asteroids,
  comets,
  stars,
  neutron_stars,
  white_dwarfs,
  bh_list,
  galaxies,
} from './physics.js';
import { primaryCandidates, primaryOf, hillRadius } from './orbital.js';
import { rocheLimitRigid, rocheLimitFluid } from './tidalPhysics.js';
import { twoBodyModel } from './twoBodyModel.js';
import { twoBodySettings } from './twoBodySettings.js';
import { sizeFacts } from './sizeFacts.js';
import { niceLength } from './instruments.js';
import { simMassToKg, simLengthToM, formatDistance } from './units.js';
import { SIM_UNITS_PER_AU } from './constants.js';
import { t, registerMessages, getLocale } from './i18n/index.js';
import { formatNumber } from './format.js';
import { labelFont, pixelScale } from './bodyLabels.js';

const LISTS = {
  planets,
  gas_giants,
  asteroids,
  comets,
  stars,
  neutron_stars,
  white_dwarfs,
  bh_list,
  galaxies,
};

const RING = '#9ad1ff';
const GRID = 'rgba(160, 180, 210, 0.22)';
const GRID_INK = 'rgba(200, 214, 235, 0.8)';

/**
 * Where one ring stands: drawn, or why not.
 * @param {number} radius - The ring's radius, simulation units
 * @param {Object} body - The satellite
 * @param {Object} primary - Its primary
 * @param {Object} settings - twoBodySettings()
 * @returns {{status: string, radius: number, softening?: number}}
 */
function standing(radius, body, primary, settings) {
  const m = twoBodyModel(body, primary, settings, [radius]);
  if (!m) return { status: 'unavailable', radius };
  if (m.domain === 'mond') return { status: 'mond', radius };
  if (m.domain === 'softened')
    return { status: 'softened', radius, softening: m.softening };
  return { status: 'ring', radius };
}

/**
 * The rings of a pair, as numbers and states, with no canvas.
 *
 * @param {Object} body - The satellite (the selected body)
 * @param {Object} primary - Its primary, or null
 * @param {Object} settings - As twoBodyModel takes them (twoBodySettings())
 * @returns {{hill: Object, rigid: Object, fluid: Object}} Each is
 *   {status, radius, ...}; status is 'ring', 'softened', 'mond',
 *   'no-primary' or, for Roche, 'no-radius'. Radii are simulation units.
 */
export function pairRings(body, primary, settings) {
  if (!body || !primary) {
    const none = { status: 'no-primary', radius: null };
    return { hill: none, rigid: none, fluid: none };
  }
  const separation = Math.hypot(
    body.pos.x - primary.pos.x,
    body.pos.y - primary.pos.y
  );
  const hill = standing(
    hillRadius(separation, body.mass, primary.mass),
    body,
    primary,
    settings
  );
  // A physical radius is the inspector's real one (js/sizeFacts.js), where the
  // body has one; a model radius alone is not a size to take a tide from.
  const realAu = sizeFacts(body).realAu;
  if (!(realAu > 0)) {
    const none = { status: 'no-radius', radius: null };
    return { hill, rigid: none, fluid: none };
  }
  const radiusM = realAu * simLengthToM(SIM_UNITS_PER_AU);
  const toSim = metres => metres / simLengthToM(1);
  const args = [simMassToKg(primary.mass), simMassToKg(body.mass), radiusM];
  return {
    hill,
    rigid: standing(toSim(rocheLimitRigid(...args)), body, primary, settings),
    fluid: standing(toSim(rocheLimitFluid(...args)), body, primary, settings),
  };
}

// --- Words -------------------------------------------------------------------

let wordsFor = null;
async function ensureMessages() {
  const locale = getLocale();
  if (wordsFor === locale) return;
  const m =
    locale === 'es'
      ? await import('./i18n/es.overlayViews.js')
      : await import('./i18n/en.overlayViews.js');
  registerMessages(locale, m.ES_OVERLAYVIEWS || m.EN_OVERLAYVIEWS, true);
  wordsFor = locale;
}

/**
 * What a ring's row says: its value, or why there is no ring.
 * @param {string} which - 'hill', 'rigid' or 'fluid'
 * @param {{status: string, radius: number, softening?: number}} ring
 * @returns {string}
 */
export function ringText(which, ring) {
  const name = t(`overlay.ring.${which}`);
  const value = Number.isFinite(ring.radius) ? formatDistance(ring.radius) : '';
  switch (ring.status) {
    case 'ring':
      return t('overlay.ring.drawn', { name, value });
    case 'softened':
      return t('overlay.ring.softened', {
        name,
        value,
        length: formatDistance(ring.softening),
      });
    case 'mond':
      return t('overlay.ring.mond', { name });
    case 'no-primary':
      return t('overlay.ring.noPrimary', { name });
    case 'no-radius':
      return t('overlay.ring.noRadius', { name });
    default:
      return t('overlay.ring.unavailable', { name });
  }
}

// --- Drawing -----------------------------------------------------------------

const selectedBody = () => state.selectedObject?.object || null;

function primaryFor(body) {
  return primaryOf(body, primaryCandidates(LISTS, body));
}

/** The pair's rings as they stand now, for the canvas and the list. */
export function ringsNow() {
  const body = selectedBody();
  if (!body || body.alive === false) return null;
  const primary = primaryFor(body);
  return {
    body,
    primary,
    rings: pairRings(body, primary, twoBodySettings()),
  };
}

function circle(ctx, centre, radiusSim, dash, k) {
  const c = world_to_screen(centre);
  const edge = world_to_screen({ x: centre.x + radiusSim, y: centre.y });
  const r = Math.hypot(edge.x - c.x, edge.y - c.y);
  ctx.setLineDash(dash.map(d => d * k));
  ctx.beginPath();
  ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
  ctx.stroke();
  return { x: c.x, y: c.y - r, r };
}

function drawRings(ctx) {
  const cfg = state.overlayRings;
  const now = ringsNow();
  if (!now || !now.primary || !(cfg.roche || cfg.hill)) return;
  const { body, primary, rings } = now;
  const k = pixelScale() || 1;
  ctx.save();
  ctx.lineWidth = 1.5 * k;
  ctx.strokeStyle = RING;
  ctx.fillStyle = RING;
  ctx.font = labelFont(12, 'sans-serif', 'bold');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 4;
  const label = (top, which) =>
    ctx.fillText(t(`overlay.ring.label.${which}`), top.x, top.y - 4 * k);
  if (cfg.roche) {
    for (const which of ['rigid', 'fluid']) {
      if (rings[which].status !== 'ring') continue;
      label(
        circle(
          ctx,
          primary.pos,
          rings[which].radius,
          which === 'rigid' ? [6, 4] : [2, 4],
          k
        ),
        which
      );
    }
  }
  if (cfg.hill && rings.hill.status === 'ring')
    label(circle(ctx, body.pos, rings.hill.radius, [10, 5], k), 'hill');
  ctx.restore();
}

/**
 * The grid: lines at a round number of AU taken from the scale bar's ladder
 * (js/instruments.js niceLength), about 90 CSS pixels apart, labelled in AU.
 */
function drawGrid(ctx, width, height) {
  if (!state.overlayRings.grid) return;
  const k = pixelScale() || 1;
  const o = world_to_screen({ x: 0, y: 0 });
  const unit = world_to_screen({ x: SIM_UNITS_PER_AU, y: 0 });
  const pxPerAu = Math.hypot(unit.x - o.x, unit.y - o.y);
  if (!(pxPerAu > 0)) return;
  const stepAu = niceLength((90 * k) / pxPerAu);
  const stepSim = stepAu * SIM_UNITS_PER_AU;
  const a = screen_to_world({ x: 0, y: 0 });
  const b = screen_to_world({ x: width, y: height });
  const x0 = Math.ceil(Math.min(a.x, b.x) / stepSim);
  const x1 = Math.floor(Math.max(a.x, b.x) / stepSim);
  const y0 = Math.ceil(Math.min(a.y, b.y) / stepSim);
  const y1 = Math.floor(Math.max(a.y, b.y) / stepSim);
  // A view so zoomed out that lines would be a few pixels apart is not a grid.
  if (x1 - x0 > 200 || y1 - y0 > 200) return;
  ctx.save();
  ctx.lineWidth = k;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = GRID_INK;
  ctx.font = labelFont(11, 'sans-serif');
  ctx.textBaseline = 'top';
  ctx.beginPath();
  for (let i = x0; i <= x1; i++) {
    const s = world_to_screen({ x: i * stepSim, y: 0 }).x;
    ctx.moveTo(s, 0);
    ctx.lineTo(s, height);
  }
  for (let j = y0; j <= y1; j++) {
    const s = world_to_screen({ x: 0, y: j * stepSim }).y;
    ctx.moveTo(0, s);
    ctx.lineTo(width, s);
  }
  ctx.stroke();
  ctx.textAlign = 'left';
  for (let i = x0; i <= x1; i++)
    ctx.fillText(
      `${formatNumber(i * stepAu)} AU`,
      world_to_screen({ x: i * stepSim, y: 0 }).x + 3 * k,
      3 * k
    );
  ctx.restore();
}

let offOverlay = null;
let offUnderlay = null;

/**
 * Register what is asked for and unregister what is not, after a row changed.
 * Called by js/overlayRegistry.js; also loads this language's words.
 * @returns {Promise<void>}
 */
export async function syncRings() {
  const cfg = (state.overlayRings ||= {
    roche: false,
    hill: false,
    grid: false,
  });
  await ensureMessages().catch(() => {});
  if ((cfg.roche || cfg.hill) && !offOverlay)
    offOverlay = registerOverlay(drawRings);
  if (!(cfg.roche || cfg.hill) && offOverlay) {
    offOverlay();
    offOverlay = null;
  }
  if (cfg.grid && !offUnderlay) offUnderlay = registerUnderlay(drawGrid);
  if (!cfg.grid && offUnderlay) {
    offUnderlay();
    offUnderlay = null;
  }
}
