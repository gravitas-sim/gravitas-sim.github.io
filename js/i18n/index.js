// =============================================================================
// Messages: one catalog, one lookup, one place a language is chosen
// -----------------------------------------------------------------------------
// Small on purpose: a flat map per locale, a lookup with a fallback, and a DOM
// sweep for the static markup.
//
// Three rules the rest of the codebase relies on:
//
//   English is the source of truth. js/i18n/en.js holds every string exactly
//   once; a locale file is a set of overrides against it and may be partial.
//
//   A missing message falls back to English, never to blank. The id itself is
//   the last resort: loud enough for review, quiet enough not to break a layout.
//
//   The investigations are deliberately absent from this catalog: a locale's
//   lessons are whole files under js/data/investigations/<locale>/, merged over
//   the English lesson by mergeTranslation(), and carry words only - never a
//   scenario name, a seed, a widget id or a numeric answer.
//
// This module touches no DOM beyond localStorage and the custom event it fires.
// The markup sweep lives in js/i18n/dom.js.
// =============================================================================

import { EN } from './en.js';

// -----------------------------------------------------------------------------
// Which message ids are allowed to be late
// -----------------------------------------------------------------------------
// A clean start-up used to print dozens of `[i18n] no message for ...` warnings
// for ids that exist: data-i18n attributes of panels whose strings are in the
// deferred catalogs, which are not fetched until a panel asks. An id in one of
// these namespaces is held rather than reported, and re-checked once the
// catalog settles. Kept in this module (a module is a request in the published
// sources) and honest by tests/i18nDeferredNamespaces.test.js.
// -----------------------------------------------------------------------------

/** Namespaces whose strings arrive with a lazily imported panel. */
export const DEFERRED_NAMESPACES = Object.freeze([
  'activity',
  'assign',
  'assist',
  'bench',
  'bhW',
  'binW',
  'binaryRun',
  'binarySweep',
  'burn',
  'chaosW',
  'cr3bp',
  'dmW',
  'energyW',
  'exoW',
  'export',
  'failure',
  'gwE',
  'gwW',
  'hzW',
  'inv',
  'lessonFn',
  'nb',
  'obsW',
  'reliability',
  'resW',
  'rv',
  'rvfit',
  'rvsched',
  'sound',
  'specW',
  'stelE',
  'stelW',
  'stellar',
  'summary',
  'sweep',
  'tideP',
  'tideW',
  'transitW',
  'welcome',
]);

const SET = new Set(DEFERRED_NAMESPACES);

/**
 * Could this id still be on its way?
 *
 * @param {string} id - A message id
 * @returns {boolean} Whether it belongs to a deferred namespace
 */
export const mayBeDeferred = id => SET.has(String(id).split('.')[0]);

const STORAGE_KEY = 'gravitas_locale';

/**
 * The locales offered, in the order the picker lists them.
 *
 * English is bundled; it is the fallback and every lookup may need it
 * synchronously. Every other locale is fetched the first time somebody chooses
 * it, so an English reader never downloads a catalog they cannot read - the
 * Spanish one is 57KB of source, which is a sixth of the start-up bundle.
 *
 * `coverage` is a plain sentence rather than a message id, because the picker
 * has to show it for a locale that has not been loaded yet, and it is written
 * in that locale because it is addressed to the person who reads it.
 */
export const LOCALES = [
  {
    id: 'en',
    label: 'English',
    endonym: 'English',
    load: null,
    coverage: null,
  },
  {
    id: 'es',
    label: 'Spanish',
    endonym: 'Español',
    load: () => import('./es.js').then(m => m.ES),
    coverage: 'Interfaz e investigaciones en español.',
  },
];

const DEFAULT_LOCALE = 'en';

/** Catalogs that have actually arrived. English is always here. */
const CATALOGS = { [DEFAULT_LOCALE]: EN };

/** In-flight loads, so choosing a language twice fetches it once. */
const pending = new Map();

