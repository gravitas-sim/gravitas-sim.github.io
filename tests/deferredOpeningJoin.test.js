// =============================================================================
// A caller that waits for the words is told when they arrive
// -----------------------------------------------------------------------------
// The top-up a lesson link makes after its first step is for no one in
// particular, so its arrival does not repaint the panels. A panel that asks for
// the whole catalog while the top-up is on its way is someone in particular:
// it joins the same load and is told, once, when the whole catalog is in.
// (tests/deferredOpening.test.js holds the case with no one waiting.)
// =============================================================================

import { test, expect } from '@jest/globals';
import { onLocaleChange, t } from '../js/i18n/index.js';
import {
  ensureDeferredMessages,
  ensureOpeningMessages,
  topUpDeferredMessages,
} from '../js/i18n/deferredMessages.js';
import { EN_REST } from '../js/i18n/en.rest.js';

test('joining a top-up in flight is told once, when the whole catalog is in', async () => {
  await ensureOpeningMessages();
  let told = 0;
  let seen = null;
  const off = onLocaleChange(() => {
    told++;
    seen = t('cr3bp.title');
  });
  const topUp = topUpDeferredMessages();
  const waiting = ensureDeferredMessages();
  await Promise.all([topUp, waiting]);
  off();
  expect(told).toBe(1);
  expect(seen).toBe(EN_REST['cr3bp.title']);
});
