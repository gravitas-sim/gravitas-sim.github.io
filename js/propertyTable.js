// =============================================================================
// The property table: what can be typed for a body, in which unit, up to where
// -----------------------------------------------------------------------------
// One table for the placement dialog and the inspector's editor. It used to be
// two: the dialog's MASS_FIELD (js/massChoice.js: Planet 0.001 to 4000
// Earth masses) and a switch in the inspector's slider code (Planet 0.01 to 10
// Earth masses), so a body could be placed at a mass the inspector refused, and
// the inspector's slider crossed the model's kind thresholds without saying so.
//
//   property   unit shown     range                          where the range is from
//   mass       the type's own the dialog's limit (MASS_FIELD), the dialog's limit; the model's
//              (M☉, M⊕, M♃,   extended up to the top of the   own thresholds below
//              Ceres, Halley) kind it would turn into
//   position   AU             +/- LIMITS.position            the dialog's limit
//   velocity   km/s           +/- LIMITS.velocity            the dialog's limit
//
// The kind thresholds are the model's: above them the body is a different kind
// (js/inspectorView.js used to hold the seven numbers in its switch). A typed
// mass above a threshold is allowed - it is the way to make the other kind -
// and the inspector says so before it applies it; it is never clamped.
//
// Pure: no DOM, no i18n, no physics state. Messages are keys with variables.
// =============================================================================

import { MASS_FIELD } from './place/massChoice.js';
import { LIMITS } from './place/preciseFields.js';
import { typedNumber, parseNumber } from './answerParse.js';
import {
  JUPITER_MASS_UNIT,
  CERES_MASS_UNIT,
  HALLEY_MASS_UNIT,
} from './engine/bodies.js';
import {
  SOLAR_MASS_UNIT,
  EARTH_MASS_UNIT,
  SIM_UNITS_PER_AU,
} from './constants.js';

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

/** Simulation mass units in one of each mass unit the table counts in. */
export const MASS_UNIT_SIM = Object.freeze({
  suns: SOLAR_MASS_UNIT,
  earths: EARTH_MASS_UNIT,
  jupiters: JUPITER_MASS_UNIT,
  ceres: CERES_MASS_UNIT,
  halleys: HALLEY_MASS_UNIT,
});

/** The symbol shown for each mass unit. */
export const MASS_UNIT_SYMBOL = Object.freeze({
  suns: 'M☉',
  earths: 'M⊕',
  jupiters: 'M♃',
  ceres: 'Ceres',
  halleys: 'Halley',
});

/**
 * What a typed unit may be called, by unit, lowercase with no spaces. A typed
 * mass in another mass unit is converted, not refused.
 */
const MASS_SUFFIX = Object.freeze({
  msun: 'suns',
  'm☉': 'suns',
  'm⊙': 'suns',
  suns: 'suns',
  mearth: 'earths',
  'm⊕': 'earths',
  earths: 'earths',
  mjup: 'jupiters',
  mjupiter: 'jupiters',
  'm♃': 'jupiters',
  jupiters: 'jupiters',
  ceres: 'ceres',
  mceres: 'ceres',
  halley: 'halleys',
  halleys: 'halleys',
  mhalley: 'halleys',
});

/**
 * Above what mass a body of each type is a different kind, and which. The
 * numbers are the model's; `above` is in the type's own unit of MASS_FIELD
 * except the asteroid's, which the model states in Earth masses (0.1) and the
 * table restates in Ceres. `reason` is a message key.
 *
 * @type {Readonly<Record<string, {above: number, per: string, to: string, reason: string}>>}
 */
export const KIND_CHANGE = Object.freeze({
  Star: { above: 20, per: 'suns', to: 'BlackHole', reason: 'edit.kind.Star' },
  NeutronStar: {
    above: 3,
    per: 'suns',
    to: 'BlackHole',
    reason: 'edit.kind.NeutronStar',
  },
  WhiteDwarf: {
    above: 1.4,
    per: 'suns',
    to: 'NeutronStar',
    reason: 'edit.kind.WhiteDwarf',
  },
  Planet: {
    above: 10,
    per: 'earths',
    to: 'GasGiant',
    reason: 'edit.kind.Planet',
  },
  GasGiant: {
    above: 80,
    per: 'jupiters',
    to: 'Star',
    reason: 'edit.kind.GasGiant',
  },
  Asteroid: {
    above: 0.1,
    per: 'earths',
    to: 'Planet',
    reason: 'edit.kind.Asteroid',
  },
  Comet: {
    above: 1,
    per: 'halleys',
    to: 'Asteroid',
    reason: 'edit.kind.Comet',
  },
});

