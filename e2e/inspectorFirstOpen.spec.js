// The first selection after load opens the inspector already filled: the
// Follow button does not move while the panel finishes painting, so a press
// on it lands on Follow.
import { test, expect } from './fixtures.js';

for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 844 }],
]) {
  test(`Follow stays put on the first selection (${name})`, async ({
    page,
    app,
  }) => {
    await page.setViewportSize(viewport);
    await app.boot();
    await app.loadScenario('solar-system');
    await app.waitForFrames(10);
    // Record the button's vertical place and size on every frame from the
    // selection on (the horizontal place is not what moves a press).
    await page.evaluate(() => {
      window.__followBoxes = [];
      const tick = () => {
        const b = document.getElementById('inspectorFollow');
        const card = document.getElementById('objectInspector');
        if (b && card.classList.contains('visible')) {
          const r = b.getBoundingClientRect();
          window.__followBoxes.push(`${r.y},${r.width},${r.height}`);
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    });
    await page.evaluate(async () => {
      const { planets } = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      ui.showObjectInspector(planets[0], 'Planet');
    });
    await expect(page.locator('#objectInspector')).toBeVisible();
    await app.waitForFrames(30);
    const boxes = await page.evaluate(() => window.__followBoxes);
    expect(boxes.length).toBeGreaterThan(3);
    expect([...new Set(boxes)]).toHaveLength(1);
  });
}
