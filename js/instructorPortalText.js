// =============================================================================
// The unlocked instructor view's translator
// -----------------------------------------------------------------------------
// js/instructorPortal.js and js/instructorPortalView.js build words after the
// passphrase has opened the bundle, and until now every one of them was English
// in a page whose static text is written in both languages. They are in the
// catalog pair js/i18n/en.instructorPortal.js and es.instructorPortal.js, and
// this module reads that pair and nothing else of the application's.
//
// The same shape as js/submission/i18n.js, for the same reason: this is a small
// document page, and js/i18n/index.js would bring the application's whole
// catalog with it. English is a static import because the page opens in it;
// Spanish is fetched only when the page is in Spanish, so an English reader
// downloads none of it.
//
// The language is the one the page is already drawn in. instructors/index.html
// reads the stored `gravitas_locale` choice as it opens and sets the document's
// `lang`; this module reads that attribute and touches no storage of its own,
// so the words the script draws and the words the page was written with cannot
// disagree.
//
// The function is `t`, not `tr`: the i18n audit scans every `t('...')` under js/
// and checks the id exists, so an id mistyped here fails `npm run i18n:check`
// rather than rendering as itself.
// =============================================================================

import { EN_INSTRUCTORPORTAL } from './i18n/en.instructorPortal.js';
import { EN_TEACHING } from './i18n/en.teaching.js';

/** The Spanish pair, once it is loaded; null while the page is English. */
let spanish = null;

/** @returns {boolean} Whether the page is being read in Spanish */
export const isSpanish = () =>
  String(document.documentElement.lang || '')
    .toLowerCase()
    .startsWith('es');

/** @returns {'en'|'es'} The language the words are drawn in */
export const language = () => (isSpanish() && spanish ? 'es' : 'en');

/**
 * Fetch the Spanish catalogs when the page is Spanish. A failed fetch leaves the
 * page in English, which is what a missing string falls back to anyway.
 * @returns {Promise<void>} Resolves once the catalogs are in, or have failed
 */
export async function loadLanguage() {
  if (!isSpanish() || spanish) return;
  try {
    const [portal, teaching] = await Promise.all([
      import('./i18n/es.instructorPortal.js'),
      import('./i18n/es.teaching.js'),
    ]);
    spanish = {
      portal: portal.ES_INSTRUCTORPORTAL,
      teaching: teaching.ES_TEACHING,
    };
  } catch {
    spanish = null;
  }
}

/**
 * Translate. A missing string falls back to English, then to its own id.
 * @param {string} id - An `ipo.` message id
 * @param {Object} [vars] - Placeholder values
 * @returns {string} The message
 */
export function t(id, vars) {
  const entry =
    (language() === 'es' ? spanish.portal[id] : undefined) ??
    EN_INSTRUCTORPORTAL[id];
  if (entry === undefined) return id;
  if (!vars) return entry;
  return entry.replace(/\{(\w+)\}/g, (whole, name) =>
    Object.hasOwn(vars, name) ? String(vars[name]) : whole
  );
}

/**
 * A line of the activity prose (js/i18n/en.teaching.js), in the page's language.
 * The prose is the teaching page's own, so the two pages read one text.
 * @param {string} id - A `teach.` message id, or undefined
 * @returns {string} The sentence, or '' where the activity has none
 */
export function teaching(id) {
  const own = language() === 'es' ? spanish.teaching[id] : undefined;
  return own ?? EN_TEACHING[id] ?? '';
}
