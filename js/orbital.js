// =============================================================================
// Two-body orbital elements, and Kepler's equation
// -----------------------------------------------------------------------------
// What an investigation asks a student to measure comes from here. The
// inspector's orbit rows, the orbit overlay and the planner find a primary
// here (primaryCandidates, primaryOf) and solve the real two-body problem.
// Pure: no DOM, no imports.
//
// Kepler's equation has one solver, solveKepler below (Prompt 142): M any real,
// e in [0, 1), E on M's own turn. Its contract and its fixture grid are in
// tests/keplerSolver.test.js. Three modules keep their own: js/lab3d/elements.js (an
// instructor-bundle source, held bit-identical), js/kernels/sky/planets.js (the
// Sky Lab's weight gate) and js/resonance/systems.js (a bit-for-bit world golden).
// =============================================================================

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

/**
 * Kepler's equation E - e sin E = M, for 0 <= e < 1. Newton's method from
 * Danby's starting value, kept inside the bracket [M - e, M + e] that always
 * holds the root, with a bisection whenever a step would leave it: started
 * at pi, plain Newton wanders at high eccentricity (e = 0.95, M = -1.74
 * never converged).
 * @param {number} M - Mean anomaly, radians, any turn
 * @param {number} e - Eccentricity, [0, 1)
 * @returns {number} The eccentric anomaly on M's own turn, radians
 */
export function solveKepler(M, e) {
  const wrapped = M - 2 * Math.PI * Math.round(M / (2 * Math.PI));
  let lo = wrapped - e;
  let hi = wrapped + e;
  let E = wrapped + 0.85 * e * Math.sign(Math.sin(wrapped) || 1);
  for (let k = 0; k < 200; k++) {
    const f = E - e * Math.sin(E) - wrapped;
    if (f > 0) hi = E;
    else lo = E;
    let next = E - f / (1 - e * Math.cos(E));
    if (!(next > lo && next < hi)) next = (lo + hi) / 2;
    if (Math.abs(next - E) <= 1e-16 * (1 + Math.abs(E))) {
      E = next;
      break;
    }
    E = next;
  }
  return E + (M - wrapped);
}

/**
 * Orbital elements of a body about a primary.
 *
 * Vis-viva: the energy fixes a, the eccentricity vector the shape.
 *
 * @param {Object} body - {pos:{x,y}, vel:{x,y}, mass}
 * @param {Object} primary - {pos:{x,y}, vel:{x,y}, mass}
 * @param {number} G - Gravitational constant, simulation units
 * @returns {Object|null} Elements, or null if the inputs are unusable
 */
export function orbitalElements(body, primary, G) {
  if (!body || !primary || !isFinite(G) || G <= 0) return null;

  const rx = body.pos.x - primary.pos.x;
  const ry = body.pos.y - primary.pos.y;
  const vx = body.vel.x - primary.vel.x;
  const vy = body.vel.y - primary.vel.y;

  const r = Math.hypot(rx, ry);
  const v = Math.hypot(vx, vy);
  if (!isFinite(r) || r <= 0) return null;

  // Both masses: equal-mass binaries are a 50% period error otherwise.
  const mu = G * (primary.mass + (body.mass || 0));
  if (!isFinite(mu) || mu <= 0) return null;

  // Specific orbital energy. Negative is bound, positive escapes.
  const energy = (v * v) / 2 - mu / r;

  // Specific angular momentum (z component).
  const h = rx * vy - ry * vx;

  // Eccentricity vector, e = (v x h)/mu - r/|r|
  const ex = (vy * h) / mu - rx / r;
  const ey = (-vx * h) / mu - ry / r;
  const e = Math.hypot(ex, ey);

  const bound = energy < 0;
  // Not handed to a student as "the size" when hyperbolic.
  const a = bound ? -mu / (2 * energy) : Infinity;

  const period = bound ? 2 * Math.PI * Math.sqrt((a * a * a) / mu) : Infinity;
  const periapsis = bound ? a * (1 - e) : (h * h) / mu / (1 + e);
  const apoapsis = bound ? a * (1 + e) : Infinity;

  // Escape speed at the current separation.
  const escapeSpeed = Math.sqrt((2 * mu) / r);

  return {
    r,
    v,
    a,
    e,
    period,
    periapsis,
    apoapsis,
    energy,
    angularMomentum: h,
    escapeSpeed,
    bound,
    mu,
    // True anomaly, so a step can tell how far round the orbit the body is.
    trueAnomaly: Math.atan2(ry, rx) - Math.atan2(ey, ex),
  };
}

