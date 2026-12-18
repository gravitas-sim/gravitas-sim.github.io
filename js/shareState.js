// =============================================================================
// Shareable state URLs
// -----------------------------------------------------------------------------
// Encodes a simulation into the URL fragment so an activity can be handed out
// as a link: "open this, then answer these questions". Everything lives in the
// hash, so nothing is ever sent to a server and the whole thing keeps working
// on GitHub Pages.
//
// Two payload kinds, because the two things people want to share are different
// sizes:
//
//   seeded  scenario + seed + whatever settings differ from that scenario's
//           defaults. Rebuilt by re-running world generation under the seed.
//           Typically 120-300 characters. This is what an instructor sends.
//
//   full    every body's position, velocity and mass, written out. Needed once
//           the simulation has been *run*: bodies have moved and merged, and
//           no seed reproduces that. This is what a student sends back.
//
// The kind is chosen automatically (see chooseKind) but can be forced, because
// "share the setup" and "share what I ended up with" are both legitimate and
// only the author knows which they mean.
//
// This module is deliberately pure: it takes the world as arguments and hands
// back strings. ui.js owns the live state and calls in. Keeping the dependency
// one-directional is what stops this becoming a cycle, the same reason
// scenarios.js takes its settings object as a parameter.
// =============================================================================

import {
  SCENARIO_PRESETS,
  applyPreset,
  resetPresetMemory,
  scenarioId,
} from './scenarios.js';
import { formatSeed, normalizeSeed, parseSeed } from './rng.js';
import { isVariableKey } from './experiments/variableKeys.js';

/** 2 names a scenario by id, 1 by its English name; both are read. */
const VERSION = 2;
export { VERSION as LINK_VERSION };
/** Read up to 3, which adds `r`, a scenario's revision. */
export const LINK_VERSION_READ = 3;
const INCOMPLETE = 'That link is incomplete or was cut short in transit.';
const NEWER =
  'This link was made by a newer version of Gravitas. Reload the page and try again.';

