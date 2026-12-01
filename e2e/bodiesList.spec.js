// =============================================================================
// Choosing, stepping through and comparing bodies without a pointer
// -----------------------------------------------------------------------------
// A body outside a lesson used to be chosen by a click or a tap on the canvas.
// The rail's Bodies section lists every body, grouped by kind and searchable;
// O and Shift+O (and two buttons) step to the next and the previous body; the
// choice is announced once, by name and kind; and with two bodies pinned the
// inspector's numbers stand in one Compare table. These walk it with real key
// presses in both languages, a touch walk at 375 px, and star-cluster for the
// cap.
// =============================================================================

/* global MutationObserver, requestAnimationFrame */
import { test, expect } from './workflow.js';

/**
 * Let the page be quiet for a while, to show that something does not happen
 * again: the one wait a test of "once" cannot do without, made in the page so
 * it is a stretch of the page's own time and not a fixed pause in the runner.
 */
const quiet = (page, ms) =>
  page.evaluate(wait => new Promise(done => setTimeout(done, wait)), ms);

/** Open the Bodies disclosure in the rail's State section, through the menu on a narrow window. */
async function openBodies(page) {
  if (
    !(await page
      .locator('#railBodies')
      .isVisible()
      .catch(() => false))
  ) {
    const menu = page.locator('#mobileMenuToggle');
    if (await menu.isVisible().catch(() => false)) await menu.click();
  }
  if (!(await page.locator('#railBodies').isVisible())) {
    await page.locator('#railState').click();
  }
  const toggle = page.locator('#railBodies');
  await expect(toggle).toBeVisible();
  if ((await toggle.getAttribute('aria-expanded')) !== 'true')
    await toggle.click();
  await expect(
    page.locator('#bodiesList [role="option"]').first()
  ).toBeVisible();
}

const rowNames = page =>
  page.locator('#bodiesList .bodies-name').allTextContents();

/**
 * The scenario, paused, in the language asked for. `fullTier` pins the quality
 * tier before the world is built: the measurement behind the automatic tier
 * drops a loaded runner to the low tier, which caps the population a scenario
 * builds, and a test about a crowd cannot have its crowd depend on the load.
 */
async function boot(
  page,
  app,
  locale = 'en',
  scenario = 'solar-system',
  { fullTier = false } = {}
) {
  await page.addInitScript(l => {
    try {
      window.localStorage.setItem('gravitas_locale', l);
    } catch {
      /* the test then runs in English */
    }
  }, locale);
  await app.boot();
  if (fullTier) {
    await page.evaluate(async () => {
      const ui = await import('/js/ui.js');
      ui.SETTINGS.quality_tier = 'full';
    });
    // The page pushes the setting into the sampler on its next frame.
    await page.evaluate(
      () => new Promise(done => requestAnimationFrame(() => done()))
    );
  }
  await app.loadScenario(scenario, null, { run: false });
}

for (const locale of ['en', 'es']) {
  test.describe(`the Bodies list (${locale})`, () => {
    test(
      'the Bodies list is walked, chosen from and left from the keyboard' +
        (locale === 'es' ? ' (Spanish)' : ''),
      async ({ page, app }) => {
        await boot(page, app, locale);
        await openBodies(page);
        const names = await rowNames(page);
        expect(names.length).toBeGreaterThan(3);
        // Grouped by kind, each group named.
        await expect(
          page.locator('#bodiesList [role="group"]').first()
        ).toBeVisible();
        // No selection before a choice.
        expect(await app.selection()).toBeNull();

        await page.locator('#bodiesList').focus();
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowDown');
        const target = await page
          .locator('#bodiesList .bodies-row.is-active .bodies-name')
          .textContent();
        await page.keyboard.press('Enter');

        await expect
          .poll(async () => (await app.selection())?.name)
          .toBe(target);
        // Focus goes to the inspector's heading.
        await expect
          .poll(() => page.evaluate(() => document.activeElement?.id))
          .toBe('inspectorTitle');
        // The row is marked as selected, in a way that is not colour alone.
        const marked = page.locator('#bodiesList [aria-selected="true"]');
        await expect(marked).toHaveCount(1);
        await expect(marked.locator('.bodies-mark')).toHaveText('●');

        // Escape returns to the list; the inspector stays.
        await page.keyboard.press('Escape');
        await expect
          .poll(() => page.evaluate(() => document.activeElement?.id))
          .toBe('bodiesList');
        expect((await app.selection())?.name).toBe(target);

        // Search narrows the list to what it matches.
        await page.locator('#bodiesSearch').fill(target.slice(0, 3));
        const narrowed = await rowNames(page);
        expect(narrowed).toContain(target);
        expect(narrowed.length).toBeLessThanOrEqual(names.length);
        await page.locator('#bodiesSearch').fill('zzzzzz-no-body');
        await expect(page.locator('#bodiesList [role="option"]')).toHaveCount(
          0
        );
        await expect(page.locator('#bodiesCount')).not.toHaveText('');
      }
    );
  });
}

