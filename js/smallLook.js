// =============================================================================
// What the drawing of a comet, an asteroid, debris and the effects claims:
// modeled, or illustration
// -----------------------------------------------------------------------------
// This module is fetched on first need (js/canvasSummary.js), and the words
// (js/i18n/{en,es}.smalllook.js) with it: the first time a comet or an asteroid
// is selected, or the canvas description is rebuilt with debris or burst
// particles in the scene after the first interaction with the page. Nobody who
// never does pays for either at start-up. Until the words land the rows are
// empty, never a raw key; the inspector waits for them before it opens
// (js/inspectorWindow.js), and the canvas description takes them in on its next
// rebuild. After a failed fetch the next try waits five seconds, so a polling
// caller does not hammer the network.
// =============================================================================

import { state } from './appState.js';
import { t, registerMessages } from './i18n/index.js';
import { formatNumber, grouped } from './format.js';
import { particles, accretion_disk_particles, debris } from './physics.js';
import {
  TAIL_MIN_PX,
  TAIL_CAP_PX,
  TAIL_FLOOR_RADII,
  LOD_POINT_MAX_PX,
} from './bodyVisuals.js';
import { smallBodyMarks } from './quality.js';

let words = null;
let retryAt = 0;
export const smallLookReady = () => words === true;
export function loadSmallLook() {
  if (words) return words === true ? Promise.resolve() : words;
  if (Date.now() < retryAt)
    return Promise.reject(new Error('small-body words: waiting to retry'));
  words = Promise.all([
    import('./i18n/en.smalllook.js'),
    import('./i18n/es.smalllook.js'),
  ]).then(
    ([en, es]) => {
      registerMessages('en', en.EN_SMALLLOOK);
      registerMessages('es', es.ES_SMALLLOOK);
      words = true;
    },
    err => {
      words = null;
      retryAt = Date.now() + 5000;
      throw err;
    }
  );
  return words;
}

/**
 * The Appearance rows of a comet or an asteroid, sentence by sentence: what is
 * modeled and what is illustration.
 *
 * @param {object} o - A comet or an asteroid
 * @returns {string[]} Sentences in the current language ([] until the words land)
 */
/**
 * The rows for one selected comet or asteroid.
 *
 * @param {object} o - The body
 * @param {Function} cometState - js/bodyDraw.js's cometState, passed in so that
 *   this lazy module does not import the drawing code (that import made the
 *   bundler split bodyDraw.js into a start-up chunk of its own)
 * @returns {string[]} The rows
 */
export function smallNotes(o, cometState) {
  if (!smallLookReady()) {
    loadSmallLook().catch(() => {});
    return [];
  }
  // The low tier does not draw the marks (js/quality.js smallBodyMarks), so its
  // rows say what it does draw and claim none of them.
  const marks = smallBodyMarks();
  if (o.kind === 'Asteroid')
    return [
      t(marks ? 'inspector.small.asteroid' : 'inspector.small.asteroidLow'),
    ];
  const c = cometState(o);
  const flux = formatNumber(c.flux);
  const here = {
    star: c.star?.name || t('summary.unnamedBody'),
    au: formatNumber(c.au),
    flux,
    activity: formatNumber(c.activity),
    px: formatNumber(c.px),
    min: marks ? TAIL_MIN_PX : LOD_POINT_MAX_PX,
  };
  const now = !c.star
    ? t('inspector.small.cometNoStar')
    : c.activity <= 0
      ? t('inspector.small.cometCold', here)
      : t(
          c.shown
            ? 'inspector.small.cometTail'
            : marks
              ? 'inspector.small.cometShort'
              : 'inspector.small.cometPlain',
          here
        );
  return [
    t('inspector.small.comet'),
    now,
    t(marks ? 'inspector.small.tailLength' : 'inspector.small.tailLengthLow', {
      cap: TAIL_CAP_PX,
      floor: TAIL_FLOOR_RADII,
      min: marks ? TAIL_MIN_PX : LOD_POINT_MAX_PX,
    }),
  ];
}

/**
 * What the small things in the scene are, for the canvas description. Debris
 * cannot be selected, so its drawing rule is said here; burst particles are
 * effects and not bodies (their colors are illustration); a disc tracer's color
 * follows temperature and the Doppler factor (modeled).
 *
 * @returns {string[]} Sentences in the current language, none with nothing to say
 */
export function sceneNotes() {
  const pieces = debris.length;
  const bursts = particles.length;
  const tracers = accretion_disk_particles.length;
  if (!pieces && !bursts && !tracers) return [];
  if (!smallLookReady()) {
    // The default world throws bursts from the first second, so none of these
    // fetches anything at start-up: the words come with the first interaction
    // with the page, or the first selection of a comet or asteroid, and the
    // lines appear on the next rebuild of the description. A world that only
    // carries disc tracers waits for one of those.
    if ((pieces || bursts) && state.user_has_interacted)
      loadSmallLook().catch(() => {});
    return [];
  }
  return [
    ...(pieces
      ? [
          t(
            smallBodyMarks()
              ? 'inspector.small.debris'
              : 'inspector.small.debrisLow'
          ),
        ]
      : []),
    ...(bursts ? [t('inspector.small.bursts', { n: grouped(bursts) })] : []),
    ...(tracers ? [t('inspector.small.tracers', { n: grouped(tracers) })] : []),
  ];
}