/**
 * Locales whose BASE catalog is in memory.
 *
 * Separate from CATALOGS, and the separation is the point. A deferred panel
 * registers its strings for every locale, not only the one on screen - so a
 * reader in English who opens one ends up with a CATALOGS.es holding that
 * panel's dozen strings and nothing else. Keying "is this locale loaded?" off
 * the object's existence then made that partial catalog stand in for the real
 * one: loadLocale returned early, es.js was never fetched, and switching to
 * Spanish produced an English interface with a dozen Spanish labels in it. No
 * error, no warning, and the strings that were present made it look deliberate.
 *
 * Presence in this set means the base file has been loaded. Nothing else does.
 */
const baseLoaded = new Set([DEFAULT_LOCALE]);

/**
 * Words registered with registerMessagesLater, per locale, and the load of each.
 * @type {Record<string, Array<{load: () => Promise<object>, quiet: boolean|undefined, done: ?Promise<void>}>>}
 */
const later = Object.create(null);

/**
 * Strings registered at runtime, per locale, kept beside the base catalogs so
 * that CATALOGS[id] stays the object the locale's own module exported: coverage,
 * the split check and two fallback tests reason about what a file contains.
 */
const registered = Object.create(null);

/**
 * Make sure a locale's catalog is in memory.
 * @param {string} id - Locale id
 * @returns {Promise<Object>} The catalog, or English if it cannot be had
 */
export async function loadLocale(id) {
  if (baseLoaded.has(id)) return CATALOGS[id];
  const entry = LOCALES.find(l => l.id === id);
  if (!entry?.load) return EN;
  if (!pending.has(id)) {
    pending.set(
      id,
      // The words that start-up modules keep for this locale come with its
      // catalog, so the locale is applied with all of them in place.
      Promise.all([
        entry.load(),
        ...(later[id] || []).map(words => fetchLater(id, words)),
      ])
        .then(([catalog]) => {
          CATALOGS[id] = catalog;
          baseLoaded.add(id);
          return catalog;
        })
        .catch(err => {
          // A locale that will not load is not a broken application: every
          // lookup falls through to English, which is exactly what happens.
          // The pending entry is dropped so a later attempt can retry rather
          // than being handed this failure for ever.
          console.warn(`[i18n] could not load "${id}":`, err);
          pending.delete(id);
          return EN;
        })
    );
  }
  return pending.get(id);
}

/** @returns {boolean} True when a locale's catalog is in memory */
export const isLocaleLoaded = id => baseLoaded.has(id);

/**
 * Merge extra messages into a locale after it has loaded.
 *
 * For strings that belong to a lazily loaded chunk: a message object cannot be
 * code-split, so a panel's strings live in its own module and register when it
 * arrives. Idempotent and additive: a re-registration never blanks a string.
 *
 * @param {string} locale - Which catalog to extend
 * @param {object} messages - Ids to strings
 * @param {boolean} [quiet] - Do not notify listeners
 * @returns {void}
 */
export function registerMessages(locale, messages, quiet) {
  if (!locale || !messages) return;
  registered[locale] = { ...(registered[locale] || {}), ...messages };
  // A string that was asked for before its chunk arrived was recorded as
  // missing and warned about once. Now that it exists, forget that so a
  // genuine gap later is still reported.
  for (const id of Object.keys(messages)) missing.delete(id);

  // Tell everything that shows text, as a language change would, so a panel
  // that rendered before its strings arrived repaints. Only the locale on screen.
  if (locale === current && !quiet) notifyLocaleListeners();
}

/**
 * Keep a locale's words for a module that starts with the application, and
 * fetch them only when that locale is wanted.
 *
 * Such a module used to import its Spanish words beside its English ones, so an
 * English reader downloaded a file for every one of them that they could not
 * read. Registered here, the words arrive with the locale's own catalog
 * (loadLocale), before the locale is applied: for a module that is part of
 * start-up, which has always been evaluated by then, that is the same
 * moment the import gave. A module that can be evaluated later than that
 * keeps registering them with registerMessages.
 *
 * @param {string} locale - Which catalog to extend
 * @param {() => Promise<object>} load - Resolves to the messages
 * @param {boolean} [quiet] - Do not notify listeners
 * @returns {void}
 */
export function registerMessagesLater(locale, load, quiet) {
  const words = { load, quiet, done: null };
  (later[locale] ||= []).push(words);
  // The locale is here or on its way: fetch now rather than wait for a change
  // that will not come.
  if (baseLoaded.has(locale) || pending.has(locale)) fetchLater(locale, words);
}

