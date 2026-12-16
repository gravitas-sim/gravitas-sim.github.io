// =============================================================================
// The lesson instrument registry
// -----------------------------------------------------------------------------
// A widget is a canvas, some controls and a readout. Lessons name one by id and
// the engine in investigations.js renders it; this file is the single place
// that knows which ones exist, so a lesson never imports a widget directly.
//
// The shape a widget can take:
//
//   controls    sliders, each {id, label, unit, min, max, step, value, decimals}
//   presets     buttons that set several controls at once, with a note
//   actions     buttons that do something: {id, label}, handled by act()
//   compute(v)  derived quantities, shared by draw and readout
//   draw(canvas, v, ctx)     paint it
//   readout(v, ctx)          the rows under the canvas
//   animated    true if it needs a repaint every frame
//   step(v, dt) advance an animation, called once per frame when animated
//   reset(v)    put the animation back to its start
//   act(id, v)  handle an action button
//
// `ctx` is the live simulation context a probe gets, and is only passed to
// widgets that ask for it by declaring `live: true`. Everything else is a
// self-contained model that runs whether or not a simulation is loaded.
// =============================================================================

import {
  ensureDeferredMessages,
  ensureOpeningMessages,
} from './i18n/deferredMessages.js';
import { t } from './i18n/index.js';
import { currentTier, prefersReducedMotion } from './quality.js';
// For the bundle's sake, not for anything they export: what reaches this
// registry reaches all ten start-up modules the families share, as it did
// when the families were imported here (js/instrumentStartup.js says why). The
// same list as that module's, imported here directly rather than through it: a
// module with no code of its own is still a file of its own, and every lesson
// would fetch it. tests/onDemandFamilies.test.js holds the two lists equal.
import './bodyVisuals.js';
import './darkMatter.js';
import './mond.js';
import './habitability.js';
import './instruments.js';
import './lesson/evolutionScene.js';
import './quality.js';
import './stellar/geometry.js';
import './stellar/mainSequence.js';
import './stellar/state.js';
import { FAMILIES } from './platform/catalog.generated.js';

// Every widget family's prose lives in the deferred half of the catalog,
// because nothing in the start-up path can reach one: this registry is
// imported only by the lazy js/investigations.js. That is what keeps eleven
// kilobytes of instrument labels out of everybody's first download.
//
// Registered by the module, not left to whoever opened the widget, for the same
// reason js/rvWorkspacePanel.js registers its own: the lesson loader does call
// ensureOpeningMessages() first on the normal path, and a share link, an
// authoring preview or a test that imports a widget module directly does not.
// A readout that prints `resW.row.frame` because of who called it is a bug in
// the widget, not in the caller - which is exactly what happened when these
// families were moved, and what e2e/resonance.spec.js caught. So each family
// module asks for the whole catalog itself when it is imported
// (ensureDeferredMessages(), at its top level); this registry asks only for the
// opening part, which is the one string it reads (`inv.tool.start`), and a
// lesson that names no instrument never downloads the rest before its first
// step is up.
//
// Fire-and-forget: the registry is data, it has no async entry point, and a
// draw that lands in the same tick as the import still repaints on the next
// frame with the strings in place. Failure is swallowed because a missing
// translation must degrade to an English label rather than break the panel.
ensureOpeningMessages().catch(() => {});

/**
 * Fetch the rest of the deferred words once the first step is on screen: after
 * the Next button (or the chooser) shows, and eight seconds more, so that
 * neither the reader's first touches nor a route's measurement window
 * (tools/route-budget.mjs) counts it. Its arrival does not repaint the panels.
 */
export function topUpWords(ticks = 150) {
  if (
    --ticks > 0 &&
    !document.querySelector('#investigationNext')?.getClientRects().length &&
    !document.querySelector('#investigationBrowser:not(.hidden)')
  )
    setTimeout(topUpWords, 200, ticks);
  else setTimeout(() => ensureDeferredMessages(true).catch(() => {}), 8000);
}

// -----------------------------------------------------------------------------
// Every family is loaded on demand
//
// A lesson names at most two instrument families and most name one or none,
// but every lesson used to load all sixteen: the engine imports this registry
// statically and the registry imported every family. LAZY_FAMILIES is the
// whole catalog now (LAZY_CAPABILITIES.md). Each entry is the small
// synchronous half - which ids a family owns, a literal import() a bundler can
// chunk, and the module path a retry needs - and the implementation is fetched
// only when a step names one of its ids. tests/lazyWidgets.test.js holds the
// id lists to the modules, and holds the engine and start-up to importing no
// family at all.
// -----------------------------------------------------------------------------
/** A LAZY_FAMILIES entry read from the family's capability package. */
function fromPackage(familyId, path) {
  const [entry, pick, ids] = FAMILIES[familyId];
  // The resolver is fetched with the first packaged family, not with the registry.
  const load = () =>
    import('./platform/resolver.js').then(m => m.loadBuiltin(entry));
  return { ids, load, path, pick: m => m[pick] };
}

