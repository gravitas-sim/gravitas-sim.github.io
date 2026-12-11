// =============================================================================
// World kits: the modules the world build reads for only some scenarios
// -----------------------------------------------------------------------------
// Eight modules (the binary and gravity-assist laboratories, the ring and
// Roche-pass systems, the Solar System's comets, the slingshot star, HD 209458,
// TRAPPIST-1, the resonant systems) that every lesson fetched with its first
// world. The build stays synchronous and seeded, so what it needs is fetched
// first, from the scenario's declared geometry and preset (kitsFor), by
// whoever is about to build (initialize_simulation, js/world.js). A hint that
// misses costs a failed build and a round trip, never a wrong world: kit()
// throws KitMissing, guard() puts back what the build had read and builds
// again from the same seed. Headless callers that build directly call
// `await loadAllKits()` once.
// =============================================================================

/**
 * Literal import()s, so a bundler can give each kit a chunk of its own; the
 * second ask for one that failed goes to a new URL, as a browser keeps a failed
 * module URL for the life of the page (js/lesson/stageGate.js).
 */
const kitAt = (path, load) => n =>
  n ? import(new URL(`${path}?retry=${n}`, import.meta.url).href) : load();
const LOADERS = {
  binary: kitAt('../binaryOrbits.js', () => import('../binaryOrbits.js')),
  assist: kitAt('../gravityAssist.js', () => import('../gravityAssist.js')),
  tidal: kitAt('./tidalSystems.js', () => import('./tidalSystems.js')),
  comets: kitAt('./comets.js', () => import('./comets.js')),
  slingshot: kitAt('./slingshotStar.js', () => import('./slingshotStar.js')),
  exoplanets: kitAt(
    '../data/exoplanetSystems.js',
    () => import('../data/exoplanetSystems.js')
  ),
  trappist: kitAt('../data/trappist1.js', () => import('../data/trappist1.js')),
  resonance: kitAt(
    '../resonance/systems.js',
    () => import('../resonance/systems.js')
  ),
};

/** What a rule of a declared geometry reads, by rule name and by `published-system` name. */
const BY_RULE = { 'binary-lab': 'binary', 'gravity-assist': 'assist' };
const BY_SYSTEM = {
  'ring-gap': 'tidal',
  'roche-pass': 'tidal',
  hd209458: 'exoplanets',
  'trappist-1': 'trappist',
  galilean: 'resonance',
  'pluto-neptune': 'resonance',
  'jupiter-trojans': 'resonance',
};

/** The Ring Gap and Roche Pass geometry the engine table spreads into its own at start-up (their bodies are the tidal kit's). */
export const TIDAL_GEOMETRY = {
  // prettier-ignore
  'ring-gap': { recenter: true, steps: [{ rule: { name: 'published-system', params: { system: 'ring-gap' } } }] },
  // prettier-ignore
  'roche-pass': { recenter: true, steps: [{ rule: { name: 'published-system', params: { system: 'roche-pass' } } }] },
};

/** Their settings rows (G carries the distance), which the scenario table lists from start-up. */
const EMPTY = {
  num_black_holes: 0,
  num_stars: 0,
  num_planets: 0,
  num_gas_giants: 0,
  num_asteroids: 0,
  num_comets: 0,
  num_neutron_stars: 0,
  num_white_dwarfs: 0,
  enable_asteroids: false,
  placement: 'Empty',
  mutual_gravity: true,
  star_only_gravity: false,
  enable_star_merging: false,
  dynamic_object_properties: false,
  integrator: 'Velocity Verlet',
  show_scale_bar: false,
  show_elapsed_time: false,
};

export const RING_TIDE_PRESETS = {
  'ring-gap': {
    ...EMPTY,
    gravitational_constant: 10000,
    min_interaction_distance: 0.05,
    max_timestep: 0.1,
    sim_speed: 4,
    show_trails: false,
    preset_zoom: 3.8,
  },
  'roche-pass': {
    ...EMPTY,
    gravitational_constant: 3000,
    min_interaction_distance: 0.4,
    max_timestep: 0.02,
    sim_speed: 0.4,
    show_trails: true,
    trail_length: 40,
    preset_zoom: 2.6,
  },
};

/** A build reached for a kit that is not loaded. */
export class KitMissing extends Error {
  /** @param {string} kit */
  constructor(kit) {
    super(`scenario kit not loaded: ${kit}`);
    this.name = 'KitMissing';
    this.kit = kit;
  }
}