// Scenario revisions (SCENARIO_REVISIONS.md). An id not here has revision 1.
// Per id: `revision`, and per earlier one `retained` or `{ migrated }`; a
// retained revision keeps its row (`rows`) and declaration (`geometry`) here.
export const SCENARIO_REVISIONS = {
  // Revision 2 moves the planets, giants and asteroids out past the distance at
  // which a planet can circle this pair for long (Holman and Wiegert 1999,
  // AJ 117, 621: 2.43 separations for masses 1.2 and 0.8 on a circular orbit),
  // and lets only the stars pull, as in their test-particle integrations: a
  // generated giant of up to 20 Jupiter masses no longer swallows a planet.
  // Revision 1 started the planets at 1.25 to 2.25 separations, inside it.
  'binary-star-system': {
    revision: 2,
    earlier: { 1: 'retained' },
    // Revision 1's row: mutual gravity on, and the zoom that framed its orbits.
    rows: {
      1: {
        ...SCENARIO_PRESETS['binary-star-system'],
        mutual_gravity: true,
        star_only_gravity: false,
        preset_zoom: 1.5,
      },
    },
    geometry: {
      // prettier-ignore
      1: { keep: ['Planet', 'GasGiant', 'BlackHole', 'Asteroid', 'Comet', 'NeutronStar', 'WhiteDwarf', 'Debris'], recenter: true, steps: [
        { rule: { name: 'circular-binary-stars', params: { massesSuns: [1.2, 0.8], separation: 120 } } },
        { rule: { name: 'orbital-population', params: { centralStars: 2, planetInner: 150, planetStep: 30, giantInner: 300, giantStep: 50, asteroidInner: 400, asteroidSpan: 100 } } },
      ] },
    },
  },
  // Revision 2 integrates with RK4 (Velocity Verlet drifted the tracer's Jacobi
  // constant by 3e-4 on its close pass) and lightens the tracer from 1e-9 to
  // 1e-12 of the pair's mass, so the stars' paths move by under 1e-9 of their
  // separation. The tracer still starts 0.6 separations out, at rest.
  'lagrange-point-lab': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: {
        ...SCENARIO_PRESETS['lagrange-point-lab'],
        integrator: 'Velocity Verlet',
        lagrange_tracer_fraction: 1e-9,
      },
    },
  },
  // Revision 2 spreads 40 asteroids over 350 to 600 units instead of 80 over
  // 350 to 450, where two could start overlapping under either review seed.
  'rogue-encounter': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: { 1: { ...SCENARIO_PRESETS['rogue-encounter'], num_asteroids: 80 } },
    geometry: {
      // prettier-ignore
      1: { keep: ['Star', 'Planet', 'GasGiant', 'BlackHole', 'Asteroid', 'Comet', 'NeutronStar', 'WhiteDwarf', 'Debris'], steps: [
        { rule: { name: 'orbital-population', params: { centralStars: 1, planetInner: 50, planetStep: 25, giantInner: 200, giantStep: 50, asteroidInner: 350, asteroidSpan: 100 } } },
        { body: { type: 'BlackHole', name: 'Rogue', from: { generated: 0, keepName: true }, at: { x: -800, y: 200 }, velocity: { x: 20, y: -5 } } },
      ] },
    },
  },
  // Revision 2 gives each star the 1.4 solar masses its card states (revision 1
  // weighed 1,400 solar masses each: the row's mass was multiplied twice) and
  // starts the pair 100 units apart at 0.75 units a time unit each, a bound
  // orbit whose periapsis is 2.7 units, inside contact (6 units). Revision 1's
  // 15 units a time unit was unbound at 1.4 solar masses.
  'neutron-star-collision': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: {
      // prettier-ignore
      1: { keep: ['Star', 'Planet', 'GasGiant', 'BlackHole', 'Asteroid', 'Comet', 'NeutronStar', 'WhiteDwarf', 'Debris'], place: [{ rule: { name: 'pin-pair', params: { type: 'NeutronStar', x: 50, speed: 15 } } }], steps: [{ rule: { name: 'name-pair', params: { type: 'NeutronStar', names: ['GW170817-A', 'GW170817-B'] } } }] },
    },
  },
  // Revision 2 starts the two dwarfs 160 units apart at 0.5 units a time unit
  // each. Revision 1 started them at 20 each: 40 relative against an escape speed near 5 for the
  // masses drawn (0.5 to 1.1 solar masses each), so the pair left at once; at
  // 0.5 the pair is bound for every drawn mass and its periapsis (about 4 to 10
  // units) is inside contact (16 units).
  'white-dwarf-binary': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: {
      // prettier-ignore
      1: { place: [{ rule: { name: 'pin-pair', params: { type: 'WhiteDwarf', x: 80, speed: 20 } } }] },
    },
  },
  slingshot: {
    revision: 2,
    earlier: { 1: 'retained' },
    // Revision 1: the default inspiral, which merged the pair by about t = 80,
    // and the generator's random layout.
    rows: {
      1: {
        ...SCENARIO_PRESETS.slingshot,
        orbit_decay_rate: 0.005,
        preset_zoom: 1.5,
      },
    },
    geometry: {
      // prettier-ignore
      1: { place: [{ rule: { name: 'inspiral-pair', params: { separation: 100, perturbation: 0.9 } } }] },
    },
  },
  // Revision 2 starts each famous comet on the ellipse of its table period with
  // its table perihelion (Halley a year short of perihelion), moves ISON and
  // Lovejoy out to 0.2 AU so they do not start inside the drawn Sun, and bounds
  // the step. Revision 1 started every comet at its table semi-major axis at
  // 0.7 of circular speed (e = 0.51 for all ten), with an unbounded step.
  'solar-system': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      // Revision 1's row: the table's, without the step bound.
      1: (() => {
        const row = { ...SCENARIO_PRESETS['solar-system'] };
        delete row.max_timestep;
        return row;
      })(),
    },
  },
  // Revision 2 keeps no two members within 300 units of each other (twice their
  // drawn radius of 150), so none starts in contact; revision 1 drew three or
  // four such pairs under the two review seeds. The draws are the same.
  'coma-cluster': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: {
      // prettier-ignore
      1: { steps: [{ rule: { name: 'bound-cluster', params: { members: 24, radius: 2600, memberMassSuns: 4, ellipticals: 6, concentration: 0.55, speedFloor: 0.55, speedSpread: 0.5 } } }] },
    },
  },
  // Revision 2 swaps 100 stars, 15 planets, 2 giants and 10 asteroids about a
  // 1 solar mass hole (150 pairs overlapping at the start, nothing a satellite)
  // for 150 satellites of 0.001 solar masses from the micro-star generator about
  // a 2,000 solar mass hole. Revision 1's row is kept whole.
  'alien-dyson-swarm-collapse': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      // prettier-ignore
      1: { num_black_holes: 1, bh_mass: 1, num_stars: 100, placement: 'Circular', sim_size: 'Medium', init_velocity: 30, velocity_stddev: 2, show_accretion_disk: false, show_bh_glow: true, sim_speed: 0.9, show_trails: true, trail_length: 18, enable_star_merging: false, preset_zoom: 1.5 },
    },
  },
  // Revision 2 opens at 5 times the speed instead of 60: one transfer was 0.54
  // seconds of play at 60 frames a second, too fast to plan a burn by hand.
  // The world and the lesson, which sets its own speed, are unchanged.
  'orbital-transfer-lab': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: { 1: { ...SCENARIO_PRESETS['orbital-transfer-lab'], sim_speed: 60 } },
  },
  // Revision 2 moves every body that starts in contact out of it, as the
  // nursery's does (3 pairs under seed 'audit' in revision 1), changing no speed
  // and drawing nothing more. Revision 1's declaration has no placement step.
  'galactic-collision': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 gives Venus, Mars and Ceres their published masses, 0.815, 0.107
  // and 1.6e-4 Earth masses; revision 1 weighed all four worlds at one Earth
  // mass. Star-only gravity ignores them, so no orbit differs; the inspector
  // reads them.
  'habitable-zone-lab': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: {
      // prettier-ignore
      1: { keep: ['Star'], steps: [
      { body: { type: 'Star', name: 'Sun', mass: { suns: 1 }, from: { generated: 0 }, at: { x: 0, y: 0 }, velocity: { x: 0, y: 0 }, set: { luminosityInSuns: 1, radiusInSuns: 1, temperature: 5772, spectralType: 'G2V', radius: 6, baseColor: '#ffd27f', showHabitableZone: true, persistent: true } } },
      { body: { type: 'Planet', name: 'Venus', mass: { earths: 1 }, from: { generated: 0 }, orbit: { around: 'Sun', distance: { au: 0.723 }, angle: { rad: 0.4 } }, set: { radius: 4.6, baseColor: '#e8c39e', persistent: true } } },
      { body: { type: 'Planet', name: 'Earth', mass: { earths: 1 }, from: { generated: 1 }, orbit: { around: 'Sun', distance: { au: 1 }, angle: { rad: 1.9707963267948965 } }, set: { radius: 4.8, baseColor: '#6ec6ff', persistent: true } } },
      { body: { type: 'Planet', name: 'Mars', mass: { earths: 1 }, from: { generated: 2 }, orbit: { around: 'Sun', distance: { au: 1.524 }, angle: { rad: 3.541592653589793 } }, set: { radius: 3.6, baseColor: '#d9744a', persistent: true } } },
      { body: { type: 'Planet', name: 'Ceres', mass: { earths: 1 }, from: { generated: 3 }, orbit: { around: 'Sun', distance: { au: 2.77 }, angle: { rad: 5.11238898038469 } }, set: { radius: 2.4, baseColor: '#9aa3b5', persistent: true } } },
      ] },
    },
  },
  // Revision 2 moves every body that starts in contact with another out of it
  // (94 pairs under the review seeds in revision 1), changing no speed and
  // drawing nothing more. Revision 1's declaration has no placement step.
  'stellar-nursery': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 moves every body that starts in contact out of it, as the
  // nursery's does (3 and 4 pairs in the Supermassive Core, 14 and 6 in the
  // Stellar Graveyard, 2 and 0 in the Compact Object Zoo, 10 and 22 in the Micro
  // BH Swarm under the review seeds), changing no speed and drawing nothing more.
  // Revision 1's declaration has no placement step.
  'supermassive-bh': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
  'stellar-graveyard': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
  'micro-bh-swarm': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
  // The zoo's three black holes also weigh 6, 12 and 24 solar masses on every
  // load; revision 1 drew all three at the default 10 and a new draw each time.
  'compact-object-zoo': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['compact-object-zoo'] };
        delete row.use_individual_bh_masses;
        delete row.bh_masses;
        return row;
      })(),
    },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 sets the `bh_layout` of the row: the four holes at the corners of
  // a square 600 units across with the stars in a cluster at its centre, then
  // every body out of contact (13 and 24 pairs overlapping in revision 1 under
  // the review seeds, the holes at random and the stars spread over the same
  // field). Revision 1's row has no layout.
  'hungry-hungry-holes': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['hungry-hungry-holes'] };
        delete row.bh_layout;
        return row;
      })(),
    },
  },
  // Revision 2 sets the `bh_layout` of the row: the planets, giants and
  // asteroids on an annulus 60 to 240 units about the neutron star, each moving
  // straight out at a speed in proportion to its distance (50 at 180 units), and
  // nothing in contact. Revision 1 drew them at random about the star at the
  // speed of a circular orbit (half moved outward; 7 and 12 pairs overlapping).
  'supernova-remnant': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['supernova-remnant'] };
        delete row.bh_layout;
        return row;
      })(),
    },
  },
  // Revision 2 lets the three small holes move (`bh_behavior: 'Orbiting'`) and
  // bounds the step at 0.05, 200 steps an orbit of the innermost (period 12.1).
  // Revision 1's holes were Static, so they never moved and could not perturb one
  // another, at the page's step of 0.075 (162 steps an orbit).
  'black-hole-billiards': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['black-hole-billiards'] };
        delete row.bh_behavior;
        delete row.max_timestep;
        return row;
      })(),
    },
  },
  // Revision 2 swaps the 30 planets and 60 asteroids for 90 stars (the stars of a
  // dense population; 5 gas giants, 2 neutron stars and 8 white dwarfs stay) and
  // moves every body out of contact (6, 14 and 11 pairs overlap under the review
  // seeds with the stars). Revision 1: no stars, and the hole held 97.7% of the mass.
  'intermediate-mass-bh': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['intermediate-mass-bh'] };
        delete row.num_stars;
        row.num_planets = 30;
        row.num_asteroids = 60;
        return row;
      })(),
    },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 adds 20 stars (the S-stars of the card: S2, S12 ... are now Star
  // bodies), puts S2 on its published orbit with its distances scaled by 0.098
  // (period 16.0 years, eccentricity 0.8839) and moves every body out of contact.
  // Revision 1 had no star, so no S-star name landed, and every orbit was circular.
  'sagittarius-a': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['sagittarius-a'] };
        delete row.num_stars;
        return row;
      })(),
    },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 adds 20 stars, moves every body out of contact, and names nothing
  // for a body it does not hold: revision 1 named ten planets for circumbinary
  // planets and, with a star, two stars as binaries, about a lone hole.
  'galactic-center': {
    revision: 2,
    earlier: { 1: 'retained' },
    rows: {
      1: (() => {
        const row = { ...SCENARIO_PRESETS['galactic-center'] };
        delete row.num_stars;
        return row;
      })(),
    },
    geometry: { 1: { place: [] } },
  },
  // Revision 2 starts the 50 stars at 0.7 of the circular speed about the hole
  // instead of at it (an ellipse of periapsis about half the start), as the card's
  // infall needs. Revision 1's stars were circular.
  'quasar-cannon': {
    revision: 2,
    earlier: { 1: 'retained' },
    geometry: { 1: { place: [] } },
  },
};
const REVISED = id => Object.hasOwn(SCENARIO_REVISIONS, id);
export const currentRevision = id =>
  REVISED(id) ? SCENARIO_REVISIONS[id].revision : 1;