/**
 * One family's entry. `load` is a literal import() so that a bundler can see
 * it and give the family a chunk of its own; `path` is the same module for a
 * retry (retryImport() below); `exportName` is the array of instruments it
 * exports, and `ready`, for a family whose instruments need something more
 * than the module - their prose, or data behind a second import - the promise
 * whenWidgetsReady() waits for. LAZY_FAMILIES below is written by
 * tools/capability-registries.mjs: from each js/*Widgets.js module its exported
 * array, the instrument ids in it and the one `...Ready` promise it exports.
 */
const familyEntry = (load, path, exportName, ids, ready) => ({
  ids,
  load,
  path,
  pick: m => m[exportName],
  ready: ready && (m => m[ready]),
});

// <generated:lazy-families>
// tidal, darkMatter, spectra, light, variables, galactic, cosmology, sky, gwEvents, imaging, jovian, crater, sun, smallBodies, activity, gaia, variablesII wait on their own readiness (prose or data behind a second import); whenWidgetsReady() waits for it.
export const LAZY_FAMILIES = Object.freeze({
  energy: familyEntry(
    () => import('./energyWidgets.js'),
    './energyWidgets.js',
    'ENERGY_WIDGETS',
    ['launch', 'live-energy', 'escape-compare', 'shapes']
  ),
  binary: familyEntry(
    () => import('./binaryWidgets.js'),
    './binaryWidgets.js',
    'BINARY_WIDGETS',
    ['binary', 'binary-compare', 'balance', 'visual-binary']
  ),
  blackHole: familyEntry(
    () => import('./blackHoleWidgets.js'),
    './blackHoleWidgets.js',
    'BLACK_HOLE_WIDGETS',
    [
      'bh-horizon',
      'bh-scaling',
      'bh-escape',
      'bh-density',
      'bh-blocks',
      'bh-thermo',
      'bh-lifetime',
      'bh-lineup',
    ]
  ),
  habitability: familyEntry(
    () => import('./habitabilityWidgets.js'),
    './habitabilityWidgets.js',
    'HABITABILITY_WIDGETS',
    [
      'hz-insolation',
      'hz-spreading',
      'hz-star',
      'hz-boundaries',
      'hz-orbit',
      'hz-trappist',
      'hz-candidates',
    ]
  ),
  exoplanet: familyEntry(
    () => import('./exoplanetWidgets.js'),
    './exoplanetWidgets.js',
    'EXOPLANET_WIDGETS',
    [
      'reflex-motion',
      'rv-observer',
      'rv-mass',
      'rv-inclination',
      'astrometry-signature',
      'method-comparison',
      'planet-characterization',
      'survey-schedule',
      'transit-noise',
    ]
  ),
  tidal: familyEntry(
    () => import('./tidalWidgets.js'),
    './tidalWidgets.js',
    'TIDAL_WIDGETS',
    [
      'tide-vectors',
      'tide-strength',
      'tide-compare',
      'tide-balance',
      'roche-model',
      'tide-disrupt',
    ],
    'messagesReady'
  ),
  darkMatter: familyEntry(
    () => import('./darkMatterWidgets.js'),
    './darkMatterWidgets.js',
    'DARK_MATTER_WIDGETS',
    [
      'dm-shapes',
      'dm-enclosed',
      'dm-fit',
      'dm-flyby',
      'dm-virial',
      'dm-budget',
      'dm-mond',
    ],
    'messagesReady'
  ),
  chaos: familyEntry(
    () => import('./chaosWidgets.js'),
    './chaosWidgets.js',
    'CHAOS_WIDGETS',
    ['chaos-divergence']
  ),
  resonance: familyEntry(
    () => import('./resonanceWidgets.js'),
    './resonanceWidgets.js',
    'RESONANCE_WIDGETS',
    [
      'resonance-periods',
      'resonance-angle',
      'resonance-conjunctions',
      'resonance-frame',
    ]
  ),
  stellar: familyEntry(
    () => import('./stellarWidgets.js'),
    './stellarWidgets.js',
    'STELLAR_WIDGETS',
    ['stellar-lab', 'stellar-compare', 'stellar-population']
  ),
  stellarEvolution: familyEntry(
    () => import('./stellarEvolutionWidgets.js'),
    './stellarEvolutionWidgets.js',
    'STELLAR_EVOLUTION_WIDGETS',
    ['stellar-evolution']
  ),
  observing: familyEntry(
    () => import('./observingWidgets.js'),
    './observingWidgets.js',
    'OBSERVING_WIDGETS',
    ['observing-planner']
  ),
  spectra: familyEntry(
    () => import('./stellarSpectraWidgets.js'),
    './stellarSpectraWidgets.js',
    'SPECTRA_WIDGETS',
    ['spectra-compare', 'spectra-identify'],
    'spectraReady'
  ),
  transit: familyEntry(
    () => import('./transitWidgets.js'),
    './transitWidgets.js',
    'TRANSIT_WIDGETS',
    ['depth-size', 'geometry', 'spectrum', 'dilution', 'resolve']
  ),
  powerLaw: fromPackage('power-law', './powerLawWidgets.js'),
  gw: familyEntry(
    () => import('./gwWidgets.js'),
    './gwWidgets.js',
    'GW_WIDGETS',
    ['gw-lab', 'gw-real']
  ),
  light: familyEntry(
    () => import('./lightWidgets.js'),
    './lightWidgets.js',
    'LIGHT_WIDGETS',
    ['blackbody', 'spectrum-viewer', 'kirchhoff'],
    'lightReady'
  ),
  interiors: familyEntry(
    () => import('./interiorsWidgets.js'),
    './interiorsWidgets.js',
    'INTERIORS_WIDGETS',
    ['polytrope', 'wd-mass-radius', 'ms-scaling']
  ),
  variables: familyEntry(
    () => import('./variableWidgets.js'),
    './variableWidgets.js',
    'VARIABLES_WIDGETS',
    ['variable-fold', 'leavitt-law', 'variable-class'],
    'variablesReady'
  ),
  lensing: familyEntry(
    () => import('./lensingWidgets.js'),
    './lensingWidgets.js',
    'LENSING_WIDGETS',
    ['light-bending', 'lens-plane', 'lens-passing']
  ),
  galactic: familyEntry(
    () => import('./galacticWidgets.js'),
    './galacticWidgets.js',
    'GALACTIC_WIDGETS',
    ['solar-motion', 'rotating-disk', 'cluster-members'],
    'galacticReady'
  ),
  survey: familyEntry(
    () => import('./surveyWidgets.js'),
    './surveyWidgets.js',
    'SURVEY_WIDGETS',
    ['survey-counts', 'malmquist', 'completeness-lf']
  ),
  cosmology: familyEntry(
    () => import('./cosmologyWidgets.js'),
    './cosmologyWidgets.js',
    'COSMOLOGY_WIDGETS',
    ['hubble-law', 'hubble-diagram', 'redshift-wedge'],
    'cosmologyReady'
  ),
  detector: familyEntry(
    () => import('./detectorWidgets.js'),
    './detectorWidgets.js',
    'DETECTOR_WIDGETS',
    ['ccd-frames', 'ccd-snr', 'diff-photometry']
  ),
  sky: familyEntry(
    () => import('./skyWidgets.js'),
    './skyWidgets.js',
    'SKY_WIDGETS',
    [
      'sky-turning',
      'sky-seasons',
      'sky-phases',
      'sky-eclipses',
      'sky-wanderers',
      'sky-plan',
    ],
    'skyReady'
  ),
  compare: familyEntry(
    () => import('./compareWidgets.js'),
    './compareWidgets.js',
    'COMPARE_WIDGETS',
    ['compare-transit']
  ),
  gwEvents: familyEntry(
    () => import('./gwEventWidgets.js'),
    './gwEventWidgets.js',
    'GW_EVENT_WIDGETS',
    ['gw-events'],
    'eventsReady'
  ),
  claim: familyEntry(
    () => import('./claimWidgets.js'),
    './claimWidgets.js',
    'CLAIM_WIDGETS',
    ['frame-marks', 'coverage-repeats', 'profile-refusal']
  ),
  imaging: familyEntry(
    () => import('./imagingWidgets.js'),
    './imagingWidgets.js',
    'IMAGING_WIDGETS',
    [
      'moon-marks',
      'star-parallax',
      'binary-orbit',
      'field-sources',
      'field-completeness',
    ],
    'imagingReady'
  ),
  jovian: familyEntry(
    () => import('./jovianWidgets.js'),
    './jovianWidgets.js',
    'JOVIAN_WIDGETS',
    ['moon-frames', 'moon-fit', 'jupiter-weigh'],
    'jovianReady'
  ),
  atmosphere: familyEntry(
    () => import('./atmosphereWidgets.js'),
    './atmosphereWidgets.js',
    'ATMOSPHERE_WIDGETS',
    [
      'atmosphere-balance',
      'atmosphere-greenhouse',
      'atmosphere-scale',
      'atmosphere-eclipse',
      'atmosphere-phase',
    ]
  ),
  crater: familyEntry(
    () => import('./craterWidgets.js'),
    './craterWidgets.js',
    'CRATER_WIDGETS',
    ['crater-regions', 'crater-sfd', 'crater-budget'],
    'craterReady'
  ),
  sun: familyEntry(
    () => import('./sunWidgets.js'),
    './sunWidgets.js',
    'SUN_WIDGETS',
    ['sun-frames', 'sun-rotation', 'sun-power'],
    'sunReady'
  ),
  smallBodies: familyEntry(
    () => import('./smallBodiesWidgets.js'),
    './smallBodiesWidgets.js',
    'SMALL_BODIES_WIDGETS',
    ['belt-gaps', 'spin-curve'],
    'smallBodiesReady'
  ),
  tides: familyEntry(
    () => import('./tidesWidgets.js'),
    './tidesWidgets.js',
    'TIDE_WIDGETS',
    ['tides-roche', 'tides-resonance', 'tides-moon', 'tides-heating']
  ),
  activity: familyEntry(
    () => import('./activityWidgets.js'),
    './activityWidgets.js',
    'ACTIVITY_WIDGETS',
    ['activity-spots', 'activity-period', 'activity-flares', 'activity-ffd'],
    'activityReady'
  ),
  clusterFit: familyEntry(
    () => import('./clusterFitWidgets.js'),
    './clusterFitWidgets.js',
    'CLUSTER_WIDGETS',
    ['cluster-fit']
  ),
  directImaging: familyEntry(
    () => import('./directImagingWidgets.js'),
    './directImagingWidgets.js',
    'DIRECT_IMAGING_WIDGETS',
    ['imaging-contrast', 'imaging-architectures']
  ),
  eclipse: familyEntry(
    () => import('./eclipseWidgets.js'),
    './eclipseWidgets.js',
    'ECLIPSE_WIDGETS',
    ['eclipse-curve', 'eclipse-fit']
  ),
  effects: familyEntry(
    () => import('./effectsWidgets.js'),
    './effectsWidgets.js',
    'EFFECTS_WIDGETS',
    ['detector-effects']
  ),
  exposure: familyEntry(
    () => import('./exposureWidgets.js'),
    './exposureWidgets.js',
    'EXPOSURE_WIDGETS',
    ['exposure-planner']
  ),
  gaia: familyEntry(
    () => import('./gaiaWidgets.js'),
    './gaiaWidgets.js',
    'GAIA_WIDGETS',
    ['gaia-distance', 'gaia-sample'],
    'gaiaReady'
  ),
  habitabilityLimits: familyEntry(
    () => import('./habitabilityLimitsWidgets.js'),
    './habitabilityLimitsWidgets.js',
    'HABITABILITY_LIMIT_WIDGETS',
    ['hz-limits', 'hz-locking', 'hz-ages']
  ),
  joint: familyEntry(
    () => import('./jointWidgets.js'),
    './jointWidgets.js',
    'JOINT_WIDGETS',
    ['joint-fit', 'mass-radius']
  ),
  masses: familyEntry(
    () => import('./massesWidgets.js'),
    './massesWidgets.js',
    'MASSES_WIDGETS',
    ['masses-minimum', 'masses-solve', 'masses-diagram', 'masses-visual']
  ),
  occurrence: familyEntry(
    () => import('./occurrenceWidgets.js'),
    './occurrenceWidgets.js',
    'OCCURRENCE_WIDGETS',
    ['occurrence-efficiency', 'occurrence-grid']
  ),
  photcal: familyEntry(
    () => import('./photcalWidgets.js'),
    './photcalWidgets.js',
    'PHOTCAL_WIDGETS',
    ['photometric-calibration']
  ),
  remnants: familyEntry(
    () => import('./remnantsWidgets.js'),
    './remnantsWidgets.js',
    'REMNANTS_WIDGETS',
    ['remnant-cooling', 'remnant-outcome']
  ),
  spectrograph: familyEntry(
    () => import('./spectrographWidgets.js'),
    './spectrographWidgets.js',
    'SPECTROGRAPH_WIDGETS',
    ['spectrograph-lines', 'spectrograph-arc', 'spectrograph-trade']
  ),
  strategy: familyEntry(
    () => import('./strategyWidgets.js'),
    './strategyWidgets.js',
    'STRATEGY_WIDGETS',
    ['strategy-window', 'strategy-plan']
  ),
  surveyDesign: familyEntry(
    () => import('./surveyDesignWidgets.js'),
    './surveyDesignWidgets.js',
    'SURVEY_DESIGN_WIDGETS',
    ['survey-design-tradeoff', 'survey-design-plan', 'survey-design-compare']
  ),
  telescope: familyEntry(
    () => import('./telescopeWidgets.js'),
    './telescopeWidgets.js',
    'TELESCOPE_WIDGETS',
    ['telescope']
  ),
  ttv: familyEntry(
    () => import('./ttvWidgets.js'),
    './ttvWidgets.js',
    'TTV_WIDGETS',
    ['ttv-transit', 'ttv-timing']
  ),
  variablesII: familyEntry(
    () => import('./variablesIIWidgets.js'),
    './variablesIIWidgets.js',
    'VARIABLES_II_WIDGETS',
    ['plz-metallicity', 'variable-features', 'variable-ambiguity'],
    'variablesIIReady'
  ),
  vetting: familyEntry(
    () => import('./vettingWidgets.js'),
    './vettingWidgets.js',
    'VETTING_WIDGETS',
    ['vetting-checklist']
  ),
});
// </generated:lazy-families>

