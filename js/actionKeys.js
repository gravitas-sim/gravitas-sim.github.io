// =============================================================================
// The keys the sandbox's actions did not have
// -----------------------------------------------------------------------------
// The other actions of the action list (js/sandboxActions.js) already had a key
// registered in js/controls.js or js/placement.js: Space, the period and the
// comma, the brackets, O and Shift+O, A, Z and Shift+Z, K. These seven did not.
// Each is a letter the sandbox had free (a shifted one where the bare letter is
// a neighbour's: Shift+B beside B, Shift+E beside E, Shift+R beside R, Shift+K
// beside K), none is on the pan handler's letters and none touches K1 or K3.
// A key here is registered in the shortcut list and nowhere else, so the "?"
// sheet and the handler cannot differ. Kept apart from js/controls.js so the
// test (tests/sandboxActions.test.js) can read it without the page.
// =============================================================================

import { registerMessages, registerMessagesLater } from './i18n/index.js';
import { EN_ACTIONKEYS } from './i18n/en.actionKeys.js';

registerMessages('en', EN_ACTIONKEYS, true);
registerMessagesLater(
  'es',
  () => import('./i18n/es.actionKeys.js').then(m => m.ES_ACTIONKEYS),
  true
);

/** @type {ReadonlyArray<Readonly<{id: string, keys: string, match: string, shift?: boolean}>>} */
export const ACTION_KEYS = Object.freeze(
  [
    { id: 'follow', keys: 'F', match: 'f' },
    { id: 'frame', keys: 'C', match: 'c' },
    { id: 'view', keys: 'Shift + B', match: 'b', shift: true },
    { id: 'orbit', keys: 'J', match: 'j' },
    { id: 'edit', keys: 'Shift + E', match: 'e', shift: true },
    { id: 'restart', keys: 'Shift + R', match: 'r', shift: true },
    { id: 'keep', keys: 'Shift + K', match: 'k', shift: true },
  ].map(a => Object.freeze(a))
);
