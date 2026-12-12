// =============================================================================
// The world: build, clear, rebuild, save, load and share, and the embed shell
// -----------------------------------------------------------------------------
// Everything that makes a world, tears one down and describes one to somebody
// else, moved out of js/ui.js (Prompt 107, slice 11) with the live state it keeps:
//
//   builtSystem              what Refresh rebuilds under 'None'
//   worldPack                the scenario pack the world came from
//   generationSettings       SETTINGS as they stood when the world was built
//   worldTouched             the author changed the world by hand
//   pendingSettingsOverride  settings from a link, waiting for the next build
//   (allBodies               a function of the physics lists, not state)
//
// No context object: js/ui.js reaches the pieces it still writes through
// setBuiltSystem() (Blank Simulation), setPendingSettings() (Apply) and
// markWorldTouched(). Module-level `let`s, because the physics lists are
// module-level bindings and a second holder would be a second truth.
//
// Nothing runs at import: initWorld() wires the listeners. World construction
// stays synchronous and seeded (initialize_simulation -> withSeed ->
// js/world/build.js). The embed shell is folded in (it was js/embed.js): its
// ready signal waits on the first world, and no route gains a request.
//
// Embed mode (`?embed=1`) turns any Gravitas URL into an interactive figure
// for an iframe. A query parameter cannot collide with a share fragment, so
// any share link becomes embeddable; js/presentation.js sets
// body.presentation-embed and CSS takes the rail, readout, footer and front
// door off. What stays is the canvas, play/pause, speed, reset view, the
// inspector and an "Open in Gravitas" link to the same state without embed=1.
// =============================================================================

import {
  bh_list,
  planets,
  stars,
  gas_giants,
  asteroids,
  comets,
  debris,
  particles,
  gravity_ripples,
  neutron_stars,
  white_dwarfs,
  galaxies,
  accretion_disk_particles,
  resetPhysicsObjectCounter,
  resetTrailTick,
  bumpWorldGeneration,
  setPhysicsObjectCounter,
  getSimulationTime,
  resetSimulationTime,
  setSimulationTime,
  resetAbsorptionAccounting,
  resetConservationBaseline,
  Planet,
  GasGiant,
  Asteroid,
  Comet,
  StarObject,
  BlackHole,
  Debris,
  NeutronStar,
  WhiteDwarf,
  Galaxy,
  particlePool,
  clearAllEnergyHistory,
  updatePhysicsSettings,
} from './physics.js';
import { debugLog } from './utils.js';
import {
  setFrame,
  resetFrame,
  frameState,
  LINKED_MODES,
  WORLD,
} from './referenceFrame.js';
import {
  getPositionAngle,
  getInclination,
  setPositionAngle,
  setInclination,
} from './observerGeometry.js';
import { withExtras, readExtras } from './experiments/canonicalState.js';
import {
  clearRadialVelocity,
  observedStarId,
  setObservedStar,
} from './radialVelocity.js';
import {
  clearAstrometry,
  getAssumedDistance,
  resetAssumedDistance,
  setAssumedDistance,
} from './astrometry.js';
import { SCENARIO_INFO } from './data/scenarioInfo.js';
import { SCENARIO_TAGS } from './data/scenarioTags.js';
import {
  SCENARIO_GEOMETRY,
  SCENARIO_PRESETS,
  applyPreset,
  scenarioId,
} from './scenarios.js';
import { ENGINE_GEOMETRY, buildWorld } from './world/build.js';
import * as kits from './world/kits.js';
import { t } from './i18n/index.js';
import { scenarioTitle, scenarioSummary } from './i18n/scenario.js';
import { resetPotentialCache } from './vectorOverlay.js';
import { loadFailed, toast } from './notify.js';
import { isToolActive } from './sandboxTools.js';
import {
  withSeed,
  getWorldSeed,
  setWorldSeed,
  randomSeed,
  formatSeed,
  drawsLastSeeded,
} from './rng.js';
import {
  buildPayload,
  packBody,
  payloadSeed,
  chooseKind,
  migrateSettings,
  currentRevision,
  resolveRevision,
  rowFor,
  geometryFor,
  LINK_VERSION_READ,
} from './shareState.js';
import { generateStarfield } from './render.js';
import { stopSignalAudio } from './soundPanel.js';
import { hideObjectInspector } from './inspectorGate.js';
import {
  constructBody,
  typeName,
  typeKeyOf,
  updateObjectTypeButton,
} from './placement.js';
import {
  updateSpeedDisplay,
  computeAreaSweep,
  isAreaSweepSuppressed,
} from './captureMeasure.js';
import {
  state,
  SETTINGS,
  DEFAULT_SETTINGS,
  commitSettings,
  registerSettingsReceiver,
  registerCommands,
  setSettings,
  current_scenario_name,
  current_scenario_revision,
  setScenarioName as setCurrentScenarioName,
  command,
  optionalCommand,
} from './appState.js';
import {
  setPresentationMode,
  embedRequested,
  withEmbedParam,
} from './presentation.js';
import { fixTheme, forgetThemes } from './theme.js';
import { reduceMotion } from './quality.js';
import { keptStyle, withoutStyle } from './drawingStyle.js';
import {
  EV_GALAXY_GRAVITY_CHANGED,
  EV_OBJECT_PLACED,
  EV_REQUEST_REBUILD,
  EV_SIMULATION_RESET,
  KEY_SIMULATION_SAVE,
} from './names.js';

// Where Save and Load keep the world, in localStorage.
const SAVE_KEY = KEY_SIMULATION_SAVE;

/**
 * Apply the selected preset scenario to the live settings.
 * Thin wrapper: the preset table itself lives in scenarios.js.
 */
const apply_preset = () => {
  // bh_layout used to be deleted here, because it had no entry in
  // DEFAULT_SETTINGS and so was the one leaked key anything noticed. It has an
  // entry now, along with the rest of the scenario-only keys, so the reset
  // inside applyPreset clears it the same way it clears everything else.
  const id = scenarioId(SETTINGS.preset_scenario);
  const row = id && rowFor(id, buildRevision ?? currentRevision(id));
  applyPreset(SETTINGS, DEFAULT_SETTINGS, state, row || undefined);
  // Every build starts from the person's own drawing style: a lesson's pin
  // lasts until the next build, and a step that pins one sets it again after
  // this, through the pending settings.
  Object.assign(SETTINGS, keptStyle());
};
/**
 * The settings a scenario sets, as the defaults with its preset laid over them,
 * on a copy: what the header of an exported file compares the live settings
 * with (js/exportHeader.js).
 */
registerCommands({
  presetSettingsFor: scenario => {
    const preset = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    preset.preset_scenario = scenario;
    applyPreset(preset, DEFAULT_SETTINGS, {});
    return preset;
  },
});
// The revision of the scenario the build in hand makes (SCENARIO_REVISIONS.md).
let buildRevision = null;
/**
 * Show scenario information banner with title and description
 * Displays information about the current simulation scenario for 6 seconds
 */