/** The family that owns an id. */
const lazyFamilyOf = id =>
  Object.keys(LAZY_FAMILIES).find(f => LAZY_FAMILIES[f].ids.includes(id)) ||
  null;
/** Each fetched family's instruments, by family. */
const loaded = new Map();
const inFlight = new Map();
const attempts = new Map();
/** A loaded family's own readiness, for a family that declares one. */
const familyReady = new Map();

/**
 * A second try at a module whose first fetch failed.
 *
 * A browser caches a failed module fetch for the life of the page, so
 * importing the same URL again rejects at once without touching the network -
 * measured in Chromium, and it is what the HTML module map specifies. A new
 * query string is a new URL. This rescues a family module that failed; it
 * cannot rescue one whose own import failed, because that URL is cached too,
 * and it only works where the module is served at its source path - a bundled
 * build's chunk names are fixed at build time. Both are recorded in the gate.
 */
const retryImport = (path, n) =>
  import(new URL(`${path}?retry=${n}`, import.meta.url).href);

/**
 * A family that could not be fetched, named so a reader can be told which.
 *
 * `retryable` says whether asking again can help. The first failure can be
 * retried under a new URL; if that fails too, the module or one of its own
 * imports is cached as failed for the life of the page and only a reload
 * clears it, so the reader should be told to reload rather than offered a
 * button that cannot work.
 */