/**
 * Fetch and register one registerMessagesLater entry, once.
 *
 * @param {string} locale - Which catalog to extend
 * @param {{load: Function, quiet: boolean|undefined, done: ?Promise<void>}} words - The entry
 * @returns {Promise<void>} Settles when registered; never rejects: a failed
 *   fetch leaves the English words standing, as a string not yet arrived does
 */
function fetchLater(locale, words) {
  words.done ??= Promise.resolve()
    .then(() => words.load())
    .then(messages => registerMessages(locale, messages, words.quiet))
    .catch(err => {
      console.warn(`[i18n] could not load "${locale}" words:`, err);
      words.done = null;
    });
  return words.done;
}

let current = DEFAULT_LOCALE;
const listeners = new Set();

/**
 * The locale last asked for, which `current` becomes once its fetches land;
 * undefined until the first change (deferredMessages.js reads it).
 *
 * @type {string|undefined}
 */
export let targetLocale;
/** Work a language change waits for, given the new locale (deferredMessages). */
let prepare;
let sequence = 0;

/** @param {(locale: string) => (Promise<void>|void|number)} fn - Set the change's preparer */
export const setLocalePreparer = fn => {
  prepare = fn;
};

/**
 * Tell everything that shows text that the catalog it read from has changed.
 *
 * Called for a language change and for a late registration alike, because to
 * a panel holding rendered strings the two are the same event.
 *
 * @returns {void}
 */
function notifyLocaleListeners() {
  // A snapshot, not the live set. A listener that rebuilds a panel can register
  // a fresh listener as it runs, and a Set visits entries added during
  // iteration - so the new one ran, rebuilt again, registered again, and the
  // tab locked up. The bench did exactly that: changing language with it open
  // hung the browser. Notifying the listeners that existed when the change
  // happened is also the more defensible semantics on its own.
  [...listeners].forEach(fn => {
    try {
      fn(current);
    } catch (err) {
      // One bad listener must not leave half the interface in the old language.
      console.warn('[i18n] listener failed:', err);
    }
  });
}

/** @returns {string} The active locale id */
export const getLocale = () => current;

/** @returns {Object} The active locale's descriptor */
export const localeInfo = (id = current) =>
  LOCALES.find(l => l.id === id) || LOCALES[0];

/** @returns {boolean} True when `id` is a locale this build ships */
export const isSupportedLocale = id => LOCALES.some(l => l.id === id);

// --- Lookup -------------------------------------------------------------------

// Ids asked for and not found, so a build can be checked without drowning the
// console in one warning per frame for a string in a render loop.
const missing = new Set();

/** @returns {Array<string>} Ids that fell through to their own name */
export const missingMessages = () => [...missing];

/**
 * Fill `{name}` placeholders.
 *
 * Deliberately not a template engine. A placeholder is a bare name in braces;
 * anything else in the string is left exactly as the translator wrote it,
 * including the braces, so a stray brace in prose cannot swallow the sentence.
 *
 * @param {string} text - The message
 * @param {Object} vars - Values by placeholder name
 * @returns {string} The filled message
 */
function interpolate(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name) =>
    Object.prototype.hasOwnProperty.call(vars, name)
      ? String(vars[name])
      : whole
  );
}

/**
 * Choose between the forms of a plural message.
 *
 * A message that varies with a count is written as `{ one, other }` - and as
 * `{ zero, one, few, many, other }` where a locale needs them. Intl.PluralRules
 * picks the category for the active locale, so Spanish and English are selected
 * by their own grammar rather than by an English `n === 1` test written once
 * and inherited everywhere.
 *
 * @param {Object} forms - The message's plural forms
 * @param {number} n - The count
 * @param {string} locale - Locale id
 * @returns {string} The chosen form
 */
function selectPlural(forms, n, locale) {
  let category = 'other';
  try {
    category = new Intl.PluralRules(locale).select(n);
  } catch {
    category = n === 1 ? 'one' : 'other';
  }
  return forms[category] ?? forms.other ?? forms.one ?? '';
}

/**
 * Look a message up in a catalog, without falling back.
 * @param {Object} catalog - A locale's map
 * @param {string} id - Message id
 * @returns {string|Object|undefined} The raw entry
 */
