// =============================================================================
// The galactic investigations, in two languages
// -----------------------------------------------------------------------------
// The Sun's Motion, The Rotating Disk and Cluster Membership by Motion (Roadmap
// II, Prompt 92). Checked here: each instrument paints and lists the kernel's
// numbers (the readout is the text equivalent of the canvas), a control moves
// the number it should, the Spanish lesson shows its own words, and the
// instrument panel passes axe in both languages. The Observatory's sky panel
// has its own test at the end.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';
import {
  lessonPlan,
  openInvestigation,
  readout,
  setControl,
  walkToSid,
} from './centralExperiment.js';

const CASES = [
  {
    id: 'the-suns-motion',
    sid: 'read-the-mean-cross',
    row: /U \(/i,
    rowEs: /U del Sol/i,
  },
  {
    id: 'the-rotating-disk',
    sid: 'measure-a-and-b',
    row: /Oort A/i,
    rowEs: /A de Oort/i,
  },
  {
    id: 'cluster-membership',
    sid: 'measure-the-cluster',
    row: /Stars above/i,
    rowEs: /Estrellas por encima/i,
  },
];

async function open(page, app, id, locale) {
  await openInvestigation(page, app, id);
  if (locale) {
    await page.evaluate(async l => {
      const i18n = await import('/js/i18n/index.js');
      await i18n.setLocale(l, { persist: true });
    }, locale);
    await page.reload();
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect(page.locator('.inv-step-title')).not.toBeEmpty();
    await page.waitForFunction(() => window.splashScreenEnded === true);
  }
}

for (const c of CASES) {
  for (const locale of ['en', 'es']) {
    test(`${c.id}: the instrument paints, lists its numbers and passes axe (${locale})`, async ({
      page,
      app,
    }) => {
      test.slow();
      await open(page, app, c.id, locale === 'es' ? 'es' : null);
      const plan = await lessonPlan(page, c.id);
      await walkToSid(page, plan, c.sid);
      const readout = page.locator('#investigationToolReadout');
      await expect(readout).toContainText(/\d/, { useInnerText: true });
      await expect(readout).toContainText(locale === 'es' ? c.rowEs : c.row, {
        useInnerText: true,
      });
      await expect(readout).not.toContainText(/NaN|undefined/);
      const painted = await page.evaluate(() => {
        const cv = document.getElementById('investigationToolCanvas');
        const d = cv
          .getContext('2d')
          .getImageData(0, 0, cv.width, cv.height).data;
        let n = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
        return n;
      });
      expect(painted).toBeGreaterThan(300);
      const results = await new AxeBuilder({ page })
        .include('#investigationTool')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map(v => `${v.id}: ${v.nodes[0]?.target}`)
      ).toEqual([]);
    });
  }
}

// The student's own decisions in the two measuring steps that leave a choice to them.
test('the-suns-motion: a sample of a few dozen stars is refused in words, and two samples of the student’s own are accepted', async ({
  page,
  app,
}) => {
  test.slow();
  const id = 'the-suns-motion';
  const sid = 'choose-two-samples';
  await openInvestigation(page, app, id);
  const plan = await lessonPlan(page, id);
  await walkToSid(page, plan, sid);
  const take = async fields => {
    for (const f of fields) await page.locator(`[data-take="${f}"]`).click();
  };
  const check = page.locator('#investigationBody .inv-check');
  await expect(page.locator('#investigationToolReadout')).toContainText(
    /Stars used/i,
    { useInnerText: true }
  );
  await setControl(page, 'maxPc', 25);
  await take(['uA', 'eA', 'nA']);
  await setControl(page, 'maxPc', 1000);
  await take(['uB', 'eB', 'nB']);
  await expect(check).not.toHaveClass(/is-ok/);
  await expect(check).toContainText('so few stars');
  await setControl(page, 'maxPc', 60);
  await take(['uA', 'eA', 'nA']);
  await setControl(page, 'maxPc', 1000);
  await take(['uB', 'eB', 'nB']);
  await expect(check).toHaveClass(/is-ok/);
});

test('the-rotating-disk: a stars-only fit by hand is held to the disk’s bound', async ({
  page,
  app,
}) => {
  test.slow();
  const id = 'the-rotating-disk';
  const sid = 'fit-by-hand';
  await openInvestigation(page, app, id);
  const plan = await lessonPlan(page, id);
  await walkToSid(page, plan, sid);
  const take = async () => {
    for (const f of ['hand', 'handDisc'])
      await page.locator(`[data-take="${f}"]`).click();
  };
  const check = page.locator('#investigationBody .inv-check');
  await expect(page.locator('#investigationToolReadout')).toContainText(
    /Reduced/i,
    { useInnerText: true }
  );
  const opening = await readout(page);
  expect(Object.keys(opening).some(k => /Reduced/i.test(k))).toBe(true);
  // A halo left on, then a disk heavier than the stars can supply: each is named.
  await setControl(page, 'mdisk', 10.9);
  await setControl(page, 'rd', 2.7);
  await take();
  await expect(check).not.toHaveClass(/is-ok/);
  await expect(check).toContainText('halo speed above 0');
  await setControl(page, 'vh', 0);
  await setControl(page, 'mdisk', 11);
  await setControl(page, 'rd', 3.1);
  await take();
  await expect(check).toContainText('heavier than the stars');
  // Under the bound with no halo, the fit is held to what the stars can do.
  await setControl(page, 'mdisk', 10.9);
  await setControl(page, 'rd', 2.7);
  await take();
  await expect(check).toHaveClass(/is-ok/);
});

test('the Observatory sky panel draws the Galactic map and the vectors for a Gaia table', async ({
  page,
}) => {
  test.slow();
  await page.goto('/observatory/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  await page.locator('#obsFixture').selectOption('gaia-ngc2420');
  await page.locator('#obsOpen').click();
  await expect(page.locator('#obsWork')).toBeVisible({ timeout: 30_000 });
  const panel = page.locator('#obsSkyPanel');
  await expect(panel).toBeVisible();
  await panel.locator('summary').click();
  const fig = page.locator('#obsSkyBody svg.ow-sky');
  await expect(fig.locator('circle').first()).toBeAttached();
  await expect(page.locator('#obsSkyBody [role="status"]')).toContainText(
    /993/
  );
  await page.locator('#obsSkyBody select').selectOption('vectors');
  await expect(fig.locator('line').first()).toBeAttached();
  const results = await new AxeBuilder({ page })
    .include('#obsSkyPanel')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map(v => `${v.id}: ${v.nodes[0]?.target}`)).toEqual(
    []
  );
});
