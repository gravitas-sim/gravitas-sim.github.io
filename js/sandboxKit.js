// =============================================================================
// The sandbox's measure kit: the small part that is there from the start
// -----------------------------------------------------------------------------
// The buttons that keep a reading (beside the tools, on the inspector's rows)
// and the one that plots over time are made at start-up from this file; the
// code behind them, js/sandboxReading.js and js/sandboxSeriesPanel.js, is
// fetched when a tool is switched on, a body is inspected or the plot is
// opened, so no route loads it unless it is used.
//
// A press reads what the screen shows at that moment. If the code has not
// arrived by then, the press keeps nothing and says so, rather than reading a
// number the screen has since moved past; the code is fetched as soon as there
// is anything to keep, so in use that does not happen.
// =============================================================================

import { registerMessages, t } from './i18n/index.js';
import { EN_KEEP } from './i18n/en.keep.js';
import { ES_KEEP } from './i18n/es.keep.js';
import { toast } from './notify.js';

registerMessages('en', EN_KEEP, true);
registerMessages('es', ES_KEEP, true);

let kit = null;
let loading = null;

/**
 * Start fetching the reading code. Safe to call as often as is useful.
 * @returns {Promise<object>} The module of js/sandboxReading.js
 */
export function loadKit() {
  loading ??= import('./sandboxReading.js').then(
    m => (kit = m),
    err => {
      loading = null;
      throw err;
    }
  );
  return loading;
}

/** @returns {boolean} Whether the code that keeps a reading has arrived */
export const kitReady = () => kit !== null;

/**
 * Keep a reading now, from the spec `make(kit)` reads off the screen in this
 * same task. Without the code in hand it keeps nothing and says so.
 * @param {Function} make - (kit) => spec, read synchronously
 * @returns {Promise<boolean>} Whether an entry was kept
 */
export function keepNow(make) {
  if (!kit) {
    loadKit().catch(() => {});
    toast(t('keep.loading'));
    return Promise.resolve(false);
  }
  return kit.keepReading(make(kit));
}