const raw = (catalog, id) =>
  catalog && Object.prototype.hasOwnProperty.call(catalog, id)
    ? catalog[id]
    : undefined;

/**
 * Ids that belong to a deferred namespace and are not in the catalogs yet.
 *
 * Held rather than reported. The start-up sweep translates index.html before
 * any panel has been opened, so the forty-odd deferred data-i18n attributes in
 * it are absent at that moment and present a second later - reporting them then
 * is reporting the ordering, not a fault.
 */
const held = new Set();

/**
 * Locales whose deferred catalog has arrived or failed, as keys. An id is only
 * missing for a locale in it: the page fetches the catalog of the language in
 * use, and for the other language "not in memory" is the ordinary state.
 */
let deferredSettled = {};

/**
 * Say that an id could not be resolved - now, or later, or not at all.
 *
 * Three cases, and they are not the same fault:
 *
 *   - an id in no deferred namespace is missing outright, and is reported now
 *   - an id in a deferred namespace, before that catalog has settled, is
 *     held: it is probably on its way
 *   - the same id after the catalog has settled really is missing, and gets
 *     the warning it has earned
 *
 * Nothing is silenced globally. Everything held is either resolved or reported.
 *
 * @param {string} id - The message id
 */
function reportMissing(id) {
  if (missing.has(id)) return;
  if (!deferredSettled[current] && mayBeDeferred(id)) {
    held.add(id);
    return;
  }
  missing.add(id);
  // Once per id per session. A string in a render loop would otherwise produce
  // sixty warnings a second and hide every other message.
  console.warn(`[i18n] no message for "${id}"`);
}

/**
 * A locale's deferred catalog has arrived, or has failed to. Called by
 * ./deferredMessages.js either way: whatever is still unresolved in the active
 * locale once its catalog has settled is genuinely missing.
 *
 * @param {string} [locale] - The locale that settled (default: the active one)
 * @returns {Array<string>} The ids that turned out to be missing after all
 */
export function settleDeferredMessages(locale = current) {
  deferredSettled[locale] = true;
  const stillMissing = [];
  if (deferredSettled[current]) {
    for (const id of held) {
      if (resolves(id)) continue;
      stillMissing.push(id);
      missing.add(id);
      console.warn(
        `[i18n] no message for "${id}" (not in the deferred catalog either)`
      );
    }
    held.clear();
  }
  return stillMissing;
}

/** For tests: forget what has been reported and start listening again. */
export function resetMissingForTests() {
  missing.clear();
  held.clear();
  deferredSettled = {};
}

/** Whether an id resolves in the active locale or in English. */
function resolves(id) {
  let entry = raw(registered[current], id);
  if (entry === undefined) entry = raw(CATALOGS[current], id);
  if (entry === undefined && current !== DEFAULT_LOCALE) {
    entry = raw(registered[DEFAULT_LOCALE], id);
    if (entry === undefined) entry = raw(CATALOGS[DEFAULT_LOCALE], id);
  }
  return entry !== undefined;
}

/**
 * Translate.
 *
 * @param {string} id - Message id
 * @param {Object} [vars] - Placeholder values; `n` also selects a plural form
 * @returns {string} The message in the active locale, or in English, or the id
 */
export function t(id, vars) {
  // Registered strings first, then the locale's own file, then English. A
  // panel's late-arriving prose should win over nothing, and lose to nothing.
  let entry = raw(registered[current], id);
  if (entry === undefined) entry = raw(CATALOGS[current], id);
  if (entry === undefined && current !== DEFAULT_LOCALE) {
    entry = raw(registered[DEFAULT_LOCALE], id);
    if (entry === undefined) entry = raw(CATALOGS[DEFAULT_LOCALE], id);
  }
  if (entry === undefined) {
    reportMissing(id);
    return id;
  }
  const text =
    typeof entry === 'string'
      ? entry
      : selectPlural(entry, Number(vars?.n ?? 0), current);
  return interpolate(text, vars);
}

/**
 * True when the active locale carries its own text for an id.
 *
 * The language picker uses this to describe its own coverage honestly rather
 * than from a hand-maintained percentage that would drift.
 *
 * @param {string} id - Message id
 * @returns {boolean} True if the active locale has it
 */
export const hasMessage = id =>
  raw(registered[current], id) !== undefined ||
  raw(CATALOGS[current], id) !== undefined;