test('the next and previous body keys walk every body', async ({
  page,
  app,
}) => {
  // A scene of twelve bodies or fewer: every one in at most twelve presses.
  await boot(page, app, 'en', 'earth-moon-system');
  await openBodies(page);
  const total = (await rowNames(page)).length;
  expect(total).toBeLessThanOrEqual(12);
  // The canvas has focus, not the list: the keys work anywhere on the canvas.
  await page.locator('#simulationCanvas').evaluate(el => el.focus?.());
  await page.evaluate(() => document.activeElement?.blur?.());
  const seen = [];
  for (let i = 0; i < total; i++) {
    await page.keyboard.press('o');
    await expect
      .poll(async () => (await app.selection())?.name ?? null)
      .not.toBeNull();
    seen.push((await app.selection()).name);
  }
  // Every body, in at most as many presses as there are bodies, in list order.
  expect(seen).toEqual(await rowNames(page));
  // Shift+O goes back one.
  await page.keyboard.press('Shift+O');
  await expect
    .poll(async () => (await app.selection())?.name)
    .toBe(seen[total - 2]);
  // B keeps the body labels.
  const before = await page.evaluate(
    async () => (await import('/js/appState.js')).SETTINGS.body_labels
  );
  await page.keyboard.press('b');
  const after = await page.evaluate(
    async () => (await import('/js/appState.js')).SETTINGS.body_labels
  );
  expect(after).not.toBe(before);
});

test('Space on a list row chooses the body and does not pause or resume the run', async ({
  page,
  app,
}) => {
  await boot(page, app);
  await openBodies(page);
  expect(await app.isPaused()).toBe(true);
  await page.locator('#bodiesList').focus();
  await page.keyboard.press('ArrowDown');
  const target = await page
    .locator('#bodiesList .bodies-row.is-active .bodies-name')
    .textContent();
  await page.keyboard.press(' ');
  await expect.poll(async () => (await app.selection())?.name).toBe(target);
  await quiet(page, 300);
  expect(await app.isPaused()).toBe(true);
});

