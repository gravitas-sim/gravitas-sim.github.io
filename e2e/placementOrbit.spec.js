// =============================================================================
// Placing a body and setting up an orbit, in a browser (docs/placing-bodies.md)
// -----------------------------------------------------------------------------
// One launch vector per gesture on every input, the mass shown before the press
// and never random unless asked, the preview on touch, and the Orbit helper:
// placed through placeBody, refused with its reason where the pair is not
// supported, and reachable and operable by keyboard.
// =============================================================================

import { test, expect } from './workflow.js';

/**
 * Boot with the quality tier pinned. On 'auto' a loaded machine demotes the
 * tier mid-test and the canvas backing store changes size (0.7 of native), so
 * the same 60 px drag is 42 or 85 world units on either side of the change:
 * the launch numbers then report the machine, not the placement.
 */
async function boot(app, page) {
  await app.boot();
  await page.evaluate(async () => {
    (await import('/js/ui.js')).SETTINGS.quality_tier = 'full';
  });
  await page.evaluate(
    () => new Promise(r => window.requestAnimationFrame(() => r()))
  );
}

const emptySky = app => app.emptyWorld('placement', { run: false });

/** Arm a type through the rail's own picker (as e2e/bodyPlacement.spec.js). */
async function armType(page, type) {
  const trigger = page.locator('#objectTypeBtn');
  await expect(async () => {
    if (!(await trigger.isVisible()))
      await page.locator('#mobileMenuToggle').click({ timeout: 2000 });
    await trigger.click({ timeout: 2000 });
  }).toPass({ timeout: 20_000 });
  await page.locator(`#objectTypePicker [data-object-type="${type}"]`).click();
}

const newest = (page, list) =>
  page.evaluate(async which => {
    const p = await import('/js/physics.js');
    const b = (p[which] || []).at(-1);
    return b
      ? {
          x: b.pos.x,
          y: b.pos.y,
          vx: b.vel.x,
          vy: b.vel.y,
          mass: b.mass,
          massInEarths: b.massInEarths,
        }
      : null;
  }, list);

/** A finger down, moved and lifted, held long enough to arm a touch drag. */
async function touchThrow(page, from, to, { onHeld } = {}) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type, points) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  await send('touchStart', [{ x: from.x, y: from.y }]);
  // The long press arms the drag: wait for the page to say so, not for a time.
  await expect
    .poll(() =>
      page.evaluate(
        async () => (await import('/js/appState.js')).state.adding_mass
      )
    )
    .toBe(true);
  const steps = 6;
  for (let i = 1; i <= steps; i++)
    await send('touchMove', [
      {
        x: from.x + ((to.x - from.x) * i) / steps,
        y: from.y + ((to.y - from.y) * i) / steps,
      },
    ]);
  if (onHeld) await onHeld();
  await send('touchEnd', []);
}

test.describe('one launch vector per gesture', () => {
  test('a mouse drag and a touch drag of the same length release the same velocity', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await armType(page, 'Planet');
    // The launch vector as it was handed to the body, read at the moment of
    // placement (the placement event), not later.
    await page.evaluate(async () => {
      const { state } = await import('/js/appState.js');
      // What the drag had drawn when the finger lifted (the browser delivers
      // touch moves on its own schedule, so this is read, not assumed).
      document.getElementById('simulationCanvas').addEventListener(
        'touchend',
        () => {
          window.__lifted = {
            start: { ...state.add_start_world },
            at: { ...state.dragCurrent },
          };
        },
        true
      );
      window.__launched = [];
      window.addEventListener('gravitasObjectPlaced', e =>
        window.__launched.push({
          vx: e.detail.object.vel.x,
          vy: e.detail.object.vel.y,
        })
      );
    });
    const box = await page.locator('#simulationCanvas').boundingBox();
    const from = { x: box.x + box.width * 0.4, y: box.y + box.height * 0.5 };
    const to = { x: from.x + 60, y: from.y + 20 };
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 6 });
    await page.mouse.up();
    // Somewhere else: a press on the planet just placed would select it.
    const from2 = { x: from.x, y: from.y + 90 };
    const to2 = { x: to.x, y: to.y + 90 };
    const before = await page.evaluate(
      async () => (await import('/js/physics.js')).planets.length
    );
    await touchThrow(page, from2, to2);
    const after = await page.evaluate(
      async () => (await import('/js/physics.js')).planets.length
    );
    expect(after).toBe(before + 1);
    const [mouse, touch] = await page.evaluate(() => window.__launched);
    // The touch release is the launch rule applied to the last point the drag
    // drew: 1.5 times it, exactly.
    const lifted = await page.evaluate(() => window.__lifted);
    expect(touch.vx).toBeCloseTo((lifted.at.x - lifted.start.x) * 1.5, 9);
    expect(touch.vy).toBeCloseTo((lifted.at.y - lifted.start.y) * 1.5, 9);
    // The drag was 60 px right and 20 px down: 1.5 times it, in world units.
    expect(mouse.vx).toBeCloseTo(90, 9);
    // ... and it is the drag times the one scale (js/preview.js).
    const scale = await page.evaluate(
      async () => (await import('/js/preview.js')).LAUNCH_SCALE
    );
    expect(scale).toBe(1.5);
  });
});

