// =============================================================================
// A quantity of the live scene against simulated time
// -----------------------------------------------------------------------------
// The separation, the speed, an orbital element or the energy of a body (or a
// pair) sampled as the simulation steps, kept in a bounded buffer, and read as
// a plot and as a table that are the same numbers. This file is the data and
// its arithmetic; js/sandboxSeriesPanel.js is the page.
//
// THE SAMPLING RULE (stated beside every plot, and in the CSV header):
//
//   A point is taken at the first physics step whose clock has reached the next
//   multiple of the interval, counted from the clock when plotting began. The
//   interval starts as the first step's own length, so every step is a point;
//   when the buffer is full every second point is dropped and the interval
//   doubles. The buffer therefore always holds the whole run since plotting
//   began, at a spacing the plot states, in at most CAPACITY points. Frames do
//   not enter into it: the rule is on the simulation's own clock, so the same
//   run gives the same points at 30 and at 144 frames a second whenever the
//   steps are the same (and where the step follows the frame rate, which the
//   step statement says, the points follow the steps).
//
// A value is computed only for a step that is kept, so an open plot costs a
// comparison per step and a few square roots per point.
//
// The module owns no physics: positions, velocities and masses are read, the
// two-body elements are the inspector's (js/inspectorOrbit.js), and nothing
// here can change a trajectory.
// =============================================================================

import { timeUnitSeconds, simLengthToM, simMassToKg } from './units.js';
import { velocityUnitToMs } from './units.js';
import { G_SI } from './blackHolePhysics.js';
import { AU_METERS } from './constants.js';
import { elementsFor } from './inspectorOrbit.js';

/** The most points the buffer holds. */
export const CAPACITY = 400;

const SECONDS_PER_DAY = 86400;

/**
 * The quantities that can be plotted. `columns` are the series of the sample a
 * quantity needs; `plotted` is the one drawn. Units are the file's units,
 * whatever the unit mode on screen: a column of a table has one unit.
 */
export const QUANTITIES = Object.freeze({
  separation: { column: 'sep', symbol: 'AU', columns: ['sep'] },
  speed: { column: 'speed', symbol: 'km/s', columns: ['speed'] },
  a: { column: 'a', symbol: 'AU', columns: ['a'] },
  e: { column: 'e', symbol: '', columns: ['e'] },
  energy: {
    column: 'total',
    symbol: 'J',
    columns: ['ke', 'pe', 'total'],
  },
});

/** Every column a sample holds, in table order, with its unit. */
export const COLUMNS = Object.freeze([
  { id: 'sep', symbol: 'AU' },
  { id: 'speed', symbol: 'km/s' },
  { id: 'a', symbol: 'AU' },
  { id: 'e', symbol: '' },
  { id: 'ke', symbol: 'J' },
  { id: 'pe', symbol: 'J' },
  { id: 'total', symbol: 'J' },
]);

/**
 * A bounded buffer of samples on the simulation's clock.
 */
export class SeriesBuffer {
  /** @param {number} [capacity] - Most points held (at least 4, even) */
  constructor(capacity = CAPACITY) {
    this.capacity = Math.max(4, capacity - (capacity % 2));
    this.clear();
  }

  /** Forget everything: the next step starts a run. */
  clear() {
    /** @type {number[]} Clock readings, simulation time units */
    this.t = [];
    /** @type {Array<object>} One object of column values per point */
    this.v = [];
    this.origin = null;
    this.interval = 0;
    this.last = -1;
    this.steps = 0;
    this.halvings = 0;
  }

  /** @returns {number} Points held */
  get length() {
    return this.t.length;
  }

  /**
   * Whether a step at `clock` would be kept, so a caller computes the values
   * only when they will be used.
   * @param {number} clock - The clock after the step
   * @param {number} dt - The step's length (the first one sets the interval)
   * @returns {boolean} True if a point is due
   */
  due(clock, dt) {
    if (this.origin === null) return true;
    const base = this.interval || dt;
    return Math.floor((clock - this.origin) / base + 1e-9) > this.last;
  }

  /**
   * Take the step: keep a point if one is due.
   * @param {number} clock - The clock after the step, simulation time units
   * @param {number} dt - The step's length
   * @param {() => object} values - Column values, called only for a kept point
   * @returns {boolean} True if a point was kept
   */
  offer(clock, dt, values) {
    this.steps++;
    if (!this.due(clock, dt)) return false;
    if (this.origin === null) {
      this.origin = clock;
      this.interval = dt > 0 ? dt : 1;
    }
    this.t.push(clock);
    this.v.push(values());
    this.last = Math.floor((clock - this.origin) / this.interval + 1e-9);
    if (this.t.length > this.capacity) this.halve();
    return true;
  }

  /** Drop every second point (keeping the first) and double the interval. */
  halve() {
    this.t = this.t.filter((_, i) => i % 2 === 0);
    this.v = this.v.filter((_, i) => i % 2 === 0);
    this.interval *= 2;
    this.halvings++;
    this.last = Math.floor(
      (this.t[this.t.length - 1] - this.origin) / this.interval + 1e-9
    );
  }

