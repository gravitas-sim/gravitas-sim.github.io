// =============================================================================
// Registering the deferred panels' strings
// -----------------------------------------------------------------------------
// One call, made by each bridge that loads a panel whose strings were split
// out of the main catalog. Imported from inside those lazy chunks, so the
// prose travels with the code that uses it.
// =============================================================================

import {
  getLocale,
  targetLocale,
  registerMessages,
  setLocalePreparer,
  settleDeferredMessages,
} from './index.js';
import { KEY_LOCALE } from '../names.js';
import { applyTranslations } from './dom.js';

// The panels' markup helpers (./dom.js), handed on from here, and imported from
// here by every module that mounts a fragment (INDEX_DECOMPOSITION.md). Not a
// nicety: this module and ./dom.js are one chunk of the bundle because every
// entry that reaches one reaches the other, and a lazy family importing
// ./dom.js on its own split them, which put a request on every lesson.
export {
  fragmentMounted,
  loadFragment,
  mountFragment,
  unmountFragment,
} from './dom.js';

/**
 * One catalog per language, in two parts, each its own chunk. The opening
 * part is what a lesson's first screen reads (the lesson panel's own words);
 * the rest is every other panel's and page's, including the static markup of
 * the panels a lesson link does not open (which repaints when it arrives). A lesson link
 * loads the opening part alone and the rest a moment after its first step is
 * up (investigationsLoader.js); everything else asks for both at once, as it
 * always asked for the one catalog. A switch fetches the other language
 * (setLocalePreparer below). English is not Spanish's fallback: Spanish has
 * every key (tests/deferredByLocale.test.js).
 */
const OPENING = {
  en: () => import('./en.opening.js').then(m => m.EN_OPENING),
  es: () => import('./es.opening.js').then(m => m.ES_OPENING),
};
const REST = {
  en: () => import('./en.rest.js').then(m => m.EN_REST),
  es: () => import('./es.rest.js').then(m => m.ES_REST),
};

/**
 * Loads in flight or done, by locale; dropped on failure so the next caller
 * retries. A promise, so a second caller mid-load waits for the same work.
 * `opening` holds the opening part alone, `loading` the whole catalog.
 *
 * @type {Map<string, Promise<void>>}
 */
const loading = new Map();
const opening = new Map();

/** Locales whose whole catalog is actually in the catalogs (not merely asked for). */
const registered_ = new Set();

/**
 * Languages whose whole catalog is on its way for no one in particular (the
 * top-up a lesson asks for after its first step): nothing on screen has
 * waited for these words, so their arrival repaints the static markup and
 * does not tell the panels. A consumer that asks while it is in flight takes
 * a place in the queue and is told.
 */
const unannounced = new Set();

/** Why the last attempt failed, for a caller that wants to say so. */
let lastFailure = null;

/** Repaint the static markup the start-up sweep walked past, for the language on screen only (not in Node, which has no document). */
const repaint = id =>
  typeof document !== 'undefined' &&
  getLocale() === id &&
  applyTranslations(document);

/**
 * Load and register one language's opening part, once. `quiet` leaves the
 * announcement to the caller (the whole-catalog load announces once, at its
 * end).
 */
const openingFor = (id, quiet) =>
  opening.get(id) ??
  opening
    .set(
      id,
      Promise.resolve(id)
        .then(id => OPENING[id]())
        .then(
          strings => {
            registerMessages(id, strings, quiet);
            repaint(id);
          },
          err => {
            opening.delete(id);
            throw err;
          }
        )
    )
    .get(id);

/**
 * Load one language's whole deferred catalog, once.
 *
 * @param {string} id - A locale id
 * @param {boolean} [background] - Nobody is waiting: do not announce it
 */