test.describe('the chosen mass', () => {
  test('the pill shows the mass and its unit before the press; nothing is random', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await armType(page, 'Planet');
    const input = page.locator('#placementMass');
    await expect(input).toBeVisible();
    await expect(input).toHaveValue('1');
    await expect(page.locator('#placementMassUnit')).toHaveText(/Earth/);
    await expect(page.locator('#placementMassReason')).not.toBeEmpty();
    await expect(page.locator('#placementMassRandom')).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    const box = await page.locator('#simulationCanvas').boundingBox();
    for (const dx of [40, 70]) {
      await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
      await page.mouse.down();
      await page.mouse.move(
        box.x + box.width * 0.3 + dx,
        box.y + box.height * 0.5,
        { steps: 4 }
      );
      await page.mouse.up();
    }
    const body = await newest(page, 'planets');
    expect(body.massInEarths).toBeCloseTo(1, 9);
  });

  test('an edit in the pill is the mass placed; Random mass shows the value it will use', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await armType(page, 'Planet');
    const input = page.locator('#placementMass');
    await input.fill('2.5');
    await input.press('Enter');
    await expect(input).toHaveValue('2.5');
    const box = await page.locator('#simulationCanvas').boundingBox();
    const at = { x: box.x + box.width * 0.3, y: box.y + box.height * 0.5 };
    await page.mouse.move(at.x, at.y);
    await page.mouse.down();
    await page.mouse.move(at.x + 50, at.y, { steps: 4 });
    await page.mouse.up();
    expect((await newest(page, 'planets')).massInEarths).toBeCloseTo(2.5, 9);

    await page.locator('#placementMassRandom').click();
    await expect(page.locator('#placementMassRandom')).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    const shown = Number(await input.inputValue());
    await page.mouse.move(at.x, at.y + 40);
    await page.mouse.down();
    await page.mouse.move(at.x + 50, at.y + 40, { steps: 4 });
    await page.mouse.up();
    const placed = (await newest(page, 'planets')).massInEarths;
    expect(Math.abs(placed - shown) / shown).toBeLessThan(1e-3);
  });
});

test.describe('the preview on touch, at phone width', () => {
  test.use({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });

  test('a held finger draws the engine path, and the line says what it assumes', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await page.evaluate(async () => {
      const place = await import('/js/placement.js');
      place.placeBody({ x: 0, y: 0 }, { x: 0, y: 0 }, 'Star');
    });
    await armType(page, 'Planet');
    const box = await page.locator('#simulationCanvas').boundingBox();
    const from = { x: box.x + box.width * 0.5, y: box.y + box.height * 0.6 };
    const to = { x: from.x + 40, y: from.y - 30 };
    let held = null;
    await touchThrow(page, from, to, {
      onHeld: async () => {
        // The preview's code is fetched on the first armed press.
        await expect
          .poll(() =>
            page.evaluate(
              async () =>
                (await import('/js/preview.js')).getOrbitPreview() !== null
            )
          )
          .toBe(true);
        held = await page.evaluate(async () => {
          const pv = await import('/js/preview.js');
          const p = pv.getOrbitPreview();
          return p
            ? {
                points: p.points.length,
                groups: p.groups,
                horizon: p.horizon,
              }
            : null;
        });
      },
    });
    expect(held).not.toBeNull();
    expect(held.points).toBeGreaterThan(20);
    expect(held.groups).toContain('core');
    expect((await newest(page, 'planets')).vx).not.toBe(0);
  });
});