const show_scenario_info = () => {
  // Prevent automatic display on page load - only show if user has interacted
  // Also add a frame count check to prevent early display
  if (!state.user_has_interacted || state.frame_count < 300) {
    return;
  }

  const scenarioInfoDiv = document.getElementById('scenarioInfoDisplay');
  if (current_scenario_name && SCENARIO_INFO[current_scenario_name]) {
    const mergingNote =
      SETTINGS.enable_star_merging === false
        ? `<p style="color:#f5a623;font-size:12px;margin-top:4px;">⚠ ${t('scenarioCard.notice.mergingDisabled')}</p>`
        : '';
    scenarioInfoDiv.innerHTML = `<h4>${scenarioTitle(current_scenario_name)}</h4><p>${scenarioSummary(current_scenario_name)}</p>${mergingNote}`;
    scenarioInfoDiv.classList.add('visible');
    setTimeout(() => scenarioInfoDiv.classList.remove('visible'), 6000);
  } else {
    scenarioInfoDiv.classList.remove('visible');
  }
};

// "About this scenario", the disclosure in the readout panel. It is closed
// when a different scenario arrives and left as the reader set it when the same
// one is rebuilt; a world with no scenario of its own (Clear All Bodies, a built
// system) hides it.
const show_enhanced_scenario_info = scenarioName => {
  const infoBox = document.getElementById('scenarioInfoBox');
  const title = document.getElementById('scenarioInfoTitle');
  const summary = document.getElementById('scenarioInfoSummary');
  const features = document.getElementById('scenarioInfoFeatures');
  // Optional chrome: a missing node must not abort initialize_simulation.
  if (!infoBox || !title || !summary || !features) return;
  const known = Boolean(scenarioName && SCENARIO_INFO[scenarioName]);
  infoBox.hidden = !known;
  if (!known) return;

  if (infoBox.dataset.scenarioKey !== scenarioName) infoBox.open = false;
  // The key stays on the element: a language arriving late asks which scenario
  // is on screen (js/ui.js).
  infoBox.dataset.scenarioKey = scenarioName;
  title.textContent = scenarioTitle(scenarioName);
  summary.textContent = scenarioSummary(scenarioName);

  features.innerHTML = '';
  if (SETTINGS.enable_star_merging === false) {
    const li = document.createElement('li');
    li.className = 'merging-disabled-notice';
    li.textContent = t('scenarioCard.notice.mergingDisabledLong');
    features.appendChild(li);
  }
};
// What Refresh rebuilds under 'None', which it would otherwise rebuild as an
// empty world: the system js/systemBuilder.js last built, or {link} for a
// link that brought its own bodies (a scenario pack). Any other build forgets it.
let builtSystem = null;

// The scenario pack this world was built from, {id, version}, carried on into
// any link made of it (the extras' `pack`). Any build forgets it; restoring a
// pack's link sets it again, Refresh of a pack with bodies included.
let worldPack = null;

/**
 * Build the world, then hand it a fresh identity.
 *
 * World generation draws on Math.random in roughly 180 places, so on its own
 * it produces a different system every time - which is fine for a sandbox and
 * useless for a shared link. Running it inside withSeed() makes the whole
 * build a function of one number, so the same seed rebuilds the same universe
 * and a link only has to carry the seed.
 *
 * @param {Object} [options]
 * @param {string|number} [options.seed] - Reuse this seed instead of a new one
 * @param {boolean} [options.keepSeed] - Rebuild with the seed already in use
 * @param {number} [options.revision] - The revision of the scenario to build; a
 *   rebuild with the same seed keeps the world's, any other the current one
 * @returns {number} The seed the world was built from
 */

/** The scenario kits a build will read that are not fetched yet (world/kits.js); `scenario` may be a name, `settings` a link's or step's own. */
export const kitsDue = (scenario, revision, settings) => {
  const id = scenarioId(scenario) ?? scenario;
  const geometry =
    geometryFor(id, revision) ?? SCENARIO_GEOMETRY[id] ?? ENGINE_GEOMETRY[id];
  return kits.missingKits(
    kits.kitsFor(geometry, { ...SCENARIO_PRESETS[id], ...settings })
  );
};

const initialize_simulation = (options = {}) => {
  // The world about to be torn down is the one anything currently playing was
  // a measurement of. A chirp that outlives its binary is not a signal from
  // the new scenario, so it goes before the new one is built.
  stopSignalAudio();
  if (options.seed !== undefined) {
    setWorldSeed(options.seed);
  } else if (!options.keepSeed) {
    // A plain rebuild - a new scenario, or Refresh - is meant to give
    // something new to look at, so it gets a new seed.
    setWorldSeed(randomSeed());
  }
  // applyPreset signs off by setting preset_scenario to the 'None' sentinel,
  // so a second build reads no scenario: it skips the preset, keeps the old
  // settings and records the scenario name as 'None'. Callers compensate by
  // reassigning the name first - the Refresh and Reset buttons each do it by
  // hand - which is a precondition easy to forget and silent when missed.
  // Restoring it here makes every rebuild idempotent instead.
  if (SETTINGS.preset_scenario === 'None' && current_scenario_name) {
    SETTINGS.preset_scenario = current_scenario_name;
  }

  builtSystem = null;
  worldPack = null;
  const seed = getWorldSeed();
  const scenario =
    scenarioId(SETTINGS.preset_scenario) ?? SETTINGS.preset_scenario;
  buildRevision =
    options.revision ??
    (options.keepSeed && scenario === current_scenario_name
      ? current_scenario_revision
      : currentRevision(scenario));
  // The build is synchronous, so what it reads is fetched first (world/kits.js).
  const later = kits.guard({
    needed: kitsDue(scenario, buildRevision, pendingSettingsOverride),
    settings: SETTINGS,
    pending: [
      () => pendingSettingsOverride,
      v => (pendingSettingsOverride = v),
    ],
    run: () => withSeed(seed, () => build_simulation()),
    rebuild: () =>
      initialize_simulation({ ...options, seed, revision: buildRevision }),
    failed: err => loadFailed(() => initialize_simulation(options), err),
  });
  if (later) return later;
  seedDraws = drawsLastSeeded();
  paintSeed();
  // The object lists have just been repopulated; the physics caches hold the
  // previous set and must not be reused.
  bumpWorldGeneration();
  // The clock and the conservation baseline belong to the world that was just
  // torn down, not to this one. The baseline is taken after the caches are
  // bumped, so it is measured over the bodies that now exist rather than over
  // whatever the previous scenario left in the cached lists.
  resetSimulationTime();
  // The absorption ledger counts spin banked and momentum discarded since the
  // world was built, so it starts over with the world.
  resetAbsorptionAccounting();
  resetConservationBaseline();
  resetPotentialCache();
  worldTouched = false;
  // A preset sets its own speed, so the readout is stale until it is told.
  updateSpeedDisplay();
  // Kept so a shared link can rebuild under the settings that actually
  // produced this world, then apply anything changed since. Some scenarios
  // read settings while generating - Kepler's 2nd Law derives its launch
  // velocities from the gravitational constant - so applying a later value
  // during the rebuild would quietly hand over a different experiment.
  generationSettings = JSON.parse(JSON.stringify(SETTINGS));
  return seed;
};

