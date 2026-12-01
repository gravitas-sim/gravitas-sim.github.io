// =============================================================================
// "Orbit this body": a placed body's state from an orbit about a primary
// -----------------------------------------------------------------------------
// One function says what an orbit about a primary means under the scene's own
// gravity, and three callers use it: the Orbit helper (js/orbitHelperPanel.js),
// the Shift snap on release and the sticky snap in the drag preview. They used
// to use the primary's mass alone (G M, ignoring the primary's velocity and the
// new body's mass), which is a circle only about a primary that stands still
// and a body of no mass.
//
// The class of the pair comes from the pair relation (js/twoBodyModel.js, the
// engine's own source rule):
//   mutual  - each pulls the other: mu = G (M + m), the state is about the
//             primary plus the primary's velocity;
//   one-way - only the primary pulls: mu = G M, plus its velocity;
//   none    - the primary does not pull on that type: no proposal, and the
//             reason names the Mutual Gravity setting without changing it.
// The domain is asked for the proposed periapsis: inside the softening length
// the pull grows with distance, and under MOND the field is modified, so the
// inverse-square orbit is not what the engine would do and no proposal is made.
// Under a halo the proposal is made, as a two-body orbit, labelled approximate
// where the halo's pull at the orbit is 1 percent or more of the primary's.
// Where another source's pull at the orbit point is more than 1 percent of the
// primary's the proposal says other bodies will perturb it.
//
// Pure: the caller hands in the primary, the other sources and the settings
// (js/twoBodySettings.js). No DOM, no i18n: reasons are codes with variables.
// =============================================================================

import { twoBodyModel } from './twoBodyModel.js';
import { orbitalElements } from './orbital.js';
import { gravityRoles } from './engine/sources.js';
import { TYPE_KIND } from './place/massChoice.js';

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

/** The pull, as a fraction of the primary's, at which a label is shown. */
export const PERTURB_FRACTION = 0.01;

/**
 * The source that pulls hardest on a body that would sit at `pos`, by the
 * engine's relation (the primary a snap orbits).
 * @param {{x: number, y: number}} pos - Where the body would be
 * @param {string} kind - The engine kind of the body being placed
 * @param {Array} bodies - Candidate sources ({kind, pos, mass, alive?})
 * @param {object} settings - twoBodySettings()
 * @returns {?object} The body, or null when nothing pulls
 */
export function dominantSource(pos, kind, bodies, settings) {
  const { pulls } = gravityRoles(settings);
  let best = null;
  let bestPull = 0;
  for (const b of bodies) {
    if (!b || b.alive === false || !b.pos || !(b.mass > 0)) continue;
    if (!pulls(b.kind, kind)) continue;
    const d2 = Math.max(1e-12, (b.pos.x - pos.x) ** 2 + (b.pos.y - pos.y) ** 2);
    const pull = b.mass / d2;
    if (pull > bestPull) {
      bestPull = pull;
      best = b;
    }
  }
  return best;
}

/**
 * The state of a body on an orbit about a primary, with what the orbit means.
 *
 * @param {object} input
 * @param {object} input.primary - {kind, pos, vel, mass, name?}
 * @param {string} input.type - One of the eight placeable types
 * @param {number} input.mass - The new body's mass, simulation units
 * @param {object} input.settings - twoBodySettings()
 * @param {Array} [input.others] - Other bodies that may perturb (sources)
 * @param {number} [input.a] - Semi-major axis (circular: the radius)
 * @param {number} [input.e] - Eccentricity, [0, 1); default 0
 * @param {number} [input.bearing] - Direction of the placement from the
 *   primary, radians; or give `at`
 * @param {{x: number, y: number}} [input.at] - Where, instead of a bearing
 *   (the radius is then |at - primary|, the orbit circular)
 * @param {boolean} [input.ccw] - Counter-clockwise (default true)
 * @param {string} [input.point] - 'periapsis' or 'apoapsis': where on the
 *   orbit the body is placed
 * @returns {{offered: boolean, reason: ?string, reasonVars: object,
 *   pairClass: ?string, mu: ?number, pos: ?object, vel: ?object,
 *   relVel: ?object, labels: Array<{code: string, by?: string}>,
 *   elements: ?object, a: number, e: number, periapsis: number,
 *   apoapsis: number, primaryName: string}} Reasons: 'input', 'none',
 *   'softened', 'mond'
 */
