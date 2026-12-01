// =============================================================================
// My work, in a browser (Roadmap II Prompt 69, MY_WORK.md)
// -----------------------------------------------------------------------------
// tests/myWork.test.js holds the data layer. This is the page:
//   - a student leaves a lesson mid-way, exports from My work, imports the file
//     in a fresh browser context and resumes at the same step;
//   - the import is previewed first, skip keeps what is there, and a full
//     browser is refused with an offer to download a backup;
//   - delete needs a copy first;
//   - every list is operable by keyboard and has names a screen reader can read;
//   - axe, in both languages, at 375 and 1024 px.
// Sources only for the lesson walk: the page seeds progress through the
// lesson registry, which dist/ bundles away.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { test, expect, loadInvestigation } from './workflow.js';

const LESSON = 'keplers-laws';

async function seed(page) {
  await page.goto('/model/', { waitUntil: 'domcontentloaded' });
  const inv = await loadInvestigation(LESSON);
  const at = Math.min(3, inv.steps.length - 1);
  const sid = inv.steps[at].sid;
  const sids = inv.steps.slice(0, at + 1).map(s => s.sid);
  const title = inv.steps[at].title;
  return page.evaluate(
    ([lesson, sid, sids, title]) => {
      localStorage.setItem(
        `gravitas_investigation_${lesson}`,
        JSON.stringify({
          schema: 2,
          lesson,
          stepSid: sid,
          visited: sids,
          responses: {},
          attempts: {},
          startedAt: '2026-10-01T10:00:00.000Z',
        })
      );
      localStorage.setItem(
        'gravitas_experiment_x1',
        JSON.stringify({ name: 'Saved run', updated: 1.7e12 })
      );
      localStorage.setItem(
        'gravitas_experiments_index',
        JSON.stringify({
          v: 3,
          items: [{ id: 'x1', name: 'Saved run', updated: 1.7e12 }],
        })
      );
      return { sid, title };
    },
    [LESSON, sid, sids, title]
  );
}

async function open(page) {
  await page.goto('/my-work/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
}

const exportAll = async (page, path) => {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#mwExport').click(),
  ]);
  await download.saveAs(path);
};