// Settings as they stood when the current world was built.
let generationSettings = null;

// How many random draws built this world: none means the seed changes nothing.
let seedDraws = 0;

/** The seed line in "About this scenario", while it is open (js/history.js). */
const paintSeed = () =>
  document.getElementById('scenarioInfoBox')?.open &&
  import('./history.js').then(m =>
    m.paintSeed(formatSeed(getWorldSeed()), seedDraws, current_scenario_name)
  );

// The world as it was when the page opened (clock and camera included), for
// Back to How It Opened. Taken once, after the first build on every path.
let openedState = null;
const noteOpened = () => {
  openedState = captureShareState({
    kind: 'full',
    includeCamera: true,
    forExperiment: true,
  });
  openedState.b ??= []; // an empty opening world stays empty
};

/**
 * Back to How It Opened: the opening capture, restored through the share
 * contract (bodies, settings, seed, camera, clock and pause; trails, the
 * recording and open panels start again, as after any rebuild).
 * @returns {boolean} True if the world was replaced
 */
const backToOpened = () =>
  replaceWorld('opened', () => {
    if (!openedState) return false;
    applyShareState(JSON.parse(JSON.stringify(openedState)));
    show_scenario_info();
  });

// A named action that replaces the world leaves one full-state Undo entry
// (js/controls.js keeps the stack) and says once that hand-made changes went.
const recordWorld = optionalCommand('recordWorld', (kind, fn) => {
  const out = fn();
  return out?.then ? out.then(v => v !== null && v !== false) : out !== false;
});
const sayHistory = optionalCommand('sayHistory', () => {});
// The words that say a saved world opened, while the replacement is running.
// They arrive a moment later (js/worldShare.js is fetched when needed), and so
// do the history's words: two toasts racing for one place, where the later hid
// the earlier. They are said as one.
let openedWords = null;
const replaceWorld = (kind, fn) => {
  const touched = worldTouched;
  openedWords = null;
  // A build that fetches its kits first is recorded, and said, once made (world/kits.js).
  const settle = done => {
    const words = openedWords;
    openedWords = null;
    if (done && touched) {
      const undo = { label: t('rail.undo'), run: command('undo') };
      sayHistory('history.handmade', null, undo, words);
    } else if (words) words.then(text => toast(text));
    return done;
  };
  const recorded = recordWorld(kind, fn);
  return recorded?.then ? recorded.then(settle) : settle(recorded);
};

// Set when the author changes the world by hand. A seeded link stops being a
// truthful description of the simulation at that moment, because re-running
// generation would not produce what is now on screen.
let worldTouched = false;

/** Mark the world as hand-edited, so sharing switches to full state. */
const markWorldTouched = () => {
  worldTouched = true;
};

// Settings from a shared link, waiting for the next build to apply them.
let pendingSettingsOverride = null;

// The page's writers (SETTINGS_WRITERS) reach the engine through commitSettings();
// this file holds both ends, so it says who takes them.
registerSettingsReceiver(updatePhysicsSettings);

// World construction lives in js/world/build.js. What stays here is the wiring:
// the settings object, the mutable bindings it reads and writes, and the four
// pieces of user interface it has to touch on the way through.
const build_simulation = () =>
  buildWorld({
    revision: buildRevision,
    geometryFor,
    settings: SETTINGS,
    pushSettings: () => commitSettings('world-build'),
    state,
    applyPreset: apply_preset,
    takePendingSettings: () => {
      const pending = pendingSettingsOverride;
      pendingSettingsOverride = null;
      return pending;
    },
    setScenarioName: (name, revision) => {
      setCurrentScenarioName(name, revision);
    },
    hideObjectInspector,
    showScenarioInfo: show_enhanced_scenario_info,
    updateObjectTypeButton,
    computeAreaSweep,
    isAreaSweepSuppressed,
    regenerateStarfield: generateStarfield,
  });

// Save/Load functions

/**
 * Every body currently in the simulation, in a stable order.
 *
 * Galaxies first. Coma Cluster, the one scenario that has them, builds them
 * before anything else exists, and a share link that carries no ids mints new
 * ones in this order. Listed first, each member gets its old id back, and with
 * it the angle the drawing was turned to.
 */
const allBodies = () => [
  ...galaxies,
  ...bh_list,
  ...planets,
  ...stars,
  ...gas_giants,
  ...asteroids,
  ...comets,
  ...neutron_stars,
  ...white_dwarfs,
  ...debris,
];

/** Empty every object list, pool and derived cache. */
const clearWorld = () => {
  bh_list.length = 0;
  planets.length = 0;
  stars.length = 0;
  gas_giants.length = 0;
  asteroids.length = 0;
  comets.length = 0;
  neutron_stars.length = 0;
  white_dwarfs.length = 0;
  galaxies.length = 0;
  debris.length = 0;
  particles.length = 0;
  gravity_ripples.length = 0;
  accretion_disk_particles.length = 0;
  particlePool.clear();
  // Restored bodies reuse their saved ids, so any surviving history from the
  // previous run would be silently attributed to them.
  clearAllEnergyHistory();
  resetPhysicsObjectCounter();
  resetFrame();
  resetTrailTick();
};

/**
 * Rebuild the object lists from an array of saved states.
 *
 * Shared by the localStorage load and the shared-link load: both need exactly
 * this, and when it existed only inside load_simulation_state the two would
 * have drifted the first time a new body type was added.
 *
 * @param {Array<Object>} objectStates - Results of get_state(), in any order
 * @returns {number} How many bodies were restored
 */
const rebuildWorldFromStates = objectStates => {
  clearWorld();
  let maxId = 0;
  let restored = 0;

  for (const obj_state of objectStates || []) {
    const new_obj = addBodyFromState(obj_state);
    if (!new_obj) continue;
    maxId = Math.max(maxId, new_obj.id ?? 0);
    restored++;
  }

  setPhysicsObjectCounter(maxId + 1);
  bumpWorldGeneration();
  return restored;
};

/**
 * Make one body from a saved state and put it in its list; the undo of a
 * deletion uses it too. The caller bumps the world generation.
 *
 * @param {Object} obj_state - A get_state() result
 * @returns {Object|null} The body, or null for a state that makes none
 */
