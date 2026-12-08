// =============================================================================
// A textual equivalent of the simulation
// The canvas is the application; this writes what it shows (the system, whether
// it runs, what is in it, what is selected, what is labelled) as a sentence in a
// hidden element the canvas points at with aria-describedby. It is not a live
// region (sixty changes a second would drown the announcements that matter);
// discrete events go to the polite live region through announce(). The honest
// limit is in ACCESSIBILITY.md: text makes the state legible, not equivalent.
// =============================================================================

import { state, current_scenario_name, registerCommands } from './appState.js';
import {
  planets,
  gas_giants,
  asteroids,
  comets,
  debris,
  particles,
  accretion_disk_particles,
  stars,
  neutron_stars,
  white_dwarfs,
  bh_list,
  galaxies,
} from './physics.js';
import { t, onLocaleChange } from './i18n/index.js';
import {
  lightingNotes,
  blackHoleNotes,
  blackHoleConventionList,
  cometState,
} from './bodyDraw.js';
import { drawnLabels } from './bodyLabels.js';
import { crowdNotes, skyNotes } from './bodyDrawSky.js';

// For the inspector's Appearance disclosure, which loads lazily and must not
// import the drawing modules itself (js/inspectorView.js says why).
// The comet, asteroid, debris and effect lines (js/smallLook.js) are rarely read,
// so the module is fetched on the first need, not at start-up: for a selected
// comet or asteroid, or once there is debris or a burst after the first
// interaction with the page. Until it lands they are empty, never a raw key.
let small = null;
const smallLook = () =>
  typeof small?.smallNotes === 'function' ? small : null;
export function loadSmallWords() {
  if (!small)
    small = import('./smallLook.js').then(
      m => (small = m),
      err => {
        small = null;
        throw err;
      }
    );
  return small.then?.(m => m.loadSmallLook()) ?? small.loadSmallLook();
}
export const smallWordsReady = () => !!smallLook()?.smallLookReady();
const smallNotes = o => {
  const m = smallLook();
  if (m) return m.smallNotes(o, cometState);
  loadSmallWords().catch(() => {});
  return [];
};
const sceneNotes = () => {
  if (!debris.length && !particles.length && !accretion_disk_particles.length)
    return [];
  const m = smallLook();
  if (m) return m.sceneNotes();
  if ((debris.length || particles.length) && state.user_has_interacted)
    loadSmallWords().catch(() => {});
  return [];
};

registerCommands({
  lightingNotes,
  skyNotes,
  smallNotes,
  blackHoleConventionList,
});
let sizes = 0;
let scene = null;
export function loadSceneWords() {
  if (typeof scene?.frameLine === 'function') return Promise.resolve(scene);
  if (!scene)
    scene = import('./sceneStatement.js').then(
      m => (scene = m),
      err => {
        scene = null;
        throw err;
      }
    );
  return scene;
}

export const sceneWords = (load = false) => {
  if (load) loadSceneWords().catch(() => {});
  return typeof scene?.frameLine === 'function' ? scene : null;
};

let deferred = false;
// Fetched 3 s after the splash, at idle: after the route is usable.
function deferSceneWords() {
  if (deferred || !window.splashScreenEnded) return;
  deferred = true;
  // Not installed, so not fetched on its own offline: asked again on the next rebuild.
  const go = () => (navigator.onLine ? sceneWords(true) : (deferred = false));
  setTimeout(
    () =>
      window.requestIdleCallback
        ? window.requestIdleCallback(go, { timeout: 2000 })
        : go(),
    3000
  );
}
const sizeModule = () => {
  if (!sizes && navigator.onLine)
    sizes = import('./sizeFacts.js')
      .then(m => {
        sizes = m;
        labelSizesButton();
        onLocaleChange(labelSizesButton);
      })
      .catch(() => {});
  return typeof sizes.sizeSentence === 'function' ? sizes : null;
};

// Shown once the size facts' words are here.
function labelSizesButton() {
  const btn = document.getElementById('readoutSizes');
  if (btn) {
    btn.textContent = t('sizes.button');
    btn.hidden = false;
  }
}
import { scenarioTitle } from './i18n/scenario.js';

/** A scenario id, as opposed to 'None', the sentinel for a hand-built world. */
const SCENARIO_KEY = /^[a-z0-9]+(-[a-z0-9]+)*$/;
import { announce } from './notify.js';
import { kindWord, bodyName } from './bodyNames.js';
import { drawingNote } from './drawingStyle.js';