const loads = new Map();
const got = {};
const asked = {};

/**
 * A kit's module, fetched once however many ask, forgotten on failure so the
 * next ask fetches again.
 * @param {string} name
 * @returns {Promise<object>}
 */
function load(name) {
  if (!loads.has(name))
    loads.set(
      name,
      new Promise(resolve => resolve(LOADERS[name](asked[name] ?? 0))).then(
        m => (got[name] = m),
        err => {
          asked[name] = (asked[name] ?? 0) + 1;
          loads.delete(name);
          throw err;
        }
      )
    );
  return loads.get(name);
}

/** @param {string} name @returns {object} The kit's module @throws {KitMissing} */
export function kit(name) {
  if (!got[name]) throw new KitMissing(name);
  return got[name];
}

/** The names among `names` that are not loaded yet. */
export const missingKits = names => names.filter(n => !got[n]);

/** @param {string[]} names @returns {Promise<void>} */
export const loadKits = names => Promise.all(names.map(load)).then(() => {});

/**
 * Do `fn` once a build has finished: at once, or, where the build had to fetch
 * its kits first and returned a promise, when that settles; not at all if the
 * build did not happen (superseded, or its kits could not be fetched).
 * @template T
 * @param {number|Promise<number|null>} built - initialize_simulation's result
 * @param {() => T} fn
 * @returns {T|Promise<T|null>|null}
 */
export const whenBuilt = (built, fn) =>
  built?.then ? built.then(seed => (seed === null ? null : fn())) : fn();

let latest = 0;

/**
 * One world build with what it reads fetched first. Returns nothing when the
 * build ran; else a promise of `rebuild()`'s result (null when it did not
 * happen), made once the kits arrive. If a build reaches for a kit its hint
 * missed, the settings it had read (the preset is applied over them, a link's
 * are taken) are put back, so the rebuild starts where the first began.
 * @param {object} p
 * @param {string[]} p.needed - missingKits(kitsFor(...)) for the scenario
 * @param {object} p.settings - The live settings, restored in place
 * @param {[() => *, (v: *) => void]} p.pending - Get and put the settings a link holds for the build
 * @param {() => void} p.run - The seeded, synchronous build
 * @param {() => *} p.rebuild - Build again, once the kits are in
 * @param {(err: Error) => void} p.failed - A kit could not be fetched
 */
export function guard({ needed, settings, pending, run, rebuild, failed }) {
  // A build asked for after this one has begun supersedes it.
  const mine = ++latest;
  const later = names =>
    loadKits(names).then(
      () => (mine === latest ? rebuild() : null),
      err => (failed(err), null)
    );
  if (needed.length) return later(needed);
  const held = [JSON.stringify(settings), pending[0]()];
  try {
    run();
  } catch (err) {
    if (!(err instanceof KitMissing)) throw err;
    for (const k of Object.keys(settings)) delete settings[k];
    Object.assign(settings, JSON.parse(held[0]));
    pending[1](held[1]);
    return later([err.kit]);
  }
  return undefined;
}

/** Forget what was fetched, so a test can start from nothing. */
export const forgetKits = () => {
  loads.clear();
  for (const name of Object.keys(got)) delete got[name];
  for (const name of Object.keys(asked)) delete asked[name];
};

/** Every kit: for a headless caller that builds worlds directly. */
export const loadAllKits = () => loadKits(Object.keys(LOADERS));

/**
 * The kits a scenario's build will read, from its declaration and its preset
 * row (a laboratory or system in its geometry, comets, the slingshot star). A
 * superset costs a request; a miss costs a round trip (see guard).
 * @param {object} [declared] - A geometry declaration (`place` and `steps`)
 * @param {object} [preset] - The scenario's settings row
 * @returns {string[]} Kit names
 */
export function kitsFor(declared, preset) {
  const out = new Set();
  if (preset?.num_comets > 0) out.add('comets');
  if (preset?.test_star_slingshot) out.add('slingshot');
  const walk = v => {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach(walk);
    if (BY_RULE[v.name]) out.add(BY_RULE[v.name]);
    if (v.name === 'published-system' && BY_SYSTEM[v.params?.system])
      out.add(BY_SYSTEM[v.params.system]);
    Object.values(v).forEach(walk);
  };
  walk(declared);
  return [...out];
}
