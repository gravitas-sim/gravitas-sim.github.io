// =============================================================================
// The words of placement, fetched for the locale in use
// -----------------------------------------------------------------------------
// The typed-placement dialog, the armed pill's mass, the launch preview's line
// and the Orbit helper share one lazy catalog (js/i18n/en.placement.js and
// es.placement.js), registered for the one locale in use rather than both, and
// not part of the deferred catalog that four bundles embed (see the reason in
// js/i18n/en.placement.js). Split from js/precisePlacement.js so the pill can
// ask for its words without loading the dialog.
// =============================================================================

import { getLocale, registerMessages } from '../i18n/index.js';

const loaded = new Map();

/**
 * Bring in placement's strings for the locale in use, once per locale.
 *
 * Registered quietly: a loud registration re-translates every data-i18n
 * attribute on the page, which overwrote the rail button's own armed label
 * each time placement was armed. Markup that arrives afterwards is translated
 * as it is mounted.
 * @returns {Promise<void>} Resolves once t() can answer
 */
export function ensurePlacementMessages() {
  const locale = getLocale();
  if (!loaded.has(locale)) {
    loaded.set(
      locale,
      (locale === 'es'
        ? import('../i18n/es.placement.js')
        : import('../i18n/en.placement.js')
      ).then(module => {
        registerMessages(
          locale,
          module.ES_PLACEMENT || module.EN_PLACEMENT,
          true
        );
      })
    );
  }
  return loaded.get(locale);
}
