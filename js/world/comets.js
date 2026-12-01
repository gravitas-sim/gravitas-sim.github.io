// =============================================================================
// Where a famous comet starts in the Solar System (revision 2)
// -----------------------------------------------------------------------------
// js/world/build.js keeps the table (famousComets); this places one comet of it
// on its orbit. Each starts on the ellipse of its table period (Kepler's third
// law, a = P^(2/3) AU) with its table perihelion, at perihelion with the
// vis-viva speed, or `yearsBeforePerihelion` short of it (Halley, so its pass
// comes within a minute of play). A period that no ellipse with that perihelion
// can have (a < q: Shoemaker-Levy 9, whose 11.3 years is a Jupiter-bound
// period) gives way to the ellipse its table perihelion and aphelion describe.
// A comet whose table perihelion lies inside the Sun's drawn radius (0.15 AU:
// ISON, Lovejoy) is moved out to 0.2 AU with its period kept.
//
// The perihelion directions are spaced evenly by the caller, the same in every
// seed: a comet on a real orbit crosses the inner planets fast, and the planets
// are drawn far larger than they are, so a random direction decided by seed
// whether a named comet struck one (D-R4-462-04).
// =============================================================================

import { solveKepler } from '../orbital.js';
import { SIM_UNITS_PER_AU } from '../units.js';

const COMET_SUN_CLEARANCE_AU = 0.2;
const SUN_DRAWN_RADIUS_AU = 0.15;

/**
 * A famous comet's heliocentric start.
 *
 * @param {{period: number, perihelion: number, aphelion: number, yearsBeforePerihelion?: number}} c - The table row
 * @param {number} mu - G times the Sun's mass, simulation units
 * @param {number} theta - Direction of perihelion from the Sun, radians; the orbit runs counterclockwise
 * @returns {{pos: {x: number, y: number}, vel: {x: number, y: number}}} Position and velocity
 */
export function cometStart(c, mu, theta) {
  let aAu = Math.pow(c.period, 2 / 3);
  if (aAu < c.perihelion) aAu = (c.perihelion + c.aphelion) / 2;
  const qAu =
    c.perihelion < SUN_DRAWN_RADIUS_AU ? COMET_SUN_CLEARANCE_AU : c.perihelion;
  const a = aAu * SIM_UNITS_PER_AU;
  const e = 1 - qAu / aAu;
  // The mean anomaly a whole number of years short of perihelion.
  const years = c.yearsBeforePerihelion || 0;
  const E = solveKepler((-2 * Math.PI * years) / Math.pow(aAu, 1.5), e);
  const s = Math.sqrt(1 - e * e);
  const r = a * (1 - e * Math.cos(E));
  const px = a * (Math.cos(E) - e);
  const py = a * s * Math.sin(E);
  const k = Math.sqrt(mu * a) / r;
  const vx = -k * Math.sin(E);
  const vy = k * s * Math.cos(E);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  return {
    pos: { x: px * ct - py * st, y: px * st + py * ct },
    vel: { x: vx * ct - vy * st, y: vx * st + vy * ct },
  };
}

/**
 * Revision 1's start (SCENARIO_REVISIONS.md): the table's mean distance at 0.7
 * of circular speed, at a seeded direction, so every comet had e = 0.51.
 *
 * @param {{perihelion: number, aphelion: number}} c - The table row
 * @param {number} mu - G times the Sun's mass, simulation units
 * @param {number} theta - The drawn direction, radians
 * @returns {{pos: {x: number, y: number}, vel: {x: number, y: number}}} Position and velocity
 */
export function cometStartRevision1(c, mu, theta) {
  const r = ((c.perihelion + c.aphelion) / 2) * SIM_UNITS_PER_AU;
  const v = Math.sqrt(mu / r) * 0.7;
  return {
    pos: { x: r * Math.cos(theta), y: r * Math.sin(theta) },
    vel: { x: -v * Math.sin(theta), y: v * Math.cos(theta) },
  };
}