const addBodyFromState = obj_state => {
  if (!obj_state || typeof obj_state !== 'object') return null;
  const { type, pos, vel, mass } = obj_state;
  // A link can be edited by hand, so nothing here may assume well-formed
  // input; a body without a position would otherwise throw on first draw.
  if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return null;
  const v = vel && Number.isFinite(vel.x) ? vel : { x: 0, y: 0 };

  let new_obj = null;
  if (type === 'Planet') new_obj = new Planet(pos, v);
  else if (type === 'GasGiant') new_obj = new GasGiant(pos, v);
  else if (type === 'Asteroid') new_obj = new Asteroid(pos, v);
  else if (type === 'Comet') new_obj = new Comet(pos, v);
  else if (type === 'StarObject') new_obj = new StarObject(pos, v);
  else if (type === 'NeutronStar')
    new_obj = new NeutronStar(pos, v, null, null);
  else if (type === 'WhiteDwarf') new_obj = new WhiteDwarf(pos, v);
  else if (type === 'Debris') new_obj = new Debris(pos, v);
  else if (type === 'BlackHole') new_obj = new BlackHole(pos, mass, v, true);
  // A galaxy's constructor has no mass of its own to fall back on, and a
  // member without one would put NaN into every force in the cluster.
  else if (type === 'Galaxy' && Number.isFinite(mass))
    new_obj = new Galaxy(pos, v, mass);
  if (!new_obj) return null;

  new_obj.set_state(obj_state);
  if (new_obj instanceof Planet) planets.push(new_obj);
  else if (new_obj instanceof GasGiant) gas_giants.push(new_obj);
  else if (new_obj instanceof Comet) comets.push(new_obj);
  else if (new_obj instanceof Asteroid) asteroids.push(new_obj);
  else if (new_obj instanceof StarObject) stars.push(new_obj);
  else if (new_obj instanceof NeutronStar) neutron_stars.push(new_obj);
  else if (new_obj instanceof WhiteDwarf) white_dwarfs.push(new_obj);
  else if (new_obj instanceof Debris) debris.push(new_obj);
  else if (new_obj instanceof BlackHole) bh_list.push(new_obj);
  else if (new_obj instanceof Galaxy) galaxies.push(new_obj);
  return new_obj;
};

/** The view in CSS pixels, so it means the same on any display density. */
const cssView = () => {
  const k = state.viewScale || 1;
  return {
    zoom: state.zoom / k,
    pan: { x: state.pan.x / k, y: state.pan.y / k },
  };
};

/** Set the view from CSS-pixel values. */
const applyCssView = (zoom, panX, panY) => {
  const k = state.viewScale || 1;
  state.zoom = zoom * k;
  state.pan = { x: panX * k, y: panY * k };
};

/**
 * The record a save writes. `settings`, `view` and `objects` are what every
 * build has read since saving began, so an older build opens a new save as it
 * always did. `world` names the world they belong to: the world share link's own
 * payload without its bodies (the scenario by id, its seed and revision, the
 * settings, the clock, the frame), under that payload's own version `v`. A
 * record without it is a save from before saves named their world.
 */
const savedRecord = () => ({
  settings: withoutStyle(SETTINGS),
  view: cssView(),
  objects: allBodies().map(o => o.get_state()),
  world: captureShareState({ identityOnly: true, includeCamera: false }),
});

/**
 * Save the current simulation state to localStorage
 * Includes all settings, object states, and view parameters
 */
const save_simulation_state = () => {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(savedRecord()));
    toast(t('state.saved'));
  } catch (e) {
    console.error('Error saving state:', e);
    toast(t('state.saveFailed'));
  }
};

/** Say a saved world was refused or opened, in words fetched when needed. */
const saySaved = (what, record, source) => {
  const words = import('./worldShare.js')
    .then(m => m.savedWords(what, record, source))
    .catch(() => t(what === 'opened' ? 'state.loaded' : 'state.loadFailed'));
  // An opened world is said by the replacement that is running (replaceWorld),
  // in one toast with the offer to Undo; a refusal is said at once.
  if (what === 'opened') openedWords = words;
  else words.then(text => toast(text));
};

/**
 * The world a saved record names, or null for one saved before records did.
 * Refuses a record from a newer version before anything changes.
 * @returns {{world: Object, revision: number}|null}
 */
const savedWorldOf = record => {
  const world = record?.world;
  if (!world || typeof world !== 'object' || !(world.v >= 1)) return null;
  const id = world.s === 'None' ? 'None' : scenarioId(world.s);
  if (!id) return null;
  const revision = world.v >= 3 ? world.r : 1;
  if (
    world.v > LINK_VERSION_READ ||
    !Number.isInteger(revision) ||
    revision > currentRevision(id)
  )
    throw Object.assign(new Error('newer'), { code: 'newer' });
  return { world: { ...world, s: id }, revision };
};

/**
 * Open a saved record: from the browser's one slot, or from a file. Nothing
 * changes if it is refused. A record that names its world gives the world its
 * scenario, seed, revision and clock back; one that does not opens as saves
 * always did, and says so.
 *
 * @param {Object} record - The parsed record
 * @param {'slot'|'file'} source - Where it came from, for the words
 * @returns {boolean} True when it was opened
 */
const openSavedRecord = (record, source) => {
  let named = null;
  try {
    named = savedWorldOf(record);
  } catch {
    saySaved('newer', record, source);
    return false;
  }
  // The drawing style is the reader's view, not part of the saved world.
  setSettings({
    ...(migrateSettings(record.settings) || DEFAULT_SETTINGS),
    ...keptStyle(),
  });
  const view = record.view || { zoom: 1.5, pan: { x: 0, y: 0 } };
  applyCssView(view.zoom, view.pan?.x ?? 0, view.pan?.y ?? 0);
  state.cameraTouchedAt = Date.now(); // a loaded view is the reader's
  commitSettings('saved-world');
  rebuildWorldFromStates(record.objects);
  builtSystem = null;
  resetConservationBaseline();
  // A restored save is a hand-made world by definition: no seed regenerates
  // it, so sharing it has to carry the bodies themselves.
  markWorldTouched();
  if (named) {
    setWorldSeed(payloadSeed(named.world));
    setCurrentScenarioName(named.world.s, named.revision);
    generationSettings = JSON.parse(JSON.stringify(SETTINGS));
    applyExtras(named.world);
  }
  window.dispatchEvent(new CustomEvent(EV_SIMULATION_RESET));
  // A loaded world runs, as it always did, whatever the save was doing.
  state.paused = false;
  updateSpeedDisplay();
  saySaved('opened', record, source);
  return true;
};

/** Open a record read from a file, as Load State does: one Undo entry brings back the world it replaced. */
const openSavedFile = record =>
  replaceWorld('saved', () => openSavedRecord(record, 'file'));

/**
 * Load a previously saved simulation state from localStorage
 * Restores all settings, objects, and view parameters
 */