const simOf = (value, unit) => value * MASS_UNIT_SIM[unit];

/**
 * The kind a body of this type with this mass is.
 *
 * @param {string} type - One of the eight types
 * @param {number} simMass - Mass in simulation units
 * @returns {{from: string, to: string, above: number, per: string, reason: string}|null}
 *   The change, or null when the mass leaves it as it is
 */
export function kindChange(type, simMass) {
  const rule = KIND_CHANGE[type];
  if (!rule || !(simMass > simOf(rule.above, rule.per))) return null;
  return { from: type, ...rule };
}

/**
 * The mass a type's field accepts, in the type's own unit: the dialog's limit,
 * and up to the top of the range of the kind it would turn into (that kind's
 * own threshold where it has one), so that every threshold can be typed past.
 *
 * @param {string} type - One of the eight types
 * @returns {{unit: string, min: number, max: number, dialogMax: number}|null}
 *   The range, or null for a type with no field
 */
export function massRange(type) {
  const own = MASS_FIELD[type];
  if (!own) return null;
  let max = own.max;
  const rule = KIND_CHANGE[type];
  if (rule) {
    const dest = MASS_FIELD[rule.to];
    const top = KIND_CHANGE[rule.to]
      ? Math.min(
          simOf(dest.max, dest.unit),
          simOf(KIND_CHANGE[rule.to].above, KIND_CHANGE[rule.to].per)
        )
      : simOf(dest.max, dest.unit);
    max = Math.max(max, top / MASS_UNIT_SIM[own.unit]);
  }
  return { unit: own.unit, min: own.min, max, dialogMax: own.max };
}

/**
 * The rows of the table, for display and for the tests: what is typed, in
 * which unit, within what, and where the limit comes from.
 *
 * @param {string} type - One of the eight types
 * @param {{msPerSimSpeed?: number}} [opts] - Metres per second in one
 *   simulation velocity unit
 * @returns {Array<{property: string, unit: string, min: number, max: number, source: string}>}
 */
export function propertyTable(type, opts = {}) {
  const range = massRange(type);
  if (!range) return [];
  const kms = (opts.msPerSimSpeed ?? 1000) / 1000;
  const position = LIMITS.position / SIM_UNITS_PER_AU;
  const velocity = LIMITS.velocity * kms;
  return [
    {
      property: 'mass',
      unit: MASS_UNIT_SYMBOL[range.unit],
      min: range.min,
      max: range.max,
      source: KIND_CHANGE[type]
        ? 'dialog limit, extended to the top of the kind it turns into'
        : 'dialog limit',
    },
    {
      property: 'position',
      unit: 'AU',
      min: -position,
      max: position,
      source: 'dialog limit',
    },
    {
      property: 'velocity',
      unit: 'km/s',
      min: -velocity,
      max: velocity,
      source: 'dialog limit',
    },
  ];
}

/**
 * Read a typed quantity: a number in the decimal mark of the locale, then an
 * optional unit from `suffixes` (a map of lowercase, space-free spellings to
 * the unit they name). Nothing else is accepted.
 *
 * @param {string} raw - What was typed
 * @param {string} locale - 'en' or 'es'
 * @param {Record<string, string>} suffixes - Accepted spellings
 * @returns {{ok: true, value: number, unit: ?string}|{ok: false, key: string}}
 */
export function readQuantity(raw, locale, suffixes) {
  if (String(raw ?? '').trim() === '') return { ok: false, key: 'blank' };
  const parsed = parseNumber(raw, locale);
  if (!parsed.ok) return { ok: false, key: 'number' };
  const rest = String(parsed.rest || '')
    .toLowerCase()
    .replace(/\s+/g, '');
  if (!rest) return { ok: true, value: parsed.value, unit: null };
  if (rest in suffixes)
    return { ok: true, value: parsed.value, unit: suffixes[rest] };
  return { ok: false, key: 'unit' };
}

