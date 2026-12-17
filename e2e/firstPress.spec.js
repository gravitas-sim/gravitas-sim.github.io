// =============================================================================
// The guided tour and the scenario gallery arrive on their first press
// -----------------------------------------------------------------------------
// js/tutorial.js and js/scenarioBrowser.js are not part of the page's start-up
// download: js/main.js fetches each the first time its button is pressed
// (watchForPanel in js/instrumentGate.js, as the rotation curve is). These
// tests hold what a reader can see of that: nothing is fetched or mounted
// before the press; the press opens the panel, with a pointer or the keyboard
// alone, in English and in Spanish; the button is busy and keeps its focus
// while the file arrives; a failed load says so and a retry recovers; and with
// the network gone after the first visit the press still works.
//
// The lesson engine's two dialogs are one file (js/fragments/lesson.html): a
// lesson request fetches it once and no second fragment file.
// =============================================================================

import { test, expect } from './fixtures.js';

test.describe('before the first press', () => {
  test('neither module is fetched and neither panel is in the page', async ({
    page,
    app,
  }) => {
    const scripts = [];
    page.on('request', req => {
      if (req.resourceType() === 'script')
        scripts.push(new URL(req.url()).pathname);
    });
    await app.boot();
    expect(scripts).not.toContain('/js/tutorial.js');
    expect(scripts).not.toContain('/js/scenarioBrowser.js');
    await expect(page.locator('#tutorialPopup')).toHaveCount(0);
    await expect(page.locator('#scenarioListModal')).toHaveCount(0);
    // The buttons are there, named and operable.
    await expect(page.locator('#tutorialBtn')).toBeVisible();
    await expect(page.locator('#loadScenarioBtn')).toBeVisible();
  });
});

for (const locale of ['en', 'es']) {
  test.describe(`the first press, in ${locale === 'en' ? 'English' : 'Spanish'}`, () => {
    test.beforeEach(async ({ page, app }) => {
      await app.boot();
      await page.evaluate(async loc => {
        (await import('/js/i18n/index.js')).setLocale(loc, { persist: false });
      }, locale);
    });

    test('the tour opens from the keyboard and closes again', async ({
      page,
    }) => {
      const button = page.locator('#tutorialBtn');
      await button.focus();
      await page.keyboard.press('Enter');
      const popup = page.locator('#tutorialPopup');
      await expect(popup).toBeVisible();
      await expect(popup).toHaveAttribute('aria-hidden', 'false');
      await expect(button).not.toHaveAttribute('aria-busy', 'true');
      // The words are the reader's language, as a tour wired at start-up had.
      const title = await page.evaluate(async () =>
        (await import('/js/i18n/index.js')).t('tutorial.welcome.title')
      );
      await expect(page.locator('.tutorial-title')).toHaveText(title);
      await page.keyboard.press('ArrowRight');
      await expect(page.locator('.tutorial-title')).not.toHaveText(title);
      await page.keyboard.press('Escape');
      await expect(popup).toBeHidden();
      await expect(button).toBeFocused();
      // A second press is the module's own handler: it opens again.
      await page.keyboard.press('Enter');
      await expect(popup).toBeVisible();
      // And the button toggles it shut.
      await button.click();
      await expect(popup).toBeHidden();
    });

    test('the gallery opens from the keyboard, searches and closes', async ({
      page,
    }) => {
      const button = page.locator('#loadScenarioBtn');
      await button.focus();
      await page.keyboard.press('Enter');
      const modal = page.locator('#scenarioListModal');
      await expect(modal).toBeVisible();
      await expect(button).not.toHaveAttribute('aria-busy', 'true');
      await expect(page.locator('#scenarioSearch')).toBeFocused();
      const subtitle = await page.evaluate(async () =>
        (await import('/js/i18n/index.js')).t('gallery.subtitle', { n: 1 })
      );
      // The subtitle states the catalog size in the reader's language.
      await expect(page.locator('#scenarioBrowserSubtitle')).toHaveText(
        new RegExp(subtitle.replace(/1/, '\\d+'))
      );
      await page.keyboard.type('kepler');
      await expect(
        page.locator('#scenarioListItems [data-scenario]').first()
      ).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#scenarioSearch')).toHaveValue('');
      await page.keyboard.press('Escape');
      await expect(modal).toBeHidden();
      await expect(button).toBeFocused();
    });

    test('choosing a scenario in the gallery builds it', async ({ page }) => {
      await page.locator('#loadScenarioBtn').click();
      await expect(page.locator('#scenarioListModal')).toBeVisible();
      await page.locator('#scenarioListItems [data-scenario]').first().click();
      await expect(page.locator('#scenarioListModal')).toBeHidden();
    });
  });
}