const load_simulation_state = () => {
  const scenarioInfoDiv = document.getElementById('scenarioInfoDisplay');
  scenarioInfoDiv.classList.remove('visible');

  const savedJSON = localStorage.getItem(SAVE_KEY);
  if (!savedJSON) {
    toast(t('state.none'));
    return false;
  }
  try {
    return openSavedRecord(JSON.parse(savedJSON), 'slot');
  } catch (e) {
    console.error('Error loading state:', e);
    toast(t('state.loadFailed'));
    return false;
  }
};

// --- Shared links -------------------------------------------------------------

/**
 * Describe the current simulation as a payload fit for a URL.
 *
 * Takes the elapsed simulation clock as an argument rather than importing
 * timeline.js: timeline.js already imports this module, and the cycle is
 * avoidable by letting the caller - which imports both - supply the number.
 *
 * @param {Object} [opts]
 * @param {'seeded'|'full'|'auto'} [opts.kind] - Payload kind; 'auto' decides
 * @param {boolean} [opts.includeCamera] - Carry zoom and pan
 * @param {number} [opts.elapsed] - Simulated seconds run since the world built
 * @returns {Object} Payload for encodePayload()
 */
const captureShareState = ({
  kind = 'auto',
  includeCamera = true,
  elapsed = 0,
  // The A/B bench asks for these. A share link does not need them and pays for
  // every character, so they are opt-in rather than always carried.
  forExperiment = false,
  experiment = null,
  // The share dialog's "Include the time": the clock rides in `x.clock`, the
  // path the bench uses. Only a link that carries bodies can say what time they
  // are at, so a seeded one never has it.
  includeClock = false,
  // The pinned form: the bodies, every physics setting and the clock, opened
  // paused at that moment. Nothing in it is regenerated, so no later correction
  // to the scenario can change what it opens.
  pinned = false,
  // A saved world's identity: the scenario, seed, settings and clock, and no
  // bodies (the record holds those itself).
  identityOnly = false,
} = {}) => {
  // A capture of a corrected world that goes into a stored record is full, so
  // that no older build regenerates it (SCENARIO_REVISIONS.md, form (i)).
  const resolved = identityOnly
    ? 'seeded'
    : pinned || (forExperiment && current_scenario_revision >= 2)
      ? 'full'
      : kind === 'auto'
        ? chooseKind({ touched: worldTouched, elapsed })
        : kind;
  const withClock =
    forExperiment ||
    identityOnly ||
    (resolved === 'full' && (includeClock || pinned));

  // The observing context, on every link.
  //
  // These used to be carried only for the A/B bench, on the reasoning that a
  // share link pays for every character. But an inclination of 30 degrees, a
  // rotating frame centered on Jupiter and an assumed distance of 480 parsecs
  // are not incidental settings - they are what the sender is demonstrating,
  // and a link that drops them reopens on a different measurement while
  // looking like the same one. The codec omits every field still at its
  // default, so a link from a reader who never touched an observing control is
  // the same length it always was.
  //
  // Written through withExtras(), the one codec, rather than a second
  // serializer alongside it: readExtras() already supplies defaults for links
  // that predate any of this.
  // Links carry the world, barycenter and body frames. The pair and rotating
  // frames are written as the world frame, which every build opens, and the
  // share dialog says so (js/share.js).
  const live = frameState();
  const frame = LINKED_MODES.includes(live.mode)
    ? live
    : { mode: WORLD, objectId: null };
  const starId = observedStarId();
  const extras = withExtras(
    {},
    {
      // Clock and tools stay opt-in. The clock in particular would change what
      // a seeded link means - "the world as generated" rather than "the world
      // at this moment" - which is the distinction the two kinds exist to draw.
      ...(withClock ? { clock: getSimulationTime() } : {}),
      ...(forExperiment ? { tools: activeToolIds() } : {}),
      frame,
      observer: {
        positionAngle: getPositionAngle(),
        inclination: getInclination(),
      },
      observedStarId: starId,
      distancePc: getAssumedDistance(),
      pack: worldPack,
    }
  ).x;

  // Nothing but the version number means nothing was worth carrying, so the
  // block is dropped and a link from a reader who touched no observing control
  // is byte-for-byte what it was before any of this existed. readExtras()
  // yields the same defaults either way. Kept for the bench regardless, which
  // compares payloads and should see a consistent shape.
  const trimmedExtras =
    !forExperiment && Object.keys(extras).length === 1 ? null : extras;

  // Whether anything in the restored context names a body. Both references are
  // stable ids, which survive a seeded rebuild - generation from a seed assigns
  // them in the same order every time - and survive a full restore only if the
  // ids travel with the bodies, because set_state() takes the id from the
  // packed state when one is there and mints a fresh one when it is not.
  const referencesABody =
    (extras.frame?.o !== undefined && extras.frame?.o !== null) ||
    extras.star !== undefined;

  const payload = buildPayload({
    // current_scenario_name, not SETTINGS.preset_scenario: applyPreset leaves
    // the latter set to the 'None' sentinel, so reading it would stamp every
    // link with a scenario that loads nothing.
    scenario: current_scenario_name,
    seed: getWorldSeed(),
    settings: SETTINGS,
    generationSettings,
    DEFAULT_SETTINGS,
    revision: current_scenario_revision,
    record: forExperiment,
    // A link records the physics settings in full (D-R4-479-01); a stored
    // record keeps its own rule (SCENARIO_REVISIONS.md, form (i)).
    pinSettings: !forExperiment,
    camera: includeCamera ? cssView() : null,
    bodies:
      resolved === 'full'
        ? allBodies()
            .filter(o => o && o.alive !== false)
            // Ids cost characters, so they are carried when something needs
            // them: the bench always, and an ordinary link only when its
            // restored context points at a particular body.
            .map(o =>
              packBody(
                // Not in get_state(); a saved system keeps the mark that
                // once kept its outer bodies from the distance cull.
                o.persistent === true
                  ? { ...o.get_state(), persistent: true }
                  : o.get_state(),
                { withId: forExperiment || referencesABody }
              )
            )
        : null,
    paused: pinned || state.paused,
    extras: trimmedExtras,
    experiment,
  });
  // A world with no bodies (after Clear All Bodies) is a full world of none: a
  // link that dropped the list would reopen as the scenario's populated one.
  // An older build reads the empty list as a seeded link and builds that, as it
  // always did (the compatibility corpus holds it).
  if (resolved === 'full' && !forExperiment) payload.b ??= [];
  return payload;
};

/**
 * Which measurement tools are out, for an experiment's initial state.
 *
 * Only the fact that a tool is active, not where its handles are: restoring a
 * ruler to the pixel is not what makes two runs comparable, and the handles are
 * stored in world coordinates that a rebuilt world may not have.
 *
 * @returns {Array<string>} Active tool ids
 */
const activeToolIds = () =>
  ['ruler', 'protractor', 'stopwatch'].filter(id => {
    try {
      return isToolActive(id);
    } catch {
      return false;
    }
  });