test.describe('Orbit this body', () => {
  /** Open the helper from the rail's picker, as a reader does. */
  async function openHelper(page) {
    const type = page.locator('#objectTypeBtn');
    await expect(async () => {
      if (!(await type.isVisible()))
        await page.locator('#mobileMenuToggle').click({ timeout: 2000 });
      await type.click({ timeout: 2000 });
      await page.locator('#orbitHelperBtn').click({ timeout: 2000 });
    }).toPass({ timeout: 20_000 });
    await expect(page.locator('#orbitHelperDialog')).toBeVisible();
  }

  test('places a circular orbit about a star under one-way gravity, with G M', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    const G = await page.evaluate(async () => {
      const place = await import('/js/placement.js');
      const { SETTINGS } = await import('/js/appState.js');
      SETTINGS.mutual_gravity = false;
      place.placeBody({ x: 0, y: 0 }, { x: 0, y: 0 }, 'Star', 1);
      return SETTINGS.gravitational_constant;
    });
    await openHelper(page);
    await page.locator('#orbitHelper-type').selectOption('Planet');
    await page.locator('#orbitHelper-a').fill('100');
    await expect(page.locator('#orbitHelper-status')).toContainText(
      /Only .* pulls/
    );
    await page.locator('#orbitHelper-place').click();
    const p = await newest(page, 'planets');
    const star = await newest(page, 'stars');
    const r = Math.hypot(p.x - star.x, p.y - star.y);
    expect(r).toBeCloseTo(100, 9);
    // The speed about a star of M = 1 (simulation units): sqrt(G M / r).
    expect(Math.hypot(p.vx - star.vx, p.vy - star.vy)).toBeCloseTo(
      Math.sqrt((G * star.mass) / 100),
      9
    );
  });

  test('is refused, with the reason, where the primary does not pull on the type; no setting changes', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await page.evaluate(async () => {
      const place = await import('/js/placement.js');
      const { SETTINGS } = await import('/js/appState.js');
      SETTINGS.mutual_gravity = false;
      place.placeBody({ x: 0, y: 0 }, { x: 0, y: 0 }, 'Planet', 1);
    });
    await openHelper(page);
    await page.locator('#orbitHelper-type').selectOption('Planet');
    await expect(page.locator('#orbitHelper-status')).toContainText(
      /does not pull on a (rocky )?planet in this scene.s gravity model/
    );
    await expect(page.locator('#orbitHelper-status')).toContainText(
      /Mutual Gravity/
    );
    await expect(page.locator('#orbitHelper-place')).toBeDisabled();
    const mutual = await page.evaluate(
      async () => (await import('/js/appState.js')).SETTINGS.mutual_gravity
    );
    expect(mutual).toBe(false);
  });

  test('is reachable and operable by keyboard alone', async ({ page, app }) => {
    await boot(app, page);
    await emptySky(app);
    await page.evaluate(async () => {
      const place = await import('/js/placement.js');
      place.placeBody({ x: 0, y: 0 }, { x: 0, y: 0 }, 'Star', 1);
    });
    await page.locator('#objectTypeBtn').focus();
    await page.keyboard.press('Enter');
    await page.locator('#orbitHelperBtn').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#orbitHelperDialog')).toBeVisible();
    await expect(page.locator('#orbitHelper-primary')).toBeFocused();
    await page.locator('#orbitHelper-type').selectOption('Planet');
    await page.locator('#orbitHelper-place').focus();
    await page.keyboard.press('Enter');
    expect(await newest(page, 'planets')).not.toBeNull();
    await page.keyboard.press('Escape');
    await expect(page.locator('#orbitHelperDialog')).toBeHidden();
  });
});

