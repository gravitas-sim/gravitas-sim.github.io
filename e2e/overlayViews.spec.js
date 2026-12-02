// =============================================================================
// The rail's Overlays list and views, by keyboard and by single presses
// -----------------------------------------------------------------------------
// At 375 and 1366 px, in English and Spanish: the disclosure opens with Enter,
// every overlay is a row whose switch states its state in words and answers
// Space and Enter, "What is this?" opens the meaning in place, and a view is one
// press. No drag anywhere. Reachable in two presses: open the list, then use it.
// =============================================================================

import { test, expect } from './fixtures.js';
import { open } from './sweepOpen.js';

const SIZES = [
  { name: 'phone', width: 375, height: 812 },
  { name: 'desktop', width: 1366, height: 800 },
];
const WORDS = {
  en: { on: 'On', off: 'Off', view: 'Forces', what: 'What is this?' },
  es: {
    on: 'Activada',
    off: 'Desactivada',
    view: 'Fuerzas',
    what: '¿Qué es esto?',
  },
};

for (const size of SIZES)
  for (const locale of ['en', 'es']) {
    test(`overlay list and views by keyboard: ${size.name}, ${locale}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      await open(page, '/', locale);
      const w = WORDS[locale];
      if (size.width < 800) await page.locator('#mobileMenuToggle').click();
      // The rail's Tools section holds the disclosure; open it as a reader would.
      const tools = page.locator('#railTools');
      if ((await tools.getAttribute('aria-expanded')) !== 'true')
        await tools.click();
      const more = page.locator('#overlayMore');
      const summary = more.locator('summary');
      await expect(summary).toHaveText(
        locale === 'es' ? 'Superposiciones' : 'Overlays'
      );
      await summary.scrollIntoViewIfNeeded();
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(more).toHaveJSProperty('open', true);
      const list = page.locator('#overlayMore .overlay-list');
      await expect(list.locator('li')).toHaveCount(18);

      // The quiet view is held on opening: it is the one pressed.
      await expect(
        page.locator('#overlayMore [data-view="quiet"]')
      ).toHaveAttribute('aria-pressed', 'true');

      // A switch states its state in words, and Space and Enter both change it.
      const trails = list.locator('li[data-overlay="trails"] [role="switch"]');
      await expect(trails).toContainText(w.on);
      await trails.focus();
      await page.keyboard.press('Space');
      await expect(trails).toContainText(w.off);
      await expect(trails).toHaveAttribute('aria-checked', 'false');
      await page.keyboard.press('Enter');
      await expect(trails).toContainText(w.on);

      // Meaning in place, by Enter and by Space.
      const info = list.locator(
        'li[data-overlay="velocity"] button[aria-expanded]'
      );
      await info.focus();
      await page.keyboard.press('Enter');
      await expect(info).toHaveAttribute('aria-expanded', 'true');
      await expect(list.locator('#overlayMeaning-velocity')).toBeVisible();
      await page.keyboard.press('Space');
      await expect(list.locator('#overlayMeaning-velocity')).toBeHidden();

      // A body overlay says why it cannot be changed with nothing selected.
      const orbit = list.locator(
        'li[data-overlay="orbit_geometry"] [role="switch"]'
      );
      await expect(orbit).toHaveAttribute('aria-disabled', 'true');

      // One press chooses a view, and a change after it reads Custom.
      const forces = page.locator(`#overlayMore [data-view="forces"]`);
      await forces.focus();
      await page.keyboard.press('Enter');
      await expect(forces).toHaveAttribute('aria-pressed', 'true');
      await expect(
        list.locator('li[data-overlay="potential_well"] [role="switch"]')
      ).toContainText(w.on);
      await list
        .locator('li[data-overlay="potential_well"] [role="switch"]')
        .click();
      await expect(forces).toHaveAttribute('aria-pressed', 'false');
      await expect(page.locator('#overlayMore [role="status"]')).toContainText(
        locale === 'es' ? 'Personalizada' : 'Custom'
      );

      // Nothing in the list reaches past the disclosure's own edges.
      const past = await page.evaluate(() => {
        const box = document
          .getElementById('overlayMore')
          .getBoundingClientRect();
        return [...document.querySelectorAll('#overlayMore *')]
          .filter(el => {
            const r = el.getBoundingClientRect();
            return (
              r.width && (r.right > box.right + 0.5 || r.left < box.left - 0.5)
            );
          })
          .map(el => `${el.tagName}.${el.className}`);
      });
      expect(past).toEqual([]);

      // Nothing overflows sideways at this width.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