export class WidgetLoadError extends Error {
  constructor(family, cause, retryable) {
    super(`The ${family} instruments could not be loaded.`);
    this.name = 'WidgetLoadError';
    this.family = family;
    this.cause = cause;
    this.retryable = retryable;
  }
}

/** How many more tries at a family can still succeed without a reload. */
const RETRIES = 1;

/**
 * Fetch one lazy family, once. Concurrent callers share the same import; a
 * failed one is forgotten, so the next call retries rather than replaying the
 * failure.
 * @param {string} family - A LAZY_FAMILIES key
 * @returns {Promise<void>}
 */
function loadFamily(family) {
  if (loaded.has(family)) return Promise.resolve();
  if (!inFlight.has(family)) {
    const spec = LAZY_FAMILIES[family];
    const n = attempts.get(family) || 0;
    attempts.set(family, n + 1);
    // The family and the whole catalog together: a lesson link loads only the
    // opening words (js/i18n/deferredMessages.js), and a family's labels are
    // read as soon as it draws, so the first instrument of a lesson waits for
    // the rest of them. Most of the time the page's own top-up has them already.
    // Not announced: the step is drawn when this settles, and an announcement
    // after a failed family would redraw it into a second attempt.
    const pending = Promise.all([
      n === 0 ? spec.load() : retryImport(spec.path, n),
      ensureDeferredMessages(true).catch(() => {}),
    ])
      .then(([m]) => {
        // A family that needs engine state is handed it here rather than
        // importing it: a lazily loaded family that reaches a module start-up
        // shares makes the bundler split that module out, adding a request
        // to every page (js/quality.js would be one; LAZY_CAPABILITIES.md).
        m.bindServices?.({ currentTier, prefersReducedMotion });
        // A family whose instruments need more than their module - the
        // spectra's flux, the GWOSC strain, the prose two families keep in
        // the deferred catalog - is not ready to draw until that has settled
        // too, so the panel's loading state lasts until it has. Drawn before,
        // an instrument showed its own waiting state and nothing repainted it
        // when the data came; while the families were part of the engine the
        // data had always long arrived. A readiness that fails still settles
        // (false), and the instrument then says it could not load its data.
        const ready = spec.ready ? spec.ready(m) : null;
        if (ready) familyReady.set(family, ready);
        return Promise.resolve(ready)
          .catch(() => false)
          .then(() => spec.pick(m));
      })
      .then(widgets => {
        loaded.set(family, widgets);
        inFlight.delete(family);
      })
      .catch(err => {
        inFlight.delete(family);
        throw new WidgetLoadError(family, err, n < RETRIES);
      });
    inFlight.set(family, pending);
  }
  return inFlight.get(family);
}