export function proposeOrbit(input) {
  const { primary, type, mass, settings } = input;
  const primaryName = primary?.name || '';
  const fail = (reason, extra = {}) => ({
    offered: false,
    reason,
    reasonVars: { primary: primaryName, type, ...extra },
    pairClass: extra.pairClass ?? null,
    mu: null,
    pos: null,
    vel: null,
    relVel: null,
    labels: [],
    elements: null,
    a: input.a,
    e: input.e ?? 0,
    periapsis: NaN,
    apoapsis: NaN,
    primaryName,
  });
  const kind = TYPE_KIND[type];
  const e = input.e ?? 0;
  let { a } = input;
  if (!primary?.pos || !kind || !settings || !(mass >= 0)) return fail('input');

  let bearing = input.bearing ?? 0;
  if (input.at) {
    const dx = input.at.x - primary.pos.x;
    const dy = input.at.y - primary.pos.y;
    a = Math.hypot(dx, dy);
    bearing = Math.atan2(dy, dx);
  }
  if (!(a > 0) || !(e >= 0 && e < 1) || !Number.isFinite(bearing))
    return fail('input');

  const rp = a * (1 - e);
  const ra = a * (1 + e);
  const atApo = input.point === 'apoapsis' && e > 0;
  const r = atApo ? ra : rp;
  const pos = {
    x: primary.pos.x + r * Math.cos(bearing),
    y: primary.pos.y + r * Math.sin(bearing),
  };

  const body = { kind, pos, mass, vel: { x: 0, y: 0 } };
  const model = twoBodyModel(body, primary, settings, [rp]);
  if (!model) return fail('input');
  if (model.pairClass === 'none') return fail('none', { pairClass: 'none' });
  if (model.domain === 'mond')
    return fail('mond', { pairClass: model.pairClass });
  if (model.domain === 'softened')
    return fail('softened', {
      pairClass: model.pairClass,
      periapsis: rp,
      softening: model.softening,
    });

  // Vis-viva with the pair's own mu; the velocity is tangential at an apsis.
  const speed = Math.sqrt(model.mu * (2 / r - 1 / a));
  const sign = input.ccw === false ? -1 : 1;
  const relVel = {
    x: -Math.sin(bearing) * speed * sign,
    y: Math.cos(bearing) * speed * sign,
  };
  const pvx = primary.vel?.x ?? 0;
  const pvy = primary.vel?.y ?? 0;
  const vel = { x: pvx + relVel.x, y: pvy + relVel.y };

  const labels = [];
  if (model.approximate) labels.push({ code: 'halo' });
  const { pulls } = gravityRoles(settings);
  const G = settings.gravitational_constant;
  const own = (G * primary.mass) / (r * r);
  let worst = null;
  let worstRatio = 0;
  for (const s of input.others || []) {
    if (!s || s === primary || s.alive === false || !s.pos) continue;
    if (s.id !== undefined && s.id === primary.id) continue;
    if (!pulls(s.kind, kind) || !(s.mass > 0)) continue;
    const d = Math.hypot(s.pos.x - pos.x, s.pos.y - pos.y);
    if (!(d > 0)) continue;
    const ratio = (G * s.mass) / (d * d) / own;
    if (ratio > worstRatio) {
      worstRatio = ratio;
      worst = s;
    }
  }
  if (worstRatio > PERTURB_FRACTION)
    labels.push({ code: 'perturbed', by: worst.name || '' });

  // Read back with the same mu the proposal used (orbitalElements takes G, so
  // the pair's mu goes in as an effective G over the pair's total mass).
  const total = primary.mass + mass;
  const elements = orbitalElements(
    { pos, vel, mass },
    { pos: primary.pos, vel: { x: pvx, y: pvy }, mass: primary.mass },
    model.mu / total
  );
  return {
    offered: true,
    reason: null,
    reasonVars: { primary: primaryName, type },
    pairClass: model.pairClass,
    mu: model.mu,
    pos,
    vel,
    relVel,
    labels,
    elements,
    a,
    e,
    periapsis: rp,
    apoapsis: ra,
    primaryName,
    haloRatio: model.haloRatio,
    primaryVel: { x: pvx, y: pvy },
    primaryId: primary.id,
  };
}

/**
 * The snap to a circular orbit, for the Shift key on release and the sticky
 * snap in the drag preview: one function, the helper's class rule. The body
 * orbited is the source that pulls hardest at the start point, and it is named.
 *
 * @param {object} input
 * @param {{x: number, y: number}} input.at - The start point
 * @param {{x: number, y: number}} [input.toward] - The drag's launch velocity;
 *   picks clockwise or counter-clockwise (the nearer)
 * @param {string} input.type - The armed type
 * @param {number} input.mass - Its mass, simulation units
 * @param {Array} input.bodies - Sources in the scene
 * @param {object} input.settings - twoBodySettings()
 * @returns {?object} proposeOrbit's result for the dominant source, or null
 *   when nothing pulls at that point
 */
export function circularSnap({ at, toward, type, mass, bodies, settings }) {
  const kind = TYPE_KIND[type];
  const primary = dominantSource(at, kind, bodies, settings);
  if (!primary) return null;
  let ccw = true;
  if (toward) {
    const rx = at.x - primary.pos.x;
    const ry = at.y - primary.pos.y;
    // Sense of the drag in the primary's frame: rx*vy - ry*vx > 0 is
    // counter-clockwise about it.
    const rel = {
      x: toward.x - (primary.vel?.x ?? 0),
      y: toward.y - (primary.vel?.y ?? 0),
    };
    ccw = rx * rel.y - ry * rel.x >= 0;
  }
  return proposeOrbit({
    primary,
    type,
    mass,
    settings,
    others: bodies,
    at,
    e: 0,
    ccw,
  });
}