/**
 * Restore what a payload's `x` block names: the clock, the frame, the observer,
 * the star and distance the observing panels read, and the scenario pack. A
 * payload without `x` yields the defaults. Shared by a link and a saved world.
 *
 * @param {Object} payload - A link payload, or a saved world's `world` block
 * @returns {Object} The extras as read
 */
const applyExtras = payload => {
  // Everything an experiment needs restored that a link never carried. A
  // payload without an `x` block yields the defaults - clock at zero, world
  // frame, edge-on observer - which is exactly what an ordinary share link
  // means, so this path is safe for every link ever made.
  const extras = readExtras(payload);
  worldPack = extras.pack;
  setSimulationTime(extras.clock);
  try {
    if (extras.frame.mode && extras.frame.mode !== 'world') {
      setFrame(extras.frame.mode, extras.frame.objectId);
    } else {
      resetFrame();
    }
  } catch (err) {
    // A frame naming a body that this world does not contain is a bad link,
    // not a reason to fail the whole restore.
    console.warn('Could not restore the reference frame:', err);
  }
  setPositionAngle(extras.observer.positionAngle);
  setInclination(extras.observer.inclination);

  // Restored after the world exists, because both of these name things in it:
  // a star by id, and a distance the astrometry panel reads against whichever
  // star is being observed. Everything above has already rebuilt or
  // regenerated the bodies, so an id resolves here and would not have earlier.
  //
  // Every field is assigned on every restore, including the ones this link does
  // not mention. Absence in a link is a value - it means "whatever this
  // scenario's default is" - and treating it as "leave alone" made a restore
  // depend on what the tab had opened before it. A reader who followed a link
  // with a distance and then an older link without one kept the first link's
  // distance, applied to a different system.
  if (extras.observedStarId !== null) {
    const found = setObservedStar(extras.observedStarId);
    if (!found) {
      // A link whose star is not in this world: the panels fall back to their
      // own choice rather than to nothing. Worth saying, because the reader is
      // now looking at a different star than the sender was.
      console.warn(
        `Share link names star ${extras.observedStarId}, which this world does not contain; observing the default instead.`
      );
    }
  } else {
    setObservedStar(null);
  }

  if (extras.distancePc !== null) setAssumedDistance(extras.distancePc);
  else resetAssumedDistance();

  // The recordings belong to the world that was on screen a moment ago, not to
  // this one. Their own session identity would catch it on the next frame -
  // the world generation has moved - but clearing here means the panels never
  // render the previous link's curve at all, and it keeps every restore going
  // through the same path whether or not a panel happens to be open.
  clearRadialVelocity();
  clearAstrometry();
  return extras;
};

/**
 * Rebuild the simulation described by a decoded payload.
 *
 * @param {Object} payload - From decodePayload()
 * @param {string} [origin] - 'link' (the default; text, and so a capture too:
 *   it means the revision it states, else 1) or 'setup' (this build's own, and
 *   so the current revision); see SCENARIO_REVISIONS.md
 * @returns {{scenario:string, kind:string, bodies:number}} What was restored
 */
const applyShareState = (payload, origin) => {
  // By id: a lesson's or a pack's own setup arrives here without passing
  // through decodePayload(), and may name its scenario the way it did before
  // scenarios had ids.
  const scenario = scenarioId(payload.s) ?? payload.s;
  // Before anything changes: a link from a newer revision is refused whole.
  const { revision, notice } = resolveRevision(payload, origin);
  if (scenario === 'None') {
    // Blank Simulation, or a built system. Its delta was taken against the
    // defaults, so it is rebuilt from them; otherwise initialize_simulation()
    // puts back whatever scenario this tab had open, under the link's delta.
    setSettings({
      ...JSON.parse(JSON.stringify(DEFAULT_SETTINGS)),
      quality_tier: SETTINGS.quality_tier ?? DEFAULT_SETTINGS.quality_tier,
      ...keptStyle(),
    });
    setCurrentScenarioName('None');
  }
  SETTINGS.preset_scenario = scenario;

  // Held for build_simulation() to apply. Settings cannot simply be assigned
  // here: apply_preset() runs first inside the build and resets everything to
  // the scenario's own defaults, which would discard them.
  // The settings the link recorded as built (`k`) go under what the author
  // changed (`d`). A migrated earlier revision opens the corrected scenario, so
  // the settings it recorded as built are the old row's and are left out; what
  // the author changed still applies.
  pendingSettingsOverride =
    (notice
      ? payload.d
      : payload.k
        ? { ...payload.k, ...payload.d }
        : payload.d) || null;

  const seed = payloadSeed(payload);

  // What follows the build waits for it where its kits had to be fetched first (world/kits.js).
  const after = () => {
    // An empty list is an Undo capture of an empty world (a link never has one).
    if (Array.isArray(payload.b)) {
      // A full payload describes a world no seed reproduces. Build the scenario
      // first so settings, starfield and preset geometry are right, then replace
      // the bodies with the ones the link actually carries.
      rebuildWorldFromStates(payload.b);
      commitSettings('share-link');
      // The baseline was taken over the world these bodies just replaced.
      resetConservationBaseline();
      markWorldTouched();
      if (scenario === 'None') builtSystem = { link: payload };
    }

    // Settings the author changed after the world was built are applied now, in
    // the same order they happened, so live-applied values like gravity land on
    // an already-generated system rather than shaping the generation itself.
    if (payload.a) {
      Object.assign(SETTINGS, payload.a);
      commitSettings('share-link-delta');
    }

    if (Array.isArray(payload.c) && payload.c.length === 3) {
      const [zoom, panX, panY] = payload.c;
      if (Number.isFinite(zoom) && zoom > 0)
        state.zoom = zoom * (state.viewScale || 1);
      if (Number.isFinite(panX) && Number.isFinite(panY)) {
        const k = state.viewScale || 1;
        state.pan = { x: panX * k, y: panY * k };
      }
    }

    state.paused = payload.p === 1;
    setCurrentScenarioName(scenario, revision);

    const extras = applyExtras(payload);

    updateSpeedDisplay();
    updateObjectTypeButton();

    // A migrated revision opens the corrected world and says so (never silently).
    if (notice)
      import('./scenarioNotice.js')
        .then(m => m.showRevisionNotice(notice))
        .catch(() => {});

    return {
      scenario,
      revision,
      notice,
      kind: payload.b ? 'full' : 'seeded',
      bodies: allBodies().length,
      extras,
    };
  };
  return kits.whenBuilt(initialize_simulation({ seed, revision }), after);
};
// What js/systemBuilder.js needs from the coordinator to build a world (the
// rest it imports itself), handed down so that it never imports this module.
const worldKit = {
  rebuild: seed => initialize_simulation({ seed }),
  constructBody,
  finish: system => {
    builtSystem = system;
    resetPotentialCache();
    hideObjectInspector();
    markWorldTouched();
    updateSpeedDisplay();
  },
};
let systemBuilderModule = null;
const rebuildBuiltSystem = () =>
  Boolean(builtSystem && current_scenario_name === 'None') &&
  (builtSystem.link
    ? applyShareState(builtSystem.link)
    : systemBuilderModule.installSystem(builtSystem, worldKit),
  true);