  /** @returns {{origin: ?number, interval: number, horizon: number, n: number}} What the plot states */
  rule() {
    const n = this.t.length;
    return {
      origin: this.origin,
      interval: this.interval,
      horizon: n ? this.t[n - 1] - this.origin : 0,
      n,
    };
  }
}

/**
 * The columns of one sample: a body A against a reference B, in the units of
 * COLUMNS (AU, km/s, J). The orbit's a and e are the inspector's two-body
 * rows (NaN where there is none: unbound, a softened domain, no pull).
 *
 * The energy is the pair's: kinetic from the relative speed and the reduced
 * mass, potential from the separation, so it is conserved in a two-body case
 * where a body's own kinetic energy in a moving frame is not.
 *
 * @param {object} A - The plotted body
 * @param {object} B - The one it is plotted relative to
 * @returns {object} Column values by id
 */
export function sampleOf(A, B) {
  const rx = A.pos.x - B.pos.x;
  const ry = A.pos.y - B.pos.y;
  const vx = A.vel.x - B.vel.x;
  const vy = A.vel.y - B.vel.y;
  const rM = Math.hypot(rx, ry) * (simLengthToM(1) || 0);
  const vMs = Math.hypot(vx, vy) * velocityUnitToMs();
  const ma = simMassToKg(A.mass || 0);
  const mb = simMassToKg(B.mass || 0);
  const reduced = ma + mb > 0 ? (ma * mb) / (ma + mb) : 0;
  const ke = 0.5 * reduced * vMs * vMs;
  const pe = rM > 0 ? (-G_SI * ma * mb) / rM : NaN;
  let el = null;
  try {
    el = elementsFor(A, B);
  } catch {
    el = null;
  }
  const bound = el && el.bound;
  return {
    sep: rM / AU_METERS,
    speed: vMs / 1000,
    a: bound ? (el.a * simLengthToM(1)) / AU_METERS : NaN,
    e: bound ? el.e : NaN,
    ke,
    pe,
    total: ke + pe,
  };
}

/** A clock reading in days, from the simulation's own units. */
export const clockToDays = clock =>
  (clock * timeUnitSeconds()) / SECONDS_PER_DAY;

/**
 * The rows of a table, one per point: time in days, then the columns the
 * quantity needs. The plot draws these very numbers.
 * @param {SeriesBuffer} buf - The buffer
 * @param {string} quantity - A key of QUANTITIES
 * @returns {{days: number[], columns: Array<{id: string, symbol: string, values: number[]}>}} The data
 */
export function seriesData(buf, quantity) {
  const q = QUANTITIES[quantity] ?? QUANTITIES.separation;
  return {
    days: buf.t.map(clockToDays),
    columns: q.columns.map(id => ({
      id,
      symbol: COLUMNS.find(c => c.id === id).symbol,
      values: buf.v.map(v => v[id]),
    })),
  };
}

/**
 * The mean, the number of points and the standard error of y over [a, b]: the
 * sample standard deviation over the square root of n, bounds ordered and
 * clipped to the data, fewer than two points refused. The same arithmetic as
 * the lessons' interval reading (js/investigations/figures.js spanStats), kept
 * here because that file is a lesson route's and the sandbox must not load it;
 * tests/sandboxSeries.test.js holds the two to the same numbers.
 * @param {number[]} x - Abscissae
 * @param {number[]} y - Values
 * @param {number} a - One bound
 * @param {number} b - The other
 * @returns {{ok: boolean, n: number, mean?: number, se?: number, lo: number, hi: number, clipped: boolean}}
 */
export function spanStats(x, y, a, b) {
  const pts = [];
  x.forEach((v, i) => {
    if (Number.isFinite(v) && Number.isFinite(y[i])) pts.push([v, y[i]]);
  });
  const lo0 = Math.min(...pts.map(p => p[0]));
  const hi0 = Math.max(...pts.map(p => p[0]));
  const lo = Math.max(Math.min(a, b), lo0);
  const hi = Math.min(Math.max(a, b), hi0);
  const clipped = lo !== Math.min(a, b) || hi !== Math.max(a, b);
  const inside = pts.filter(p => p[0] >= lo && p[0] <= hi).map(p => p[1]);
  const n = inside.length;
  if (n < 2) return { ok: false, n, lo, hi, clipped };
  const mean = inside.reduce((s, v) => s + v, 0) / n;
  const ss = inside.reduce((s, v) => s + (v - mean) ** 2, 0);
  return {
    ok: true,
    n,
    mean,
    se: Math.sqrt(ss / (n - 1) / n),
    lo,
    hi,
    clipped,
  };
}

/** Decimals that print a standard error to two figures. */
export const errorPlaces = se =>
  se > 0 ? Math.max(0, 1 - Math.floor(Math.log10(se))) : 4;
