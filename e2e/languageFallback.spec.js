// =============================================================================
// Readable labels while a language catalog loads
// -----------------------------------------------------------------------------
// index.html carries its own English: every data-i18n element holds the words
// it should show, and the start-up sweep (js/i18n/dom.js) overwrites them from
// the catalog. The strings of the lazily loaded panels (the radial-velocity
// run, the binary run, the lesson filter) are not in the catalog the page
// starts with - they arrive in two deferred files a language, a few seconds in
// or when a panel asks. For that gap the sweep used to write the message id
// over the authored words: 54 labels and four attributes on a cold load, every
// one in a panel that was shut, and every one put right when the files landed.
//
// These tests hold those files back for as long as they like, which a clock
// cannot do. They read the page the way a reader would while it waits (the
// authored text, the title tooltips, a panel opened from the rail), then let
// the files go and check the words in the language in use, and then switch
// language and check that nothing of the old one stays.
//
// DOM only, so they run against the sources and against the build:
//
//   npm run e2e -- e2e/languageFallback.spec.js
//   npm run build && GRAVITAS_E2E_TARGET=dist npm run e2e:dist -- e2e/languageFallback.spec.js
//
// In the build the two files of a language are chunks with hashed names, so the
// spec finds them by a sentence only they hold (see CATALOG_MARKERS).
// =============================================================================

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures.js';
import { EN_REST } from '../js/i18n/en.rest.js';
import { ES_REST } from '../js/i18n/es.rest.js';

const DIST = process.env.GRAVITAS_E2E_TARGET === 'dist';
const ROOT = process.env.GRAVITAS_E2E_ROOT || (DIST ? 'dist' : '.');

/**
 * A sentence found in one part of one language's deferred catalog and in no
 * other file of the build, to name its chunk by.
 */
const CATALOG_MARKERS = {
  en: [
    'Search by title, topic or subject', // opening
    'Binary periods to run', // rest
  ],
  es: [
    'Buscar por título, tema o materia', // opening
    'Periodos binarios a integrar', // rest
  ],
};

/**
 * The URL paths of a language's two deferred files.
 * @param {'en'|'es'} locale - Language
 * @returns {string[]} Paths, as the browser requests them
 */
function catalogPaths(locale) {
  if (!DIST) {
    return [`/js/i18n/${locale}.opening.js`, `/js/i18n/${locale}.rest.js`];
  }
  const dir = join(ROOT, 'js');
  const chunks = readdirSync(dir).filter(
    name => name.startsWith('chunk-') && name.endsWith('.js')
  );
  return CATALOG_MARKERS[locale].map(marker => {
    const hits = chunks.filter(name =>
      readFileSync(join(dir, name), 'utf8').includes(marker)
    );
    if (hits.length !== 1) {
      throw new Error(
        `Expected one chunk holding "${marker}" in ${dir}, found ${hits.length}`
      );
    }
    return `/js/${hits[0]}`;
  });
}

/**
 * Hold a language's deferred files until told to let them go.
 *
 * Installed before the page loads. A request for a held file stays pending, so
 * the application sees exactly what a slow connection gives it.
 *
 * @param {import('@playwright/test').Page} page - The page
 * @param {Array<'en'|'es'>} locales - Languages to hold
 * @returns {{release: Function, requested: Function}} release(locale) lets a
 *   language's files go; requested(locale) counts requests held for it
 */
async function holdCatalogs(page, locales) {
  const state = {};
  for (const locale of locales) {
    let open;
    state[locale] = {
      paths: new Set(catalogPaths(locale)),
      gate: new Promise(resolve => (open = resolve)),
      open,
      held: 0,
    };
  }
  await page.route(
    url => locales.some(l => state[l].paths.has(new URL(url).pathname)),
    async route => {
      const path = new URL(route.request().url()).pathname;
      const entry = locales.map(l => state[l]).find(e => e.paths.has(path));
      entry.held += 1;
      await entry.gate;
      await route.continue();
    }
  );
  return {
    release: locale => state[locale].open(),
    requested: locale => state[locale].held,
  };
}