test.describe('a load that fails', () => {
  test('says so, keeps the button, and a retry opens the gallery', async ({
    page,
    app,
    errors,
  }) => {
    await app.boot();
    let refuse = true;
    await page.route('**/js/scenarioBrowser.js', route =>
      refuse ? route.abort('failed') : route.continue()
    );
    const button = page.locator('#loadScenarioBtn');
    await button.click();
    const toast = page.locator('#gravitasToast');
    await expect(toast).toHaveClass(/is-visible/);
    await expect(toast.locator('button')).toBeVisible();
    await expect(button).not.toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('#scenarioListModal')).toHaveCount(0);
    refuse = false;
    // Within the page's life a failed module may be kept by the browser; the
    // reader is then offered a reload, which recovers. Either way it opens.
    await toast.locator('button').click();
    const opened = page.locator('#scenarioListModal:not([hidden])');
    const second = await opened
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(
        () => true,
        () => false
      );
    if (!second) {
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => window.splashScreenEnded === true);
      await page.locator('#loadScenarioBtn').click();
      await expect(opened).toBeVisible();
    }
    // The aborted request is the point of this test, not a fault in it.
    errors.consoleErrors.splice(
      0,
      errors.consoleErrors.length,
      ...errors.consoleErrors.filter(
        e => !/Failed to load resource|dynamically imported module/.test(e)
      )
    );
  });
});

test.describe('the lesson engine’s dialogs are one request', () => {
  test('a lesson fetches lesson.html once and no lesson-finish.html', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      try {
        localStorage.setItem('gravitas_welcome_seen_v1', '1');
      } catch {
        /* the lesson still opens */
      }
    });
    const fragments = [];
    page.on('request', req => {
      const p = new URL(req.url()).pathname;
      if (p.startsWith('/js/fragments/')) fragments.push(p);
    });
    await page.goto('/#investigation=keplers-laws', {
      waitUntil: 'domcontentloaded',
    });
    await expect(page.locator('#investigationPanel')).toBeVisible({
      timeout: 60_000,
    });
    expect(fragments.filter(p => p.endsWith('/lesson.html'))).toHaveLength(1);
    expect(fragments.some(p => p.includes('lesson-finish'))).toBe(false);
    // Both hosts' markup is in the page, each once.
    await expect(page.locator('#investigationFinish')).toHaveCount(1);
    await expect(page.locator('#investigationRestart')).toHaveCount(1);
    await expect(page.locator('#investigationPlot')).toHaveCount(1);
  });
});

test.describe('after the first visit, with no network', () => {
  test.use({ serviceWorkers: 'allow' });

  test('the tour and the gallery still open', async ({
    page,
    context,
    app,
    errors,
  }, testInfo) => {
    testInfo.setTimeout(180_000);
    // Two scenario thumbnails the install leaves out on purpose (NEVER_PRECACHED,
    // D-R10-89) answer 504 offline and the gallery shows a titled fallback on
    // each card. Exactly these two paths are expected; any other failure,
    // including a 504 for another URL, still fails.
    const EXPECTED = [
      ['images/scenarios/ring-gap.webp', 'Ring Gap: a moon and a ring'],
      [
        'images/scenarios/roche-pass.webp',
        'Roche Pass: a clump inside the limit',
      ],
    ];
    const missed = new Set();
    page.on('response', res => {
      const path = new URL(res.url()).pathname.slice(1);
      if (res.status() === 504 && path.startsWith('images/scenarios/'))
        missed.add(path);
    });
    // Each expected failure is matched to its own URL: the console message's
    // location names the resource, and the fixture's entry for it (pushed just
    // before this handler runs) is the one removed.
    page.on('console', msg => {
      if (msg.type() !== 'error') return;
      const path = new URL(msg.location().url || 'http://x/').pathname.slice(1);
      if (!EXPECTED.some(([p]) => p === path)) return;
      const last = errors.consoleErrors.length - 1;
      if (
        last >= 0 &&
        errors.consoleErrors[last] === msg.text() &&
        /^Failed to load resource: .*status of 504\b/.test(msg.text())
      )
        errors.consoleErrors.splice(last, 1);
    });
    await app.boot();
    // The whole precache is in, so the two files the press fetches are too.
    await expect
      .poll(
        () =>
          page.evaluate(async () => {
            const status = await (
              await import('/js/offline.js')
            ).cacheStatus(2000);
            return (
              Boolean(status) && status.cachedCount >= status.precacheCount
            );
          }),
        { timeout: 90_000, intervals: [500] }
      )
      .toBe(true);
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.splashScreenEnded === true, null, {
      timeout: 60_000,
    });
    await page.waitForFunction(
      () =>
        document
          .querySelector('.ui-container')
          ?.classList.contains('showUI') === true
    );
    await page.locator('#tutorialBtn').click();
    await expect(page.locator('#tutorialPopup')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.locator('#loadScenarioBtn').click();
    await expect(page.locator('#scenarioListModal')).toBeVisible();
    // The cards are lazy: bring both into view, then each shows its titled
    // fallback and exactly those two paths were refused.
    for (const [path, title] of EXPECTED) {
      const slug = path.split('/').pop().replace('.webp', '');
      const card = page.locator(`#scenarioListItems [data-scenario="${slug}"]`);
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator('.sc-card-shot.is-missing')).toHaveCount(1);
      await expect(card.locator('.sc-card-fallback-name')).toHaveText(title);
    }
    expect([...missed].sort()).toEqual(EXPECTED.map(([p]) => p).sort());
  });
});
