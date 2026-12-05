// =============================================================================
// A link to a lesson that was retired into another, through the lesson route
// -----------------------------------------------------------------------------
// js/data/retiredInvestigations.js holds `{ old-id: { to, release } }`. Populations
// I and II was retired into Two Clusters, Two Ages: its old link opens that
// lesson and says so in the page's language, and the answers saved under the old
// id come across as earlier ones, shown with what the step asked. The readers
// that need no browser (an assignment, a course pin, a report, a backup, the
// Library and the teaching page) are in tests/retiredInvestigation.test.js.
// =============================================================================

import { test, expect } from './fixtures.js';

const SAVED = {
  schema: 2,
  lesson: 'populations-i-and-ii',
  responses: {
    'populations-i-and-ii:what-minus-half-means': 0,
    'populations-i-and-ii:the-same-stars-three-ways:poor': '3.35',
  },
  attempts: {},
  visited: ['two-kinds-of-star', 'what-minus-half-means'],
  stepSid: 'what-minus-half-means',
  startedAt: '2026-10-01T00:00:00.000Z',
};

for (const [locale, line, title, was] of [
  [
    'en',
    '“Populations I and II” moved into “Two Clusters, Two Ages” in version 3.1.',
    'Two Clusters, Two Ages',
    /A star with \[Fe\/H\] = −0\.5 has/,
  ],
  [
    'es',
    '«Poblaciones I y II» pasó a «Dos cúmulos, dos edades» en la versión 3.1.',
    'Dos cúmulos, dos edades',
    /Una estrella con \[Fe\/H\] = −0,5 tiene/,
  ],
]) {
  test(`the old link opens the lesson it moved into, says so and keeps the saved answers (${locale})`, async ({
    page,
    app,
  }) => {
    await page.addInitScript(
      ([l, record]) => {
        window.localStorage.setItem('gravitas_locale', l);
        // Work saved under the old id before it moved: only the first visit puts it there.
        if (!window.localStorage.getItem('gravitas_moved_seed')) {
          window.localStorage.setItem('gravitas_moved_seed', '1');
          window.localStorage.setItem(
            'gravitas_investigation_populations-i-and-ii',
            JSON.stringify(record)
          );
        }
      },
      [locale, SAVED]
    );
    await app.boot({ url: '/#investigation=populations-i-and-ii' });
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect(page.locator('#investigationTitle')).toHaveText(title);
    await expect(page.locator('#gravitasToast')).toContainText(line);
    // The answers under the old id are the lesson's own record now, and the old key is gone.
    const kept = await page.evaluate(() => ({
      old: window.localStorage.getItem(
        'gravitas_investigation_populations-i-and-ii'
      ),
      now: JSON.parse(
        window.localStorage.getItem(
          'gravitas_investigation_two-clusters-two-ages'
        )
      ),
    }));
    expect(kept.old).toBeNull();
    expect(
      kept.now.responses['two-clusters-two-ages:what-minus-half-means']
    ).toBe(0);
    expect(kept.now.visited).not.toContain('two-kinds-of-star');
    // They read as an earlier version, with what the step asked, and mark no step.
    await expect(page.locator('#investigationProgressNotice')).toContainText(
      was
    );
    await expect(page.locator('#investigationProgressNotice')).toContainText(
      '3.1'
    );
  });
}
