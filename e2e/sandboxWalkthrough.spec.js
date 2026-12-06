// =============================================================================
// The sandbox, task by task: load a scenario, select a planet, follow it, keep
// a reading, undo, share
// -----------------------------------------------------------------------------
// An internal walkthrough, not a study: one person-sized path through the
// workspace, by mouse, by keyboard and by touch, in English and in Spanish,
// at 1366x800 (mouse, keyboard) and at 375x812 (touch). It records that the
// path can be finished by each input and, at each width, that the card which
// opens for the selected body does not lie over it (Prompt 483).
//
// Keyboard here means each control is focused and pressed with Enter; the Tab
// order and the reach of every control are held by e2e/a11ySweep.spec.js.
// =============================================================================

import { test, expect } from './workflow.js';

const INPUTS = [
  { id: 'mouse', viewport: { width: 1366, height: 800 }, touch: false },
  { id: 'keyboard', viewport: { width: 1366, height: 800 }, touch: false },
  { id: 'touch', viewport: { width: 375, height: 812 }, touch: true },
];

const MORE = { en: 'All properties', es: 'Todas las propiedades' };

/** Wait until an element has stopped moving: its box is the same on three frames. */
const still = (page, selector) =>
  page.waitForFunction(
    sel => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const key = [r.left, r.top, r.width, r.height].join();
      const w = window.__still || (window.__still = { key: '', n: 0 });
      w.n = w.key === key ? w.n + 1 : 0;
      w.key = key;
      return w.n >= 3;
    },
    selector,
    { polling: 'raf' }
  );

/** Press a control the way this input does. */
async function press(page, input, selector) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  if (input.id === 'keyboard') {
    await el.focus();
    await page.keyboard.press('Enter');
  } else if (input.touch) {
    // One finger at the control's centre, as the mobile sweep presses.
    const box = await el.boundingBox();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  } else await el.click();
}

/** Open the rail's drawer on a phone, and a section of it where it is shut. */
async function reach(page, input, section) {
  if (input.touch) {
    const open = await page.evaluate(() =>
      document.querySelector('.ui-container')?.classList.contains('is-open')
    );
    if (!open) {
      await press(page, input, '#mobileMenuToggle');
      // The drawer slides in; a finger lands where the control will be.
      await still(page, '#undoBtn');
    }
  }
  if (section) {
    const expanded = await page.locator(section).getAttribute('aria-expanded');
    if (expanded !== 'true') await press(page, input, section);
  }
}

/** Where the body stands on the screen, in CSS pixels. */
const screenOf = (page, name) =>
  page.evaluate(async wanted => {
    const p = await import('/js/physics.js');
    const body = [...p.planets, ...p.gas_giants].find(b => b.name === wanted);
    const c = document.getElementById('simulationCanvas');
    const s = p.world_to_screen(body.pos);
    const r = c.getBoundingClientRect();
    return {
      x: r.left + (s.x * r.width) / c.width,
      y: r.top + (s.y * r.height) / c.height,
    };
  }, name);

for (const input of INPUTS) {
  for (const locale of ['en', 'es']) {
    test.describe(`walkthrough by ${input.id} (${locale})`, () => {
      test.use({ viewport: input.viewport, hasTouch: input.touch });
      test.setTimeout(120_000);

      test('load, select, follow, keep a reading, undo, share', async ({
        page,
        app,
      }) => {
        await page.addInitScript(l => {
          try {
            window.localStorage.setItem('gravitas_locale', l);
          } catch {
            /* English */
          }
        }, locale);
        await app.boot();
        await app.loadScenario('binary-pair', 'walk', { run: false });

        // 1. Load a scenario: the gallery, then a card.
        await reach(page, input, '#railScenario');
        await press(page, input, '#loadScenarioBtn');
        await expect(page.locator('#scenarioListContent')).toBeVisible();
        await press(page, input, '[data-scenario="solar-system"]');
        await expect(page.locator('#scenarioListContent')).toBeHidden();
        await app.waitForBodies();
        await page.evaluate(async () => {
          const ui = await import('/js/ui.js');
          ui.state.paused = true;
        });

        // 2. Select a planet: a tap or click on it, or the Bodies list.
        // A planet that a click at its own centre selects (the inner ones lie
        // inside the Sun's hit area at this zoom).
        const name = await page.evaluate(async () => {
          const p = await import('/js/physics.js');
          const own = [...p.planets, ...p.gas_giants].find(
            b =>
              b.alive !== false && p.findObjectAtPosition(b.pos)?.object === b
          );
          return own.name;
        });
        if (input.id === 'keyboard') {
          await reach(page, input, '#railState');
          await press(page, input, '#railBodies');
          await expect(
            page.locator('#bodiesList [role="option"]').first()
          ).toBeVisible();
          await page.locator('#bodiesList').focus();
          for (let i = 0; i < 60; i++) {
            const active = await page
              .locator('#bodiesList .bodies-row.is-active .bodies-name')
              .textContent()
              .catch(() => null);
            if (active === name) break;
            await page.keyboard.press('ArrowDown');
          }
          await page.keyboard.press('Enter');
        } else {
          const at = await screenOf(page, name);
          if (input.touch) await page.touchscreen.tap(at.x, at.y);
          else await page.mouse.click(at.x, at.y);
        }
        await expect(page.locator('#objectInspector')).toBeVisible();
        await expect(page.locator('#inspectorTitle')).toContainText(name);
        // The summary is at hand; the rest is one press away.
        await expect(page.locator('.insp-summary .insp-sum-item')).toHaveCount(
          3
        );
        await expect(page.locator('#inspectorMore > summary')).toHaveText(
          MORE[locale]
        );

        // The card does not lie over the body (at either width).
        await still(page, '#objectInspector');
        const under = await page.evaluate(async wanted => {
          const p = await import('/js/physics.js');
          const body = [...p.planets, ...p.gas_giants].find(
            b => b.name === wanted
          );
          const c = document.getElementById('simulationCanvas');
          const s = p.world_to_screen(body.pos);
          const r = c.getBoundingClientRect();
          const x = r.left + (s.x * r.width) / c.width;
          const y = r.top + (s.y * r.height) / c.height;
          const b = document
            .getElementById('objectInspector')
            .getBoundingClientRect();
          return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
        }, name);
        expect(under, 'the inspector card lies over the selected body').toBe(
          false
        );

        // 3. Follow it.
        await press(page, input, '#inspectorFollow');
        await expect(page.locator('#inspectorFollow')).toHaveAttribute(
          'aria-pressed',
          'true'
        );

        // 4. Keep a reading: pin the numbers.
        await press(page, input, '#inspectorPin');
        await expect(page.locator('.insp-pin')).toHaveCount(1);

        // 5. Undo: the gallery load is one entry.
        await reach(page, input, null);
        await expect(page.locator('#undoBtn')).toBeEnabled();
        await press(page, input, '#undoBtn');
        await expect(page.locator('#redoBtn')).toBeEnabled();

        // 6. Share: the State section, then the link.
        await reach(page, input, '#railState');
        await press(page, input, '#shareBtn');
        await expect(page.locator('#shareContent')).toBeVisible();
        await expect(page.locator('#shareUrl')).toHaveValue(/^https?:\/\//);
        await expect(page.locator('#shareCopyBtn')).toBeVisible();
      });
    });
  }
}