/**
 * Load a built-in scenario by its id (a key of SCENARIO_INFO), or by the
 * English name it had before ids.
 *
 * The one authoritative way to switch scenario from the UI. The scenario
 * browser and the welcome screen's featured gallery both call this, so the two
 * cannot drift: an unknown key is refused in one place, the rebuild happens in
 * one place, and the readouts that depend on the new world are refreshed in one
 * place.
 *
 * @param {string} key - A scenario id, or the English name it had before ids
 * @returns {boolean|Promise<?boolean>} True if the scenario existed and was loaded (a promise of it where its kits had to be fetched first)
 */
export function loadScenarioByKey(key, options = {}) {
  const id = scenarioId(key);
  if (!id || !SCENARIO_INFO[id]) {
    console.warn(`Unknown scenario key: ${key}`);
    return false;
  }
  SETTINGS.preset_scenario = id;
  // From the gallery (`record`), the world it replaces is one Undo away.
  const { record, ...build } = options;
  // The rebuild raises the scenario card itself, through apply_preset, so this
  // must not call show_enhanced_scenario_info() as well: a second call stacks a
  // second 18-second auto-hide timer on the same element.
  //
  // `options` is passed straight through, so a caller that needs the same
  // world twice - the browser tests that check a display setting cannot change
  // one - can name the seed instead of getting a fresh one each time.
  let built;
  const rebuild = () => (built = initialize_simulation(build));
  if (record) replaceWorld('load', rebuild);
  else rebuild();
  // The small transient readout over the canvas. It refuses to fire before the
  // user has interacted and in the first few hundred frames, which is what
  // keeps it off the screen during start-up.
  const shown = () => (show_scenario_info(), updateSpeedDisplay(), true);
  return kits.whenBuilt(built, shown);
}

// The scenario gallery lives in js/scenarioBrowser.js. It renders the catalog,
// the concept chips and the search, and calls loadScenarioByKey() above when a
// card is chosen. It used to be built inline here, which put four hundred lines
// of list markup in the middle of the simulation module.

// Validation function for scenario data
const validateScenarioData = () => {
  const issues = [];

  Object.entries(SCENARIO_INFO).forEach(([key, info]) => {
    if (!info || typeof info !== 'object') {
      issues.push(`Invalid scenario object for key: ${key}`);
      return;
    }

    if (!info.title || typeof info.title !== 'string') {
      issues.push(`Missing or invalid title for scenario: ${key}`);
    }

    if (!info.summary || typeof info.summary !== 'string') {
      issues.push(`Missing or invalid summary for scenario: ${key}`);
    }

    if (info.title && info.title.length > 100) {
      issues.push(
        `Title too long for scenario: ${key} (${info.title.length} chars)`
      );
    }

    if (info.summary && info.summary.length > 500) {
      issues.push(
        `Summary too long for scenario: ${key} (${info.summary.length} chars)`
      );
    }

    // The gallery browses by concept and shows a picture, so a scenario with
    // no tags is unreachable through the chips and one with no thumbnail shows
    // a placeholder. Neither is fatal, which is why this warns rather than
    // throwing: a scenario added before its thumbnail is captured should still
    // load and still be searchable.
    if (!Array.isArray(info.tags) || info.tags.length === 0) {
      issues.push(`No concept tags for scenario: ${key}`);
    } else {
      const seen = new Set();
      for (const tag of info.tags) {
        if (!SCENARIO_TAGS[tag]) {
          issues.push(`Unknown tag "${tag}" on scenario: ${key}`);
        }
        if (seen.has(tag)) {
          issues.push(`Duplicate tag "${tag}" on scenario: ${key}`);
        }
        seen.add(tag);
      }
      if (info.tags.length > 4) {
        issues.push(
          `Too many tags on scenario: ${key} (${info.tags.length}); the card shows three`
        );
      }
    }

    if (!info.thumbnail || typeof info.thumbnail !== 'string') {
      issues.push(`No thumbnail path for scenario: ${key}`);
    }
  });

  if (issues.length > 0) {
    console.warn('Scenario data validation issues:', issues);
  } else {
    debugLog('All scenario data validated successfully');
  }

  return issues.length === 0;
};

/**
 * Wire what the world owns: the three window events that touch it, Refresh,
 * Reset all, Save, Load and the system builder's button. Called once from
 * js/ui.js, at the place in its body where these statements used to run, so
 * the registration order is the one every build had.
 */