/** The preset row an earlier revision keeps (undefined: the table's row). */
export const rowFor = (id, revision) =>
  REVISED(id) ? SCENARIO_REVISIONS[id].rows?.[revision] : undefined;
/** The declaration an earlier revision keeps (undefined: the current one). */
export const geometryFor = (id, revision) =>
  REVISED(id) ? SCENARIO_REVISIONS[id].geometry?.[revision] : undefined;
export const linkVersionOf = payload => (payload.r >= 2 ? 3 : VERSION);
/** Version 3 and `r` from revision 2 on, else as it is. */
export const withRevision = (payload, revision) =>
  revision >= 2 ? { ...payload, v: 3, r: revision } : payload;
/** A setup for an id: `revision` only from 2 on, so old files keep their bytes. */
export const setupFor = (id, old) => {
  const out = { ...old, scenario: id };
  delete out.revision;
  const rev = currentRevision(scenarioId(id) ?? id);
  return rev >= 2 ? { ...out, revision: rev } : out;
};

// Where a payload came from, beside it so a JSON clone cannot carry it.
const ORIGINS = new WeakMap();
export const markOrigin = (payload, origin) => (
  ORIGINS.set(payload, origin),
  payload
);

/**
 * Which revision a payload means, and the notice a migrated one needs. By
 * origin, never by `v`: a setup means the current revision, anything else the
 * revision it states (`r` at version 3), else 1. Throws for a newer one.
 */
