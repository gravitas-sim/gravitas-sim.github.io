// =============================================================================
// A caller that waits for the words has them when it is told they are there
// -----------------------------------------------------------------------------
// The top-up a lesson link makes after its first step is for no one in
// particular, so its arrival does not repaint the panels. A caller that asks
// for the whole catalog while the top-up is on its way joins the same load and
// is handed the same promise: when it resolves every word is in, and nothing is
// announced to the panels a second time. (tests/deferredOpening.test.js holds
// the case with no one waiting.)
// =============================================================================

import { test, expect } from '@jest/globals';
import { onLocaleChange, t } from '../js/i18n/index.js';
import {
  deferredMessagesReady,
  ensureDeferredMessages,
  ensureOpeningMessages,
} from '../js/i18n/deferredMessages.js';
import { EN_REST } from '../js/i18n/en.rest.js';

test('joining a top-up in flight resolves with the whole catalog in, and the panels are not told', async () => {
  await ensureOpeningMessages();
  let told = 0;
  const off = onLocaleChange(() => told++);
  const topUp = ensureDeferredMessages(true);
  const waiting = ensureDeferredMessages();
  expect(waiting).toBe(topUp);
  await waiting;
  off();
  expect(deferredMessagesReady('en')).toBe(true);
  expect(t('cr3bp.title')).toBe(EN_REST['cr3bp.title']);
  expect(told).toBe(0);
});
