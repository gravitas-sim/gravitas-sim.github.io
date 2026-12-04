// =============================================================================
// A link to a lesson that was retired into another, through the lesson route
// -----------------------------------------------------------------------------
// js/data/retiredInvestigations.js holds `{ old-id: { to, release } }`. Here the
// page is served a record with one made-up id, `retired-demo`, moved into
// Kepler's Laws, so the route is walked without a lesson having to be retired:
// the old link opens the lesson it moved into, says so in the page's language,
// and keeps the answers saved under the old id as earlier ones. The readers
// that need no browser (an assignment, a course pin, a report, the Library) are
// in tests/retiredInvestigation.test.js.
// =============================================================================

import { test, expect } from './fixtures.js';

const RECORD = `
export const RETIRED_INVESTIGATIONS = {
  'retired-demo': { to: 'keplers-laws', release: '3.1' },
};
export const retiredTo = id =>
  Object.hasOwn(RETIRED_INVESTIGATIONS, id) ? RETIRED_INVESTIGATIONS[id] : null;
export const movedInto = id =>
  Object.keys(RETIRED_INVESTIGATIONS).filter(
    old => RETIRED_INVESTIGATIONS[old].to === id
  );
`;
const WORDS = `
export const RETIRED_INVESTIGATION_WORDS = {
  'retired-demo': {
    title: { en: 'Retired Demo', es: 'Demostración retirada' },
    summary: { en: 'Moved.', es: 'Movida.' },
  },
};
`;

const serve = page =>
  Promise.all([
    page.route('**/js/data/retiredInvestigations.js', route =>
      route.fulfill({ contentType: 'text/javascript', body: RECORD })
    ),
    page.route('**/js/data/retiredInvestigationWords.js', route =>
      route.fulfill({ contentType: 'text/javascript', body: WORDS })
    ),
  ]);

for (const [locale, line, title] of [
  [
    'en',
    "“Retired Demo” moved into “Kepler's Laws” in version 3.1.",
    /Kepler.s Laws/,
  ],
  [
    'es',
    '«Demostración retirada» pasó a «Las leyes de Kepler» en la versión 3.1.',
    /Las leyes de Kepler/,
  ],
]) {
  test(`the old link opens the lesson it moved into and says so (${locale})`, async ({
    page,
    app,
  }) => {
    await serve(page);
    await page.addInitScript(
      ([l, key, record]) => {
        window.localStorage.setItem('gravitas_locale', l);
        // Work saved under the old id before it moved.
        window.localStorage.setItem(key, JSON.stringify(record));
      },
      [
        locale,
        'gravitas_investigation_retired-demo',
        {
          schema: 2,
          lesson: 'retired-demo',
          responses: { 'retired-demo:old-step': 2 },
          attempts: {},
          visited: [],
          stepSid: null,
          startedAt: '2026-10-01T00:00:00.000Z',
        },
      ]
    );
    await app.boot({ url: '/#investigation=retired-demo' });
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect(page.locator('#investigationTitle')).toHaveText(title);
    await expect(page.locator('#gravitasToast')).toContainText(line);
    // The answers under the old id are the lesson's own record now, and the old key is gone.
    const kept = await page.evaluate(() => ({
      old: window.localStorage.getItem('gravitas_investigation_retired-demo'),
      now: JSON.parse(
        window.localStorage.getItem('gravitas_investigation_keplers-laws')
      ),
    }));
    expect(kept.old).toBeNull();
    expect(kept.now.responses['keplers-laws:old-step']).toBe(2);
  });
}

test('the old link of Populations I and II opens Two Clusters, Two Ages and says so', async ({
  page,
  app,
}) => {
  await app.boot({ url: '/#investigation=populations-i-and-ii' });
  await expect(page.locator('#investigationPanel')).toBeVisible();
  await expect(page.locator('#investigationTitle')).toHaveText(
    'Two Clusters, Two Ages'
  );
  await expect(page.locator('#gravitasToast')).toContainText(
    '“Populations I and II” moved into “Two Clusters, Two Ages” in version 3.1.'
  );
});
