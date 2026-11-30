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

/**
 * Bring in placement's strings for the locale in use.
 * @returns {Promise<void>} Resolves once t() can answer
 */
export async function ensurePlacementMessages() {
  const locale = getLocale();
  const module =
    locale === 'es'
      ? await import('../i18n/es.placement.js')
      : await import('../i18n/en.placement.js');
  registerMessages(locale, module.ES_PLACEMENT || module.EN_PLACEMENT);
}
