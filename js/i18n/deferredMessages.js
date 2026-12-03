// =============================================================================
// Registering the deferred panels' strings
// -----------------------------------------------------------------------------
// One call, made by each bridge that loads a panel whose strings were split
// out of the main catalog, so the prose travels with the code that uses it.
// Two parts a language: the lesson panel's words (opening) and the rest
// (docs/LOADING_II.md).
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

// The markup helpers (./dom.js), handed on from here: this module and dom.js
// are one chunk because every entry that reaches one reaches the other, and a
// lazy family importing dom.js alone split them (a request on every lesson).
export {
  fragmentMounted,
  loadFragment,
  mountFragment,
  unmountFragment,
} from './dom.js';

/** Each language's two parts (Spanish has every English key: tests/deferredByLocale.test.js). */
const PARTS = {
  en: [() => import('./en.opening.js'), () => import('./en.rest.js')],
  es: [() => import('./es.opening.js'), () => import('./es.rest.js')],
};

/** Loads in flight or done, by locale and part (0 opening, 1 rest, 2 both); dropped on failure so the next caller retries. */
const loads = new Map();
/** Locales whose whole catalog is in the catalogs. */
const registered_ = new Set();
let lastFailure = null;

/** One part of one language, registered once; `quiet` leaves the announcement to the caller. */
function load(id, part, quiet) {
  const key = id + part;
  return (
    loads.get(key) ??
    loads
      .set(
        key,
        (async () =>
          registerMessages(
            id,
            (await PARTS[id][part]()).default,
            quiet
          ))().then(
          () =>
            typeof document !== 'undefined' &&
            getLocale() === id &&
            applyTranslations(document),
          err => {
            loads.delete(key);
            throw err;
          }
        )
      )
      .get(key)
  );
}

/** The whole catalog, once; `background`: nobody is waiting, so the panels are not told. */
function ensureFor(id, background) {
  const key = id + 2;
  return (
    loads.get(key) ??
    loads
      .set(
        key,
        Promise.all([load(id, 0, true), load(id, 1, true)])
          .then(() => {
            registered_.add(id);
            lastFailure = null;
            settleDeferredMessages(id);
            // One announcement for both parts, as the one catalog made.
            if (!background) registerMessages(id, {});
          })
          .catch(async err => {
            loads.delete(key);
            settleDeferredMessages(id);
            console.warn('[i18n] deferred messages did not load:', err);
            // Last resort: English, so panels read words, not ids.
            if (id !== 'en') await ensureFor('en').catch(() => {});
            lastFailure = err;
            throw err;
          })
      )
      .get(key)
  );
}

/** The language in use or about to be (a guess until the first change). */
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
  return PARTS[id] ? id : 'en';
};

/** The whole catalog of the language in use, once; `background`: nobody is waiting, so the panels are not told. A switch loads the other language by itself. */
export const ensureDeferredMessages = background =>
  ensureFor(intendedLocale(), background);

/** The opening part alone (the lesson panel's words); the other namespaces stay held, not reported missing. */
export const ensureOpeningMessages = () => load(intendedLocale(), 0);

// A switch fetches the new language too once anything has asked.
setLocalePreparer(
  locale => loads.size && ensureFor(locale).catch(() => {}) // warned in ensureFor
);

/**
 * @param {string} [locale] - A language; default is the one in use
 * @returns {boolean} Whether its whole catalog is in the catalogs
 */
export const deferredMessagesReady = (locale = intendedLocale()) =>
  registered_.has(locale);

/** @returns {?Error} Why the last attempt failed, or null */
export const deferredMessagesFailure = () => lastFailure;

/**
 * The readiness boundary a consumer awaits before reading a deferred label.
 * Never rejects: it reports whether the strings arrived.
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
  loads.clear();
  registered_.clear();
  lastFailure = null;
}
