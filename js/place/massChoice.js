// =============================================================================
// The mass a placed body gets: chosen, shown first, random only when asked
// -----------------------------------------------------------------------------
// A placed body used to take a mass from the constructor's own unseeded draw
// (Planet 10^(-1.0 to 0.2) Earth masses, GasGiant 10^(-0.5 to 1.3) Jupiter
// masses, Star 10^(-0.7 to 0.8) Msun, NeutronStar 1.4 to 2.0 Msun, WhiteDwarf
// 0.5 to 1.1 Msun, Comet 10^(-3 to -1) Halley masses, a black hole within half
// of the largest in the world, an Asteroid 1 Ceres), so a repeat of the same
// gesture was a different experiment and the student could not say what they
// had made. Now each type has a chosen mass, the dialog's typical value
// (MASS_FIELD's `placeholder`) until the student edits it, and the armed pill
// shows it before the press.
//
// "Random mass" is an explicit choice, and it draws from a seeded stream: the
// world's seed and a count of draws since the world was built, so the same
// world and the same sequence of placements give the same masses, and the next
// value is known (and shown) before the press. The constructors are not
// touched: a scenario build and the System Builder still pass null and keep
// their own defaults, which the world golden records.
//
// Pure apart from the chosen values it holds; no DOM, no engine import beyond
// the unit constants, so the pill, the dialog and the tests share it.
// =============================================================================

import { mulberry32, normalizeSeed } from '../rng.js';
import { t } from '../i18n/index.js';
import { formatNumber } from '../format.js';

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

/**
 * The mass field for each type: which unit it is counted in, and what the
 * class does when nobody says.
 *
 * `perUnit` is how many simulation mass units one of them is, or the string
 * 'native' for the one class that is handed simulation units directly. Every
 * other class takes the physical number and converts internally, so the dialog
 * passes the physical number straight through.
 *
 * @type {Readonly<Record<string, {unit: string, min: number, max: number, placeholder: number}>>}
 */
export const MASS_FIELD = Object.freeze(
  Object.fromEntries(
    Object.entries({
      Star: ['suns', 0.02, 150, 1],
      Planet: ['earths', 0.001, 4000, 1],
      GasGiant: ['jupiters', 0.01, 80, 1],
      Asteroid: ['ceres', 1e-6, 100, 1],
      Comet: ['halleys', 1e-6, 1000, 0.01],
      WhiteDwarf: ['suns', 0.1, 1.44, 0.6],
      NeutronStar: ['suns', 1.1, 2.9, 1.4],
      BlackHole: ['suns', 1, 1e9, 10],
    }).map(([k, [unit, min, max, placeholder]]) => [
      k,
      { unit, min, max, placeholder },
    ])
  )
);

/** The types this form can build: exactly the eight placeBody() knows. */
export const PLACEABLE_TYPES = Object.freeze(Object.keys(MASS_FIELD));

/** The constructor kind of each placeable type, as the engine's `kind`. */
export const TYPE_KIND = Object.freeze({
  Star: 'StarObject',
  Planet: 'Planet',
  GasGiant: 'GasGiant',
  Asteroid: 'Asteroid',
  Comet: 'Comet',
  WhiteDwarf: 'WhiteDwarf',
  NeutronStar: 'NeutronStar',
  BlackHole: 'BlackHole',
});

/**
 * Why each type's typical mass is what it is, as a message key. The value is
 * MASS_FIELD's `placeholder` (the dialog's typical value); the reason is the
 * sentence the student reads beside it.
 */
export const REASON_KEY = Object.freeze(
  Object.fromEntries(PLACEABLE_TYPES.map(t => [t, `place.mass.reason.${t}`]))
);

/**
 * The typical mass of a type, in its own unit (MASS_FIELD's).
 * @param {string} type - One of the eight
 * @returns {number} The dialog's typical value
 */
export const typicalMass = type => MASS_FIELD[type]?.placeholder ?? 1;

/**
 * The range a "Random mass" draw covers, as the constructors' own ranges
 * (js/engine/bodies.js), in the type's unit. `log` is a draw uniform in the
 * exponent; `lin` is uniform in the mass. A black hole is drawn around the
 * largest one in the world (see randomBlackHoleMass).
 */
export const RANDOM_RANGE = Object.freeze({
  Planet: { kind: 'log', lo: -1.0, hi: 0.2 },
  GasGiant: { kind: 'log', lo: -0.5, hi: 1.3 },
  Star: { kind: 'log', lo: -0.7, hi: 0.8 },
  Comet: { kind: 'log', lo: -3, hi: -1 },
  NeutronStar: { kind: 'lin', lo: 1.4, hi: 2.0 },
  WhiteDwarf: { kind: 'lin', lo: 0.5, hi: 1.1 },
  Asteroid: { kind: 'fixed', lo: 1, hi: 1 },
  BlackHole: { kind: 'around-largest', lo: 0.5, hi: 1.5 },
});

