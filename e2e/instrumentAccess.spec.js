// =============================================================================
// Instrument access I: an instrument is worked by keyboard, by single presses,
// and its drawing is also a table
// -----------------------------------------------------------------------------
// The lesson panel opens an instrument for a step (js/investigations.js); what
// it offers a reader who cannot use the picture or a drag is made in
// js/investigations/toolAccess.js (the canvas's name, the arrow keys and the
// press on an instrument that can be pointed at, the table of what a canvas
// draws) and js/plot/access.js with js/plot/seriesTable.js (the table of a
// chart an instrument draws). tools/interaction-contract.json binds these
// tests to the surfaces `lesson.instrument` and `lesson.instrument.table`.
//
// Real key presses and real pointer presses in a real browser, in English and
// Spanish, in the author preview that opens a lesson at a step
// (?author=<lesson>&step=<n>). A pointer press here never drags.
// =============================================================================

import { test, expect } from './fixtures.js';
import { tabTo } from './walk.js';
import { open } from './sweepOpen.js';

const LOCALES = ['en', 'es'];

/** Open a lesson at a step, with its instrument on screen. */
async function openStep(
  page,
  lesson,
  step,
  locale,
  ready = '#investigationToolCanvas'
) {
  await open(page, `/?author=${lesson}&step=${step}`, locale, { ready });
  await expect(
    page.locator('#investigationToolControls input').first()
  ).toBeVisible({
    timeout: 30_000,
  });
}

const sliders = page =>
  page.locator('#investigationToolControls input[data-tool]');

test.describe('an instrument is worked by keyboard', () => {
  for (const locale of LOCALES) {
    test(`a slider, a preset and a canvas that can be pointed at, ${locale}: Tab reaches each and its key moves the reading`, async ({
      page,
      browserName,
    }) => {
      // The blackbody instrument: a slider, presets, a readout.
      await openStep(page, 'color-and-temperature', 1, locale);
      const slider = sliders(page).first();
      const before = await page
        .locator('#investigationToolReadout')
        .innerText();
      expect(
        await tabTo(
          page,
          browserName,
          '#investigationToolControls input[data-tool]'
        ),
        'Tab reaches the first slider'
      ).toBeGreaterThan(0);
      for (let i = 0; i < 40; i++) await page.keyboard.press('ArrowRight');
      expect(
        await page.locator('#investigationToolReadout').innerText()
      ).not.toBe(before);
      await expect(slider).toBeFocused();
      // Presets may sit behind the instrument's "More" fold: open it by key.
      const more = page.locator(
        '#investigationToolMore:not([hidden]) > summary'
      );
      if (await more.count()) {
        expect(
          await tabTo(page, browserName, '#investigationToolMore > summary'),
          'Tab reaches More'
        ).toBeGreaterThan(0);
        await page.keyboard.press('Enter');
      }
      expect(
        await tabTo(page, browserName, '#investigationToolPresets button'),
        'Tab reaches a preset'
      ).toBeGreaterThan(0);
      const at = await slider.inputValue();
      await page.keyboard.press('Enter');
      expect(await slider.inputValue(), 'a preset sets the slider').not.toBe(
        at
      );
    });

    test(`the arrow keys step the controls of a canvas that can be pointed at, ${locale}`, async ({
      page,
      browserName,
    }) => {
      // The stellar lab declares `pick`: the canvas is a Tab stop.
      await openStep(page, 'a-universe-of-stars', 3, locale);
      const canvas = page.locator('#investigationToolCanvas');
      expect(
        await tabTo(page, browserName, '#investigationToolCanvas'),
        'Tab reaches the canvas'
      ).toBeGreaterThan(0);
      const values = () =>
        sliders(page).evaluateAll(list => list.map(input => input.value));
      const before = await values();
      for (const key of ['ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp'])
        await page.keyboard.press(key);
      expect(await values(), 'the arrow keys moved a control').not.toEqual(
        before
      );
      await expect(canvas).toHaveAttribute('role', 'application');
    });
  }
});