test.describe('after a placement and in the helper (review fixes)', () => {
  test('with Random mass on, the pill shows the next seeded value after each placement', async ({
    page,
    app,
  }) => {
    await boot(app, page);
    await emptySky(app);
    await armType(page, 'Planet');
    await page.locator('#placementMassRandom').click();
    const input = page.locator('#placementMass');
    const box = await page.locator('#simulationCanvas').boundingBox();
    const seen = [];
    for (const dy of [0, 60, 120]) {
      const shown = Number(await input.inputValue());
      await page.mouse.move(
        box.x + box.width * 0.3,
        box.y + box.height * 0.3 + dy
      );
      await page.mouse.down();
      await page.mouse.move(
        box.x + box.width * 0.3 + 40,
        box.y + box.height * 0.3 + dy,
        { steps: 3 }
      );
      await page.mouse.up();
      const placed = (await newest(page, 'planets')).massInEarths;
      expect(Math.abs(placed - shown) / shown).toBeLessThan(1e-3);
      seen.push(shown);
    }
    expect(new Set(seen).size).toBe(3);
  });

  async function openHelperWithStar(page, app) {
    await boot(app, page);
    await emptySky(app);
    await page.evaluate(async () => {
      const place = await import('/js/placement.js');
      const { SETTINGS } = await import('/js/appState.js');
      SETTINGS.mutual_gravity = false;
      place.placeBody({ x: 0, y: 0 }, { x: 0, y: 0 }, 'Star', 1);
    });
    const type = page.locator('#objectTypeBtn');
    await expect(async () => {
      if (!(await type.isVisible()))
        await page.locator('#mobileMenuToggle').click({ timeout: 2000 });
      await type.click({ timeout: 2000 });
      await page.locator('#orbitHelperBtn').click({ timeout: 2000 });
    }).toPass({ timeout: 20_000 });
    await expect(page.locator('#orbitHelperDialog')).toBeVisible();
  }

  test('an unreadable eccentricity or bearing shows an error and disables Place', async ({
    page,
    app,
  }) => {
    await openHelperWithStar(page, app);
    await page.locator('#orbitHelper-type').selectOption('Planet');
    await expect(page.locator('#orbitHelper-place')).toBeEnabled();
    for (const field of ['e', 'bearing']) {
      await page.locator(`#orbitHelper-${field}`).fill('0,5x');
      await expect(page.locator(`#orbitHelper-${field}`)).toHaveAttribute(
        'aria-invalid',
        'true'
      );
      await expect(page.locator('#orbitHelper-place')).toBeDisabled();
      await expect(page.locator('#orbitHelper-status')).toContainText(
        /number/i
      );
      await page.locator(`#orbitHelper-${field}`).fill('');
      await expect(page.locator('#orbitHelper-place')).toBeEnabled();
    }
  });

  test('changing the type keeps focus on the type select', async ({
    page,
    app,
  }) => {
    await openHelperWithStar(page, app);
    await page.locator('#orbitHelper-type').focus();
    await page.locator('#orbitHelper-type').selectOption('GasGiant');
    await expect(page.locator('#orbitHelper-type')).toBeFocused();
  });

  test('Place with Random mass on shows the next draw in the dialog, and the live region is not rewritten per keystroke', async ({
    page,
    app,
  }) => {
    await openHelperWithStar(page, app);
    await page.locator('#orbitHelper-type').selectOption('Planet');
    await page.locator('#orbitHelper-random').check();
    const mass = page.locator('#orbitHelper-mass');
    const first = await mass.inputValue();
    await page.locator('#orbitHelper-place').click();
    await expect(mass).not.toHaveValue(first);
    // Typing a size changes the speed line but not what is spoken.
    const live = page.locator('#orbitHelper-live');
    const before = await live.textContent();
    await page.locator('#orbitHelper-a').fill('120');
    await page.locator('#orbitHelper-a').fill('130');
    expect(await live.textContent()).toBe(before);
    await expect(live).not.toBeEmpty();
  });
});