/**
 * Record, from before the first script runs, every time an element's own
 * message id is written into it as its text or one of its attributes.
 */
async function watchIdWrites(page) {
  await page.addInitScript(() => {
    window.__idWrites = [];
    const ATTRS = {
      title: 'data-i18n-title',
      'aria-label': 'data-i18n-aria-label',
      placeholder: 'data-i18n-placeholder',
      alt: 'data-i18n-alt',
    };
    const text = el => {
      const id = el?.getAttribute?.('data-i18n');
      if (id && el.textContent === id) window.__idWrites.push(`text:${id}`);
    };
    new globalThis.MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'attributes') {
          const source = ATTRS[r.attributeName];
          const id = source && r.target.getAttribute(source);
          if (id && r.target.getAttribute(r.attributeName) === id) {
            window.__idWrites.push(`${r.attributeName}:${id}`);
          }
        } else if (r.type === 'characterData') {
          text(r.target.parentElement);
        } else {
          text(r.target);
        }
      }
    }).observe(document, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
    });
  });
}

/** Ids written over their own element so far (see watchIdWrites). */
const idWrites = page => page.evaluate(() => window.__idWrites);

/**
 * Every element whose text or usability attribute is its own message id, now,
 * with whether it has a box on the page.
 */
const idValued = (page, scope = 'body') =>
  page.evaluate(selector => {
    const ATTRS = [
      ['data-i18n-title', 'title'],
      ['data-i18n-aria-label', 'aria-label'],
      ['data-i18n-placeholder', 'placeholder'],
      ['data-i18n-alt', 'alt'],
    ];
    const found = [];
    const box = el => el.getClientRects().length > 0;
    for (const root of document.querySelectorAll(selector)) {
      for (const el of root.querySelectorAll('[data-i18n]')) {
        if (el.textContent.trim() === el.getAttribute('data-i18n'))
          found.push({
            id: el.getAttribute('data-i18n'),
            slot: 'text',
            box: box(el),
          });
      }
      for (const [source, target] of ATTRS) {
        for (const el of root.querySelectorAll(`[${source}]`)) {
          if (el.getAttribute(target) === el.getAttribute(source))
            found.push({
              id: el.getAttribute(source),
              slot: target,
              box: box(el),
            });
        }
      }
    }
    return found;
  }, scope);

/**
 * What index.html says for an id and a slot, read from the served page the way
 * a browser without scripts would.
 * @returns {Promise<string|null>} The authored text or attribute value
 */
const authored = (page, id, slot) =>
  page.evaluate(
    async ([messageId, where]) => {
      const html = await (await globalThis.fetch('/')).text();
      const doc = new globalThis.DOMParser().parseFromString(html, 'text/html');
      const source = where === 'text' ? 'data-i18n' : `data-i18n-${where}`;
      const el = doc.querySelector(`[${source}="${messageId}"]`);
      if (!el) return null;
      return where === 'text' ? el.textContent : el.getAttribute(where);
    },
    [id, slot]
  );

/** Wait for the application to have asked for a held language. */
const waitUntilRequested = (held, locale) =>
  expect
    .poll(() => held.requested(locale), { timeout: 30_000 })
    .toBeGreaterThan(0);

/**
 * Open the radial-velocity panel from the rail and switch its synthetic run
 * on: the step that asks for the deferred catalog on an ordinary visit (a
 * first visit asks by itself).
 */
async function openRvPanel(app, page) {
  await app.openPanel('toggleRadialVelocity', 'rvContainer');
  await expect(page.locator('#rvChart')).toBeVisible();
  await page.locator('#rvSurveyEnabled').check();
  await expect(page.locator('#rvSurveyFields')).toBeVisible();
}

/** Labels and tooltips of the deferred panels the sweep used to overwrite. */
const SAMPLE = [
  ['rv.survey.cadence', 'text'],
  ['rvsched.shape', 'text'],
  ['binaryRun.planetA', 'text'],
  ['binarySweep.title', 'text'],
  ['inv.filter.subject', 'text'],
  ['rv.survey.analyze.hint', 'title'],
  ['binaryRun.close.hint', 'title'],
  ['inv.filter.search.placeholder', 'placeholder'],
];