test.describe('an instrument has a single-press path', () => {
  test('one press on a canvas that can be pointed at sets the controls a drag would', async ({
    page,
  }) => {
    await openStep(page, 'a-universe-of-stars', 3, 'en');
    const canvas = page.locator('#investigationToolCanvas');
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    const values = () =>
      sliders(page).evaluateAll(list => list.map(input => input.value));
    const before = await values();
    // No path: one press, in the picture, away from where the cursor stands.
    await page.mouse.click(box.x + box.width * 0.3, box.y + box.height * 0.3);
    expect(await values(), 'a press moved a control').not.toEqual(before);
  });

  test('the sliders, presets and buttons of an instrument are at least 24 px in each direction', async ({
    page,
  }) => {
    await openStep(page, 'color-and-temperature', 1, 'en');
    const small = await page.evaluate(() => {
      const found = [];
      for (const el of document.querySelectorAll(
        '#investigationToolPanel input, #investigationToolPanel button, #investigationTool input, #investigationTool button'
      )) {
        const r = el.getBoundingClientRect();
        if (r.width && r.height && (r.width < 24 || r.height < 24))
          found.push(
            `${el.tagName} ${el.id || el.textContent.slice(0, 20)} ${Math.round(r.width)}x${Math.round(r.height)}`
          );
      }
      return found;
    });
    expect(small).toEqual([]);
  });
});

test.describe('the canvas names the instrument and says where its numbers are', () => {
  for (const locale of LOCALES) {
    test(`the label and the readout rows agree, ${locale}`, async ({
      page,
    }) => {
      await openStep(page, 'color-and-temperature', 1, locale);
      const canvas = page.locator('#investigationToolCanvas');
      const label = await canvas.getAttribute('aria-label');
      const rows = await page
        .locator('#investigationToolReadout .inv-tool-row')
        .count();
      expect(rows).toBeGreaterThan(0);
      expect(label).toContain(String(rows));
      // The words are the page's language, not English with Spanish stored.
      expect(label).toMatch(
        locale === 'es' ? /valores medidos/ : /measured values/
      );
      // Its readout is what the canvas label points at, as text.
      await expect(page.locator('#investigationToolReadout')).toBeVisible();
    });
  }

  test('a canvas that can be pointed at keeps saying so in its name', async ({
    page,
  }) => {
    await openStep(page, 'a-universe-of-stars', 3, 'en');
    const label = await page
      .locator('#investigationToolCanvas')
      .getAttribute('aria-label');
    expect(label).toMatch(/measured values/);
    expect(label).toMatch(/point at/);
  });
});

test.describe('what an instrument draws is also a table', () => {
  for (const locale of LOCALES) {
    test(`a canvas instrument offers its curve as a table, opened from the keyboard, ${locale}`, async ({
      page,
      browserName,
    }) => {
      await openStep(page, 'color-and-temperature', 1, locale);
      const box = page.locator('.inv-tool-table');
      await expect(box).toHaveCount(1);
      expect(
        await tabTo(page, browserName, '.inv-tool-table > summary'),
        'Tab reaches the table disclosure'
      ).toBeGreaterThan(0);
      await page.keyboard.press('Enter');
      const table = box.locator('table').first();
      await expect(table).toBeVisible();
      // The curve as drawn has 241 points; the table holds all of them.
      await expect(table).toHaveAttribute('aria-rowcount', '242');
      const header = await table.locator('thead th').allInnerTexts();
      expect(header.length).toBeGreaterThanOrEqual(3);
      expect(header.join(' ')).toMatch(
        locale === 'es' ? /longitud de onda/ : /wavelength/
      );
      // Down moves along the rows, and the table turns its page to follow.
      await table.locator('tbody tr').first().focus();
      for (let i = 0; i < 52; i++) await page.keyboard.press('ArrowDown');
      await expect(table.locator('tr[data-row="52"]')).toBeFocused();
    });

    test(`a chart an instrument draws offers its points as a table, ${locale}`, async ({
      page,
      browserName,
    }) => {
      // The tides instruments draw with the plot component.
      await openStep(
        page,
        'ios-fire',
        3,
        locale,
        '#investigationTool svg[tabindex="0"]'
      );
      const chart = page
        .locator('#investigationTool svg[tabindex="0"]')
        .first();
      await expect(chart).toBeVisible();
      expect(
        await tabTo(page, browserName, '#investigationTool svg[tabindex="0"]'),
        'Tab reaches the chart'
      ).toBeGreaterThan(0);
      const box = page.locator('#investigationTool details.plot-access');
      await expect(box).toBeVisible({ timeout: 15_000 });
      await box.locator('summary').focus();
      await page.keyboard.press('Enter');
      const table = box.locator('table').first();
      await expect(table).toBeVisible({ timeout: 15_000 });
      expect(await table.locator('tbody tr').count()).toBeGreaterThan(1);
      const axes = box.locator('table caption', {
        hasText:
          locale === 'es' ? /Los números de los ejes/ : /numbers on the axes/,
      });
      await expect(axes).toHaveCount(1);
    });
  }
});
