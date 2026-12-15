// =============================================================================
// The experiment runner, with real Workers
// -----------------------------------------------------------------------------
// tests/experimentScheduler.test.js stages every way a realm can misbehave
// with fake Workers, and tests/experimentTrial.test.js runs the trial in a
// clean Node realm. This is the thing itself: /experiments/ in a browser,
// starting real module Workers (js/experiments/experimentWorker.js) - one per
// trial, each terminated when it answers - against the published sources and
// against dist/, where the Worker is its own bundle.
//
// The defaults are the bench's binary sweep, short: eight orbit sizes, two
// seeds, 10,000 time units - sixteen trials that finish in a second or two.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { test, expect } from './workflow.js';

const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];

async function openRunner(page, { cores } = {}) {
  if (cores) {
    await page.addInitScript(n => {
      Object.defineProperty(window.navigator, 'hardwareConcurrency', {
        get: () => n,
      });
    }, cores);
  }
  await page.goto('/experiments/', { waitUntil: 'domcontentloaded' });
  // Priced: one trial has been built in a realm and the whole estimated.
  await expect(page.locator('#xpEstimate')).toContainText(
    /trials of \d+ bodies/,
    { timeout: 30_000 }
  );
}

/** Every trial row's text, without the wall-clock column. */
const rows = page =>
  page.locator('#xpTrialsBody tr').evaluateAll(trs =>
    trs.map(tr =>
      [...tr.children]
        .slice(0, 6)
        .map(c => c.textContent)
        .join('|')
    )
  );