export function resolveRevision(payload, origin) {
  const mark = ORIGINS.get(payload);
  origin = (origin === 'setup' && mark) || origin || mark || 'link';
  const id = scenarioId(payload.s) ?? payload.s;
  const now = currentRevision(id);
  if (origin === 'setup') return { revision: now, notice: null };
  const asked = payload.v >= 3 ? payload.r : 1;
  if (!Number.isInteger(asked) || asked < 1) throw new Error(INCOMPLETE);
  if (asked > now) throw new Error(NEWER);
  if (asked === now) return { revision: now, notice: null };
  const how = SCENARIO_REVISIONS[id].earlier?.[asked];
  return how === 'retained'
    ? { revision: asked, notice: null }
    : { revision: now, notice: how?.migrated ?? { en: '', es: '' } };
}

// Above this the link starts getting refused or line-wrapped by mail clients,
// LMS text fields and chat apps. Browsers themselves handle far more, so this
// is a warning threshold rather than a limit.
export const COMFORTABLE_URL_LENGTH = 8000;

/** The most a link may inflate to (Prompt 67): a course link is a sixth. */
export const MAX_INFLATED_BYTES = 8 * COMFORTABLE_URL_LENGTH;
/** Why a link was not made, in both languages (see encodeTagged). */
export const ENCODE_TOO_LARGE = Object.freeze({
  en: 'This is too large to carry in a link. Save it as a file instead.',
  es: 'Esto es demasiado grande para un enlace. Guárdalo como archivo.',
});
const TOO_LARGE =
  'That link holds more than a link can carry. Ask for it as a file.';

// --- base64url ---------------------------------------------------------------

function bytesToBase64Url(bytes) {
  let bin = '';
  // Chunked: String.fromCharCode(...bytes) blows the argument limit somewhere
  // around 100k bodies' worth of payload, and fails as a RangeError that looks
  // nothing like the actual cause.
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(text) {
  const padded = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// --- Compression -------------------------------------------------------------
// CompressionStream is in every current browser. Where it is missing the
// payload simply goes uncompressed and the marker byte says so, so a link made
// in one browser always opens in the other.

/**
 * Drain a stream into one Uint8Array.
 *
 * Read with a reader rather than `new Response(stream).arrayBuffer()`: that is
 * the shorter spelling, but it drags in the Fetch API for what is a two-line
 * concatenation, and it is missing in enough non-browser environments to make
 * the compression path silently fall back: including the one the tests run
 * in, where it would have hidden this code from them entirely.
 */
async function drain(stream, max = Infinity) {
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.length;
    // Stopped while reading: a bomb is never inflated in full.
    if (total > max) {
      reader.cancel().catch(() => {});
      throw Object.assign(new Error(TOO_LARGE), { code: 'tooLarge' });
    }
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}

async function deflate(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const writer = cs.writable.getWriter();
    writer.write(bytes);
    writer.close();
    return await drain(cs.readable);
  } catch {
    return null;
  }
}

async function inflate(bytes) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('This browser cannot read compressed links.');
  }
  try {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    // Errors surface on the read side, which reports them.
    writer.write(bytes).catch(() => {});
    writer.close().catch(() => {});
    return await drain(ds.readable, MAX_INFLATED_BYTES);
  } catch (err) {
    if (err?.code === 'tooLarge') throw err;
    // Most likely half a URL: mail and chat wrap long ones. Say so.
    throw new Error(INCOMPLETE);
  }
}

// --- Number hygiene ----------------------------------------------------------

/**
 * Significant figures a written world keeps: here and in the pack compiler
 * (js/scenarioPack.js), one policy. Why twelve: FORMATS.md.
 */
export const LINK_PRECISION = 12;

/** One number as a link writes it. */
export const linkNumber = v => Number(v.toPrecision(LINK_PRECISION));

/**
 * Round every number in a value to the link's precision, recursively. The
 * noise digits float arithmetic leaves (123.40000000000001) cost bytes and
 * compress badly; nobody sees them.
 */
function trim(value) {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return 0;
    if (value === 0) return 0;
    return linkNumber(value);
  }
  if (Array.isArray(value)) return value.map(trim);
  if (value && typeof value === 'object') {
    const out = {};
    for (const k of Object.keys(value)) out[k] = trim(value[k]);
    return out;
  }
  return value;
}

// --- Settings deltas ---------------------------------------------------------

/**
 * The settings a scenario produces on its own, with nothing customized.
 *
 * applyPreset() resets to defaults and then applies the scenario, so running
 * it against a scratch object reproduces exactly what a fresh load of that
 * scenario would give. Anything the live settings hold beyond this is a
 * deliberate change by the author and is the only part worth transmitting.
 *
 * @param {string} scenario - Scenario id, or a key it was known by
 * @param {Object} DEFAULT_SETTINGS - The baseline settings object
 * @param {number} [revision] - The revision's row; the current one by default
 * @returns {Object} Settings as the scenario alone would leave them
 */
export function pristineSettingsFor(scenario, DEFAULT_SETTINGS, revision) {
  const scratch = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  scratch.preset_scenario = scenario;
  // A scratch view object, so probing the preset cannot move the real camera.
  const scratchView = { zoom: 1, pan: { x: 0, y: 0 } };
  // A probe is nobody's rebuild: it must not change what applyPreset carries.
  const remembered = resetPresetMemory();
  try {
    const id = scenarioId(scenario) ?? scenario;
    applyPreset(
      scratch,
      DEFAULT_SETTINGS,
      scratchView,
      rowFor(id, revision ?? currentRevision(id))
    );
  } catch (err) {
    console.warn('Could not derive baseline settings for', scenario, err);
  }
  resetPresetMemory(remembered);
  // applyPreset signs off by setting preset_scenario to 'None', a sentinel that
  // stops the preset re-applying on every later settings change. Left alone it
  // would make this baseline claim to be a different scenario than the one it
  // describes, and every delta would then be computed against the wrong thing.
  scratch.preset_scenario = scenario;
  return scratch;
}