/** Whether an id names a widget that has to be fetched before it can be drawn. */
export const needsLoading = id => {
  const family = lazyFamilyOf(id);
  return Boolean(family) && !loaded.has(family);
};

/**
 * The widget, loading its family first if it has to.
 * @param {string} id - Widget id from a lesson step
 * @returns {Promise<Object|null>} The widget, or null for an unknown id
 */
export async function ensureWidget(id) {
  const family = lazyFamilyOf(id);
  if (family) await loadFamily(family);
  return getWidget(id);
}

/**
 * Look up a widget by id.
 * @param {string} id - Widget id from a lesson step
 * @returns {Object|null} The widget, or null
 */
export function getWidget(id) {
  for (const widgets of loaded.values()) {
    const widget = widgets.find(w => w.id === id);
    if (widget) return widget;
  }
  return null;
}

/**
 * Every widget fetched so far, in the manifest's order whatever order the
 * fetches finished in, so that a reader of the whole catalog - the authoring
 * checks, the scene audit - sees the same list on every run.
 * @returns {Array} The widgets
 */
export const allWidgets = () =>
  Object.keys(LAZY_FAMILIES).flatMap(f => loaded.get(f) || []);

/**
 * Wait until every widget in the registry can name itself.
 *
 * Two of them - the tidal panel and the dark-matter panel - keep their prose in
 * the deferred catalog, and a label read before that catalog arrives comes
 * back as its own message id. Both modules used to start the load and abandon
 * it, so whether a caller saw "Moon on Earth" or "tideP.moonOnEarth" depended
 * on how many microtasks had run since the import. `npm run audit:scene`
 * printed eleven of those ids on every run.
 *
 * Awaited by anything that reads a widget's labels: the authoring preview, the
 * scene audit, and the lesson engine when it opens a panel. Resolves to false
 * rather than rejecting when the catalog could not be fetched, so a caller
 * can say so instead of choosing between a crash and silence -
 * deferredMessagesFailure() carries the reason.
 *
 * @returns {Promise<boolean>} True when every widget's strings are usable
 */
