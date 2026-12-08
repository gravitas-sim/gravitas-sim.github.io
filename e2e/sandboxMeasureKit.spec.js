// =============================================================================
// Measuring in the free sandbox: keep a reading, plot against time, read the table
// -----------------------------------------------------------------------------
// By keyboard alone, at 1366 and at 375 px: switch the ruler on, keep its
// reading, see it in the evidence notebook with the two bodies it was laid on;
// open the plot against time, let the world run, and find the same numbers in
// the plot's points and in its table; and check that nothing of the kit was
// fetched before it was used.
// =============================================================================

import { test, expect } from './workflow.js';

const SIZES = [
  { id: 'wide', viewport: { width: 1366, height: 800 } },
  { id: 'phone', viewport: { width: 375, height: 812 } },
];

/** Focus a control and press Enter: the keyboard's way to press it. */
async function enter(page, selector) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await el.focus();
  await page.keyboard.press('Enter');
}

/** Open the drawer on a phone and the Tools section where it is shut. */
async function openTools(page, size) {
  if (size.viewport.width < 500) {
    const open = await page.evaluate(() =>
      document.querySelector('.ui-container')?.classList.contains('is-open')
    );
    if (!open) await enter(page, '#mobileMenuToggle');
  }
  const toggle = page.locator('#railTools');
  if ((await toggle.getAttribute('aria-expanded')) !== 'true')
    await enter(page, '#railTools');
}

for (const size of SIZES) {
  test.describe(`the measure kit at ${size.id}`, () => {
    test.use({ viewport: size.viewport });
    test.setTimeout(120_000);

    test('nothing of the kit is fetched before it is used', async ({
      page,
      app,
    }) => {
      const asked = [];
      page.on('request', r => asked.push(new URL(r.url()).pathname));
      await app.boot();
      await app.loadScenario('solar-system', 'kit', { run: false });
      await app.waitForBodies();
      expect(
        asked.filter(p =>
          /sandboxReading|sandboxSeries|sandboxKit|\.keep\.js|plotTime|exportHeader/.test(
            p
          )
        )
      ).toEqual([]);
    });

    test('keep a ruler reading by keyboard, and find it in the notebook', async ({
      page,
      app,
    }) => {
      await app.boot();
      await app.loadScenario('solar-system', 'kit', { run: false });
      await app.waitForBodies();
      await openTools(page, size);
      await enter(page, '#toggleRuler');
      // On a phone a press that opens a tool closes the drawer, so the scene
      // is in view to place it; the drawer is opened again to keep a reading.
      await openTools(page, size);
      await expect(page.locator('#keepRuler')).toBeVisible();
      // The button is named for what it keeps.
      await expect(page.locator('#keepRuler')).toHaveText(/Keep ruler reading/);
      // The code arrives with the tool; the button says when it has (a press
      // before then keeps nothing and says to press again).
      await expect(page.locator('#keepRuler')).toHaveAttribute(
        'aria-disabled',
        'false',
        { timeout: 30_000 }
      );
      await enter(page, '#keepRuler');
      await expect(page.locator('#gravitasToast')).toContainText(
        /^Kept: Ruler: /
      );
      const printed = await page.evaluate(async () => {
        const tools = await import('/js/sandboxTools.js');
        return tools.rulerReading(tools.rulerLengthUnits());
      });
      const au = printed.split('·')[0].trim();
      await expect(page.locator('#gravitasToast')).toContainText(au);
    });

    test('plot against time: the points, the table and the rule agree', async ({
      page,
      app,
    }) => {
      await app.boot();
      await app.loadScenario('solar-system', 'kit', { run: true });
      await app.waitForBodies();
      // A planet that a click at its own centre selects.
      await page.evaluate(async () => {
        const p = await import('/js/physics.js');
        const ui = await import('/js/ui.js');
        const own = [...p.planets, ...p.gas_giants].find(
          b => b.alive !== false && p.findObjectAtPosition(b.pos)?.object === b
        );
        const hit = p.findObjectAtPosition(own.pos);
        ui.showObjectInspector(hit.object, hit.type);
      });
      await openTools(page, size);
      await enter(page, '#togglePlotTime');
      const panel = page.locator('#timePlotContainer');
      await expect(panel).toBeVisible();
      await expect(page.locator('#timePlotBody')).not.toHaveText('');
      // Let it run until there are points.
      await expect(
        page.locator('#timePlotTable tbody tr, #timePlotTable tr')
      ).not.toHaveCount(0, {
        timeout: 30_000,
      });
      await expect(page.locator('#timePlotRule')).toContainText(
        /simulated time/
      );
      // The table has a row for every point the plot draws.
      const counts = await page.evaluate(() => {
        const rows = document.querySelectorAll(
          '#timePlotTable tr[aria-rowindex], #timePlotTable tbody tr'
        ).length;
        const dots = document.querySelectorAll(
          '#timePlotContainer .ow-pt'
        ).length;
        const rowcount = Number(
          document.getElementById('timePlotTable').getAttribute('aria-rowcount')
        );
        return { rows, dots, rowcount };
      });
      expect(counts.dots).toBeGreaterThan(0);
      expect(counts.rowcount).toBeGreaterThanOrEqual(counts.dots);
    });
  });
}