/**
 * Settings that differ from what the scenario alone would produce.
 *
 * The scenario is passed in rather than read from settings.preset_scenario,
 * which holds the 'None' sentinel applyPreset leaves behind and so names no
 * scenario at all once one has been loaded.
 *
 * @param {Object} settings - Live settings
 * @param {Object} DEFAULT_SETTINGS - Baseline settings object
 * @param {string} scenario - The scenario actually on screen
 * @param {number} [revision] - The revision the world was built at
 * @returns {Object} Only the changed keys
 */
export function settingsDelta(settings, DEFAULT_SETTINGS, scenario, revision) {
  const base = pristineSettingsFor(scenario, DEFAULT_SETTINGS, revision);
  const delta = {};
  for (const key of Object.keys(settings)) {
    // Carried separately in the payload; duplicating it wastes bytes.
    if (key === 'preset_scenario') continue;
    // The reader's view of the world, not part of it.
    if (key === 'drawing_style') continue;
    const a = JSON.stringify(trim(settings[key]));
    const b = JSON.stringify(trim(base[key]));
    if (a !== b) delta[key] = trim(settings[key]);
  }
  return delta;
}

/**
 * Settings no link pins: where the world is looked at from, and the reader's own
 * device. A link that pinned them would overwrite what the person opening it
 * chose for their own screen. A key the scenario's row sets is pinned whatever
 * it is: the row chose it for this world.
 */
const NOT_PINNED = new Set([
  'preset_scenario',
  'quality_tier',
  // How the world is drawn is the reader's view, never part of a world.
  'drawing_style',
  'target_fps',
  'adaptive_detail',
  'chart_update_hz',
]);
const READER_PREFERENCES = new Set([
  'body_labels',
  'follow_mode',
  'sticky_dir_only_angle_deg',
  'snap_min_speed',
  'preview_gravity_boost',
]);

/**
 * The settings a new link records in full (its `k`), so that a later correction
 * to the scenario's preset row cannot change what the link rebuilds
 * (D-R4-479-01).
 *
 * Every setting that can change a number the world computes (the rule the A/B
 * bench uses to count a variable, `isVariableKey`) and every key the scenario's
 * row sets, at the value the world was built with. A key the row leaves at the
 * default is recorded too: a correction that adds a key to the row would
 * otherwise reach an old link through the key it never recorded. An older
 * reader ignores `k`, and reads the link by its row and `d` as it always did.
 *
 * @param {Object} settings - Settings as the world was built
 * @param {string} scenario - The scenario on screen
 * @param {number} [revision] - The revision the world was built at
 * @returns {Object} Key to value, each exactly as the world holds it
 */
export function pinnedSettings(settings, scenario, revision) {
  const id = scenarioId(scenario) ?? scenario;
  const row =
    rowFor(id, revision ?? currentRevision(id)) ?? SCENARIO_PRESETS[id] ?? {};
  const out = {};
  for (const key of Object.keys(settings)) {
    if (NOT_PINNED.has(key)) continue;
    // Not rounded: a setting such as 1/30 is applied over the build's own value
    // of it, and rounding it would change the world in the thirteenth digit.
    // JSON writes the shortest text that reads back exactly, so a round setting
    // costs what it always did.
    if (
      Object.hasOwn(row, key) ||
      (isVariableKey(key) && !READER_PREFERENCES.has(key))
    )
      out[key] = settings[key];
  }
  return out;
}

// --- Bodies ------------------------------------------------------------------

// Fields worth carrying. Everything else in get_state() is either derivable
// (radius follows from mass), cosmetic per-frame state (accretion intensity),
// or restored by the constructor when set_state leaves it alone.
const BODY_FIELDS = [
  'type',
  'pos',
  'vel',
  'mass',
  'radius',
  'name',
  'massInSuns',
  'massInEarths',
  'baseColor',
  // A planet's identity for the drawing: the Earth, the Moon, and a world that
  // keeps one face toward its primary. True or absent, so only those pay.
  // Additive and optional, like the fields below: a link made before them draws
  // those worlds as generic planets, as it did; a build that predates them
  // drops them and keeps the planet.
  'isEarth',
  'isMoon',
  'faceLocked',
  // The modeled stellar properties. Every one is null on a star nobody has
  // modeled - which is every star the sandbox generates - and packBody drops
  // nulls, so this costs a generated star nothing and only a star built from a
  // catalog or an evolutionary track pays for them.
  //
  // Additive and optional, so no version bump: a link made before these
  // existed simply has none of them and restores with nulls, which is the
  // correct description of a star nobody modeled. A link made after them and
  // opened by a build that predates them would have them dropped by that
  // build's own allowlist, losing the modeling and keeping the star. Neither
  // direction can produce a wrong number, which is the test for whether a
  // field needs a version.
  //
  // `initialMassInSuns` is deliberately absent: nothing in the sandbox changes
  // a star's mass in place - a merger builds a new object - so it is exactly
  // `massInSuns` on restore, and set_state fills it in from there.
  'temperature',
  'luminosityInSuns',
  'radiusInSuns',
  'spectralType',
  'stellarPhase',
  'ageYr',
  // How a black hole is drawn: its environment, the disk's inclination and
  // position angle, the flow direction and the jet strength. Six small values
  // on one object type and absent everywhere else, so nothing but a black hole
  // pays for them.
  //
  // Additive and optional, like the stellar fields above. A link made before
  // this existed carries no appearance, and set_state gives that black hole a
  // deterministic one from its id - or converts an explicit jet_orientation if
  // the link had one, which is the documented path for older links.
  'appearance',
  'jet_orientation',
  // Whether a galaxy is spiral or elliptical: what the inspector reports and
  // how it is drawn. Only a galaxy has it. A link made before galaxies
  // travelled at all has none of them to restore.
  'galaxyType',
  // GasGiant.set_state copies both, so without them a restored gas giant had
  // no massInJupiters and no giant type. Additive, like the fields above.
  'massInJupiters',
  'giantType',
  // A neutron star's pulsar status and spin. Without them a restored star got
  // the defaults (a pulsar, 1 s, phase 0, field 0.5) whatever it had been.
  // `pulsarDeclared` is carried only when a scenario named the pulsar. Additive
  // and optional: a link made before them restores as it always did.
  'isPulsar',
  'pulsarDeclared',
  'pulsar_period',
  'pulsar_phase',
  'magnetic_field_strength',
  // A body the model holds as one kind and draws as another (the Galilean
  // scenario's Jupiter). Additive and optional: only a body that has one
  // carries it, and a link made before it existed draws as its kind.
  'drawAs',
];