/** How often the description may be rewritten, in milliseconds. */
const REFRESH_MS = 1500;

let el = null;
let lastText = '';
let lastAt = 0;
// What was last *announced*, as opposed to described. Only these three things
// interrupt a reader, and only when they actually change.
let announced = { scenario: null, running: null, selected: null, name: '' };
let primed = false;
// A selection is said once the reader has stopped changing it: a key held down
// the Bodies list says where it stopped, not every body it passed. (The rule of
// settledAnnouncer in js/interaction.js, which is not on the start-up path.)
let selectionTimer = 0;
const SELECTION_SETTLE_MS = 400;

/** The body kinds worth counting, in the order a person would say them. */
const KINDS = [
  ['summary.count.stars', () => stars.length],
  ['summary.count.planets', () => planets.length],
  ['summary.count.gasGiants', () => gas_giants.length],
  ['summary.count.moons', () => 0],
  ['summary.count.asteroids', () => asteroids.length],
  ['summary.count.comets', () => comets.length],
  ['summary.count.neutronStars', () => neutron_stars.length],
  ['summary.count.whiteDwarfs', () => white_dwarfs.length],
  ['summary.count.blackHoles', () => bh_list.length],
  ['summary.count.galaxies', () => galaxies.length],
];

/**
 * The sentence.
 *
 * @returns {string} A description of the simulation as it stands
 */
export function summaryText() {
  const parts = [];

  parts.push(
    current_scenario_name && current_scenario_name !== 'None'
      ? t('summary.scenario', { name: scenarioTitle(current_scenario_name) })
      : t('summary.scenario.custom')
  );

  parts.push(state.paused ? t('summary.paused') : t('summary.running'));

  const counts = KINDS.map(([key, count]) => [key, count()]).filter(
    ([, n]) => n > 0
  );
  if (counts.length === 0) {
    parts.push(t('summary.empty'));
  } else {
    const total = counts.reduce((a, [, n]) => a + n, 0);
    const listed = counts
      .map(([key, n]) => t(key, { n, count: n }))
      .join(t('summary.listSeparator'));
    parts.push(t('summary.contains', { total, list: listed }));
  }
  // How the bodies are drawn: schematic or rich (js/drawingStyle.js).
  parts.push(`${drawingNote()}.`);

  const selected = state.selectedObject?.object;
  parts.push(
    selected
      ? t('summary.selected', {
          name:
            bodyName(selected, state.selectedObject?.type) ||
            t('summary.unnamedBody'),
        })
      : t('summary.noSelection')
  );
  if (
    selected &&
    (selected.kind === 'Planet' ||
      selected.kind === 'GasGiant' ||
      selected.drawAs === 'GasGiant')
  ) {
    parts.push(...lightingNotes(selected));
  } else if (
    selected &&
    (selected.kind === 'StarObject' ||
      selected.kind === 'NeutronStar' ||
      selected.kind === 'WhiteDwarf')
  ) {
    parts.push(...skyNotes(selected));
  } else if (
    selected &&
    (selected.kind === 'Comet' || selected.kind === 'Asteroid')
  ) {
    parts.push(...smallNotes(selected));
  }
  // What each part of a black hole picture is: the whole list for a selected
  // hole, one sentence pointing at it where the scene has holes.
  parts.push(
    ...blackHoleNotes(
      state.selectedObject?.type === 'BlackHole' ? selected : null
    )
  );

  const named = drawnLabels();
  if (named.length)
    parts.push(
      t('summary.labels', { list: named.join(t('summary.listSeparator')) })
    );
  parts.push(...crowdNotes().map(n => `${n}.`));
  parts.push(...sceneNotes());

  // The stage of a star's life, where a lesson is drawing one. The canvas is
  // showing a collapsing cloud, a wind, or the remains of an explosion, and
  // none of that is a body in the object list - so for a reader who cannot
  // see the canvas this sentence is the only place any of it appears. It is
  // the text equivalent of the illustration, not a summary of it.
  const life = state.evolutionOverlay;
  if (life?.active && life.frame) {
    const key =
      life.frame.stage === 'cloud'
        ? 'summary.life.cloud'
        : life.frame.stage === 'remnant'
          ? life.frame.endpoint?.supernova === 'expected'
            ? 'summary.life.explosion'
            : 'summary.life.remnant'
          : life.lostFraction > 0.02
            ? 'summary.life.wind'
            : 'summary.life.star';
    parts.push(
      t(key, {
        pct: Math.round((life.lostFraction || 0) * 100),
        kind: life.frame.endpoint?.kind
          ? t(`stelE.remnant.${life.frame.endpoint.kind}`)
          : '',
      })
    );
  }

  // Where the description stops and the interface takes over. A reader who
  // wants numbers should be told they exist and where.
  deferSceneWords();
  const words = sceneWords();
  if (words)
    parts.push(
      `${words.frameLine()}.`,
      words.markerSentence(),
      words.sourcesStatement()
    );

  parts.push(t('summary.readoutPointer'));

  // And the one thing the drawing is not telling the truth about. The canvas
  // carries a one-line disclosure beside the scale bar; a reader who cannot
  // see the canvas gets the whole explanation, because for them this is the
  // only place it appears.
  parts.push(t('canvas.sizeDisclosure.detail'));
  const facts = sizeModule()?.sizeSentence(
    [...stars, ...planets, ...gas_giants, ...asteroids, ...comets],
    selected
  );
  if (facts) parts.push(facts);

  if (state.orbitGeometry?.active && state.orbitGeometry.summary) {
    parts.push(state.orbitGeometry.summary);
  }

  return parts.filter(Boolean).join(' ');
}