test.describe('the experiment runner', () => {
  test('runs every trial in its own Worker, and reports them in order', async ({
    page,
  }) => {
    const workers = [];
    page.on('worker', w => {
      const entry = { url: w.url(), closed: false };
      w.on('close', () => (entry.closed = true));
      workers.push(entry);
    });
    await openRunner(page);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished: 8 of 8', {
      timeout: 60_000,
    });

    // The page opens on the first run of its first laboratory: eight values,
    // one seed.
    const table = await rows(page);
    expect(table).toHaveLength(8);
    expect(table.map(r => r.split('|')[0])).toEqual(
      Array.from({ length: 8 }, (_, i) => String(i + 1))
    );
    expect(table.every(r => r.split('|')[3] === 'measured')).toBe(true);
    // One realm to price the experiment and one per trial, every one of them
    // gone by the time the result is on screen.
    await expect
      .poll(
        () => workers.filter(w => /experimentWorker\.js/.test(w.url)).length
      )
      .toBe(9);
    await expect
      .poll(() => workers.every(w => w.closed), { timeout: 10_000 })
      .toBe(true);

    // The binary sheds its planet past about 0.3 separations: the summary
    // shows a bound orbit of a few AU at the small end and hundreds at the
    // large end, and the plot switched to a log axis to show both.
    const means = await page
      .locator('#xpSummaryBody tr td:nth-child(2)')
      .allTextContents();
    expect(Number(means[0])).toBeLessThan(1);
    expect(Number(means.at(-1))).toBeGreaterThan(100);
    await expect(page.locator('#xpPlot')).toContainText('(log scale)');
    // PLOT_COMPONENT.md, D5: a point for every trial, the means as a line, a
    // log axis marked in powers of ten.
    await expect(page.locator('#xpPlot .ow-points .ow-pt')).toHaveCount(8);
    await expect(page.locator('#xpPlot .ow-overlay')).toHaveCount(1);
    await expect(page.locator('#xpPlot .xp-fail')).toHaveCount(0);
    expect(
      (
        await page
          .locator('#xpPlot .ow-tick[text-anchor="end"]')
          .allTextContents()
      ).every(v => /^(1|10+|0\.0*1)$/.test(v))
    ).toBe(true);
    await expect(page.locator('#xpPlot')).toHaveAttribute(
      'aria-label',
      /8 trials with a measurement, 0 without/
    );
  });

  test('gives the same numbers every time it runs', async ({ page }) => {
    await openRunner(page);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    const first = await rows(page);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    expect(await rows(page)).toEqual(first);
  });

  test('can be canceled, keeps what finished, and resumes the rest', async ({
    page,
  }) => {
    await openRunner(page);
    await page.locator('#xpCount').fill('20');
    await page.locator('#xpSeeds').fill('5');
    await page.locator('#xpDuration').fill('40000');
    await expect(page.locator('#xpEstimate')).toContainText('100 trials', {
      timeout: 30_000,
    });
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText(
      /[1-9]\d* of 100 trials finished/,
      { timeout: 60_000 }
    );
    await page.locator('#xpCancel').click();
    await expect(page.locator('#xpStatus')).toContainText('Canceled', {
      timeout: 10_000,
    });
    const done = await page
      .locator('#xpTrialsBody tr')
      .evaluateAll(
        trs =>
          trs.filter(tr => tr.children[3].textContent === 'measured').length
      );
    expect(done).toBeGreaterThan(0);
    expect(done).toBeLessThan(100);
    await expect(page.locator('#xpResume')).toBeVisible();
    await expect(page.locator('#xpResume')).toContainText(
      `(${done} of 100 done)`
    );
    await page.locator('#xpResume').click();
    await expect(page.locator('#xpStatus')).toContainText(
      'Finished: 100 of 100',
      { timeout: 120_000 }
    );
    await expect(page.locator('#xpResume')).toBeHidden();
  });

  test('refuses on a small device what would freeze it, and says why', async ({
    page,
  }) => {
    await openRunner(page, { cores: 2 });
    await expect(page.locator('#xpDevice')).toContainText('low-end');
    await page.locator('#xpCount').fill('20');
    await page.locator('#xpSeeds').fill('20');
    await expect(page.locator('#xpRefusals')).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('#xpRefusals')).toContainText(
      '400 trials is more than this device runs in one experiment (at most 120)'
    );
    await expect(page.locator('#xpRun')).toBeDisabled();
  });

  test('prices on this device, and refuses trials that would all stop at the sample cap', async ({
    page,
  }) => {
    // A desktop, whatever runs the test: the cap, and so the length that
    // fits, is the profile's. A four-core CI runner is a low-end device, where
    // the cap is 4,000 samples and the length 999 units.
    await openRunner(page, { cores: 8 });
    await expect(page.locator('#xpDevice')).toContainText('desktop');
    // Timed in the planning realm, not guessed from a figure per device.
    await expect(page.locator('#xpEstimate')).toContainText(
      'timed on this device'
    );
    // The heliocentric assist advances a quarter of a unit a frame: at 10,000
    // units, every trial would reach the 5,000-sample cap, be cut short and
    // be left out of every average. Its first run is short enough to fit, so
    // the length is raised to the old default to see the refusal.
    await page
      .locator('#xpScenario')
      .selectOption('gravity-assist-heliocentric');
    await expect(page.locator('#xpRefusals')).toBeHidden({ timeout: 30_000 });
    await page.locator('#xpDuration').fill('10000');
    await expect(page.locator('#xpRefusals')).toContainText(
      'after 1249 of its 10000 units of time',
      { timeout: 30_000 }
    );
    await expect(page.locator('#xpRun')).toBeDisabled();
    // The length it names runs.
    await page.locator('#xpDuration').fill('1249');
    await expect(page.locator('#xpRefusals')).toBeHidden({ timeout: 30_000 });
    await expect(page.locator('#xpRun')).toBeEnabled();
  });

  test('a saved result checks as reproducible here, and an edited one does not', async ({
    page,
  }) => {
    await openRunner(page);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#xpDownloadJson').click(),
    ]);
    const saved = JSON.parse(readFileSync(await download.path(), 'utf8'));
    expect(saved).toMatchObject({
      format: 'gravitas.experiment-result',
      formatVersion: 1,
      status: 'complete',
    });
    expect(saved.engine.fingerprint).toMatch(/^[0-9a-f]{8}$/);
    expect(saved.trials).toHaveLength(8);

    await page.locator('#xpCheckInput').fill(JSON.stringify(saved));
    await page.locator('#xpCheckBtn').click();
    await expect(page.locator('#xpCheckOut')).toContainText(
      'Reproducible here'
    );
    saved.manifest.stop.duration = 12345;
    await page.locator('#xpCheckInput').fill(JSON.stringify(saved));
    await page.locator('#xpCheckBtn').click();
    await expect(page.locator('#xpCheckOut')).toContainText(
      'edited since it was run'
    );
  });

  test('opens each laboratory on its question and a first run that is priced', async ({
    page,
  }) => {
    const labs = {
      'binary-planet-lab': /How far from Star A can a planet start/,
      'circumbinary-planet-lab': /How far outside the pair of stars/,
      'gravity-assist-lab': /which side of a planet it passes/,
      'gravity-assist-heliocentric': /when a star pulls on it as well/,
    };
    for (const [lab, question] of Object.entries(labs)) {
      // The address names the laboratory, as a link from a lesson or the
      // Library does.
      await page.goto(`/experiments/?lab=${lab}`, {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#xpScenario')).toHaveValue(lab);
      await expect(page.locator('#xpQuestion')).toHaveText(question);
      await expect(page.locator('#xpLook')).toContainText('first run');
      await expect(page.locator('#xpEstimate')).toContainText(
        /\d+ trials of \d+ bodies/,
        { timeout: 30_000 }
      );
      await expect(page.locator('#xpRefusals')).toBeHidden();
      await expect(page.locator('#xpRun')).toBeEnabled();
      await expect(page.locator('#xpSeeds')).toHaveValue('1');
      // Only the heliocentric laboratory carries a guided sweep.
      if (lab === 'gravity-assist-heliocentric')
        await expect(page.locator('#xpGuide')).toBeVisible();
      else await expect(page.locator('#xpGuide')).toBeHidden();
    }
    // Choosing a laboratory sets its first run; the button sets it again.
    await page.locator('#xpScenario').selectOption('circumbinary-planet-lab');
    await expect(page.locator('#xpFrom')).toHaveValue('2');
    await page.locator('#xpFrom').fill('3');
    await page.locator('#xpFirstRun').click();
    await expect(page.locator('#xpFrom')).toHaveValue('2');
    await expect(page.locator('#xpQuestion')).toContainText('outside the pair');
  });

  test('the heliocentric guided sweep: predict, sweep, check the step, choose', async ({
    page,
  }) => {
    await page.goto('/experiments/?lab=gravity-assist-heliocentric', {
      waitUntil: 'domcontentloaded',
    });
    await expect(page.locator('#xpEstimate')).toContainText(/\d+ trials/, {
      timeout: 30_000,
    });
    await page.locator('#xpGuide > summary').click();
    await page
      .locator('#xpExpect')
      .fill('It grows: a tighter pass should change the speed more.');
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished: 7 of 7', {
      timeout: 60_000,
    });
    const coarse = await rows(page);
    // The check at the finest step is still priced and runs.
    await page.locator('#xpStep').selectOption('120');
    await expect(page.locator('#xpRefusals')).toBeHidden({ timeout: 30_000 });
    await expect(page.locator('#xpRun')).toBeEnabled({ timeout: 30_000 });
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished: 7 of 7', {
      timeout: 60_000,
    });
    const fine = await rows(page);
    expect(fine).toHaveLength(coarse.length);
    // The choice answers from what the two tables show, and a wrong one says
    // where to look again.
    await page.locator('input[name="xpGuideOption"][value="2"]').check();
    await expect(page.locator('#xpGuideFeedback')).toContainText(
      'compare the two tables row by row'
    );
    await page.locator('input[name="xpGuideOption"][value="1"]').check();
    await expect(page.locator('#xpGuideFeedback')).toContainText(
      'does not measure the deflection'
    );
  });

  test('what the reader expected is kept in the downloaded result, and nowhere else', async ({
    page,
  }) => {
    await openRunner(page);
    const said = 'The planet leaves somewhere past 0.3 separations.';
    await page.locator('#xpExpect').fill(`  ${said}  `);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    const [json] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#xpDownloadJson').click(),
    ]);
    const saved = JSON.parse(readFileSync(await json.path(), 'utf8'));
    expect(saved.expectation).toBe(said);
    // Not in the experiment's identity, so the same experiment keeps its hash
    // and an unchanged result still checks as reproducible.
    expect(JSON.stringify(saved.manifest)).not.toContain('0.3 separations.');
    await page.locator('#xpCheckInput').fill(JSON.stringify(saved));
    await page.locator('#xpCheckBtn').click();
    await expect(page.locator('#xpCheckOut')).toContainText(
      'Reproducible here',
      { timeout: 30_000 }
    );
    const [csv] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#xpDownloadCsv').click(),
    ]);
    expect(readFileSync(await csv.path(), 'utf8')).not.toContain(said);
    // A run without one carries no such field.
    await page.locator('#xpExpect').fill('');
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    const [again] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#xpDownloadJson').click(),
    ]);
    expect(
      Object.hasOwn(
        JSON.parse(readFileSync(await again.path(), 'utf8')),
        'expectation'
      )
    ).toBe(false);
  });

  test('speaks Spanish when asked', async ({ page }) => {
    await openRunner(page);
    await page.locator('[data-gs-lang]').selectOption('es');
    await expect(page.locator('h1')).toHaveText('Ejecutar un experimento');
    await expect(page.locator('#xpEstimate')).toContainText('ensayos de', {
      timeout: 30_000,
    });
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Terminado: 8 de 8', {
      timeout: 60_000,
    });
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });

  test('has no accessibility violations, before and after a run', async ({
    page,
  }) => {
    await openRunner(page);
    const before = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(
      before.violations.map(
        v => `${v.id}: ${v.nodes.map(n => n.target).join(' ')}`
      )
    ).toEqual([]);
    await page.locator('#xpRun').click();
    await expect(page.locator('#xpStatus')).toContainText('Finished', {
      timeout: 60_000,
    });
    const after = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(
      after.violations.map(
        v => `${v.id}: ${v.nodes.map(n => n.target).join(' ')}`
      )
    ).toEqual([]);
  });
});