/**
 * Reduce a body's saved state to the parts worth transmitting.
 *
 * `id` is carried only when asked for. A share link does not need it - the
 * bodies are rebuilt in order and nothing downstream refers to them by number
 * - and it is four wasted characters per body in a payload that pays for every
 * one. The A/B bench does need it: a measurement that names "body 7" has to
 * mean the same body after the state is restored, or Run B measures something
 * else and says nothing about it. set_state() honors an incoming id, so
 * carrying it here is the whole of identity preservation.
 *
 * @param {Object} s - Result of a body's get_state()
 * @param {Object} [opts]
 * @param {boolean} [opts.withId] - Carry the object's stable id
 * @returns {Object} Trimmed state
 */
export function packBody(s, { withId = false } = {}) {
  const out = {};
  for (const f of BODY_FIELDS) {
    if (s[f] !== undefined && s[f] !== null) out[f] = trim(s[f]);
  }
  // Only when set: the mark that once kept a body from the distance cull.
  if (s.persistent === true) out.persistent = true;
  // A planet's kind of surface (rocky, icy, gaseous) decides its default colour
  // and markings. A rebuilt planet is rocky unless its state says otherwise, so
  // 'rocky' is not carried and a link pays only for the others.
  if (s.type === 'Planet' && s.density && s.density !== 'rocky')
    out.density = s.density;
  if (withId && Number.isFinite(s.id)) out.id = s.id;
  return out;
}

/**
 * A lesson's setup as a link payload, so a step cannot set up a state that could
 * not be handed out as a URL. A shipped setup means the current revision; one
 * that states `revision` came from a file and means that, read as text.
 * @param {Object} setup - From a step definition
 * @returns {Object} Payload for applyShareState
 */
export function payloadFromSetup(setup) {
  const said = 'revision' in setup;
  const payload = withRevision(
    {
      v: 1,
      s: setup.scenario,
      seed: formatSeed(normalizeSeed(setup.seed ?? setup.scenario)),
    },
    said
      ? setup.revision
      : currentRevision(scenarioId(setup.scenario) ?? setup.scenario)
  );
  if (setup.settings) payload.d = { ...setup.settings };
  if (setup.camera) {
    payload.c = [
      setup.camera.zoom ?? 1.5,
      setup.camera.pan?.x ?? 0,
      setup.camera.pan?.y ?? 0,
    ];
  }
  if (setup.paused) payload.p = 1;
  return markOrigin(payload, said ? 'link' : 'setup');
}

// --- Encode / decode ---------------------------------------------------------

/**
 * Settings that changed between two snapshots.
 * @param {Object} from - Earlier settings
 * @param {Object} to - Later settings
 * @returns {Object} Only the keys that differ
 */
export function diffSettings(from, to) {
  const out = {};
  if (!from || !to) return out;
  for (const key of Object.keys(to)) {
    if (key === 'preset_scenario' || key === 'drawing_style') continue;
    if (JSON.stringify(trim(to[key])) !== JSON.stringify(trim(from[key]))) {
      out[key] = trim(to[key]);
    }
  }
  return out;
}

const allSettings = settings => {
  const out = {};
  for (const k of Object.keys(settings))
    if (
      k !== 'preset_scenario' &&
      k !== 'quality_tier' &&
      k !== 'drawing_style'
    )
      out[k] = trim(settings[k]);
  return out;
};

/**
 * Build the payload object for a simulation.
 *
 * Settings are carried in two parts, because *when* a setting was applied
 * changes the world it produces. Scenario generation reads some settings: * Kepler's 2nd Law computes its launch velocities from the gravitational
 * constant, while others, gravity among them, can also be changed afterwards
 * and take effect live without a rebuild. A link that collapsed both into one
 * set would rebuild "a circular orbit at G = 8" where the author had "a
 * circular orbit at G = 1, with gravity later turned up to 8": the same
 * numbers describing a quite different experiment.
 *
 * So `d` holds the settings as they stood when the world was generated and is
 * applied during the rebuild, and `a` holds what the author changed afterwards
 * and is applied once the bodies exist.
 *
 * @param {Object} opts
 * @param {string} opts.scenario - Scenario id (or a key it was known by), or 'None'
 * @param {number} opts.seed - Seed that generated the world
 * @param {Object} opts.settings - Live settings
 * @param {Object} [opts.generationSettings] - Settings as of the last build
 * @param {Object} opts.DEFAULT_SETTINGS - Baseline settings
 * @param {Object} [opts.camera] - {zoom, pan:{x,y}}; omitted if not wanted
 * @param {Array}  [opts.bodies] - Packed bodies; omitted for a seeded link
 * @param {boolean} [opts.paused] - Whether to open paused
 * @param {Object} [opts.extras] - Experiment extras; see experiments/canonicalState.js
 * @param {Object} [opts.experiment] - An A/B setup to reproduce; see below
 * @param {number} [opts.revision] - The world's revision; the current one by default
 * @param {boolean} [opts.record] - For a stored record: from revision 2 `d` holds every setting
 * @param {boolean} [opts.pinSettings] - For a link: `k` records the physics settings as built (pinnedSettings)
 * @returns {Object} Payload
 */