/**
 * The body a given object is most strongly bound to.
 *
 * By gravitational acceleration, not mass or distance alone: a moon belongs to
 * its planet even though the star is heavier.
 *
 * @param {Object} body - The orbiting object
 * @param {Array} candidates - Possible primaries
 * @returns {Object|null} The dominant attractor, or null
 */
export function dominantPrimary(body, candidates) {
  if (!body || !candidates?.length) return null;
  let best = null;
  let bestPull = 0;
  for (const c of candidates) {
    if (!c || c === body || c.alive === false) continue;
    if (!(c.mass > 0)) continue;
    const d = Math.hypot(c.pos.x - body.pos.x, c.pos.y - body.pos.y);
    if (!(d > 0)) continue;
    const pull = c.mass / (d * d);
    if (pull > bestPull) {
      bestPull = pull;
      best = c;
    }
  }
  return best;
}

/** The engine lists a primary can come from, strongest kinds first. */
export const PRIMARY_LISTS = [
  'bh_list',
  'stars',
  'neutron_stars',
  'white_dwarfs',
  'galaxies',
  'gas_giants',
  'planets',
];

/**
 * Every body that could be another's primary: holes, stars, neutron stars,
 * white dwarfs, galaxies, gas giants and planets, alive and massive, never the
 * body itself. The one list the inspector, the overlay, the planner, the
 * stopwatch and the investigations search.
 *
 * @param {Object} lists - The engine's lists by name (js/physics.js)
 * @param {Object} [body] - The body whose primary is wanted, left out
 * @param {Function} [pulls] - candidate => whether it pulls on the body; the
 *   engine's relation where the caller states a two-body claim
 * @returns {Array} Candidates
 */
export function primaryCandidates(lists, body, pulls) {
  const out = [];
  for (const name of PRIMARY_LISTS)
    for (const c of lists?.[name] || [])
      if (
        c &&
        c !== body &&
        c.alive !== false &&
        c.mass > 0 &&
        (!pulls || pulls(c))
      )
        out.push(c);
  return out;
}

/** The kinds those lists hold, for a caller with one mixed list of bodies. */
export const PRIMARY_KINDS = new Set([
  'BlackHole',
  'StarObject',
  'NeutronStar',
  'WhiteDwarf',
  'Galaxy',
  'GasGiant',
  'Planet',
]);

/**
 * The Hill radius of a satellite candidate about its host, the radius inside
 * which the primary rule below takes the candidate, not the host, to be a
 * smaller body's primary. The one place the value is computed; the overlay
 * that draws it (js/overlayRings.js) asks here.
 *
 * @param {number} separation - Candidate to host, simulation units
 * @param {number} mass - The candidate's mass
 * @param {number} hostMass - The host's mass
 * @returns {number} The radius, simulation units
 */
export const hillRadius = (separation, mass, hostMass) =>
  separation * Math.cbrt(mass / (3 * hostMass));

const PLANETARY = new Set(['Planet', 'GasGiant']);
const isPlanetary = c => PLANETARY.has(c?.kind);