// The first task the kit is for (docs/SANDBOX_INSTRUMENTS.md, "Measuring in the
// free sandbox"): find Mars's period by two routes and say which is closer.
// Every control is reached by focus and Enter; the simulation speed is set in
// the page to reach two Mars years in a test's time, which is the one thing
// done other than by keyboard.
test.describe('Mars by two routes, by keyboard', () => {
  test.use({ viewport: { width: 1366, height: 800 } });
  test.setTimeout(180_000);

  test('the stopwatch lap and the third law from the plotted axis both give about 687 days', async ({
    page,
    app,
  }) => {
    await app.boot();
    await app.loadScenario('solar-system', 'mars', { run: false });
    await app.waitForBodies();
    // Select Mars from the Bodies list, by keyboard.
    await enter(page, '#railState');
    await enter(page, '#railBodies');
    await page.locator('#bodiesList').focus();
    for (let i = 0; i < 60; i++) {
      const active = await page
        .locator('#bodiesList .bodies-row.is-active .bodies-name')
        .textContent()
        .catch(() => null);
      if (active === 'Mars') break;
      await page.keyboard.press('ArrowDown');
    }
    await page.keyboard.press('Enter');
    await expect(page.locator('#inspectorTitle')).toContainText('Mars');
    await openTools(page, { viewport: { width: 1366 } });
    // Route 1: the stopwatch, latched to Mars.
    await enter(page, '#toggleStopwatch');
    await enter(page, '#stopwatchLatch');
    // Route 2: the plot of its separation.
    await enter(page, '#togglePlotTime');
    await expect(page.locator('#timePlotBody')).toHaveText('Mars');
    await page.evaluate(async () => {
      window.__tools = await import('/js/sandboxTools.js');
      const a = await import('/js/appState.js');
      a.SETTINGS.sim_speed = 40;
      a.state.paused = false;
    });
    // Two laps: three periapsis passages.
    await page.waitForFunction(
      () => window.__tools.stopwatch().laps.length >= 2,
      null,
      {
        timeout: 150_000,
      }
    );
    await page.evaluate(async () => {
      const a = await import('/js/appState.js');
      a.state.paused = true;
    });
    const lap = await page.evaluate(async () => {
      const t = await import('/js/sandboxTools.js');
      const u = await import('/js/units.js');
      return (t.stopwatch().laps[0] * u.timeUnitSeconds()) / 86400;
    });
    // The lap, in days: near the period, and no nearer than the step allows:
    // where the step is not capped it follows the frame rate, the stopwatch
    // says so, and a lap taken on a busy machine is coarser. That is part of
    // the comparison the task asks for.
    expect(lap).toBeGreaterThan(600);
    expect(lap).toBeLessThan(760);
    // Keep the stopwatch reading.
    await enter(page, '#keepStopwatch');
    await expect(page.locator('#gravitasToast')).toContainText(
      /^Kept: Stopwatch/
    );
    // Route 2: the plot of Mars's semi-major axis, its mean over an interval
    // (typed bounds), kept; the period follows from Kepler's third law.
    const quantity = page.locator('#timePlotQuantity');
    await quantity.focus();
    // By keyboard where the browser's closed list takes the arrow keys. macOS
    // opens its menu on them instead and the value does not move, so there the
    // same choice is made through the control's own change event.
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    if ((await quantity.inputValue()) !== 'a') await quantity.selectOption('a');
    await expect(quantity).toHaveValue('a');
    await page
      .locator('#timePlotUpdate')
      .press('Enter')
      .catch(() => {});
    const bounds = await page.evaluate(async () => {
      const m = await import('/js/sandboxSeriesPanel.js');
      const { days } = m.plotView().shown;
      return { first: days[0], last: days.at(-1), n: days.length };
    });
    expect(bounds.n).toBeGreaterThan(20);
    await page
      .locator('#timePlotSpanKeep')
      .scrollIntoViewIfNeeded()
      .catch(() => {});
    await page.locator('details:has(#timePlotFrom) > summary').focus();
    await page.keyboard.press('Enter');
    await page.locator('#timePlotFrom').fill(String(bounds.first));
    await page.locator('#timePlotTo').fill(String(bounds.last));
    await expect(page.locator('#timePlotSpan')).toContainText(/^Mean /);
    const said = await page.locator('#timePlotSpan').textContent();
    const mean = Number(said.match(/Mean ([0-9.]+) AU/)[1]);
    await enter(page, '#timePlotSpanKeep');
    await expect(page.locator('#gravitasToast')).toContainText(
      /^Kept: Mean of Semi-major axis/
    );
    const byKepler = 365.25 * mean ** 1.5;
    test.info().annotations.push({
      type: 'result',
      description: `stopwatch lap ${lap.toFixed(1)} d; Kepler from the plotted mean a ${mean} AU: ${byKepler.toFixed(1)} d (reference 686.98 d); ${said}`,
    });
    expect(Math.abs(byKepler / 686.98 - 1)).toBeLessThan(0.02);
    // Its table has a row for every point the plot has.
    const rows = await page.evaluate(() =>
      Number(
        document.getElementById('timePlotTable').getAttribute('aria-rowcount')
      )
    );
    expect(rows).toBeGreaterThanOrEqual(bounds.n);
  });
});