export async function whenWidgetsReady() {
  // Every consumer that reads the whole catalog already awaits this, so it is
  // where the families are fetched for them - all of them, since none is part
  // of the engine any more - and where each family's own readiness is waited
  // for. The spectra's is there for the same reason as the tidal and
  // dark-matter prose, with one difference worth stating: it is not a catalog
  // of words but thirteen kilobytes of flux behind a dynamic import. The
  // lesson engine does not await this function, so no lesson waits for it;
  // the scene audit and the tests do, because a spectrum widget that cannot
  // reach its data draws a waiting state and reports no measurements, and an
  // audit that accepted that would be auditing the waiting state.
  //
  // The start-up module list that seven families import is linked first, on
  // its own. Fetched by all seven at once, it failed under jest, whose module
  // linker (the tests run the sources through node:vm) loses a module that
  // several concurrent dynamic imports ask for together - "request for
  // './bodyVisuals.js' is not in cache" - where a browser does not. It costs a
  // reader of the whole catalog nothing: every one of them fetches it anyway.
  await import('./instrumentStartup.js');
  // The package resolver, which the spectra, light and power-law families all
  // reach, is linked first too: it is no longer one of this module's static
  // imports, so three concurrent first requests for it met it half-linked under
  // jest ("request for './catalog.generated.js' is from a module not been
  // linked"). Every family fetches it anyway.
  await import('./platform/resolver.js');
  // The variable-star family reaches the forward models' shared setup, which
  // the survey, sky and lensing families reach too: asked for together under a
  // loaded machine, jest's linker lost it ("request for '../setup.js' is not in
  // cache"). It is loaded after the rest, so that setup is already linked. This
  // adds no import, so no chunk and no request.
  // The telescope family reaches the data-kind contract the imaging family
  // reaches (its measuring layer is the same): the same failure, "request for
  // './limits.js' is not in cache", so it too is loaded after the rest.
  // The crater family reaches the plot component, as the atmosphere family
  // does, and its words (js/i18n/index.js): the same failure, so it too is
  // loaded after the rest. No import is added here either.
  // The effects family reaches the same measuring layer, and is loaded after the rest for the same reason.
  // The strategy family reaches the same plot component, its observation
  // schema ("request for '../observatory/schema.js' is not linked") and the
  // forward models' setup, so it too is loaded after the rest (Prompt 214).
  const families = Object.keys(LAZY_FAMILIES);
  const late = [
    'variables',
    'crater',
    'telescope',
    'effects',
    'strategy',
    'photcal',
    // The eclipse family reaches the plot component and the inference core: late for the same reason (Prompt 217).
    'eclipse',
    // The cluster family reaches the plot component, the kernels and the MIST isochrones: late (Prompt 219).
    'clusterFit',
    // The mass family reaches the plot component, the inference core and the MIST tracks: late for the same reason (Prompt 218).
    'masses',
    // The activity family reaches the plot component and the kernel, and its curves are sidecars: late for the same reason (Prompt 220).
    'activity',
    // The remnants family reaches the plot component and the kernel: late for the same reason (Prompt 222).
    'remnants',
    // The vetting family reaches the plot component, the frame forward model and the measurement kernel: late for the same reason (Prompt 228).
    'vetting',
    // The directImaging family reaches the plot component, the imaging kernel, the atmospheres table and the archive's imaged planets: late for the same reason (Prompt 230).
    'directImaging',
    // The variables-II family reaches the plot component, the kernel and the variable-star data: late for the same reason (Prompt 223).
    'variablesII',
    // The timing family reaches the plot component, the inference core and the engine's data pack: late (Prompt 226).
    'ttv',
    // The joint family reaches the plot component, the joint kernel and the statistics kernel: late for the same reason (Prompt 227).
    'joint',
    // The occurrence family reaches the plot component, the occurrence kernel and the statistics kernel: late (Prompt 229).
    'occurrence',
    // The Gaia family reaches the plot component, the Gaia kernel and the statistics kernel, and its sample is a sidecar: late for the same reason (Prompt 233).
    'gaia',
    'surveyDesign',
  ];
  await Promise.all(families.filter(f => !late.includes(f)).map(loadFamily));
  for (const f of late) await loadFamily(f);
  const results = await Promise.all([...familyReady.values()]);
  return results.every(Boolean);
}

