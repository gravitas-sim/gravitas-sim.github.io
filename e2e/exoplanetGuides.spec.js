// =============================================================================
// The Exoplanet Observatory's guided investigations, in a browser
// -----------------------------------------------------------------------------
// tests/exoplanetGuides.test.js holds the guides as data, science.js on
// synthetic light curves, and every answer on the real packs. This is the
// page, against the sources and dist/:
//   - ?guide= opens the panel and the guide, a step's button opens its
//     observation, and the guide sees it open;
//   - a typed answer is checked against the data: a wrong one says so and can
//     show the answer, the right one passes;
//   - a box search run in the measurement panel passes the step waiting for
//     it, and so does the fold its result offers;
//   - Kepler-13 installs from the catalog when a step opens it;
//   - the answers go to the notebook as an Observatory entry;
//   - Spanish, and no accessibility violations in either language.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];

async function openGuide(page, query) {
  await page.goto(`/observatory/?${query}`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  await expect(page.locator('#gdStepTitle')).toBeVisible({ timeout: 30_000 });
}
const title = page => page.locator('#gdStepTitle');
const feedback = page => page.locator('#gdFeedback');
const next = page => page.locator('#gdNext').click();
const opens = (page, n) =>
  expect(page.locator('html')).toHaveAttribute('data-opens', String(n), {
    timeout: 30_000,
  });
/** Jump to a step by its place in the progress list, 1-based. */
const jump = (page, n) =>
  page.locator(`#gdProgress li:nth-child(${n}) button`).click();

test.describe('the Exoplanet Observatory guides', () => {
  test('open from a link, see an observation opened, and check an answer', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-star');
    await expect(title(page)).toHaveText(
      'Step 1 of 11: Before the planet, the light'
    );
    await next(page);
    await expect(title(page)).toContainText('Step 2 of 11');
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await expect(page.locator('#obsTitle')).toContainText('HD 209458');
    await expect(feedback(page)).toContainText('Open.');
    await expect(
      page.locator('#gdProgress li:nth-child(2) button')
    ).toHaveAttribute('data-state', 'done');

    await next(page);
    await page.locator('#gdAnswer').fill('12');
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    await expect(page.locator('#gdReveal')).toBeVisible();
    await page.locator('#gdAnswer').fill('1288');
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    await expect(feedback(page)).toContainText('1288 cadences');

    // Progress outlives a reload.
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(title(page)).toContainText('Step 3 of 11', {
      timeout: 30_000,
    });
    await expect(
      page.locator('#gdProgress li:nth-child(3) button')
    ).toHaveAttribute('data-state', 'done');
  });

  test('a box search and its fold pass the steps waiting for them', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-find');
    await jump(page, 3);
    await expect(title(page)).toContainText('Search for it');
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await expect(page.locator('#msRun')).toBeVisible({ timeout: 30_000 });
    await page.locator('#msTool').selectOption('box');
    await page.locator('#msRun').click();
    const node = page.locator('#msNodes li[data-node="m1"]');
    await expect(node.locator('table')).toBeVisible({ timeout: 60_000 });
    await expect(feedback(page)).toContainText(
      /Found: a period of 3\.52\d* days/,
      { timeout: 30_000 }
    );

    await next(page);
    await page.locator('#gdAnswer').fill('3.524');
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');

    await next(page);
    await expect(title(page)).toContainText('Fold it');
    await node.locator('button[data-action="fold"]').click();
    await expect(feedback(page)).toContainText(/Folded at 3\.52\d* days/, {
      timeout: 30_000,
    });
  });

  test('the search settings are the reader’s: a range that leaves the dip out is refused in words, a defensible one passes, and the folds at half and twice the period pass their steps', async ({
    page,
  }) => {
    test.slow();
    await openGuide(page, 'guide=exo-find&path=advanced');
    await jump(page, 3);
    await expect(title(page)).toContainText('Search for it');
    // The words name no menu entry and no setting's value.
    await expect(page.locator('#gdCard, #gdStepTitle')).not.toContainText(
      /default settings/
    );
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await expect(page.locator('#msRun')).toBeVisible({ timeout: 30_000 });
    await page.locator('#msTool').selectOption('box');
    // A range above the dip's period peaks at twice it.
    await page.locator('#msMin').fill('5');
    await page.locator('#msMax').fill('10');
    await page.locator('#msRun').click();
    await expect(page.locator('#msNodes li[data-node="m1"] table')).toBeVisible(
      { timeout: 60_000 }
    );
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    await expect(feedback(page)).toContainText('range of trial periods');
    await expect(feedback(page)).not.toContainText(/\d\.\d/);
    // Another range, the reader's own, passes.
    await page.locator('#msMin').fill('2');
    await page.locator('#msMax').fill('6');
    await page.locator('#msRun').click();
    await expect(page.locator('#msNodes li[data-node="m2"] table')).toBeVisible(
      { timeout: 60_000 }
    );
    await expect(feedback(page)).toContainText(
      /Found: a period of 3\.52\d* days/,
      { timeout: 30_000 }
    );
    // The folds, typed into the workspace's fold change.
    const fold = async period => {
      if (!(await page.locator('#obsFoldPeriod').isVisible()))
        await page.locator('#obsChangesSum').click();
      await page.locator('#obsFoldPeriod').fill(String(period));
      await page.locator('#obsFoldEpoch').fill('2826.8');
      await page.locator('#obsFoldGo').click();
    };
    await jump(page, 7);
    await expect(title(page)).toContainText('Fold at half the period');
    await fold(1.762);
    await expect(feedback(page)).toContainText(/Folded at 1\.762 days/, {
      timeout: 30_000,
    });
    await next(page);
    await expect(title(page)).toContainText('Why every other transit?');
    await page.locator('input[value="two"]').check();
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    await page.locator('input[value="half"]').check();
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    await next(page);
    await expect(title(page)).toContainText('Fold at twice the period');
    await fold(7.048);
    await expect(feedback(page)).toContainText(/Folded at 7\.048 days/, {
      timeout: 30_000,
    });
  });

  test('Kepler-13 installs from the catalog when a step opens it', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-dilution');
    await next(page);
    await expect(page.locator('#gdGo')).toContainText('from the catalog');
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await expect(page.locator('#obsTitle')).toContainText(
      'Kepler-13A: TESS sector 14 light curve, as collected (SAP)'
    );
    await expect(feedback(page)).toContainText('Open.');
    // The pack's record carries the pipeline's crowding estimate.
    await expect(page.locator('#obsWork')).toContainText('CROWDSAP 0.5492385');

    await next(page);
    await page.locator('#gdGo').click();
    await opens(page, 2);
    await expect(page.locator('#obsTitle')).toContainText('(PDCSAP)');

    await next(page);
    await expect(title(page)).toContainText('Predict: the two depths');
    await page.locator('input[value="crowdsap"]').check();
    await page.locator('#gdCheck').click();
    await next(page);
    await expect(title(page)).toContainText('Both depths, measured alike');
    await expect(page.locator('#gdShow dd')).toHaveCount(3, {
      timeout: 30_000,
    });
    await expect(page.locator('#gdShow')).toContainText('parts per million');
    await page.locator('#gdAnswer').fill('0.568');
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    // The prediction comes back beside the result; the catalog's figure is
    // given and the rule that joins the two is not.
    await expect(feedback(page)).toContainText(
      'You chose “Shallower in the collected (SAP) light”; your result is 0.568.'
    );
    await expect(feedback(page)).toContainText('0.549');
    await expect(feedback(page)).not.toContainText('CROWDSAP');
  });

  test('exo-planet: the prediction made first comes back beside what the two tests found, and the panels print no threshold', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-planet');
    await jump(page, 2);
    await page.locator('input[value="alternate"]').check();
    await page.locator('#gdCheck').click();
    await jump(page, 3);
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await jump(page, 4);
    await expect(page.locator('#gdShow dd')).toHaveCount(4, {
      timeout: 30_000,
    });
    await expect(page.locator('#gdShow')).not.toContainText('it takes');
    // The wrong turn is answered in words, with no value in them.
    await page.locator('input[value="different"]').check();
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    await expect(feedback(page)).not.toContainText(/\d/);
    await jump(page, 8);
    await expect(page.locator('#gdShow')).toContainText(
      'What you predicted would give a binary away'
    );
    await expect(page.locator('#gdShow')).toContainText(
      'Odd and even dips of different depths'
    );
    await expect(page.locator('#gdShow dd')).toHaveCount(3);
  });

  test('the answers go to the notebook as an Observatory entry', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-planet');
    // The real light curve is open when the answers are kept.
    await jump(page, 3);
    await page.locator('#gdGo').click();
    await opens(page, 1);
    await jump(page, 6);
    await expect(title(page)).toContainText('The simulation’s HD 209458');
    await page.locator('#gdAnswer').fill('0.1228');
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    await jump(page, 8);
    await page.locator('#gdNotebook').click();
    await expect(feedback(page)).toContainText('Added to the notebook.');
    const entry = await page.evaluate(() => {
      const all = JSON.parse(
        localStorage.getItem('gravitas_evidence_notebook')
      );
      return (all.entries ?? all).at(-1);
    });
    expect(entry.source).toBe('observatory');
    expect(entry.snapshot.observed.tool.id).toBe('guide:exo-planet');
    // It names the pack it was read from and a digest of what that pack held,
    // with the citations and the retrieval date the data came with.
    const seen = entry.snapshot.observed.observation;
    expect(seen.source).toMatchObject({ kind: 'pack', id: expect.any(String) });
    expect(seen.digest).toMatch(/^[0-9a-f]{64}$/);
    expect(seen.retrieved).toEqual(expect.any(String));
    expect(seen.citations.length).toBeGreaterThan(0);
    expect(entry.snapshot.quantities).toEqual([
      expect.objectContaining({ value: 0.1228, kind: 'measured' }),
    ]);
  });

  test('the fit guide: the reader holds the limb darkening fixed, takes a published star radius, and ends on what limits the planet’s radius', async ({
    page,
  }) => {
    test.slow();
    await openGuide(page, 'guide=exo-fit');
    await expect(title(page)).toContainText('Step 1 of 7');
    await next(page);
    await expect(title(page)).toContainText('Choose what the fit leaves free');
    await page.locator('#gdGo').click();
    await expect(page.locator('#fitRun')).toBeVisible({ timeout: 30_000 });
    // No fit yet: the check says so. Then hold q1 and q2 fixed (at the panel's
    // own values) and fit: any defensible choice passes.
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    for (const name of ['q1', 'q2'])
      await page.locator(`#fitMode-${name}`).selectOption('fixed');
    await page.locator('#fitRun').click();
    await expect(page.locator('#fitStatus')).toContainText(/Fitted in/, {
      timeout: 180_000,
    });
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    await expect(feedback(page)).toContainText('Fitted: k = ');
    // The star's radius: the step no longer says which; the table gives two.
    await next(page);
    await next(page);
    await expect(title(page)).toContainText('From a ratio to a radius');
    await expect(page.locator('#gdShow')).toContainText('Torres');
    await expect(page.locator('#gdShow')).toContainText('Stassun');
    await page.locator('#fitStellarRadius').fill('1.155');
    await page.locator('#fitStellarRadiusSigma').fill('0.015');
    await page.locator('#fitRun').click();
    await expect(page.locator('#fitStatus')).toContainText(/Fitted in/, {
      timeout: 180_000,
    });
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
    // The closing question reads the reader's own fit: nothing is typed.
    await next(page);
    await next(page);
    await expect(title(page)).toContainText('What limits the planet’s radius?');
    await expect(page.locator('#gdShow')).toContainText('Your fit');
    await page.locator('input[value="fit"]').check();
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'false');
    await page.locator('input[value="star"]').check();
    await page.locator('#gdCheck').click();
    await expect(feedback(page)).toHaveAttribute('data-ok', 'true');
  });

  test('in Spanish, and with no accessibility violations in either language', async ({
    page,
  }) => {
    await openGuide(page, 'guide=exo-fit&path=advanced');
    await expect(title(page)).toContainText('Step 1 of 14');
    const axe = async () =>
      (
        await new AxeBuilder({ page })
          .include('#obsGuidePanel')
          .withTags(TAGS)
          .analyze()
      ).violations.map(v => `${v.id}: ${v.nodes.length}`);
    expect(await axe()).toEqual([]);
    await page.locator('[data-gs-lang]').selectOption('es');
    await expect(title(page)).toHaveText(
      'Paso 1 de 14: Un modelo de un tránsito'
    );
    await expect(page.locator('#obsGuidePanel > summary')).toHaveText(
      /Investigaciones guiadas/
    );
    await next(page);
    await expect(page.locator('#gdGo')).toHaveText(
      'Abrir la curva de luz de HD 209458'
    );
    expect(await axe()).toEqual([]);
  });

  test('offline on a first visit: the exoplanet suite is not installed, so the panel says so and the other suite still opens', async ({
    page,
    errors,
  }) => {
    // The production build has no service worker and bundles the suite into a
    // hashed chunk, so there is no path to block: this is a property of the
    // sources, where the precache lists the files by name.
    test.skip(
      process.env.GRAVITAS_E2E_TARGET === 'dist',
      'the production build names its chunks by hash, so the suite cannot be blocked by path'
    );
    // The suite and its words are kept by the service worker after first use,
    // not installed: block them as a first offline visit would.
    await page.route(/\/js\/observatory\/guides\/exoplanet\.js/, r =>
      r.abort('failed')
    );
    await page.route(/\/js\/i18n\/(en|es)\.exoplanet\.js/, r =>
      r.abort('failed')
    );
    await page.goto('/observatory/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
      timeout: 30_000,
    });
    await page.locator('#obsGuidePanel > summary').click();
    await expect(page.locator('#gdSuiteIntro')).toHaveText(
      'Available after one online visit.'
    );
    // The reader can still choose the suite that is installed.
    await page
      .locator('#obsGuidePanel select')
      .first()
      .selectOption('populations');
    await expect(page.locator('#gdSuiteIntro')).not.toHaveText(
      'Available after one online visit.'
    );
    await expect(page.locator('#gdStart')).toBeEnabled();
    // The blocked fetches are the only console errors, and they are expected.
    expect(errors.pageErrors).toEqual([]);
    expect(
      errors.consoleErrors.every(m => /ERR_FAILED|exoplanet/.test(m))
    ).toBe(true);
    errors.consoleErrors.length = 0;
  });
});