/** The element for an id and a slot. */
const slotLocator = (page, id, slot) =>
  page.locator(
    slot === 'text' ? `[data-i18n="${id}"]` : `[data-i18n-${slot}="${id}"]`
  );

/** Assert an id's first element carries text (or an attribute) exactly. */
async function expectSlot(page, id, slot, expected) {
  const el = slotLocator(page, id, slot).first();
  if (slot === 'text') await expect(el).toHaveText(expected);
  else await expect(el).toHaveAttribute(slot, expected);
}

test.describe('while the English catalog is held back', () => {
  test('authored text and attributes stay readable on the page', async ({
    page,
    app,
  }) => {
    const held = await holdCatalogs(page, ['en']);
    await watchIdWrites(page);
    await app.boot({ firstVisit: true });
    await waitUntilRequested(held, 'en');

    // Nothing is an id: not now, and not at any moment since the page began.
    expect(await idValued(page)).toEqual([]);
    expect(await idWrites(page)).toEqual([]);

    // And what is there is what the markup says.
    for (const [id, slot] of SAMPLE) {
      const words = await authored(page, id, slot);
      expect(words, `${id} is authored in index.html`).toBeTruthy();
      expect(words).not.toBe(id);
      await expectSlot(page, id, slot, words);
    }

    // Letting the files go changes no word: English reads the same in both.
    held.release('en');
    await expectSlot(
      page,
      'rv.survey.cadence',
      'text',
      EN_REST['rv.survey.cadence']
    );
    expect(await idValued(page)).toEqual([]);
  });

  test('the radial-velocity panel opens and works from the rail', async ({
    page,
    app,
  }) => {
    const held = await holdCatalogs(page, ['en']);
    await watchIdWrites(page);
    await app.boot();

    await openRvPanel(app, page);
    await waitUntilRequested(held, 'en');

    // The synthetic run's controls, which are the strings the sweep used to
    // replace. Switching it on shows its fields.
    await expect(page.locator('#rvSurveyCadence')).toBeVisible();
    await page.locator('#rvSurveyCadence').fill('0.25');
    await expect(page.locator('#rvSurveyCadence')).toHaveValue('0.25');

    // The panel's visible labels are the authored ones, none of them an id.
    const labels = await page.evaluate(() =>
      [...document.querySelectorAll('#rvSurveyFields [data-i18n]')]
        .filter(el => el.getClientRects().length > 0)
        .map(el => [el.getAttribute('data-i18n'), el.textContent.trim()])
    );
    expect(labels.length).toBeGreaterThan(3);
    for (const [id, words] of labels) {
      expect(words, id).not.toBe('');
      expect(words, id).not.toBe(id);
    }

    // Its buttons say what they do, in words and in tooltips.
    const restart = page
      .locator('#rvSurveyContainer, #rvContainer')
      .locator('[data-i18n-title="rv.survey.restart.hint"]');
    await expect(restart.first()).toBeVisible();
    await expect(restart.first()).toHaveAttribute(
      'title',
      await authored(page, 'rv.survey.restart.hint', 'title')
    );
    await restart.first().click();

    expect(await idValued(page, '#rvContainer')).toEqual([]);
    expect(await idWrites(page)).toEqual([]);

    // The catalog arriving later does not disturb it.
    held.release('en');
    await expect(page.locator('#rvSurveyCadence')).toHaveValue('0.25');
    await expect(
      page.locator('#rvSurveyFields [data-i18n="rv.survey.cadence"]')
    ).toHaveText(EN_REST['rv.survey.cadence']);
  });

  test('the binary-planet run panel waits for its words, then opens and works', async ({
    page,
    app,
  }) => {
    const held = await holdCatalogs(page, ['en']);
    await watchIdWrites(page);
    await app.boot();

    await app.railControl('loadScenarioBtn');
    await page.locator('#loadScenarioBtn').click();
    await expect(page.locator('#scenarioListModal')).toBeVisible();
    await page
      .locator('#scenarioListItems [data-scenario="binary-planet-lab"]')
      .click();

    // The panel asks for the catalog before it opens (js/placement.js), so
    // with the files held it is not on screen, and nothing in it is an id.
    await waitUntilRequested(held, 'en');
    await expect(page.locator('#binaryRunContainer')).toBeHidden();
    expect(await idValued(page, '#binaryRunContainer')).toEqual([]);
    for (const [id, slot] of SAMPLE.filter(([id]) => id.startsWith('binary'))) {
      await expectSlot(page, id, slot, await authored(page, id, slot));
    }

    // The files arrive: the panel opens, in words, and runs.
    held.release('en');
    await expect(page.locator('#binaryRunContainer')).toBeVisible();
    for (const control of [
      '#binaryRunPlanetA',
      '#binaryRunPeriods',
      '#binaryRunStart',
    ]) {
      await expect(page.locator(control)).toBeVisible();
    }
    const labels = await page.evaluate(() =>
      [...document.querySelectorAll('#binaryRunContainer [data-i18n]')]
        .filter(el => el.getClientRects().length > 0)
        .map(el => [el.getAttribute('data-i18n'), el.textContent.trim()])
    );
    expect(labels.map(([id]) => id)).toContain('binaryRun.planetA');
    expect(labels.map(([id]) => id)).toContain('binaryRun.start');
    for (const [id, words] of labels) {
      expect(words, id).not.toBe('');
      expect(words, id).not.toBe(id);
    }
    await expectSlot(
      page,
      'binaryRun.planetA',
      'text',
      EN_REST['binaryRun.planetA']
    );

    // Press Run (it rebuilds the world with the typed values), then close the
    // panel by its own button, whose tooltip is one of the sampled attributes.
    await page.locator('#binaryRunPeriods').fill('2');
    await page.locator('#binaryRunStart').click();
    await expect(page.locator('#binaryRunContainer')).toBeVisible();
    await expect(page.locator('#binaryRunClose')).toHaveAttribute(
      'title',
      EN_REST['binaryRun.close.hint']
    );
    await page.locator('#binaryRunClose').click();
    await expect(page.locator('#binaryRunContainer')).toBeHidden();
    expect(await idValued(page, '#binaryRunContainer')).toEqual([]);
    expect(await idWrites(page)).toEqual([]);
  });
});