/**
 * Whether an animated instrument starts running when its step opens: the
 * step's own say (`autorun: false` sits still until Run) and the reader's
 * motion setting. With reduced motion, or Step by step, it sits still until
 * the reader presses Run (INTERACTION.md, "Reduced motion").
 *
 * @param {{autorun?: boolean}} spec - The step's tool spec
 * @returns {boolean}
 */
export const autoruns = spec =>
  spec.autorun !== false && !prefersReducedMotion();

/**
 * Starting values for a widget's controls, with a step's overrides applied.
 * @param {Object} widget - A widget definition
 * @param {Object} [overrides] - Values from the lesson step
 * @returns {Object} control id -> number
 */
export function widgetDefaults(widget, overrides = {}) {
  const out = {};
  for (const c of widget.controls) out[c.id] = c.value;
  for (const key of Object.keys(overrides)) {
    if (key in out) out[key] = Number(overrides[key]);
  }
  return out;
}

/**
 * Where an instrument opens: the step's `start` where it declares one (the
 * position apart from what its check accepts), else its `values`; a control
 * value the student left behind (`saved(controlId)`) goes over either.
 * @param {Object} widget - A widget definition
 * @param {Object} spec - The step's tool spec
 * @param {Function} [saved] - control id -> a stored value, or undefined
 * @returns {Object} control id -> number
 */
export function openingValues(widget, spec, saved = () => undefined) {
  const out = widgetDefaults(widget, spec?.start ?? spec?.values);
  for (const c of widget.controls) {
    const v = saved(c.id);
    if (v !== undefined && v !== '' && Number.isFinite(Number(v)))
      out[c.id] = Number(v);
  }
  return out;
}

/**
 * The way back to where a step opens its instrument, in the actions strip, for
 * a step that declares a `start` (one that does not opens at its `values`, so
 * there is nothing to return to). Sliders keep their own names.
 */
export function startButton(els, widget, spec, values, done) {
  if (!spec.start) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'inv-tool-action';
  b.dataset.toolStart = '';
  b.textContent = t('inv.tool.start');
  b.onclick = () => {
    Object.assign(values, openingValues(widget, spec));
    els.toolPresetNote.textContent = '';
    done();
  };
  els.toolActions.append(b);
  els.toolActions.hidden = false;
}

// --- The task rule (Prompt 167, DESIGN_SYSTEM.md "More") ----------------------

/**
 * What a step asks the student to reason about, read from the metadata it
 * already has: the fields it asks them to fill (with their units), a numeric
 * answer and its unit, the live readout it names, a derived quantity, a plot,
 * a tolerance. Never empty for a step that asks for a number or a unit.
 * @param {Object} step - A lesson step
 * @returns {string[]} One entry per declared quantity, unit included
 */
export function declaredQuantities(step) {
  const out = [];
  for (const f of step?.fields || [])
    out.push(f.unit ? `${f.id} (${f.unit})` : f.id);
  if (step?.kind === 'numeric')
    out.push(step.unit ? `(${step.unit})` : 'answer');
  else if (step?.unit) out.push(`(${step.unit})`);
  for (const key of ['probe', 'compute', 'plot', 'tolerance', 'expect'])
    if (step?.[key] != null) out.push(key);
  return out;
}

/**
 * Which of an instrument's controls may fold behind "More" on a step. The rule
 * is that nothing the step asks about is hidden: a step that declares a
 * quantity, or sends the student to measure or explore, keeps every slider and
 * every preset where it is, since either can be what produces the number. A
 * step that only reads keeps the first slider and folds the rest; one that
 * asks a question with no number keeps the sliders and folds the presets.
 * @param {Object} step - A lesson step
 * @param {Object[]} controls - The controls the step shows, in order
 * @returns {{open: Object[], folded: Object[], presets: boolean}} What stays,
 *   what folds, and whether the presets fold
 */
export function toolFold(step, controls) {
  const asks =
    declaredQuantities(step).length > 0 ||
    step?.type === 'measure' ||
    step?.type === 'explore';
  if (asks) return { open: controls, folded: [], presets: false };
  const keep = step?.type === 'read' ? 1 : controls.length;
  return {
    open: controls.slice(0, keep),
    folded: controls.slice(keep),
    presets: true,
  };
}

// -----------------------------------------------------------------------------
// What the panel offers a reader who cannot use the picture or a pointer: the
// press and the arrow keys on a canvas that can be pointed at, its name, and a
// table of what it draws (INTERACTION.md, `lesson.instrument`).
// -----------------------------------------------------------------------------