/**
 * The primary a body orbits: a planet or gas giant only when the body is
 * inside that planet's Hill radius about the planet's own primary (so a moon
 * is the planet's), otherwise the strongest of the other sources (so a planet
 * near a heavier planet still orbits its star).
 *
 * The planet must outweigh the body. Its own primary is the strongest
 * non-planetary candidate; with none, the strongest heavier planet is the
 * primary.
 * Ranking is by M / d^2.
 *
 * @param {Object} body - The orbiting object
 * @param {Array} candidates - From primaryCandidates
 * @returns {Object|null} The primary, or null when there is no candidate
 */
export function primaryOf(body, candidates) {
  if (!body?.pos || !candidates?.length) return null;
  const others = candidates.filter(c => c && c !== body && c.alive !== false);
  const stellar = others.filter(c => !isPlanetary(c));
  let moonOf = null;
  let moonPull = 0;
  for (const p of others) {
    // A moon is lighter than its planet: Earth is not Luna's satellite.
    if (!isPlanetary(p) || !(p.mass > (body.mass || 0))) continue;
    const host = dominantPrimary(p, stellar);
    const d = Math.hypot(body.pos.x - p.pos.x, body.pos.y - p.pos.y);
    if (!(d > 0)) continue;
    if (host) {
      const D = Math.hypot(p.pos.x - host.pos.x, p.pos.y - host.pos.y);
      const hill = hillRadius(D, p.mass, host.mass);
      if (!(d < hill)) continue;
    }
    const pull = p.mass / (d * d);
    if (pull > moonPull) {
      moonPull = pull;
      moonOf = p;
    }
  }
  if (moonOf) return moonOf;
  // A lone star is no planet's satellite: without a stellar candidate, only a
  // heavier planet can be the primary.
  return dominantPrimary(
    body,
    stellar.length ? stellar : others.filter(p => p.mass > (body.mass || 0))
  );
}

/**
 * Total energy of a two-body pair, in simulation units.
 * @param {Object} body - Orbiting object
 * @param {Object} primary - Primary
 * @param {number} G - Gravitational constant
 * @returns {{kinetic:number, potential:number, total:number}|null} Energies
 */
export function pairEnergy(body, primary, G) {
  if (!body || !primary) return null;
  const vx = body.vel.x - primary.vel.x;
  const vy = body.vel.y - primary.vel.y;
  const r = Math.hypot(body.pos.x - primary.pos.x, body.pos.y - primary.pos.y);
  if (!(r > 0)) return null;
  const m = body.mass || 0;
  const kinetic = 0.5 * m * (vx * vx + vy * vy);
  const potential = (-G * primary.mass * m) / r;
  return { kinetic, potential, total: kinetic + potential };
}

/**
 * Track periapsis passages: a measured period, to check the analytic one.
 */
export function createPeriodTimer() {
  let lastR = null;
  let falling = false;
  let lastPassage = null;
  const periods = [];

  return {
    /**
     * Feed the current separation and clock.
     * @param {number} r - Current separation
     * @param {number} t - Current simulation time
     * @returns {number|null} A completed period, when one just closed
     */
    sample(r, t) {
      if (!isFinite(r) || !isFinite(t)) return null;
      let closed = null;
      if (lastR !== null) {
        const nowFalling = r < lastR;
        // The turn from approaching to receding is periapsis.
        if (falling && !nowFalling) {
          if (lastPassage !== null) {
            const p = t - lastPassage;
            if (p > 0) {
              periods.push(p);
              closed = p;
            }
          }
          lastPassage = t;
        }
        falling = nowFalling;
      }
      lastR = r;
      return closed;
    },
    /** @returns {number|null} Mean of the measured periods */
    mean() {
      if (!periods.length) return null;
      return periods.reduce((a, b) => a + b, 0) / periods.length;
    },
    /** @returns {number} How many complete orbits have been timed */
    count() {
      return periods.length;
    },
    reset() {
      lastR = null;
      falling = false;
      lastPassage = null;
      periods.length = 0;
    },
  };
}