export function buildPayload({
  scenario,
  seed,
  settings,
  generationSettings,
  DEFAULT_SETTINGS,
  camera,
  bodies,
  paused,
  extras,
  experiment,
  revision,
  record,
  pinSettings,
}) {
  // By id; 'None' stays 'None'.
  const s = scenarioId(scenario) ?? scenario;
  const rev = revision ?? currentRevision(s);
  const payload = withRevision({ v: VERSION, s, seed: formatSeed(seed) }, rev);
  const atBuild = generationSettings || settings;
  const whole = record && rev >= 2;
  const delta = whole
    ? allSettings(atBuild)
    : settingsDelta(atBuild, DEFAULT_SETTINGS, scenario, rev);
  if (Object.keys(delta).length) payload.d = delta;
  // The settings as the world was built, beside what the author changed: a
  // later correction to the scenario's row cannot reach them (D-R4-479-01).
  // Apart from `d` so that a reader which opens a corrected scenario under a
  // notice (a migrated revision) can leave them out and still apply the
  // author's own changes.
  if (pinSettings && !whole) {
    const kept = {};
    for (const [key, value] of Object.entries(
      pinnedSettings(atBuild, scenario, rev)
    ))
      if (!(key in delta)) kept[key] = value;
    if (Object.keys(kept).length) payload.k = kept;
  }
  if (generationSettings) {
    const after = diffSettings(generationSettings, settings);
    if (Object.keys(after).length) payload.a = after;
  }
  if (camera) {
    payload.c = [
      trim(camera.zoom),
      trim(camera.pan?.x ?? 0),
      trim(camera.pan?.y ?? 0),
    ];
  }
  if (bodies && bodies.length) payload.b = bodies;
  if (paused) payload.p = 1;
  // The clock, the frame, the observer and the tools an experiment has to
  // restore. Written by experiments/canonicalState.js:withExtras(), which owns
  // the shape; this only carries it. A reader that does not know the key
  // ignores it, which is what keeps older builds able to open a newer link.
  if (extras && Object.keys(extras).length) payload.x = extras;
  // An A/B experiment's *definition*: what was measured and what one variable
  // was changed between the runs. Deliberately not the recorded samples - a
  // link is for reproducing the setup, and two runs of numbers belong in the
  // CSV, not in an address bar.
  if (experiment && Object.keys(experiment).length) payload.xp = experiment;
  return payload;
}

/**
 * Encode a payload to the string that goes after the '#'.
 * @param {Object} payload - From buildPayload
 * @returns {Promise<string>} Fragment text
 */
export async function encodePayload(payload) {
  return encodeTagged('', linkVersionOf(payload), payload);
}

/**
 * Encode any object into a fragment, with a tag saying what it is.
 *
 * The deflate-or-not choice and the base64url alphabet are the same for every
 * kind of link this application makes, and there is no reason for a second
 * copy of either. The tag goes in front of the version so that a reader - and
 * hasSharedLink() - can tell an assignment from a world without decoding it,
 * and so that the world format stays exactly what it was: its tag is the empty
 * string, which is what every link already in existence has.
 *
 * @param {string} tag - Kind marker, letters only; '' for a world
 * @param {number} version - Schema version of the payload
 * @param {Object} payload - Anything JSON can carry
 * @returns {Promise<string>} Fragment text, without the '#'
 */
export async function encodeTagged(tag, version, payload) {
  const json = JSON.stringify(payload);
  const raw = new TextEncoder().encode(json);
  // The reader refuses a link that inflates past MAX_INFLATED_BYTES, so do not
  // make one it would refuse to open.
  if (raw.length > MAX_INFLATED_BYTES)
    throw Object.assign(new Error(ENCODE_TOO_LARGE.en), {
      code: 'tooLarge',
      messages: ENCODE_TOO_LARGE,
    });
  const packed = await deflate(raw);
  // Compression can lose on very short payloads: deflate has overhead and a
  // 120-byte seeded link has little to find. Keep whichever is shorter.
  if (packed && packed.length < raw.length) {
    return `${tag}${version}z${bytesToBase64Url(packed)}`;
  }
  return `${tag}${version}r${bytesToBase64Url(raw)}`;
}

/**
 * JSON.parse for a link's payload or a file the studios open, refusing a prototype key or nesting past
 * 24 deep, as js/platform/common.js parseDocument does for a file. A copy
 * because this module is on every page's start-up path and that one is not:
 * a link's size is already capped by MAX_INFLATED_BYTES, so what is left to
 * check is its shape. tests/hostileInput.test.js holds the two to the same
 * fixtures.
 * @param {string} text
 * @param {boolean} [allowKeys] - A prototype key passes, for a reader whose
 *   validator already refuses one and says which
 * @returns {*} The parsed value; throws a SyntaxError with code 'notPlainData'
 */
export function parseDocument(text, allowKeys = false) {
  const value = JSON.parse(text);
  const plain = (v, depth) =>
    typeof v !== 'object' || v === null
      ? typeof v !== 'number' || Number.isFinite(v)
      : depth > 0 &&
        Object.keys(v).every(
          k =>
            (allowKeys ||
              (k !== '__proto__' &&
                k !== 'constructor' &&
                k !== 'prototype')) &&
            plain(v[k], depth - 1)
        );
  if (!plain(value, 24))
    throw Object.assign(new SyntaxError('not plain data'), {
      code: 'notPlainData',
    });
  return value;
}

/**
 * Decode a tagged fragment, refusing one of the wrong kind.
 *
 * @param {string} tag - The kind expected
 * @param {string} fragment - Text after the '#'
 * @param {number} maxVersion - Highest schema this build understands
 * @returns {Promise<{version: number, payload: Object}>} What it held
 */
