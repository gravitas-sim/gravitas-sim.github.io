// =============================================================================
// The words of the Bodies list and the comparison table
// -----------------------------------------------------------------------------
// One small loader for the two lazy modules that need them (js/bodiesPanel.js
// and js/pinCompare.js). The catalogs are read from their own files for the
// locale in use and are not registered, for the reason js/i18n/en.bodies.js
// gives. Nothing is fetched until the list is opened or a second body is
// pinned.
// =============================================================================

import { getLocale } from './i18n/index.js';

const loaded = new Map();

/**
 * The words for the locale in use.
 *
 * @returns {Promise<(id: string, vars?: object) => string>} A lookup that
 *   fills {name} placeholders and answers the id itself for a word it lacks
 */
export async function bodyWords() {
  const locale = getLocale() === 'es' ? 'es' : 'en';
  if (!loaded.has(locale)) {
    loaded.set(
      locale,
      locale === 'es'
        ? import('./i18n/es.bodies.js').then(m => m.ES_BODIES)
        : import('./i18n/en.bodies.js').then(m => m.EN_BODIES)
    );
  }
  const words = await loaded.get(locale);
  return (id, vars = {}) =>
    String(words[id] ?? id).replace(/\{(\w+)\}/g, (m, k) =>
      vars[k] === undefined ? m : String(vars[k])
    );
}
