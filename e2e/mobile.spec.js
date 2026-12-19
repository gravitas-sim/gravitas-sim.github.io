// =============================================================================
// A realistic phone
// -----------------------------------------------------------------------------
// Workflow 16. Runs under the Pixel 7 device profile rather than a narrow
// desktop window, because the mobile layout branches on touch support and on the
// user agent as well as on width - a 400px desktop window exercises some of it
// and not all of it.
//
// What is checked is that the application is usable, not that it looks a
// particular way: the canvas fills the screen, the menu opens, a scenario can be
// loaded, a body can be inspected, and nothing overflows horizontally. A phone
// layout that scrolls sideways is the one bug in this area that users always
// report and screenshots never catch.
// =============================================================================

import { test, expect } from './fixtures.js';

test.describe('on a phone', () => {
  test('boots, fills the screen, and runs', async ({ page, app }) => {
    await app.boot();

    const canvas = page.locator('#simulationCanvas');
    await expect(canvas).toBeVisible();

    const viewport = page.viewportSize();
    const box = await canvas.boundingBox();
    // Within a few pixels: the canvas is the application on a phone.
    expect(box.width).toBeGreaterThan(viewport.width - 8);

    await app.waitForBodies(1);
    await app.waitForFrames(10);
  });

  test('nothing overflows sideways', async ({ page, app }) => {
    await app.boot();
    await app.loadScenario('solar-system');
    await app.waitForFrames(20);

    const overflow = await page.evaluate(() => ({
      body: document.body.scrollWidth,
      html: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    // A couple of pixels of rounding is fine; a scrollbar's worth is not.
    expect(overflow.body).toBeLessThanOrEqual(overflow.viewport + 2);
    expect(overflow.html).toBeLessThanOrEqual(overflow.viewport + 2);
  });

  test('the mobile menu opens and closes', async ({ page, app }) => {
    await app.boot();

    const toggle = page.locator('#mobileMenuToggle');
    await expect(toggle).toBeVisible();
    await toggle.click();

    // Whatever the menu reveals, the scenario button has to be reachable: it is
    // the one control a phone visitor needs.
    const load = page.locator('#loadScenarioBtn');
    await expect(load).toBeVisible();
  });

  test('first run: Home, then the clear scene, then the touch tips, one at a time', async ({
    page,
    app,
  }) => {
    await page.addInitScript(() => {
      try {
        window.localStorage.removeItem('mobile_instructions_shown');
      } catch {
        /* the app copes */
      }
    });
    await app.boot({ firstVisit: true });
    const tips = page.locator('#mobileInstructions');

    await expect(page.locator('#welcomeScreen')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#welcomeScreen')).toBeHidden();

    // Nothing rises over the scene: the scenario's text is a closed disclosure
    // in the collapsed readout, and the tips wait for the first touch.
    await expect(page.locator('#scenarioInfoBox')).toHaveJSProperty(
      'open',
      false
    );
    await expect(tips).toBeHidden();

    await page.touchscreen.tap(200, 300);
    await expect(tips).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tips).toBeHidden();
  });

  test('a section heading opens its section and leaves the menu open', async ({
    page,
    app,
  }) => {
    await app.boot();
    await page.locator('#mobileMenuToggle').click();
    const rail = page.locator('.ui-container');
    await expect(rail).toHaveClass(/is-open/);
    // Any button in the rail closes the menu once it has run; a heading used
    // to as well, so a phone reader could open no section but the first.
    const tools = page.locator('#railTools');
    await tools.click();
    await expect(tools).toHaveAttribute('aria-expanded', 'true');
    await expect(rail).toHaveClass(/is-open/);
    await expect(page.locator('#railToolsBody')).toBeVisible();
  });

  test('a scenario loads from the gallery and fits the screen', async ({
    page,
    app,
  }) => {
    await app.boot();

    // The gallery is a full-screen sheet on a phone rather than a modal.
    await page.locator('#mobileMenuToggle').click();
    await app.railControl('loadScenarioBtn');
    await page.locator('#loadScenarioBtn').click();

    const modal = page.locator('#scenarioListModal');
    await expect(modal).toBeVisible();

    const box = await modal.boundingBox();
    const viewport = page.viewportSize();
    expect(box.width).toBeLessThanOrEqual(viewport.width + 2);

    const cards = page.locator('#scenarioListItems [data-scenario]');
    expect(await cards.count()).toBeGreaterThan(10);
    await cards.first().click();
    await expect(modal).toBeHidden();
    await app.waitForBodies(1);
  });

  test('the inspector opens and stays inside the screen', async ({
    page,
    app,
  }) => {
    await app.boot();
    await app.loadScenario('binary-pair');
    await app.waitForFrames(10);
    await app.selectFirstObject('StarObject');

    const inspector = page.locator('#objectInspector');
    await expect(inspector).toBeVisible();

    const box = await inspector.boundingBox();
    const viewport = page.viewportSize();
    expect(box.x).toBeGreaterThanOrEqual(-2);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 2);

    await expect(page.locator('#inspectorContent')).not.toBeEmpty();
  });

  test('the inspector closes from its own close button', async ({
    page,
    app,
  }) => {
    // This carried test.fail() for a long time: a tap on #inspectorClose
    // produced a click whose target was BODY, so the inspector did not close,
    // and the cause had resisted several attempts. It is fixed, and the marker
    // is gone.
    //
    // There were two causes, found a long way apart. The first was the header's
    // touchstart handler calling preventDefault() unconditionally, which
    // canceled the synthesised click outright and made every button in the
    // inspector header dead to touch. Fixing that produced a click, which was
    // then hit-tested somewhere else - and the second cause is why.
    //
    // startDrag() also called preventDefault() unconditionally, and it
    // re-anchors the panel from its right and bottom edges to left and top on
    // mousedown. On a wide window those anchors agree and nothing moves. On a
    // narrow one the stylesheet lays the inspector out against the other edge,
    // so the panel shifted a few pixels out from under the pointer between
    // mousedown and mouseup and the browser never synthesised a click at all.
    // It now ignores a press that starts on a control. See startDrag() in
    // js/ui.js.

    await app.boot();
    await app.loadScenario('binary-pair');
    await app.selectFirstObject('StarObject');
    await expect(page.locator('#objectInspector')).toBeVisible();

    // Let the panel finish dropping into place: it opens from off screen, and a
    // tap during the transition would be a different bug from the one above.
    await expect
      .poll(
        async () => {
          const first = await page.locator('#inspectorClose').boundingBox();
          await page.waitForTimeout(120);
          const second = await page.locator('#inspectorClose').boundingBox();
          return first && second && Math.abs(first.y - second.y) < 1;
        },
        { timeout: 10_000 }
      )
      .toBe(true);

    await page.locator('#inspectorClose').click();
    await expect(page.locator('#objectInspector')).toBeHidden();
  });

  test('a tap on a header button is not swallowed by the drag handler', async ({
    page,
    app,
  }) => {
    // The regression test for the half of the problem that is fixed. The header
    // is a drag handle, and its touchstart handler used to call preventDefault()
    // for every touch - including a touch on one of its own buttons - which
    // cancels the click the browser would otherwise synthesise. Every control in
    // the inspector header was dead on a phone as a result.
    await app.boot();
    await app.loadScenario('binary-pair');
    await app.selectFirstObject('StarObject');
    await expect(page.locator('#objectInspector')).toBeVisible();

    const prevented = await page.evaluate(async () => {
      const btn = document.getElementById('inspectorClose');
      const rect = btn.getBoundingClientRect();
      const point = {
        identifier: 1,
        target: btn,
        clientX: rect.x + rect.width / 2,
        clientY: rect.y + rect.height / 2,
      };
      const event = new TouchEvent('touchstart', {
        bubbles: true,
        cancelable: true,
        touches: [new Touch(point)],
        targetTouches: [new Touch(point)],
        changedTouches: [new Touch(point)],
      });
      btn.dispatchEvent(event);
      return event.defaultPrevented;
    });

    // Not prevented means the browser is still free to turn this tap into a
    // click, which is the whole requirement.
    expect(prevented).toBe(false);
  });

  test('a lesson is usable on a phone', async ({ page, app }) => {
    // The lesson panel and its instrument share one narrow column here, and the
    // widget heights branch on viewport width. A lesson that renders its
    // instrument off screen is unusable and looks fine in a desktop test.
    await app.boot();
    // On a phone the rail is behind the menu toggle, so the lessons button is
    // not reachable until the menu is open.
    await page.locator('#mobileMenuToggle').click();
    await page.locator('#investigationsBtn').click();
    await expect(page.locator('#investigationBrowser')).toBeVisible();

    await page.locator('[data-investigation="missing-mass"]').click();
    await expect(page.locator('#investigationPanel')).toBeVisible();

    const panel = page.locator('#investigationPanel');
    const box = await panel.boundingBox();
    const viewport = page.viewportSize();
    expect(box.width).toBeLessThanOrEqual(viewport.width + 2);

    // Advance to the step with an instrument and check it is actually on screen.
    await page.locator('#investigationNext').click();
    const tool = page.locator('#investigationToolCanvas');
    await expect(tool).toBeVisible();
    const toolBox = await tool.boundingBox();
    expect(toolBox.width).toBeGreaterThan(120);
    expect(toolBox.x + toolBox.width).toBeLessThanOrEqual(viewport.width + 2);
  });
});

// The Pause at Event panel on a phone. Kepler's Laws docks it at one of its
// middle steps. Its selects once ran past the right edge of a 375 px screen in
// Spanish (the longest option, "Velocidad radial en su valor más negativo",
// sized the grid column), and its title stayed English.
test.describe('the Pause at Event panel on a narrow phone', () => {
  const CASES = [
    { locale: 'es', width: 375, title: 'Pausar en evento' },
    { locale: 'en', width: 375, title: 'Pause at Event' },
    { locale: 'es', width: 320, title: 'Pausar en evento' },
    { locale: 'en', width: 320, title: 'Pause at Event' },
  ];

  for (const { locale, width, title } of CASES) {
    test(`fits ${width} px wide and is titled in ${locale}`, async ({
      page,
      app,
    }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
          window.localStorage.setItem('gravitas_orientation_seen_v1', '1');
        } catch {
          /* storage unavailable; the app copes and so does the test */
        }
      }, locale);
      await app.boot({ url: '/#investigation=keplers-laws' });

      // Walk the lesson to the step that docks the panel, rather than naming
      // its number, so a reordered lesson does not break the test.
      const panel = page.locator('#pauseEventContainer');
      const next = page.locator('#investigationNext');
      await expect(next).toBeVisible();
      for (let i = 0; i < 40 && !(await panel.isVisible()); i += 1) {
        await next.click();
      }
      await expect(panel).toBeVisible();

      const box = await page.evaluate(() => {
        const rect = id =>
          document.getElementById(id).getBoundingClientRect().right;
        return {
          panel: rect('pauseEventContainer'),
          selects: ['pauseEventKind', 'pauseEventBody', 'pauseEventPrimary']
            .filter(id => {
              const el = document.getElementById(id);
              return el.offsetParent !== null;
            })
            .map(id => ({ id, right: rect(id) })),
          kindTitle: document.getElementById('pauseEventKind').title,
          kindText:
            document.getElementById('pauseEventKind').selectedOptions[0]
              .textContent,
          scroll: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
        };
      });

      // The event select is always shown; the two body selects belong to the
      // events that need a pair, which is this one.
      expect(box.selects.map(s => s.id)).toContain('pauseEventKind');
      for (const s of box.selects) {
        expect(s.right, `${s.id} right edge`).toBeLessThanOrEqual(box.viewport);
        expect(s.right, `${s.id} inside the panel`).toBeLessThanOrEqual(
          box.panel + 1
        );
      }
      expect(box.scroll).toBeLessThanOrEqual(box.viewport);
      // Narrower than the longest option, so the whole text is in the title.
      expect(box.kindTitle).toBe(box.kindText.trim());

      // The panel's title follows the language, as the fields beside it do.
      await expect(page.locator('#pauseEventTitle')).toHaveText(title);
    });
  }
});