export async function decodeTagged(tag, fragment, maxVersion) {
  const text = String(fragment || '').replace(/^#/, '');
  const pattern = new RegExp(`^${tag}(\\d+)([zr])([\\s\\S]*)$`);
  const match = pattern.exec(text);
  if (!match) throw new Error('wrongKind');
  const version = Number(match[1]);
  if (!(version >= 1)) throw new Error('wrongKind');
  if (version > maxVersion) throw new Error('newerVersion');
  const bytes = base64UrlToBytes(match[3]);
  let raw;
  try {
    raw = match[2] === 'z' ? await inflate(bytes) : bytes;
  } catch (err) {
    if (err?.code === 'tooLarge') throw new Error('tooLarge');
    throw err;
  }
  if (!raw) throw new Error('corrupt');
  let payload;
  try {
    payload = parseDocument(new TextDecoder().decode(raw));
  } catch {
    throw new Error('corrupt');
  }
  return { version, payload };
}

// Settings renamed since a link or a save was written (neither carried a
// version for it, so every record is read through migrateSettings): the
// American-spelling pass, and two misspellings it deployed.
const RENAMED_SETTINGS = Object.freeze({
  trail_colour_mode: 'trail_color_mode',
  realiztic_disk_physics: 'realistic_disk_physics',
  habitable_zone_optimizm: 'habitable_zone_optimism',
});

/**
 * Rewrite old setting names in settings a link or a save carried.
 *
 * @param {object} stored - Settings as stored
 * @returns {object} The same settings under the names the code reads
 */
export function migrateSettings(stored) {
  if (!stored || typeof stored !== 'object') return stored;
  const out = { ...stored };
  for (const [was, now] of Object.entries(RENAMED_SETTINGS)) {
    if (!(was in out)) continue;
    if (!(now in out)) out[now] = out[was];
    delete out[was];
  }
  return out;
}

/**
 * Decode a fragment back to a payload.
 *
 * Throws with a message fit to show a user: a mangled link is the most likely
 * failure here (mail clients wrap long URLs) and "that link looks incomplete"
 * is more use than a SyntaxError.
 *
 * @param {string} fragment - Text after the '#', with or without a 'g=' prefix
 * @returns {Promise<Object>} Payload
 */
export async function decodePayload(fragment) {
  const text = String(fragment || '').replace(/^#/, '');
  const match = /^(\d+)([zr])(.*)$/s.exec(text);
  if (!match) throw new Error('That does not look like a Gravitas link.');

  const [, versionText, mode, body] = match;
  const version = Number(versionText);
  if (version > LINK_VERSION_READ) throw new Error(NEWER);

  let bytes;
  try {
    bytes = base64UrlToBytes(body);
  } catch {
    throw new Error(INCOMPLETE);
  }

  if (mode === 'z') bytes = await inflate(bytes);
  const json = new TextDecoder().decode(bytes);

  let payload;
  try {
    payload = parseDocument(json);
  } catch (err) {
    // The page that shows it says it in the reader's language by `code`
    // (js/share.js); this module stays free of the message catalog.
    throw Object.assign(
      new Error(
        err?.code === 'notPlainData'
          ? 'That link holds data Gravitas will not read.'
          : INCOMPLETE
      ),
      { code: err?.code === 'notPlainData' ? 'notPlainData' : 'incomplete' }
    );
  }
  if (!payload || typeof payload !== 'object' || !payload.s) {
    throw new Error('That link does not contain a simulation.');
  }
  // Out by id, from either version; a scenario this build lacks is refused
  // rather than built as the default world.
  if (payload.s !== 'None') {
    const id = scenarioId(payload.s);
    if (!id) {
      throw new Error(
        'That link names a scenario this version of Gravitas does not have. Reload the page and try again.'
      );
    }
    payload.s = id;
  }
  if (payload.a) payload.a = migrateSettings(payload.a);
  if (payload.d) payload.d = migrateSettings(payload.d);
  // Settings as built, which only this build reads (an older one ignores it).
  if (payload.k)
    if (typeof payload.k === 'object' && !Array.isArray(payload.k))
      payload.k = migrateSettings(payload.k);
    else delete payload.k;
  // Version 3 says its revision; an earlier version's payload cannot.
  if (version >= 3) payload.v = 3;
  else delete payload.r;
  if (version >= 3 && !(payload.r >= 2)) throw new Error(INCOMPLETE);
  // The prefix, not a stray `v` inside the text, says which revision rule applies.
  resolveRevision(version >= 3 ? payload : { ...payload, v: version }, 'link');
  return markOrigin(payload, 'link');
}

/**
 * Read the payload's seed back as an integer.
 * @param {Object} payload - Decoded payload
 * @returns {number} Unsigned 32-bit seed
 */
export const payloadSeed = payload => parseSeed(payload.seed);

/**
 * Assemble the full URL for a fragment.
 * @param {string} fragment - From encodePayload
 * @param {string} [base] - Base URL; defaults to the current page
 * @returns {string} Shareable URL
 */
export function shareUrl(fragment, base) {
  const origin =
    base || `${location.origin}${location.pathname}${location.search}`;
  return `${origin}#${fragment}`;
}

/**
 * Decide which kind of link to offer by default.
 *
 * The test is whether a seed can describe where this world came from, not
 * whether the world has since moved. A seeded link is never inaccurate: it
 * faithfully rebuilds the starting configuration, which is what an instructor
 * handing out an activity actually wants, and it does so in a tenth of the
 * characters. Elapsed time is deliberately not consulted: a scenario that has
 * been running for ten seconds while the author reads it still has a perfectly
 * good starting setup to share, and defaulting to a 2,000-character link there
 * would penalise the most common case in the name of a distinction the two
 * clearly-labeled options already draw.
 *
 * Once anything has been placed or edited by hand there is no starting setup a
 * seed reproduces, so the bodies have to travel with the link.
 *
 * @param {Object} opts
 * @param {boolean} opts.touched - Author added, removed or edited a body
 * @returns {'seeded'|'full'} Recommended kind
 */
export function chooseKind({ touched }) {
  return touched ? 'full' : 'seeded';
}
