// =============================================================================
// Editing a body from the inspector: typed, staged, checked, undone
// -----------------------------------------------------------------------------
// Mass, position and velocity are typed with units in the form under the mass
// row. They are held until Apply; Escape and Cancel drop them; a refused value
// names its limit on its own field; a typed mass past a threshold says what the
// body will become before Apply; Apply is one Undo entry. Walked from the
// keyboard in both languages and, at 375 px, by single taps.
// =============================================================================

import { test, expect } from './workflow.js';

async function boot(page, app, locale) {
  await page.addInitScript(l => {
    try {
      window.localStorage.setItem('gravitas_locale', l);
    } catch {
      /* the test then runs in English */
    }
  }, locale);
  await app.boot();
  await app.loadScenario('solar-system', null, { run: false });
  // A planet is too small to hit by the pixel in this scene; the inspector's
  // own entry point is what a click or the Bodies list reaches.
  const picked = await page.evaluate(async () => {
    const p = await import('/js/physics.js');
    const ui = await import('/js/ui.js');
    const body = p.planets.find(b => b.alive !== false);
    ui.showObjectInspector(body, 'Planet');
    return { id: body.id, mass: body.mass };
  });
  await expect(page.locator('#bodyEditToggle')).toBeVisible();
  return picked;
}

const typeInto = async (page, id, text) => {
  const field = page.locator(`#bodyEdit-${id}`);
  await field.fill('');
  await field.pressSequentially(text);
};

for (const locale of ['en', 'es']) {
  test(`a body is edited from the keyboard, staged and undone (${locale})`, async ({
    page,
    app,
  }) => {
    const picked = await boot(page, app, locale);
    const toggle = page.locator('#bodyEditToggle');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#bodyEditPanel')).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#bodyEdit-mass')).toBeFocused();

    // A refusal names the limit and sits on its own field.
    await typeInto(page, 'mass', 'abc');
    await page.keyboard.press('Enter');
    const err = page.locator('#bodyEdit-mass-error');
    await expect(err).toBeVisible();
    await expect(page.locator('#bodyEdit-mass')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await expect(page.locator('#bodyEdit-mass')).toHaveAttribute(
      'aria-describedby',
      'bodyEdit-mass-error'
    );
    await typeInto(page, 'mass', '9999999');
    await page.keyboard.press('Enter');
    await expect(err).toContainText(
      '0.001'.replace('.', locale === 'es' ? ',' : '.')
    );

    // Past the planet threshold the change of kind is said before Apply.
    await typeInto(page, 'mass', locale === 'es' ? '12,5' : '12.5');
    const says = page.locator('#bodyEditSays');
    await expect(says).toContainText(
      locale === 'es' ? 'gigante gaseoso' : 'gas giant'
    );
    // Nothing has changed yet.
    expect((await app.selection()).mass).toBe(picked.mass);

    // Escape drops it: the body is as it was and focus is back on Edit.
    await page.keyboard.press('Escape');
    await expect(page.locator('#bodyEditPanel')).toBeHidden();
    await expect(toggle).toBeFocused();
    expect((await app.selection()).mass).toBe(picked.mass);

    // Reopen, type again, Apply with Enter: one change of kind.
    await page.keyboard.press('Enter');
    await typeInto(page, 'mass', locale === 'es' ? '12,5' : '12.5');
    await page.keyboard.press('Enter');
    await expect
      .poll(async () => (await app.selection())?.type)
      .toBe('GasGiant');
    await expect(page.locator('#bodyEditPanel')).toBeHidden();

    // Z undoes it, exactly: the planet is back in the planet list, with its
    // own mass, and the gas giant is gone.
    await page.keyboard.press('z');
    await expect
      .poll(() =>
        page.evaluate(async id => {
          const p = await import('/js/physics.js');
          const back = p.planets.find(b => b.id === id && b.alive !== false);
          const stray = p.gas_giants.some(
            b => b.id === id && b.alive !== false
          );
          return back && !stray ? back.mass : null;
        }, picked.id)
      )
      .toBe(picked.mass);
  });
}

test('the editor is reached and used by single taps at 375 px', async ({
  page,
  app,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await boot(page, app, 'en');
  await page.locator('#bodyEditToggle').click();
  await expect(page.locator('#bodyEditPanel')).toBeVisible();
  for (const selector of [
    '#bodyEditToggle',
    '#bodyEdit-mass',
    '#bodyEdit-x',
    '#bodyEdit-vy',
    '#bodyEditApply',
    '#bodyEditCancel',
  ]) {
    const box = await page.locator(selector).boundingBox();
    expect(box.height, selector).toBeGreaterThanOrEqual(44);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true);
  await page.locator('#bodyEditCancel').click();
  await expect(page.locator('#bodyEditPanel')).toBeHidden();
});