/** The controls the arrow keys step on a pointable canvas: `pickAxes`, or `focus` for a column picked by a press. */
export const pickAxesOf = widget =>
  widget.pickAxes ||
  (widget.controls.some(c => c.id === 'focus') ? { x: 'focus' } : {});

/**
 * Let a widget be driven by pointing at its canvas, if it declares `pick`: the
 * hook gets a position in CSS pixels, writes into the values and goes through
 * paintTool like a slider. It names the two controls the arrow keys step, and
 * the canvas becomes focusable.
 * @param {Object} els - The panel's elements
 * @param {Object} widget - The widget being shown
 * @param {Object} spec - The step's tool spec
 * @param {Object} values - The control values, written in place
 * @param {Function} applied - The runner's own "a control moved" path
 */
export function wireToolPointer(els, widget, spec, values, applied) {
  const canvas = els.toolCanvas;
  if (!canvas || typeof widget.pick !== 'function') {
    canvas?.removeAttribute('tabindex');
    canvas?.removeAttribute('role');
    canvas?.removeAttribute('aria-label');
    return null;
  }
  const pointer = new window.AbortController();
  const { signal } = pointer;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', t('inv.tool.pickable'));

  const at = event => {
    const box = canvas.getBoundingClientRect();
    return {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      width: box.width,
      height: box.height,
    };
  };
  const send = event => {
    if (widget.pick(values, at(event), spec)) {
      els.toolPresetNote.textContent = '';
      applied();
    }
  };

  let dragging = false;
  canvas.addEventListener(
    'pointerdown',
    event => {
      dragging = true;
      canvas.setPointerCapture?.(event.pointerId);
      canvas.focus({ preventScroll: true });
      send(event);
      event.preventDefault();
    },
    { signal }
  );
  canvas.addEventListener(
    'pointermove',
    event => {
      if (dragging) send(event);
    },
    { signal }
  );
  for (const end of ['pointerup', 'pointercancel']) {
    canvas.addEventListener(end, () => (dragging = false), { signal });
  }

  // An axis can run backwards on the canvas - the H-R diagram's temperature
  // increases to the LEFT - and the arrow keys have to follow the picture
  // rather than the slider, or pressing left makes the star cooler on a
  // diagram whose left-hand side is the hot one.
  const axes = pickAxesOf(widget);
  const xWay = axes.flipX ? -1 : 1;
  const yWay = axes.flipY ? -1 : 1;
  const STEPS = {
    ArrowLeft: [axes.x, -xWay],
    ArrowRight: [axes.x, xWay],
    ArrowDown: [axes.y, -yWay],
    ArrowUp: [axes.y, yWay],
  };
  canvas.addEventListener(
    'keydown',
    event => {
      const move = STEPS[event.key];
      if (!move || !move[0]) return;
      const control = widget.controls.find(c => c.id === move[0]);
      if (!control) return;
      // Shift is the coarse move, the way it is on a slider.
      const by = control.step * move[1] * (event.shiftKey ? 10 : 1);
      const next = Math.min(
        control.max,
        Math.max(control.min, Number(values[control.id]) + by)
      );
      if (next === values[control.id]) return;
      values[control.id] = next;
      els.toolPresetNote.textContent = '';
      applied();
      event.preventDefault();
    },
    { signal }
  );
  return pointer;
}

/** Name the canvas after the instrument, and say where its numbers are. */
export function labelToolCanvas(canvas, widget, rows) {
  const title = String(widget.title || '').replace(/<[^>]*>/g, '');
  const named = rows.length
    ? t('inv.tool.canvasLabel', { title, n: rows.length })
    : title;
  // A canvas that can be pointed at says so, in the name a screen reader reads.
  canvas.setAttribute(
    'aria-label',
    typeof widget.pick === 'function'
      ? `${named} ${t('inv.tool.pickable')}`
      : named
  );
}

const TABLE_WORDS = {
  en: 'Table of what the picture draws',
  es: 'Tabla de lo que dibuja la imagen',
};

let tableBox = null;
let tableLatest = null;

/** Take the table away. */
export function clearToolTable() {
  tableBox?.view?.destroy();
  tableBox?.remove();
  tableBox = tableLatest = null;
}

/** Keep the table under the readout in step with the instrument. */
export function syncToolTable(els, widget, values, ctx, spec) {
  if (typeof widget.table !== 'function') return clearToolTable();
  tableLatest = [widget, values, ctx, spec];
  if (!tableBox) {
    tableBox = document.createElement('details');
    tableBox.className = 'inv-tool-table';
    tableBox.append(document.createElement('summary'));
    tableBox.addEventListener('toggle', () =>
      syncToolTable(els, ...tableLatest)
    );
    els.toolReadout.after(tableBox);
  }
  const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  tableBox.firstChild.textContent = TABLE_WORDS[lang];
  if (tableBox.open)
    import('./plot/seriesTable.js')
      .then(m => m.showToolTable(tableBox, ...tableLatest, lang))
      .catch(() => {});
}
