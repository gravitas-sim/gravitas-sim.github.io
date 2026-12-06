// =============================================================================
// The share dialog says what a link carries, and keeps a world as a file
// -----------------------------------------------------------------------------
// The statement, the pinned kind, the time box and the file buttons are built
// when the dialog opens (js/worldShare.js). These tests use them the way a
// reader does: by keyboard, by touch and in Spanish, and read what the dialog
// and the page say. What a link rebuilds is proven in tests/worldShareLink.test.js.
// =============================================================================

import { readFile } from 'node:fs/promises';
import { test, expect } from './workflow.js';

const open = async (page, app) => {
  await app.railControl('shareBtn');
  await page.locator('#shareBtn').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#shareCarries')).toBeVisible();
};

test.describe('what a link carries', () => {
  test('by keyboard: the statement, the pinned kind and the time box', async ({
    page,
    app,
  }) => {
    await app.boot();
    await app.loadScenario('binary-pair');
    await app.waitForFrames(30);
    await open(page, app);

    const statement = page.locator('#shareCarries');
    await expect(statement).toContainText('This link carries');
    await expect(statement).toContainText('The seed');
    await expect(statement).toContainText('Not carried: trails, history');
    // A starting setup always opens at time 0, and the box says so.
    await expect(page.locator('#shareTime')).toBeDisabled();

    // Pinned, with Tab and Enter: the bodies, the settings and the clock, paused.
    await page.locator('#shareKindPinned').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#shareKindPinned')).toHaveAttribute(
      'aria-checked',
      'true'
    );
    await expect(statement).toContainText('objects, each with its position');
    await expect(statement).toContainText('The clock reading');
    await expect(statement).toContainText('It opens paused');
    await expect(page.locator('#shareTime')).toBeChecked();
    await expect(page.locator('#shareTime')).toBeDisabled();

    // Exact state with the time left out, then in.
    await page.locator('#shareKindFull').focus();
    await page.keyboard.press('Enter');
    await expect(statement).not.toContainText('The clock reading');
    await page.locator('#shareTime').focus();
    await page.keyboard.press('Space');
    await expect(statement).toContainText('The clock reading');
    await expect(statement).not.toContainText('It opens paused');

    // The link in the field is a link to this world and still under the limit.
    const url = await page.locator('#shareUrl').inputValue();
    expect(url).toMatch(/#\d[zr]/);
    await expect(page.locator('#shareMeta')).toContainText('characters');
  });

  test('in Spanish, from the same link', async ({ page, app }) => {
    await page.addInitScript(() =>
      window.localStorage.setItem('gravitas_locale', 'es')
    );
    await app.boot();
    await app.loadScenario('binary-pair');
    await open(page, app);
    await expect(page.locator('#shareCarries')).toContainText(
      'Este enlace lleva'
    );
    await expect(page.locator('#shareCarries')).toContainText(
      'No lleva: las estelas'
    );
    await expect(page.locator('#shareFileSave')).toHaveText(
      'Guardar en archivo'
    );
    await expect(page.locator('#shareKindPinned')).toContainText('Fijado');
  });

  test.describe('by touch', () => {
    test.use({ hasTouch: true });
    test('a tap chooses Pinned and the file buttons are there', async ({
      page,
      app,
    }) => {
      await app.boot();
      await app.loadScenario('binary-pair');
      await app.railControl('shareBtn');
      await page.locator('#shareBtn').tap();
      await expect(page.locator('#shareCarries')).toBeVisible();
      await page.locator('#shareKindPinned').tap();
      await expect(page.locator('#shareKindPinned')).toHaveAttribute(
        'aria-checked',
        'true'
      );
      await expect(page.locator('#shareFileSave')).toBeVisible();
      await expect(page.locator('#shareFileOpen')).toBeVisible();
    });
  });
});

test.describe('a world as a file', () => {
  test('Save to file, then Open a saved file brings the same world back', async ({
    page,
    app,
  }) => {
    await app.boot();
    await app.loadScenario('binary-pair', 'file-seed');
    await app.waitForFrames(30);
    await open(page, app);

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#shareFileSave').click(),
    ]);
    expect(download.suggestedFilename()).toMatch(
      /^gravitas-binary-pair-.+\.json$/
    );
    const record = JSON.parse(await readFile(await download.path(), 'utf8'));
    // What every build has always read, and the world's name.
    expect(Array.isArray(record.objects)).toBe(true);
    expect(record.objects.length).toBeGreaterThan(0);
    expect(record.settings).toBeTruthy();
    expect(record.world).toMatchObject({ v: 2, s: 'binary-pair' });
    expect(record.world.x.clock).toBeGreaterThan(0);

    // Another world, then the file.
    await page.keyboard.press('Escape');
    await app.loadScenario('solar-system');
    await open(page, app);
    await page.locator('#shareFileInput').setInputFiles(await download.path());
    await expect(page.locator('#gravitasToast')).toContainText(
      /Opened a saved world: .*seed /
    );
    // The dialog gives way to the world.
    await expect(page.locator('#shareCarries')).toBeHidden();
  });

  test('a file that is not a saved world is refused in words, and a newer one with a way out', async ({
    page,
    app,
  }, testInfo) => {
    await app.boot();
    await app.loadScenario('binary-pair');
    await open(page, app);
    await page.locator('#shareFileInput').setInputFiles({
      name: 'not-a-world.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"hello":1}'),
    });
    await expect(page.locator('#gravitasToast')).toHaveText(
      'That file is not a saved Gravitas world.'
    );

    const newer = {
      settings: {},
      objects: [],
      world: { v: 9, s: 'binary-pair', seed: 'abc' },
    };
    await page.locator('#shareFileInput').setInputFiles({
      name: 'newer.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(newer)),
    });
    await expect(page.locator('#gravitasToast')).toContainText(
      /made by a newer version of Gravitas.*Share or Save to file/
    );
    testInfo.annotations.push({ type: 'checked', description: 'words' });
  });
});