export function initWorld() {
  // Placing anything by hand puts the world beyond what its seed rebuilds, so
  // from here on a link has to carry the bodies themselves.
  window.addEventListener(EV_OBJECT_PLACED, markWorldTouched);

  // What just happened, said once, without taking the canvas away.
  //
  // A toast rather than an alert: an alert would stop the world, need dismissing
  // and be read out as a dialog, all to confirm something the reader did on
  // purpose. This is a brief line plus a polite live-region announcement, which
  // is what makes the creation perceivable to somebody who cannot see the canvas
  // it happened on.
  window.addEventListener(EV_OBJECT_PLACED, event => {
    const type = typeKeyOf(event.detail?.object);
    if (type) toast(t('placement.added', { type: typeName(type) }));
  });

  // Which law governs a galaxy's outskirts is chosen in the rotation-curve panel,
  // which writes it into the physics module. SETTINGS is a separate object, and
  // it is the one the share codec and the A/B bench read - so without this the
  // choice was invisible to both: a link made with the halo switched on reopened
  // with it off, and the bench compared two runs that differed and reported that
  // nothing had changed. That was true of the halo before MOND existed.
  //
  // Done by event rather than by importing the panel, so the dependency runs one
  // way: the panel already announces the change for the listeners that predate
  // three modes.
  window.addEventListener(EV_GALAXY_GRAVITY_CHANGED, event => {
    const mode = event?.detail?.mode;
    if (mode !== 'newtonian' && mode !== 'halo' && mode !== 'mond') return;
    SETTINGS.galaxy_gravity = mode;
    markWorldTouched();
  });

  // A feature module that needs the world rebuilt asks for it here rather than
  // reaching for initialize_simulation. js/ui.js is the coordinator: it may
  // import anything and nothing may import it, so a panel that wants a rebuild -
  // the binary planet lab does, because changing where a planet starts means
  // starting over rather than teleporting it mid-flight - has to be able to say
  // so without acquiring an edge back up to this module.
  window.addEventListener(EV_REQUEST_REBUILD, () => {
    if (rebuildBuiltSystem()) return;
    SETTINGS.preset_scenario =
      current_scenario_name || SETTINGS.preset_scenario;
    initialize_simulation();
    state.paused = false;
    show_scenario_info();
    updateSpeedDisplay();
  });

  // Restart this scenario (the same seed: the same world) or a New Random
  // Version of it (a new seed). Both put the scenario's own settings back.
  const restart = keepSeed => () => {
    if (rebuildBuiltSystem()) return;
    SETTINGS.preset_scenario = current_scenario_name || 'binary-bh';
    initialize_simulation({ keepSeed });
    state.paused = false;
    show_scenario_info();
    updateSpeedDisplay();
  };
  const onClick = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
  };
  onClick('refreshScenarioBtn', () => replaceWorld('restart', restart(true)));
  onClick('newRandomBtn', () => replaceWorld('random', restart(false)));
  onClick('resetAllBtn', () =>
    replaceWorld('reset', () => {
      // Reset to default settings and ensure Binary BH scenario
      setSettings({
        ...JSON.parse(JSON.stringify(DEFAULT_SETTINGS)),
        ...keptStyle(),
      });
      SETTINGS.preset_scenario = 'binary-bh'; // Ensure default scenario
      initialize_simulation();
      state.paused = false;
      show_scenario_info();
      updateSpeedDisplay();
    })
  );
  onClick('openedBtn', backToOpened);
  onClick('scenarioSeedCopy', ({ currentTarget: { dataset } }) => {
    const said = () => toast(t('seed.copied', { seed: dataset.seed }));
    // The clipboard API is refused outside a secure context and where the page
    // has no permission for it; the older copy command still works inside this
    // click, so try it before saying the copy failed.
    const failed = () => {
      const field = document.createElement('textarea');
      field.value = dataset.seed;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      field.remove();
      if (copied) said();
      else toast(t('seed.copyFailed', { seed: dataset.seed }));
    };
    if (!navigator.clipboard?.writeText) return failed();
    navigator.clipboard.writeText(dataset.seed).then(said, failed);
  });
  document
    .getElementById('scenarioInfoBox')
    ?.addEventListener('toggle', paintSeed);
  document.getElementById('saveBtn').onclick = save_simulation_state;
  onClick('loadBtn', () => replaceWorld('saved', load_simulation_state));

  document
    .getElementById('systemBuilderBtn')
    ?.addEventListener('click', async event => {
      const trigger = event.currentTarget;
      systemBuilderModule ??= await import('./systemBuilder.js');
      systemBuilderModule.openSystemBuilder({ kit: worldKit, trigger });
    });
}

/** Forget or set the system Refresh rebuilds under 'None'. */
const setBuiltSystem = system => {
  builtSystem = system;
};

/** Hold settings for the next build, which applies and clears them. */
const setPendingSettings = pending => {
  pendingSettingsOverride = pending;
};

export {
  apply_preset,
  show_scenario_info,
  show_enhanced_scenario_info,
  initialize_simulation,
  markWorldTouched,
  allBodies,
  addBodyFromState,
  paintSeed,
  replaceWorld,
  backToOpened,
  clearWorld,
  save_simulation_state,
  load_simulation_state,
  savedRecord,
  openSavedFile,
  captureShareState,
  applyShareState,
  setBuiltSystem,
  setPendingSettings,
  validateScenarioData,
};

// The embed shell: embed mode from the URL, its ready signal and its chrome.
/**
 * Enter embed mode if the URL asked for it.
 *
 * Called before the simulation is built, so nothing that embed mode removes is
 * ever painted: a rail that appears for one frame and vanishes reads as a bug
 * in the host page.
 *
 * @returns {boolean} True if embed mode was entered
 */
export function initEmbedMode() {
  if (!embedRequested()) return false;
  setPresentationMode('embed');
  document.documentElement.classList.add('is-embed');
  // A gravitas-embed/1 figure remembers nothing, from the first moment: see
  // embedRequest() for the rest of what it asked for.
  if (new URLSearchParams(location.search).get('ev')) forgetThemes();
  return true;
}

let request = null;

/**
 * What this page's embed URL asked for, read once.
 *
 * Only a figure that opted into gravitas-embed/1 fetches js/embedOptions.js,
 * so nobody else downloads it: every other page, embed or not, gets
 * `{version: 0}` without a request. The figure's choices are applied as they
 * arrive, behind the splash, before anything is revealed - its theme, its
 * motion and its controls here, its language and quality tier by js/main.js,
 * which owns the settings they live in.
 *
 * @returns {Promise<{version: number, options: Object}>} As
 *   readEmbedOptions(); version 0 when this is not a gravitas-embed/1 figure
 */
export function embedRequest() {
  if (!request) {
    const optedIn =
      embedRequested() && new URLSearchParams(location.search).get('ev');
    request = optedIn
      ? import('./embedOptions.js').then(({ readEmbedOptions }) => {
          const read = readEmbedOptions();
          const { options } = read;
          if (read.version) {
            if (options.theme) fixTheme(options.theme);
            if (options.motion === 'reduced') reduceMotion();
            if (options.controls === 'none') {
              document.body.classList.add('embed-no-transport');
            }
          }
          return read;
        })
      : Promise.resolve({ version: 0, options: {} });
  }
  return request;
}

let worldReady;
const worldBuilt = new Promise(resolve => {
  worldReady = resolve;
});

/**
 * The first world is built. Called by js/main.js on every start-up path; the
 * figure tells its page it is ready only after this, so a page's first
 * message never lands on an empty canvas.
 */
export function embedWorldBuilt() {
  // Every start-up path ends here, so this is the world "as it opened".
  noteOpened();
  worldReady();
}

/**
 * Wire the embed shell's own controls.
 *
 * Called after the interface exists. Everything here is a no-op outside embed
 * mode, so main.js can call it unconditionally.
 */
export function initEmbedChrome({ authored = null, services = null } = {}) {
  const link = document.getElementById('embedOpenFull');
  if (!link) return;
  embedRequest().then(({ version, options }) => {
    if (!version) return;
    const reset = document.getElementById('embedReset');
    if (reset) {
      reset.hidden = false;
      reset.addEventListener('click', () => {
        import('./embedBridge.js')
          .then(m =>
            m.resetFigure({ reset: options.reset, authored, services })
          )
          .catch(err => console.warn('The figure could not be reset:', err));
      });
    }
    // The page's side of the contract, fetched only by a figure that opted
    // in, and started once there is a world for a message to act on.
    worldBuilt
      .then(() => import('./embedBridge.js'))
      .then(m => m.startEmbedBridge({ options, authored, services }))
      .catch(err => console.warn('The embed messages are unavailable:', err));
  });
  // The full-size link is this page without embed=1, so it carries the same
  // share payload and the same scenario. Built at wire time rather than
  // written into the markup, because the payload is only in the URL once a
  // share link has been opened.
  const href = withEmbedParam(location.href, { embed: false });
  link.setAttribute('href', href);
  link.setAttribute('target', '_blank');
  link.setAttribute('rel', 'noopener');
}
