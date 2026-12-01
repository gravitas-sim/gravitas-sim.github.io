// =============================================================================
// A preset view means the same size on any display density
// -----------------------------------------------------------------------------
// Zoom and pan are in the canvas's backing pixels, and the backing store is
// sized by the device-pixel ratio and the quality tier. A preset zoom of 1.5
// therefore drew about 1.8 times too small at a ratio of 2 on the full tier
// and about 1.4 times too large on the low tier. The view is now converted by
// the backing store's scale, so a preset occupies the same share of the window
// whichever it is.
// =============================================================================

import { test, expect } from './workflow.js';

test.describe('a preset view at a device-pixel ratio of 2', () => {
  test.use({ deviceScaleFactor: 2 });

  for (const tier of ['full', 'low']) {
    test(`the ${tier} tier draws the preset at its CSS-pixel zoom`, async ({
      page,
      app,
    }) => {
      await app.boot();
      // Pinned: a loaded machine would otherwise demote the page on its own.
      await page.evaluate(async t => {
        (await import('/js/quality.js')).setTier(t);
      }, tier);
      await expect
        .poll(() =>
          page.evaluate(async () => {
            const { state } = await import('/js/appState.js');
            const c = document.getElementById('simulationCanvas');
            return (
              Math.abs(state.viewScale - c.width / window.innerWidth) < 1e-6
            );
          })
        )
        .toBe(true);
      await app.loadScenario('pulsar-system', 'view', { run: false });
      const v = await page.evaluate(async () => {
        const { state, SETTINGS } = await import('/js/appState.js');
        const c = document.getElementById('simulationCanvas');
        return {
          scale: c.width / window.innerWidth,
          viewScale: state.viewScale,
          zoom: state.zoom,
          preset: SETTINGS.preset_zoom || 1.5,
        };
      });
      expect(v.viewScale).toBeCloseTo(v.scale, 6);
      expect(v.zoom).toBeCloseTo(v.preset * v.scale, 6);
      if (tier === 'low') expect(v.scale).toBeCloseTo(0.7, 1);
      else expect(v.scale).toBeGreaterThan(1.2);
    });
  }

  test('a tier change keeps what is on screen where it was', async ({
    page,
    app,
  }) => {
    await app.boot();
    const cssZoom = () =>
      page.evaluate(async () => {
        const { state } = await import('/js/appState.js');
        return state.zoom / state.viewScale;
      });
    await page.evaluate(async () =>
      (await import('/js/quality.js')).setTier('full')
    );
    await expect
      .poll(() =>
        page.evaluate(
          async () => (await import('/js/appState.js')).state.viewScale
        )
      )
      .toBeGreaterThan(1.2);
    const before = await cssZoom();
    await page.evaluate(async () =>
      (await import('/js/quality.js')).setTier('low')
    );
    await expect
      .poll(() =>
        page.evaluate(
          async () => (await import('/js/appState.js')).state.viewScale
        )
      )
      .toBeCloseTo(0.7, 1);
    expect(await cssZoom()).toBeCloseTo(before, 6);
  });
});