function ensureFor(id, background) {
  if (loading.has(id)) {
    if (!background) unannounced.delete(id);
  } else {
    if (background) unannounced.add(id);
    loading.set(
      id,
      Promise.all([
        openingFor(id, true),
        Promise.resolve(id)
          .then(id => REST[id]())
          .then(strings => registerMessages(id, strings, true)),
      ])
        .then(() => {
          registered_.add(id);
          lastFailure = null;
          settleDeferredMessages(id);
          // One announcement for both parts, as the one catalog made.
          if (!unannounced.delete(id)) registerMessages(id, {});
          repaint(id);
        })
        .catch(async err => {
          // Forget the attempt (a failed fetch may stay failed until reload).
          loading.delete(id);
          unannounced.delete(id);
          settleDeferredMessages(id);
          console.warn('[i18n] deferred messages did not load:', err);
          // Last resort: English, so panels read words, not ids.
          if (id !== 'en') await ensureFor('en').catch(() => {});
          lastFailure = err;
          throw err;
        })
    );
  }
  return loading.get(id);
}

/**
 * The language the page is on or about to be on. Until the first change this is
 * a guess from the stored choice or the browser's language, because start-up
 * applies the stored choice after modules begin asking.
 *
 * @returns {string} A locale id with a deferred catalog
 */
export const intendedLocale = () => {
  let id = targetLocale;
  if (!id) {
    try {
      id = localStorage.getItem(KEY_LOCALE);
    } catch {
      /* no storage: the browser's language */
    }
    id ??= globalThis.navigator?.language;
  }
  id = String(id).slice(0, 2);
  return OPENING[id] ? id : 'en';
};

/**
 * Add the deferred strings of the language in use to the catalogs, once. A
 * language switch loads the other catalog by itself, before it takes effect.
 *
 * @returns {Promise<void>} Resolves when the strings are usable
 */
export const ensureDeferredMessages = () => ensureFor(intendedLocale());

/**
 * Add the opening part of the deferred strings of the language in use to the
 * catalogs, once: what a lesson's first screen reads and nothing else. The
 * other namespaces are still held (not reported missing) until
 * `ensureDeferredMessages()` has settled the whole catalog.
 *
 * @returns {Promise<void>} Resolves when the opening strings are usable
 */
export const ensureOpeningMessages = () => openingFor(intendedLocale());

/**
 * Load the rest of the deferred strings when nobody has asked for them: a
 * lesson link calls this a moment after its first step is on screen, so that
 * a panel the reader opens next has its words. Does not repaint the panels
 * (nothing on screen was waiting); a caller that does wait takes the
 * ordinary route, `ensureDeferredMessages()`, and joins this load.
 *
 * @returns {Promise<void>} Resolves when the whole catalog is in
 */
export const topUpDeferredMessages = () => ensureFor(intendedLocale(), true);

// A switch fetches the new language too once anything has asked: the whole
// catalog if the whole catalog was asked for, the opening part if that was.
setLocalePreparer(locale =>
  loading.size
    ? ensureFor(locale).catch(() => {}) // warned in ensureFor
    : opening.size && openingFor(locale).catch(() => {})
);

/**
 * @param {string} [locale] - A language; default is the one in use
 * @returns {boolean} Whether its deferred strings are in the catalogs
 */
export const deferredMessagesReady = (locale = intendedLocale()) =>
  registered_.has(locale);

/** @returns {?Error} Why the last attempt failed, or null */
export const deferredMessagesFailure = () => lastFailure;

/**
 * The readiness boundary a consumer awaits before reading a deferred label.
 * Unlike `ensureDeferredMessages()` it never rejects: it reports whether the
 * strings arrived, so a renderer can decide what to draw.
 *
 * @returns {Promise<boolean>} True when the deferred strings are usable
 */
export async function awaitDeferredMessages() {
  try {
    await ensureFor(intendedLocale());
    return true;
  } catch {
    return false;
  }
}

/** Forget everything, so a test can exercise a failure and then a recovery. */
export function resetDeferredMessagesForTests() {
  loading.clear();
  opening.clear();
  registered_.clear();
  lastFailure = null;
}