const POSITION_SUFFIX = { au: 'au' };
const VELOCITY_SUFFIX = { 'km/s': 'kms', kms: 'kms', 'kms-1': 'kms' };

/**
 * Check what was typed for a body, without changing anything.
 *
 * Every complaint names its field and the limit it hit; the caller puts it on
 * that field. A value that is missing, not a number or in a unit the field
 * does not take is refused, and so is one outside its range. Nothing is
 * clamped.
 *
 * @param {string} type - The body's type
 * @param {Record<string, string>} values - mass, x, y, vx, vy as typed
 * @param {object} [opts]
 * @param {string} [opts.locale] - 'en' or 'es'
 * @param {number} [opts.msPerSimSpeed] - Metres per second in one simulation
 *   velocity unit (js/units.js velocityUnitToMs)
 * @returns {{ok: boolean, errors: Array<{field: string, key: string, vars: object}>,
 *   mass: ?number, massTyped: ?number, pos: ?{x: number, y: number},
 *   vel: ?{x: number, y: number}, kind: ?object}} The verdict; mass is in
 *   simulation units, massTyped in the type's unit
 */
export function validateEdit(type, values, opts = {}) {
  const locale = opts.locale ?? 'en';
  const kmsPerSim = (opts.msPerSimSpeed ?? 1000) / 1000;
  const errors = [];
  const fail = (field, key, vars = {}) => errors.push({ field, key, vars });
  const range = massRange(type);
  const out = { mass: null, massTyped: null, pos: null, vel: null, kind: null };
  if (!range) {
    fail('type', 'edit.error.type', { type: String(type) });
    return { ok: false, errors, ...out };
  }

  const number = (field, suffixes, unitOk) => {
    const r = readQuantity(values[field], locale, suffixes);
    if (!r.ok) {
      fail(field, `edit.error.${r.key}`, { unit: unitOk });
      return null;
    }
    return r;
  };

  let simMass = null;
  const m = number('mass', MASS_SUFFIX, MASS_UNIT_SYMBOL[range.unit]);
  if (m) {
    const asked = m.unit ?? range.unit;
    simMass = simOf(m.value, asked);
    const own = simMass / MASS_UNIT_SIM[range.unit];
    if (!(own >= range.min && own <= range.max))
      fail('mass', 'edit.error.massRange', {
        min: range.min,
        max: range.max,
        unit: MASS_UNIT_SYMBOL[range.unit],
      });
    else {
      out.mass = simMass;
      out.massTyped = own;
    }
  }

  const point = {};
  for (const [field, suffixes, limit, scale, unit] of [
    ['x', POSITION_SUFFIX, LIMITS.position, 1 / SIM_UNITS_PER_AU, 'AU'],
    ['y', POSITION_SUFFIX, LIMITS.position, 1 / SIM_UNITS_PER_AU, 'AU'],
    ['vx', VELOCITY_SUFFIX, LIMITS.velocity, kmsPerSim, 'km/s'],
    ['vy', VELOCITY_SUFFIX, LIMITS.velocity, kmsPerSim, 'km/s'],
  ]) {
    const r = number(field, suffixes, unit);
    if (!r) continue;
    const sim = r.value / scale;
    if (!(Math.abs(sim) <= limit))
      fail(field, 'edit.error.range', { limit: limit * scale, unit });
    else point[field] = sim;
  }

  if (errors.length) return { ok: false, errors, ...out };
  return {
    ok: true,
    errors,
    mass: out.mass,
    massTyped: out.massTyped,
    pos: { x: point.x, y: point.y },
    vel: { x: point.vx, y: point.vy },
    kind: kindChange(type, out.mass),
  };
}

/**
 * One typed number, for the elements form (semi-major axis in AU, an
 * eccentricity, a bearing in degrees): the number alone, in the locale's mark.
 *
 * @param {string} raw - What was typed
 * @param {string} [locale] - 'en' or 'es'
 * @returns {number} The value or NaN
 */
export const plainNumber = (raw, locale = 'en') => typedNumber(raw, locale);