/**
 * How much of the catalog a locale actually carries.
 * @param {string} [id] - Locale id
 * @returns {{translated: number, total: number}} Counts against English
 */
export function coverageOf(id = current) {
  const total = Object.keys(CATALOGS[DEFAULT_LOCALE]).length;
  // A locale that has not been fetched reports nothing translated, which is
  // true of what is in memory and is only ever asked after a locale is active.
  const cat = CATALOGS[id] || {};
  let translated = 0;
  for (const key of Object.keys(CATALOGS[DEFAULT_LOCALE])) {
    if (Object.prototype.hasOwnProperty.call(cat, key)) translated++;
  }
  return { translated, total };
}

// --- Numbers and lists --------------------------------------------------------

/**
 * A number written the way the active locale writes numbers.
 *
 * Separate from js/format.js, which is about significant figures and units in a
 * scientific readout and is deliberately locale-independent: a measurement in
 * an exported dataset must not change its decimal separator with the interface
 * language. This is for counts in prose - "48 scenarios" - where the grouping
 * separator should follow the language.
 *
 * @param {number} n - The value
 * @returns {string} Localized digits
 */
export function num(n) {
  try {
    return new Intl.NumberFormat(current).format(n);
  } catch {
    return String(n);
  }
}

// --- Choosing a locale --------------------------------------------------------

/**
 * Switch language and repaint everything that depends on it.
 *
 * Changing locale is a presentation change and nothing else: it must never
 * touch the simulation, the scenario, the seed or the share state. Every
 * listener here redraws text; none of them rebuilds a world.
 *
 * The catalog is fetched first, so the interface never repaints into a
 * half-loaded language. A language that fails to load is not applied, and a
 * newer call overtakes an older one still waiting.
 *
 * @param {string} id - Locale id
 * @param {Object} [opts]
 * @param {boolean} [opts.persist] - Write the choice to storage
 * @returns {Promise<string>} The locale actually applied
 */
export async function setLocale(id, { persist = true } = {}) {
  let next = isSupportedLocale(id) ? id : DEFAULT_LOCALE;
  const mine = ++sequence;
  targetLocale = next;
  // The old strings stay on screen until both fetches land.
  let ok = false;
  try {
    const extra = prepare?.(next);
    if (!baseLoaded.has(next)) await loadLocale(next);
    if (extra) await extra;
    ok = next === DEFAULT_LOCALE || baseLoaded.has(next);
  } catch {
    /* none */
  }
  if (mine !== sequence) return current;
  if (!ok) targetLocale = next = current;
  const changed = next !== current;
  current = next;

  document.documentElement.setAttribute('lang', current);

  if (persist && ok) {
    try {
      window.localStorage?.setItem(STORAGE_KEY, current);
    } catch {
      /* storage unavailable (private mode, sandboxed iframe) */
    }
  }

  notifyLocaleListeners();
  window.dispatchEvent(
    new CustomEvent('gravitasLocaleChanged', {
      detail: { locale: current, changed },
    })
  );
  return current;
}

/**
 * Subscribe to language changes.
 * @param {Function} fn - Called with the new locale id
 * @returns {Function} Unsubscribe
 */
export function onLocaleChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * The locale to open in, before any listener exists: a stored choice, else the
 * browser's language when this build ships it. Region subtags are ignored.
 *
 * @returns {string} A locale id
 */
export function preferredLocale() {
  let saved;
  try {
    saved = window.localStorage?.getItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  if (isSupportedLocale(saved)) return saved;
  const base = String(globalThis.navigator?.language)
    .toLowerCase()
    .split('-')[0];
  return isSupportedLocale(base) ? base : DEFAULT_LOCALE;
}

/**
 * Restore the saved or preferred language. Call once, before anything paints.
 * English applies synchronously; another language is fetched and applied a
 * moment later, behind the splash.
 *
 * @returns {Promise<string>} The locale finally applied
 */
export function initI18n() {
  const wanted = preferredLocale();
  if (wanted === DEFAULT_LOCALE || CATALOGS[wanted]) {
    return setLocale(wanted, { persist: false });
  }
  document.documentElement.setAttribute('lang', wanted);
  return setLocale(wanted, { persist: false });
}