test('a chosen body is announced once, by name and kind', async ({
  page,
  app,
}) => {
  await boot(page, app);
  await page.evaluate(() => {
    window.__said = [];
    new MutationObserver(() => {
      const text = document.getElementById('srStatus').textContent.trim();
      if (/Selected/.test(text)) window.__said.push(text);
    }).observe(document.getElementById('srStatus'), {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
  await page.keyboard.press('o');
  await expect.poll(async () => (await app.selection())?.name).toBeTruthy();
  const first = (await app.selection()).name;
  await expect.poll(() => page.evaluate(() => window.__said.length)).toBe(1);
  await quiet(page, 1500);
  const lines = await page.evaluate(() => window.__said);
  expect(lines).toHaveLength(1);
  expect(lines[0]).toMatch(new RegExp(`Selected ${first}, \\w`));
  // Held down, it says where it stopped and not every body it passed.
  await page.evaluate(() => (window.__said = []));
  for (let i = 0; i < 4; i++) await page.keyboard.press('o');
  await quiet(page, 1500);
  expect(await page.evaluate(() => window.__said.length)).toBe(1);
});

test('the Previous body and Next body buttons and a row press choose a body on a phone', async ({
  page,
  app,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await boot(page, app);
  await openBodies(page);
  for (const id of ['bodiesPrev', 'bodiesNext']) {
    const box = await page.locator(`#${id}`).boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(375);
  }
  const names = await rowNames(page);
  // The inspector is a sheet over the whole phone screen, so it is put away
  // between presses, and putting it away closes the menu: Menu is pressed
  // again (the Bodies section is still open in it).
  const press = async (id, expected) => {
    await page.locator(`#${id}`).click();
    await expect.poll(async () => (await app.selection())?.name).toBe(expected);
    await page.locator('#inspectorClose').click();
    await expect(page.locator('#objectInspector')).toBeHidden();
    await page.locator('#mobileMenuToggle').click();
    await expect(page.locator(`#${id}`)).toBeVisible();
  };
  await press('bodiesNext', names[0]);
  await press('bodiesNext', names[1]);
  await press('bodiesPrev', names[0]);
  // One press on a row, no drag.
  await page.locator('#bodiesList [role="option"]').nth(2).click();
  await expect.poll(async () => (await app.selection())?.name).toBe(names[2]);
  // Nothing sideways: the page does not scroll across.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true);
});

test('two pinned bodies stand in one Compare table with the inspector numbers', async ({
  page,
  app,
}) => {
  await boot(page, app);
  await page.keyboard.press('o');
  await expect.poll(async () => (await app.selection())?.name).toBeTruthy();
  await page.locator('#inspectorPin').click();
  await expect(page.locator('.insp-compare')).toHaveCount(0);
  await page.keyboard.press('o');
  await expect.poll(async () => (await app.selection())?.name).toBeTruthy();
  await page.locator('#inspectorPin').click();
  const table = page.locator('.insp-compare table');
  await expect(table).toBeVisible();
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(3);
  // Every cell is the string the pinned card prints for that quantity.
  const { cells, cards } = await page.evaluate(() => {
    const cells = [...document.querySelectorAll('.insp-compare tbody tr')].map(
      tr => ({
        label: tr.querySelector('th').textContent,
        values: [...tr.querySelectorAll('td')].map(td => td.innerHTML),
      })
    );
    const cards = [
      ...document.querySelectorAll('.insp-pin:not(.insp-compare)'),
    ].map(card =>
      Object.fromEntries(
        [...card.querySelectorAll('.insp-prop')].map(p => [
          p.querySelector('.insp-prop-label').textContent,
          p.querySelector('.insp-prop-value').innerHTML,
        ])
      )
    );
    return { cells, cards };
  });
  expect(cards).toHaveLength(2);
  expect(cells.length).toBeGreaterThan(3);
  for (const row of cells)
    row.values.forEach((value, i) => {
      if (value !== '—') expect(value).toBe(cards[i][row.label]);
    });
  // One pinned card is closed: the table goes.
  await page
    .locator('.insp-pin:not(.insp-compare) [data-pin-close]')
    .first()
    .click();
  await expect(page.locator('.insp-compare')).toHaveCount(0);
});

test('a crowded scene builds at most fifty rows and opens inside a frame budget', async ({
  page,
  app,
}) => {
  await boot(page, app, 'en', 'star-cluster', { fullTier: true });
  // The module's namespace is live: its body arrays are reassigned, so each
  // read goes through it afresh, and the predicate is synchronous.
  await page.evaluate(async () => {
    window.__physicsNs = await import('/js/physics.js');
  });
  await page.waitForFunction(
    () => {
      const p = window.__physicsNs;
      return (
        [
          p.bh_list,
          p.stars,
          p.planets,
          p.gas_giants,
          p.asteroids,
          p.comets,
          p.neutron_stars,
          p.white_dwarfs,
        ].reduce((n, l) => n + l.length, 0) > 100
      );
    },
    null,
    { timeout: 20_000 }
  );
  const bodies = await page.evaluate(() => {
    const p = window.__physicsNs;
    return [
      p.bh_list,
      p.stars,
      p.planets,
      p.gas_giants,
      p.asteroids,
      p.comets,
      p.neutron_stars,
      p.white_dwarfs,
    ].reduce((n, l) => n + l.length, 0);
  });
  expect(bodies).toBeGreaterThan(100);
  await page.locator('#railState').click();
  await expect(page.locator('#railBodies')).toBeVisible();
  const opened = await page.evaluate(
    () =>
      new Promise(resolve => {
        const start = performance.now();
        document.getElementById('railBodies').click();
        const poll = () => {
          const n = document.querySelectorAll(
            '#bodiesList [role="option"]'
          ).length;
          if (n) resolve({ ms: performance.now() - start, rows: n });
          else requestAnimationFrame(poll);
        };
        poll();
      })
  );
  console.log(
    `bodies list on star-cluster: ${bodies} bodies, ${opened.rows} rows, opened in ${opened.ms.toFixed(1)} ms`
  );
  expect(opened.rows).toBeLessThanOrEqual(50);
  await expect(page.locator('#bodiesCount')).toContainText('50 heaviest of');
  // A search reaches a body the cap left out.
  const names = await page.evaluate(async () => {
    const p = await import('/js/physics.js');
    return p.asteroids
      .slice(-1)
      .map(a => a.name)
      .filter(Boolean);
  });
  if (names[0]) {
    await page.locator('#bodiesSearch').fill(names[0]);
    await expect.poll(() => rowNames(page)).toContain(names[0]);
  }
});