test.describe('Spanish, with both catalogs held back, then released', () => {
  test('authored words hold, then Spanish arrives, then English leaves no Spanish', async ({
    page,
    app,
  }) => {
    await page.addInitScript(() => {
      localStorage.setItem('gravitas_locale', 'es');
    });
    const held = await holdCatalogs(page, ['es', 'en']);
    await watchIdWrites(page);
    await app.boot();
    await openRvPanel(app, page);
    await waitUntilRequested(held, 'es');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    // The base Spanish catalog is in force, so a string it holds is Spanish
    // already; one it does not hold keeps the authored words, never its id.
    await expect(
      page.locator('#railScenario [data-i18n="rail.railScenario"]')
    ).toHaveText('Escenario');
    expect(await idValued(page)).toEqual([]);
    for (const [id, slot] of SAMPLE) {
      await expectSlot(page, id, slot, await authored(page, id, slot));
    }

    // Spanish arrives: every sampled string is Spanish now.
    held.release('es');
    await expectSlot(
      page,
      'rv.survey.cadence',
      'text',
      ES_REST['rv.survey.cadence']
    );
    await expectSlot(
      page,
      'binaryRun.planetA',
      'text',
      ES_REST['binaryRun.planetA']
    );
    await expectSlot(
      page,
      'binaryRun.close.hint',
      'title',
      ES_REST['binaryRun.close.hint']
    );
    await expectSlot(
      page,
      'rv.survey.analyze.hint',
      'title',
      ES_REST['rv.survey.analyze.hint']
    );
    expect(await idValued(page)).toEqual([]);

    // Back to English. The switch waits for the English files, as every switch
    // waits for its language, so the Spanish stays whole until they land and
    // is then replaced whole: the sampled strings are English, none Spanish.
    await page.locator('[data-gs-lang]').selectOption('en');
    held.release('en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.locator('#railScenario [data-i18n="rail.railScenario"]')
    ).toHaveText('Scenario');
    await expectSlot(
      page,
      'rv.survey.cadence',
      'text',
      EN_REST['rv.survey.cadence']
    );
    await expectSlot(
      page,
      'binaryRun.planetA',
      'text',
      EN_REST['binaryRun.planetA']
    );
    await expectSlot(
      page,
      'binaryRun.close.hint',
      'title',
      EN_REST['binaryRun.close.hint']
    );
    expect(await idValued(page)).toEqual([]);

    // And once more to Spanish, which is already in memory.
    await page.locator('[data-gs-lang]').selectOption('es');
    await expectSlot(
      page,
      'binaryRun.planetA',
      'text',
      ES_REST['binaryRun.planetA']
    );
    await expectSlot(
      page,
      'binaryRun.close.hint',
      'title',
      ES_REST['binaryRun.close.hint']
    );

    expect(await idWrites(page)).toEqual([]);
  });
});

