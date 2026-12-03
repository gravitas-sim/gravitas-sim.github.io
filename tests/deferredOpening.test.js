// =============================================================================
// The deferred words come in two parts, and a lesson link asks for one
// -----------------------------------------------------------------------------
// The deferred catalog (every panel's and page's prose) was one file of about
// 74 KB gzipped, and a lesson link downloaded all of it before the first step
// could show, to read some sixty of its words. It is now two files a language:
// the opening part (the lesson panel's own words) and the rest.
// This file holds the line between them and the three ways of asking:
//
//   ensureOpeningMessages()        the opening part, and the panels are told;
//   ensureDeferredMessages(true)   the whole catalog for no one in particular
//                                  (the top-up a lesson makes after its first
//                                  step): the static markup repaints and the
//                                  panels are not told;
//   ensureDeferredMessages()       the whole catalog, as the one catalog was
//                                  asked for, announced once.
//
// tests/deferredOpeningJoin.test.js holds the case of a caller that asks for
// the whole catalog while a top-up is on its way.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { onLocaleChange, t } from '../js/i18n/index.js';
import {
  deferredMessagesReady,
  ensureDeferredMessages,
  ensureOpeningMessages,
} from '../js/i18n/deferredMessages.js';
import { EN_OPENING } from '../js/i18n/en.opening.js';
import { ES_OPENING } from '../js/i18n/es.opening.js';
import { EN_REST } from '../js/i18n/en.rest.js';
import { ES_REST } from '../js/i18n/es.rest.js';
import { EN_DEFERRED } from '../js/i18n/en.deferred.js';
import { ES_DEFERRED } from '../js/i18n/es.deferred.js';

const namespaceOf = id => id.split('.')[0];
const spaces = catalog => [...new Set(Object.keys(catalog).map(namespaceOf))];

/** The namespaces a lesson's first screen reads. Adding one costs every lesson link its bytes. */
const OPENING_NAMESPACES = ['assign', 'failure', 'inv'];

describe('the two parts are the one catalog', () => {
  test.each([
    ['English', EN_OPENING, EN_REST, EN_DEFERRED],
    ['Spanish', ES_OPENING, ES_REST, ES_DEFERRED],
  ])(
    '%s: no id is in both, and together they are the whole',
    (_, o, r, all) => {
      const both = Object.keys(o).filter(k => k in r);
      expect(both).toEqual([]);
      expect(Object.keys(o).length + Object.keys(r).length).toBe(
        Object.keys(all).length
      );
      for (const [k, v] of [...Object.entries(o), ...Object.entries(r)])
        expect(all[k]).toEqual(v);
    }
  );

  test.each([
    ['English', EN_OPENING, EN_REST],
    ['Spanish', ES_OPENING, ES_REST],
  ])('%s: the opening part is exactly the opening namespaces', (_, o, r) => {
    expect(spaces(o).sort()).toEqual(OPENING_NAMESPACES);
    expect(spaces(r).filter(n => OPENING_NAMESPACES.includes(n))).toEqual([]);
  });

  test('Spanish has every opening key English has', () => {
    expect(Object.keys(EN_OPENING).filter(k => !(k in ES_OPENING))).toEqual([]);
  });
});

describe('asking for the opening part alone', () => {
  const REST_KEY = 'cr3bp.title';
  const OPEN_KEY = 'inv.tool.start';
  let told = 0;

  test('registers its words, tells the panels once, and leaves the rest unread', async () => {
    expect(OPEN_KEY in EN_OPENING).toBe(true);
    expect(REST_KEY in EN_REST).toBe(true);
    const off = onLocaleChange(() => told++);
    await ensureOpeningMessages();
    off();
    expect(t(OPEN_KEY)).toBe(EN_OPENING[OPEN_KEY]);
    expect(told).toBe(1);
    // The other namespaces are held, not warned about, and not in memory.
    expect(t(REST_KEY)).toBe(REST_KEY);
    expect(deferredMessagesReady('en')).toBe(false);
  });

  test('the top-up brings the rest in without telling the panels', async () => {
    told = 0;
    const off = onLocaleChange(() => told++);
    await ensureDeferredMessages(true);
    off();
    expect(t(REST_KEY)).toBe(EN_REST[REST_KEY]);
    expect(t(OPEN_KEY)).toBe(EN_OPENING[OPEN_KEY]);
    expect(deferredMessagesReady('en')).toBe(true);
    expect(told).toBe(0);
  });

  test('the whole catalog, asked for afterwards, is already there', async () => {
    await expect(ensureDeferredMessages()).resolves.toBeUndefined();
    expect(Object.keys(EN_DEFERRED).every(k => t(k) !== k)).toBe(true);
  });
});
