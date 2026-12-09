// =============================================================================
// The markup sweep and a catalog that has not arrived
// -----------------------------------------------------------------------------
// js/i18n/dom.js applyTranslations() overwrites each data-i18n element from the
// catalog. For an id in a deferred namespace whose catalog is still on its way
// it now leaves the authored words in place (text and every usability
// attribute), puts them back when a language change finds nothing for the id,
// and keeps the missing-key reporting exactly as it was: held, then reported
// once the catalog has settled without the id. e2e/languageFallback.spec.js
// does it in a browser with the real files held back.
// =============================================================================

import { describe, test, expect } from '@jest/globals';

import { applyTranslations } from '../js/i18n/dom.js';
import {
  missingMessages,
  registerMessages,
  resetMissingForTests,
  setLocale,
  settleDeferredMessages,
} from '../js/i18n/index.js';

// 'rv' is a deferred namespace, 'zz' is not. Registered messages outlive a
// test, so each test names its own ids with its own tag.
const page = tag => `
  <p id="late" data-i18n="rv.${tag}.late"
     data-i18n-title="rv.${tag}.lateTitle" title="Authored tip"
     data-i18n-aria-label="rv.${tag}.lateLabel" aria-label="Authored label">Authored text</p>
  <input id="field" data-i18n-placeholder="rv.${tag}.lateHolder" placeholder="Authored holder">
  <img id="pic" data-i18n-alt="rv.${tag}.lateAlt" alt="Authored alt">
  <p id="here" data-i18n="rv.${tag}.here">Authored here</p>
  <p id="never" data-i18n="zz.${tag}.never" data-i18n-title="zz.${tag}.never" title="Kept?">Authored never</p>
  <span id="bare" data-i18n-title="rv.${tag}.bareTitle"></span>`;

const $ = id => document.getElementById(id);

/** A fresh page, in English, for a test whose ids carry `tag`. */
async function start(tag) {
  await setLocale('en');
  resetMissingForTests();
  document.body.innerHTML = page(tag);
  registerMessages('en', { [`rv.${tag}.here`]: 'English here' }, true);
  registerMessages('es', { [`rv.${tag}.here`]: 'Aquí en español' }, true);
}

describe('an id a deferred catalog has not supplied yet', () => {
  test('keeps the authored text and every authored attribute', async () => {
    await start('keep');
    applyTranslations();
    expect($('late').textContent).toBe('Authored text');
    expect($('late').getAttribute('title')).toBe('Authored tip');
    expect($('late').getAttribute('aria-label')).toBe('Authored label');
    expect($('field').getAttribute('placeholder')).toBe('Authored holder');
    expect($('pic').getAttribute('alt')).toBe('Authored alt');
  });

  test('leaves an attribute the markup never had absent, not an id', async () => {
    await start('bare');
    applyTranslations();
    expect($('bare').hasAttribute('title')).toBe(false);
  });

  test('still translates what the catalog has', async () => {
    await start('has');
    applyTranslations();
    expect($('here').textContent).toBe('English here');
  });

  test('an id in no deferred namespace is written as itself, as before', async () => {
    await start('never');
    applyTranslations();
    expect($('never').textContent).toBe('zz.never.never');
    expect($('never').getAttribute('title')).toBe('zz.never.never');
    expect(missingMessages()).toContain('zz.never.never');
  });

  test('is translated when the catalog arrives and the sweep runs again', async () => {
    await start('arrive');
    applyTranslations();
    registerMessages('en', { 'rv.arrive.late': 'English late' }, true);
    applyTranslations();
    expect($('late').textContent).toBe('English late');
  });
});

describe('the missing-key report', () => {
  test('holds a pending id, then reports it once the catalog settled without it', async () => {
    await start('report');
    applyTranslations();
    // On its way: not reported yet.
    expect(missingMessages()).not.toContain('rv.report.late');
    const stillMissing = settleDeferredMessages('en');
    expect(stillMissing).toContain('rv.report.late');
    expect(missingMessages()).toContain('rv.report.late');
    // Settled: no longer pending, so the next sweep shows the id, as it
    // always did for an id that is not coming.
    applyTranslations();
    expect($('late').textContent).toBe('rv.report.late');
    expect($('late').getAttribute('title')).toBe('rv.report.lateTitle');
  });
});

describe('a language change', () => {
  test('puts the authored words back rather than keep the old language', async () => {
    await start('switch');
    registerMessages('es', { 'rv.switch.late': 'Tarde en español' }, true);
    await setLocale('es');
    applyTranslations();
    expect($('late').textContent).toBe('Tarde en español');
    expect($('here').textContent).toBe('Aquí en español');

    // English has nothing for the id and its catalog has not settled.
    await setLocale('en');
    applyTranslations();
    expect($('late').textContent).toBe('Authored text');
    expect($('here').textContent).toBe('English here');
  });

  test('uses the English catalog, not the authored words, when it has the id', async () => {
    await start('fall');
    registerMessages('en', { 'rv.fall.late': 'English late' }, true);
    await setLocale('es');
    applyTranslations();
    // Spanish has no such id; English does: the lookup falls back to it, as
    // t() always has.
    expect($('late').textContent).toBe('English late');
  });
});