test.describe('a message that is genuinely missing', () => {
  test('is still reported, and still shows as itself once it cannot arrive', async ({
    page,
    app,
  }) => {
    const warnings = [];
    page.on('console', message => {
      if (message.type() === 'warning') warnings.push(message.text());
    });
    // Two ids no catalog has, in the markup before the first sweep, the way
    // authored markup is: one in a deferred namespace, which may yet arrive,
    // and one in no deferred namespace, which cannot.
    await page.addInitScript(() => {
      document.addEventListener('readystatechange', () => {
        if (document.readyState !== 'interactive') return;
        const make = (id, words) => {
          const el = document.createElement('span');
          el.id = `probe-${id.replace(/\W/g, '-')}`;
          el.setAttribute('data-i18n', id);
          el.setAttribute('data-i18n-title', id);
          el.setAttribute('title', `${words} tip`);
          el.textContent = words;
          document.body.append(el);
        };
        make('rv.survey.noSuchMessage', 'Late probe');
        make('zzProbe.noSuchMessage', 'Never probe');
      });
    });
    const held = await holdCatalogs(page, ['en']);
    await app.boot();
    await openRvPanel(app, page);
    await waitUntilRequested(held, 'en');

    // Not in a deferred namespace: judged at once, shown as itself, reported.
    await expect(page.locator('#probe-zzProbe-noSuchMessage')).toHaveText(
      'zzProbe.noSuchMessage'
    );
    await expect(page.locator('#probe-zzProbe-noSuchMessage')).toHaveAttribute(
      'title',
      'zzProbe.noSuchMessage'
    );
    await expect
      .poll(
        () =>
          warnings.filter(w =>
            w.includes('no message for "zzProbe.noSuchMessage"')
          ).length
      )
      .toBe(1);

    // In a deferred namespace, with the catalog still on its way: the
    // authored words, and nothing reported yet.
    const late = page.locator('#probe-rv-survey-noSuchMessage');
    await expect(late).toHaveText('Late probe');
    await expect(late).toHaveAttribute('title', 'Late probe tip');
    expect(warnings.filter(w => w.includes('rv.survey.noSuchMessage'))).toEqual(
      []
    );

    // The catalog arrives and does not have it: reported, once, and shown as
    // itself, as a drifted id always has been.
    held.release('en');
    await expect(late).toHaveText('rv.survey.noSuchMessage');
    await expect(late).toHaveAttribute('title', 'rv.survey.noSuchMessage');
    await expect
      .poll(
        () =>
          warnings.filter(w =>
            w.includes('no message for "rv.survey.noSuchMessage"')
          ).length
      )
      .toBe(1);
  });
});