/**
 * One seeded draw of a mass.
 * @param {string} type - One of the eight
 * @param {number} u - A uniform in [0, 1) from the seeded stream
 * @param {number} [largestHoleSuns] - The largest black hole's mass, in Msun
 * @returns {number} A mass in the type's own unit
 */
export function drawMass(
  type,
  u,
  largestHoleSuns = MASS_FIELD.BlackHole.placeholder
) {
  const r = RANDOM_RANGE[type];
  if (!r) return typicalMass(type);
  if (r.kind === 'log') return 10 ** (r.lo + u * (r.hi - r.lo));
  if (r.kind === 'lin') return r.lo + u * (r.hi - r.lo);
  if (r.kind === 'around-largest')
    return Math.max(1, largestHoleSuns * (r.lo + u * (r.hi - r.lo)));
  return r.lo;
}

// What the student chose, per type: a number in the type's unit, or null for
// the typical value; and whether the next one is a seeded draw instead.
const chosen = {};
let worldKey = '0';
let draws = 0;
let largestHole = () => MASS_FIELD.BlackHole.placeholder;

/**
 * Tell the module which world it is drawing for and how to find the largest
 * hole. Called when a world is built or reset: the draw count starts again, so
 * the same world gives the same sequence.
 * @param {string|number} seed - The world's seed
 * @param {function(): number} [largestHoleSuns] - The largest hole, in Msun
 */
export function resetMassStream(seed, largestHoleSuns) {
  worldKey = String(seed);
  draws = 0;
  if (largestHoleSuns) largestHole = largestHoleSuns;
}

const uniformAt = k =>
  mulberry32(normalizeSeed(`${worldKey}:placed-mass:${k}`))();

/**
 * What is chosen for a type.
 * @param {string} type - One of the eight
 * @returns {{value: number, random: boolean, typical: number, reasonKey: string}}
 *   The mass the next placement will use, in the type's unit, and whether it
 *   is the next seeded draw
 */
export function massChoice(type) {
  const c = chosen[type] || {};
  const typical = typicalMass(type);
  const random = Boolean(c.random);
  const value = random
    ? drawMass(type, uniformAt(draws), largestHole())
    : (c.value ?? typical);
  return { value, random, typical, reasonKey: REASON_KEY[type] };
}

/**
 * Choose a mass for a type (leaves random off).
 * @param {string} type - One of the eight
 * @param {?number} value - In the type's unit; null returns to the typical
 * @returns {boolean} Whether it was accepted (inside MASS_FIELD's range)
 */
export function chooseMass(type, value) {
  const spec = MASS_FIELD[type];
  if (!spec) return false;
  if (value === null) {
    chosen[type] = { value: null, random: false };
    return true;
  }
  if (!Number.isFinite(value) || value < spec.min || value > spec.max)
    return false;
  chosen[type] = { value, random: false };
  return true;
}

/**
 * Turn the explicit "Random mass" on or off for a type.
 * @param {string} type - One of the eight
 * @param {boolean} on - Whether the next placements draw a seeded mass
 */
export function setRandomMass(type, on) {
  chosen[type] = { ...(chosen[type] || {}), random: Boolean(on) };
}

/**
 * Take the mass for a placement now and move the seeded stream on if it was a
 * draw: the value the pill showed is the value used.
 * @param {string} type - One of the eight
 * @returns {number} The mass, in the type's unit
 */
export function takeMass(type) {
  const { value, random } = massChoice(type);
  if (random) draws += 1;
  return value;
}

/** The number of seeded draws taken since the world was built (for tests). */
export const drawCount = () => draws;

/**
 * A mass with its unit, for the pill and the announcements.
 * @param {string} type - One of the eight
 * @param {number} value - In the type's unit
 * @returns {string} e.g. "1 Earth masses" in the locale in use
 */
export function formatMass(type, value) {
  const unit = MASS_FIELD[type]?.unit;
  return `${formatNumber(value)} ${t(`place.precise.mass.${unit}`)}`;
}

/**
 * A mass as the text of a field: rounded to n significant figures and written
 * plainly (1e-6 where it is that small), so what the field shows is what
 * typedNumber (js/answerParse.js) reads back.
 * @param {number} value - Any number
 * @param {number} [n] - Significant figures
 * @returns {string} The text
 */
export function massFieldText(value, n = 4) {
  if (!Number.isFinite(value) || value === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(value)));
  const f = 10 ** (n - 1 - e);
  return String(Math.round(value * f) / f);
}