function wireSizesButton() {
  const btn = document.getElementById('readoutSizes');
  btn?.addEventListener('click', () =>
    import('./sizeStatement.js')
      .then(m => m.openSizeStatement(btn))
      .catch(() => announce(t('sizes.offline')))
  );
}

/** The three facts a reader is interrupted for. */
function announceChanges() {
  const selected = state.selectedObject?.object;
  const now = {
    scenario: current_scenario_name || null,
    running: !state.paused,
    // The body itself, not its name: unnamed bodies, or two with the same
    // name, are different selections all the same.
    selected: selected ?? null,
    name: selected?.name || '',
  };

  if (announced.scenario !== null && now.scenario !== announced.scenario) {
    const name = SCENARIO_KEY.test(now.scenario)
      ? scenarioTitle(now.scenario)
      : now.scenario;
    announce(t('summary.announce.scenario', { name }));
  } else if (announced.running !== null && now.running !== announced.running) {
    announce(now.running ? t('summary.running') : t('summary.paused'));
  } else if (
    primed &&
    (now.selected !== announced.selected || now.name !== announced.name)
  ) {
    // By name and kind, once the reader has stopped changing it: a key held
    // down the list says where it stopped, not every body it passed. A body
    // chosen from the first nothing-selected state is announced too.
    if (now.selected) {
      const type = state.selectedObject?.type;
      clearTimeout(selectionTimer);
      const words = t('summary.announce.selected', {
        name: bodyName(now.selected, type) || t('summary.unnamedBody'),
        kind: kindWord(type),
      });
      selectionTimer = setTimeout(() => announce(words), SELECTION_SETTLE_MS);
    } else clearTimeout(selectionTimer);
  }
  primed = true;
  announced = now;
}

/**
 * Rewrite the description, at most every REFRESH_MS and only when it changed.
 *
 * Called from the render loop, so the throttle matters: this runs sixty times a
 * second and does almost nothing on fifty-nine of them.
 *
 * @param {number} [now] - Timestamp, for testing
 */
export function updateCanvasSummary(now = Date.now()) {
  if (!el) {
    el = document.getElementById('canvasSummary');
    wireSizesButton();
  }
  if (!el) return;

  // The throttle exists to stop the sentence being rebuilt sixty times a
  // second while bodies drift. It must not delay the things that change
  // because the reader did something: loading a scenario, pausing, selecting a
  // body. Those skip the wait, so the description is never stale about the
  // action just taken.
  const selected = state.selectedObject?.object;
  const discrete =
    (current_scenario_name || null) !== announced.scenario ||
    !state.paused !== announced.running ||
    (selected ?? null) !== announced.selected ||
    (selected?.name || '') !== announced.name;

  if (!discrete && now - lastAt < REFRESH_MS) return;
  lastAt = now;

  const text = summaryText();
  if (text === lastText) return;
  lastText = text;
  // textContent, not a live region: this element has no aria-live, so writing
  // to it is silent. It is spoken when a reader moves to the canvas.
  el.textContent = text;

  announceChanges();
}