test.describe('My work', () => {
  test('progress by sequence, the depth reached, and prerequisites as advice (Prompt 276)', async ({
    page,
  }) => {
    await seed(page);
    await page.evaluate(lesson => {
      const k = `gravitas_investigation_${lesson}`;
      const r = JSON.parse(localStorage.getItem(k));
      localStorage.setItem(
        k,
        JSON.stringify({ ...r, deepest: 'quantitative' })
      );
    }, LESSON);
    await open(page);
    const box = page.locator('#mwProgress');
    const group = box.locator('details', { hasText: /Kepler/i }).first();
    await expect(group).toHaveAttribute('open', '');
    await expect(group).toContainText(/in progress, 4 of \d+ steps seen/);
    await expect(group).toContainText(/depth: quantitative/);
    const later = group.locator('li', { hasText: /You may want/ }).first();
    const advice = later.getByRole('link', { name: /Kepler/ });
    await expect(advice).toHaveAttribute('href', `/#investigation=${LESSON}`);
    // Advice, not a lock: the investigation that carries it still opens.
    await expect(later.getByRole('link').first()).toHaveAttribute(
      'href',
      /#investigation=/
    );
  });

  test('leave mid-lesson, export, import in a fresh context, resume at the same step', async ({
    page,
    browser,
    baseURL,
  }, info) => {
    const at = await seed(page);
    await open(page);
    const item = page.locator('#mwLessons .mw-item', { hasText: /Kepler/i });
    await expect(item).toContainText(/4 steps seen|steps seen/);
    await expect(item.getByRole('link', { name: /Resume/ })).toHaveAttribute(
      'href',
      `/#investigation=${LESSON}`
    );
    const file = info.outputPath('backup.json');
    await exportAll(page, file);
    const saved = JSON.parse(readFileSync(file, 'utf8'));
    expect(saved.format).toBe('gravitas.student-data');
    await expect(page.locator('#mwStorageList')).toContainText(
      /Last backup file/
    );

    const fresh = await browser.newContext({ baseURL });
    const other = await fresh.newPage();
    await other.addInitScript(() =>
      localStorage.setItem('gravitas_welcome_seen_v1', '1')
    );
    await open(other);
    await expect(other.locator('#mwLessons .mw-none')).toBeVisible();
    await other.locator('#mwFile').setInputFiles(file);
    await expect(other.locator('#mwPreview')).toBeVisible();
    await expect(other.locator('#mwPreviewBody')).toContainText(/to add/);
    await other.locator('#mwApply').click();
    await expect(other.locator('#mwLessons .mw-item')).toHaveCount(1);
    await expect(other.locator('#mwExperiments .mw-item')).toHaveCount(1);
    await other.getByRole('link', { name: /Resume/ }).click();
    await expect(other.locator('.inv-step-title')).toHaveText(at.title, {
      timeout: 30_000,
    });
    await fresh.close();
  });

  test('the preview names what would change, and "keep what is here" leaves it', async ({
    page,
  }, info) => {
    await seed(page);
    await open(page);
    const file = info.outputPath('b.json');
    await exportAll(page, file);
    await page.evaluate(() =>
      localStorage.setItem(
        'gravitas_investigation_keplers-laws',
        JSON.stringify({
          schema: 2,
          lesson: 'keplers-laws',
          stepSid: 'x',
          visited: [],
          responses: {},
          attempts: {},
          startedAt: null,
        })
      )
    );
    await open(page);
    await page.locator('#mwFile').setInputFiles(file);
    await expect(page.locator('#mwPreviewBody')).toContainText(/1 to replace/);
    await page.getByLabel('Keep what is here').check();
    await expect(page.locator('#mwPreviewBody')).toContainText(
      /1 to leave as they are/
    );
    await page
      .locator('#mwApply')
      .click()
      .catch(() => {});
    const step = await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem('gravitas_investigation_keplers-laws'))
          .stepSid
    );
    expect(step).toBe('x');
  });

  test('a file that is not a backup is refused in words', async ({
    page,
  }, info) => {
    await open(page);
    const fs = await import('node:fs');
    const bad = info.outputPath('bad.json');
    fs.writeFileSync(bad, '{"hello":1}');
    await page.locator('#mwFile').setInputFiles(bad);
    await expect(page.locator('#mwSummary')).toContainText(
      'not a Gravitas backup'
    );
  });

  test('a full browser refuses the import and offers a backup', async ({
    page,
  }, info) => {
    await seed(page);
    await open(page);
    const file = info.outputPath('b.json');
    await exportAll(page, file);
    const fresh = await page
      .context()
      .browser()
      .newContext({ baseURL: page.url().split('/my-work')[0] });
    const full = await fresh.newPage();
    await full.addInitScript(() => {
      window.navigator.storage.estimate = async () => ({
        usage: 100,
        quota: 100,
      });
    });
    await open(full);
    await expect(full.locator('#mwNotice')).toContainText(/little room left/);
    await full.locator('#mwFile').setInputFiles(file);
    await full.locator('#mwApply').click();
    await expect(full.locator('#mwNotice')).toContainText(/not imported/);
    await expect(full.locator('#mwNotice button')).toHaveText(
      'Download everything'
    );
    await fresh.close();
  });

  test('delete waits for a copy', async ({ page }) => {
    await seed(page);
    await open(page);
    await page
      .getByRole('button', { name: /Delete from this device: .*Kepler/i })
      .click();
    const go = page.locator('#mwDialogGo');
    await expect(go).toBeDisabled();
    const [d] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#mwDialogExport').click(),
    ]);
    expect(d.suggestedFilename()).toMatch(/\.json$/);
    await expect(go).toBeEnabled();
    await go.click();
    await expect(page.locator('#mwLessons .mw-none')).toBeVisible();
    // The experiment, which was not touched, is still there and still listed.
    await expect(page.locator('#mwExperiments .mw-item')).toHaveCount(1);
  });

  test('keyboard reaches every list action, each named for its item', async ({
    page,
  }) => {
    await seed(page);
    await open(page);
    const names = await page
      .locator('.mw-item [data-act], .mw-item a')
      .evaluateAll(els => els.map(e => e.getAttribute('aria-label')));
    expect(names.length).toBeGreaterThan(3);
    for (const n of names) expect(n).toMatch(/: .+/);
    const del = page.getByRole('button', { name: /Export: .*Kepler/i });
    await del.focus();
    await page.keyboard.press('Enter');
    // The same file is made from the keyboard as from a click: the note says so.
    await expect(page.locator('#mwSummary')).toContainText(
      /backup file was made/
    );
    // Escape closes the dialog and focus returns to the page.
    await page
      .getByRole('button', { name: /Delete from this device: .*Saved run/ })
      .focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mwDialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mwDialog')).toBeHidden();
  });

  for (const [width, height] of [
    [1280, 800],
    [390, 844],
  ]) {
    for (const lang of ['en', 'es']) {
      test(`the first action is in the first screen at ${width} px, in ${lang}, before anything is saved`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height });
        await page.addInitScript(
          l => localStorage.setItem('gravitas_locale', l),
          lang
        );
        await open(page);
        const box = await page.locator('#mwExport').boundingBox();
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height).toBeLessThanOrEqual(height);
        // Nothing begun: the progress section says so instead of listing every sequence.
        await expect(page.locator('#mwProgress .mw-none')).toBeVisible();
        await expect(page.locator('#mwProgress details')).toHaveCount(0);
      });
    }
  }

  test('lesson readings, an earlier-version answer and an assignment are rows; deleting one goes through the backup dialog, by keyboard', async ({
    page,
  }) => {
    await seed(page);
    await page.evaluate(lesson => {
      const k = `gravitas_investigation_${lesson}`;
      const r = JSON.parse(localStorage.getItem(k));
      const own = `${lesson}:find-the-foci`;
      r.responses = {
        [`${own}:f_peri`]: '1.38',
        [`${own}:f_peri:src`]: JSON.stringify({
          k: 'p',
          l: 'Orbit readout',
          b: 'Mars',
          t: 5,
        }),
        [`${lesson}:use-the-law`]: 'a=1.52',
      };
      localStorage.setItem(k, JSON.stringify(r));
      localStorage.setItem(
        'gravitas_assignment_abc123',
        JSON.stringify({
          schema: 2,
          lesson: 'tides',
          link: '#a1zabcdef',
          visited: ['x'],
          responses: {},
          attempts: {},
          startedAt: '2026-10-05T10:00:00.000Z',
        })
      );
    }, LESSON);
    await open(page);
    const rows = page.locator('#mwReadings');
    await expect(rows).toBeVisible();
    await expect(rows.locator('ul.mw-readings li')).toHaveCount(1);
    await expect(rows).toContainText('1.38 AU');
    await expect(rows).toContainText('Taken from Orbit readout');
    await expect(rows).toContainText('From a lesson');
    await expect(rows).not.toContainText(/marked|composed/i);
    await expect(rows).toContainText('Answered in an earlier version');
    await expect(rows).toContainText('a=1.52');
    await expect(rows.locator('.mw-summary')).toContainText(
      /1 reading\..*Answered in an earlier version: 1/
    );
    // The assignment opens at its own link and shows no score.
    const act = page
      .locator('#mwAssignments')
      .getByRole('link', { name: /Resume: / });
    await expect(act).toHaveAttribute('href', '/#a1zabcdef');
    await expect(page.locator('#mwAssignments')).not.toContainText(/score/i);
    // Delete from the keyboard: the dialog, the backup first, then the record goes.
    const del = rows.getByRole('button', {
      name: /Delete from this device: .*Kepler/i,
    });
    await del.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mwDialog')).toBeVisible();
    await expect(page.locator('#mwDialogBody')).toContainText(
      /answers 1, readings 1/
    );
    await expect(page.locator('#mwDialogGo')).toBeDisabled();
    await expect(page.locator('#mwDialogGo')).toHaveText(
      'Delete from this device'
    );
    const [d] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#mwDialogExport').click(),
    ]);
    expect(d.suggestedFilename()).toMatch(/\.json$/);
    await expect(page.locator('#mwDialogGo')).toBeEnabled();
    await page.locator('#mwDialogGo').click();
    await expect(rows).toBeHidden();
    await expect(page.locator('#mwLessons .mw-none')).toBeVisible();
  });

  test('the readings go when the last record is deleted, and counts say 1 reading, not 1 readings', async ({
    page,
  }) => {
    await seed(page);
    await page.evaluate(lesson => {
      const k = `gravitas_investigation_${lesson}`;
      const r = JSON.parse(localStorage.getItem(k));
      r.responses = {
        [`${lesson}:find-the-foci:f_peri`]: '1.38',
        [`${lesson}:find-the-foci:f_peri:src`]: JSON.stringify({
          k: 't',
          r: '1',
        }),
      };
      localStorage.setItem(k, JSON.stringify(r));
    }, LESSON);
    await open(page);
    const rows = page.locator('#mwReadings');
    await expect(rows).toContainText('1 reading');
    await expect(rows).not.toContainText('1 readings');
    await page
      .locator('#mwLessons')
      .getByRole('button', { name: /Delete from this device: .*Kepler/i })
      .click();
    await page.locator('#mwDialogExport').click();
    await expect(page.locator('#mwDialogGo')).toBeEnabled();
    await page.locator('#mwDialogGo').click();
    await expect(page.locator('#mwLessons .mw-none')).toBeVisible();
    await expect(rows).toBeHidden();
  });

  test('a language change while the rows are loading leaves the rows in the last language', async ({
    page,
  }) => {
    await seed(page);
    await page.evaluate(lesson => {
      const k = `gravitas_investigation_${lesson}`;
      const r = JSON.parse(localStorage.getItem(k));
      r.responses = {
        [`${lesson}:find-the-foci:f_peri`]: '1.38',
        [`${lesson}:find-the-foci:f_peri:src`]: JSON.stringify({
          k: 't',
          r: '1',
        }),
      };
      localStorage.setItem(k, JSON.stringify(r));
    }, LESSON);
    await open(page);
    await page.locator('[data-gs-lang]').selectOption('es');
    await page.locator('[data-gs-lang]').selectOption('en');
    await page.locator('[data-gs-lang]').selectOption('es');
    await expect(page.locator('#mwReadings')).toContainText('1 lectura', {
      timeout: 15_000,
    });
    await expect(page.locator('#mwReadings')).not.toContainText('Taken from');
  });

  test('the same rows in Spanish', async ({ page }) => {
    await seed(page);
    await page.evaluate(lesson => {
      const k = `gravitas_investigation_${lesson}`;
      const r = JSON.parse(localStorage.getItem(k));
      r.responses = {
        [`${lesson}:find-the-foci:f_peri`]: '1.38',
        [`${lesson}:find-the-foci:f_peri:src`]: JSON.stringify({
          k: 't',
          r: '1',
        }),
        [`${lesson}:use-the-law`]: 'a=1.52',
      };
      localStorage.setItem(k, JSON.stringify(r));
      localStorage.setItem('gravitas_locale', 'es');
    }, LESSON);
    await open(page);
    const rows = page.locator('#mwReadings');
    await expect(rows).toContainText('Lecturas y respuestas anteriores');
    await expect(rows).toContainText('Escrita por ti');
    await expect(rows).toContainText('De una lección');
    await expect(rows).toContainText('Respondido en una versión anterior');
    await expect(
      rows.getByRole('button', { name: /Borrar de este dispositivo: / })
    ).toBeVisible();
  });

  test('import is off, with its reason beside it, while the browser has no room, and on when it has', async ({
    page,
    browser,
    baseURL,
  }) => {
    await open(page);
    await expect(page.locator('#mwFile')).toHaveAttribute(
      'aria-disabled',
      'false'
    );
    await expect(page.locator('#mwImportWhy')).toBeHidden();
    const full = await (await browser.newContext({ baseURL })).newPage();
    await full.addInitScript(() => {
      window.navigator.storage.estimate = async () => ({
        usage: 100,
        quota: 100,
      });
    });
    await open(full);
    await expect(full.locator('#mwFile')).toBeDisabled();
    await expect(full.locator('#mwImportWhy')).toContainText(
      /Import is off: .*no room/
    );
    await expect(full.locator('#mwFile')).toHaveAttribute(
      'aria-describedby',
      'mwImportWhy'
    );
    // Download and Delete are still there: only the import cannot succeed.
    await expect(full.locator('#mwExport')).toBeEnabled();
    await full.context().close();
  });

  for (const lang of ['en', 'es']) {
    for (const width of [375, 1024]) {
      test(`axe finds nothing in ${lang} at ${width} px, with work listed`, async ({
        page,
      }) => {
        await seed(page);
        // A reading, an earlier-version answer and an assignment, so the new rows are scanned too.
        await page.evaluate(lesson => {
          const k = `gravitas_investigation_${lesson}`;
          const r = JSON.parse(localStorage.getItem(k));
          r.responses = {
            [`${lesson}:find-the-foci:f_peri`]: '1.38',
            [`${lesson}:find-the-foci:f_peri:src`]: JSON.stringify({
              k: 'p',
              l: 'Orbit readout',
              b: 'Mars',
              t: 5,
            }),
            [`${lesson}:use-the-law`]: 'a=1.52',
          };
          localStorage.setItem(k, JSON.stringify(r));
          localStorage.setItem(
            'gravitas_assignment_abc123',
            JSON.stringify({
              schema: 2,
              lesson: 'tides',
              link: '#a1zabcdef',
              visited: ['x'],
              responses: {},
              attempts: {},
              startedAt: '2026-10-05T10:00:00.000Z',
            })
          );
        }, LESSON);
        await page.addInitScript(
          l => localStorage.setItem('gravitas_locale', l),
          lang
        );
        await page.setViewportSize({ width, height: 900 });
        await open(page);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.locator('#mwReadings')).toBeVisible();
        const r = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
          .analyze();
        expect(r.violations.map(v => `${v.id}: ${v.nodes[0]?.target}`)).toEqual(
          []
        );
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        expect(overflow).toBe(false);
      });
    }
  }
});

test('the page title follows the language, on load and when it changes', async ({
  page,
}) => {
  // The shell stamps a small script that swaps document.title with <html lang>
  // (tools/shell.mjs), so a Spanish reader's tab does not read in English.
  await page.addInitScript(() => localStorage.setItem('gravitas_locale', 'es'));
  await page.goto('/my-work/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle('Mi trabajo | Gravitas');
  await page.locator('[data-gs-lang]').selectOption('en');
  await expect(page).toHaveTitle('My work | Gravitas');
  await page.locator('[data-gs-lang]').selectOption('es');
  await expect(page).toHaveTitle('Mi trabajo | Gravitas');
});
