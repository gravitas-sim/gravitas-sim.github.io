// =============================================================================
// The sandbox and the lessons, both ways
// -----------------------------------------------------------------------------
// Opening a lesson over a world the reader made says what happens to it and
// gives it back; from a lesson, "Explore this scene freely" opens a copy to
// play with, and "Back to the investigation" returns the lesson's scene exactly.
//
// The claims here are about state, so the comparisons are field by field on the
// full-state capture (the same payload an undo, a share link and a controlled
// run are made from), not on a few named quantities. Trails and the timeline
// recording are the named exceptions: see js/lesson/branchContract.js.
// =============================================================================

import { test, expect } from './fixtures.js';

/** A world of the reader's own, paused, with a chosen camera and body. */
async function buildWorld(page) {
  return page.evaluate(async () => {
    const p = await import('/js/physics.js');
    const { state } = await import('/js/appState.js');
    for (const list of [
      p.stars,
      p.planets,
      p.gas_giants,
      p.asteroids,
      p.comets,
      p.bh_list,
      p.neutron_stars,
      p.white_dwarfs,
    ])
      list.length = 0;
    const star = new p.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 2);
    star.name = 'Reader Star';
    p.stars.push(star);
    for (const [i, r] of [220, 380].entries()) {
      const v = Math.sqrt((2 * star.mass) / r);
      const planet = new p.Planet({ x: r, y: 0 }, { x: 0, y: v }, 1);
      planet.name = `Reader World ${i + 1}`;
      p.planets.push(planet);
    }
    p.bumpWorldGeneration();
    state.paused = true;
    state.zoom = 1.9;
    state.pan = { x: 40, y: -25 };
    return [star.name, 'Reader World 1', 'Reader World 2'];
  });
}

const census = page =>
  page.evaluate(async () => {
    const { allBodies } = await import('/js/lessonScene.js');
    return allBodies().map(o => o.name);
  });

/** Everything the contract names, in one object: the full-state capture plus what it leaves beside it. */
const snapshot = (page, { stageOwned = true } = {}) =>
  page.evaluate(async keepStageFlags => {
    const { captureSandbox, surfaceClasses } =
      await import('/js/lessonScene.js');
    const { state, SETTINGS } = await import('/js/appState.js');
    const payload = captureSandbox();
    // How the settings are split between "as built" (d) and "changed since"
    // (a) is how the link is written, not what the settings are: the settings
    // themselves are compared as a whole below.
    delete payload.a;
    delete payload.d;
    // A lesson stage marks its bodies persistent; the copy's are ordinary.
    if (!keepStageFlags) for (const b of payload.b) delete b.persistent;
    return {
      payload,
      settings: JSON.parse(JSON.stringify(SETTINGS)),
      selected: state.selectedObject?.object?.id ?? null,
      paused: state.paused,
      camera: { zoom: state.zoom, pan: { ...state.pan } },
      surface: surfaceClasses(),
    };
  }, stageOwned);

const compare = (page, a, b, ignore = []) =>
  page.evaluate(
    async ([x, y, skip]) => {
      const { compareWorlds } = await import('/js/lesson/branchContract.js');
      return compareWorlds(x, y, { ignore: skip });
    },
    [a, b, ignore]
  );

const openLesson = async (page, id) => {
  await page.evaluate(async lesson => {
    const loader = await import('/js/investigationsLoader.js');
    const mod = await loader.ensureInvestigations();
    await mod.openInvestigation(lesson);
  }, id);
  await expect(page.locator('#investigationPanel')).toBeVisible();
};

const boot = async (page, app, locale = 'en') => {
  await app.boot();
  await page.waitForFunction(() => window.splashScreenEnded === true);
  if (locale !== 'en')
    await page.evaluate(async l => {
      const i18n = await import('/js/i18n/index.js');
      await i18n.setLocale(l, { persist: true });
    }, locale);
};

/** The copy is offered from the panel's More, which is closed until it is opened. */
const openMore = page =>
  page.evaluate(() => {
    document.getElementById('investigationMore').open = true;
  });

const quiet = page =>
  page.evaluate(async () => {
    const { state } = await import('/js/appState.js');
    state.paused = true;
  });

const progress = page =>
  page.evaluate(() => {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      out[k] = localStorage.getItem(k);
    }
    return out;
  });

test.describe('opening a lesson over a world', () => {
  test('the full state is equal before a lesson opens and after it closes', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    // Selection is part of what is kept.
    await page.evaluate(async () => {
      const { allBodies, selectBody } = await import('/js/lessonScene.js');
      selectBody(allBodies().find(b => b.name === 'Reader World 2'));
    });
    const before = await snapshot(page);
    expect(before.selected).not.toBeNull();
    // An undo entry the reader had: named as not kept, because the world it
    // describes is rebuilt by the restore.
    const undoDepth = () =>
      page.evaluate(async () => {
        const c = await import('/js/controls.js');
        return c.historyStack().undoStack.length;
      });
    await page.evaluate(async () => {
      const c = await import('/js/controls.js');
      const { allBodies } = await import('/js/lessonScene.js');
      c.recordPlacement(allBodies()[1]);
    });
    expect(await undoDepth()).toBe(1);

    await openLesson(page, 'black-holes');
    await quiet(page);
    await page.locator('#investigationClose').click();
    await expect(page.locator('#investigationPanel')).toBeHidden();
    await expect.poll(() => census(page)).toContain('Reader Star');
    await quiet(page);

    const after = await snapshot(page);
    expect(await compare(page, before, after)).toEqual([]);
    expect(await undoDepth()).toBe(0);
  });

  test('one line says the world is kept, and says so for an empty one too', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    await openLesson(page, 'black-holes');
    const note = page.locator('#gravitasToast');
    await expect(note).toHaveText(
      'Your world is kept. It comes back when you close the investigation.'
    );
    await expect(note).toHaveAttribute('role', 'status');
    // No dialog stands in the way.
    await expect(page.locator('[aria-modal="true"]:visible')).toHaveCount(0);
    await page.locator('#investigationClose').click();

    // An empty canvas has nothing to keep and says that instead.
    await page.evaluate(async () => {
      const p = await import('/js/physics.js');
      for (const list of [
        p.stars,
        p.planets,
        p.gas_giants,
        p.asteroids,
        p.comets,
        p.bh_list,
        p.neutron_stars,
        p.white_dwarfs,
      ])
        list.length = 0;
      p.bumpWorldGeneration();
    });
    await openLesson(page, 'black-holes');
    await expect(note).toContainText('nothing to bring back');
    await expect(note).not.toContainText('is kept');
  });

  test('the recording of the world that was left is never put back', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    const recorded = await page.evaluate(async () => {
      const tl = await import('/js/timeline.js');
      tl.resetTimeline();
      for (let i = 0; i < 4; i++) tl.recordFrame();
      return tl.getFrameCount();
    });
    expect(recorded).toBeGreaterThan(0);

    const scrubbedNames = () =>
      page.evaluate(async () => {
        const tl = await import('/js/timeline.js');
        const { allBodies } = await import('/js/lessonScene.js');
        const n = tl.getFrameCount();
        if (n > 0) tl.scrubTo(n - 1);
        const names = allBodies().map(b => b.name);
        if (n > 0) tl.returnToLive();
        return { frames: n, names };
      });

    await openLesson(page, 'black-holes');
    await quiet(page);
    const during = await scrubbedNames();
    // Whatever was recorded since is the lesson's own; nothing is the reader's.
    expect(during.names.some(n => /Reader/.test(n))).toBe(false);
    await page.locator('#investigationClose').click();
    await expect.poll(() => census(page)).toContain('Reader Star');
    await quiet(page);
    const after = await scrubbedNames();
    expect(after.names.some(n => /Orbiter|Black Hole/.test(n))).toBe(false);
  });
});

test.describe('exploring a copy of a lesson scene', () => {
  test('branch and return give the lesson its scene exactly', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    const mine = await buildWorld(page);
    await openLesson(page, 'black-holes');
    // The reader's context inside the lesson: a view, a selected body, a pause.
    await page.evaluate(async () => {
      const { allBodies, selectBody } = await import('/js/lessonScene.js');
      const { state } = await import('/js/appState.js');
      state.zoom = 2.4;
      state.pan = { x: 33, y: -12 };
      // A view the reader chose, which no fit may take back.
      state.cameraTouchedAt = Date.now();
      selectBody(allBodies()[1]);
      state.paused = true;
    });
    const lessonStep = await page
      .locator('#investigationBody .inv-step-title')
      .first()
      .innerText();
    const before = await snapshot(page);
    const beforeLoose = await snapshot(page, { stageOwned: false });
    // Opening More is the reader's own disclosure memory, not the lesson's record.
    await openMore(page);
    await page.evaluate(() => 0);
    const stored = await progress(page);

    await openMore(page);
    await page
      .getByRole('button', { name: 'Explore this scene freely' })
      .click();
    await expect(page.locator('#investigationPanel')).toBeHidden();
    const bar = page.locator('#explorationBar');
    await expect(bar).toBeVisible();
    await expect(bar.locator('p')).toContainText(
      `Exploring a copy of ${lessonStep} from Black Holes by the Numbers`
    );
    await expect(
      bar.getByRole('button', { name: 'Back to the investigation' })
    ).toBeVisible();
    await expect(
      bar.getByRole('button', { name: 'Keep this world' })
    ).toBeVisible();

    // The copy has the locks released, and is the lesson's scene as it stood.
    const inCopy = await snapshot(page, { stageOwned: false });
    expect(inCopy.settings.interactive_add).toBe(true);
    // Everything but the settings (the lesson's locks are let go) is as the lesson stood.
    expect(await compare(page, beforeLoose, inCopy, ['settings'])).toEqual([]);
    expect(inCopy.camera).toEqual(before.camera);
    expect(inCopy.paused).toBe(before.paused);
    expect(inCopy.selected).toBe(before.selected);

    // Play: run it, move the camera, add and remove a body. None of it is the lesson's.
    await page.evaluate(async () => {
      const p = await import('/js/physics.js');
      const { state } = await import('/js/appState.js');
      state.paused = false;
      for (let n = 0; n < 300; n++) p.updatePhysics(1 / 60);
      state.paused = true;
      state.zoom = 0.7;
      p.asteroids.pop();
      p.bumpWorldGeneration();
    });
    // Progress is byte-identical after free exploration.
    expect(await progress(page)).toEqual(stored);

    await bar
      .getByRole('button', { name: 'Back to the investigation' })
      .click();
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect(
      page.locator('#investigationBody .inv-step-title').first()
    ).toHaveText(lessonStep);
    await expect(bar).toBeHidden();
    await quiet(page);

    const after = await snapshot(page);
    expect(await compare(page, before, after)).toEqual([]);
    // The lesson's own settings, locks included, are as they were.
    expect(after.settings.interactive_add).toBe(
      before.settings.interactive_add
    );

    // Closing the lesson still gives back the reader's own world, not the copy.
    await page.locator('#investigationClose').click();
    await expect.poll(() => census(page)).toEqual(mine);
  });

  test('a scenario step returns exactly too', async ({ page, app }) => {
    test.slow();
    await boot(page, app);
    // Kepler's laws builds the step's world from a scenario, not a stage.
    await openLesson(page, 'keplers-laws');
    await quiet(page);
    await page.evaluate(async () => {
      const { state } = await import('/js/appState.js');
      state.zoom = 1.3;
      state.pan = { x: -20, y: 15 };
      state.cameraTouchedAt = Date.now();
    });
    const before = await snapshot(page);
    await openMore(page);
    await page.locator('#investigationExplore').click();
    await expect(page.locator('#explorationBar')).toBeVisible();
    await page.evaluate(async () => {
      const p = await import('/js/physics.js');
      for (let n = 0; n < 200; n++) p.updatePhysics(1 / 60);
    });
    await page
      .getByRole('button', { name: 'Back to the investigation' })
      .click();
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await quiet(page);
    const after = await snapshot(page);
    expect(await compare(page, before, after)).toEqual([]);
  });

  test('keep this world makes the copy the ordinary sandbox world', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    await openLesson(page, 'black-holes');
    await openMore(page);
    await page
      .getByRole('button', { name: 'Explore this scene freely' })
      .click();
    const copyNames = await census(page);
    await page.getByRole('button', { name: 'Keep this world' }).click();
    await expect(page.locator('#explorationBar')).toBeHidden();
    expect(await census(page)).toEqual(copyNames);

    // The lesson stays where it was: it opens again, and this world is the
    // one it now keeps and gives back.
    await openLesson(page, 'black-holes');
    await expect(page.locator('#gravitasToast')).toContainText('is kept');
    await page.locator('#investigationClose').click();
    await expect.poll(() => census(page)).toEqual(copyNames);
  });

  test('focus goes to the lesson on return, and the bar follows the language', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    await openLesson(page, 'black-holes');
    await openMore(page);
    await page.locator('#investigationExplore').click();
    const bar = page.locator('#explorationBar');
    await expect(bar).toBeVisible();
    await expect(bar.locator('p')).toContainText('Exploring a copy of');
    // A switch of language rewrites the bar's titles too, not only its words.
    await page.evaluate(async () => {
      const i18n = await import('/js/i18n/index.js');
      await i18n.setLocale('es', { persist: true });
    });
    await expect(bar.locator('p')).toContainText('Explorando una copia de');
    await expect(bar.locator('p')).not.toContainText(
      'Black Holes by the Numbers'
    );
    await bar.locator('#explorationBack').click();
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect(page.locator('#investigationTitle')).toBeFocused();
  });

  test('a lesson’s reset keeps its meaning', async ({ page, app }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    await openLesson(page, 'black-holes');
    const first = await census(page);
    await page.evaluate(async () => {
      const p = await import('/js/physics.js');
      p.asteroids.pop();
    });
    expect((await census(page)).length).toBe(first.length - 1);
    await page.locator('#investigationResetScenario').click();
    await expect
      .poll(async () => (await census(page)).length)
      .toBe(first.length);
  });

  test('a scenario loaded in the copy ends the exploration', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await buildWorld(page);
    await openLesson(page, 'black-holes');
    await openMore(page);
    await page
      .getByRole('button', { name: 'Explore this scene freely' })
      .click();
    await expect(page.locator('#explorationBar')).toBeVisible();
    await page.evaluate(() =>
      window.dispatchEvent(new window.CustomEvent('gravitasSimulationReset'))
    );
    await expect(page.locator('#explorationBar')).toBeHidden();
  });
});

test.describe('the copy is withheld where an answer is held', () => {
  test('a step that holds an answer back does not offer it', async ({
    page,
    app,
  }) => {
    test.slow();
    await boot(page, app);
    await openLesson(page, 'keplers-laws');
    // The first step holds nothing: the copy is offered.
    await expect(page.locator('#investigationExplore')).not.toHaveAttribute(
      'aria-disabled',
      'true'
    );
    // Walk to the first step that holds an answer.
    const held = page.locator('#investigationPanel[data-answer-held]');
    for (let i = 0; i < 12 && !(await held.count()); i++) {
      const next = page.locator('#investigationNext');
      if (await next.isDisabled()) break;
      await next.click();
    }
    await expect(held).toHaveCount(1);
    const button = page.locator('#investigationExplore');
    // Dimmed, not disabled: it stays reachable by keyboard, so its reason can be read, and pressing it does nothing.
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await openMore(page);
    await button.focus();
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#explorationBar')).toHaveCount(0);
    await expect(page.locator('#investigationExploreWhy')).toContainText(
      'would show the answer'
    );
    expect(await page.locator('#explorationBar').count()).toBe(0);
  });
});

for (const locale of ['en', 'es'])
  for (const [name, size, touch] of [
    ['phone', { width: 375, height: 700 }, true],
    ['desktop', { width: 1366, height: 800 }, false],
  ])
    test.describe(`branch, return and keep: ${name}, ${locale}`, () => {
      test.use({ viewport: size, hasTouch: touch });

      test('by keyboard or touch', async ({ page, app }) => {
        test.slow();
        await boot(page, app, locale);
        await buildWorld(page);
        await openLesson(page, 'black-holes');
        const words = await page.evaluate(async () => {
          const { t } = await import('/js/i18n/index.js');
          return {
            explore: t('inv.explore.button'),
            back: t('inv.explore.back'),
            keep: t('inv.explore.keep'),
          };
        });
        const explore = page.getByRole('button', { name: words.explore });
        await openMore(page);
        if (touch) await explore.tap();
        else {
          await explore.focus();
          await page.keyboard.press('Enter');
        }
        const bar = page.locator('#explorationBar');
        await expect(bar).toBeVisible();
        // Inside the viewport, and no horizontal scroll.
        const box = await bar.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(size.width);
        expect(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth
          )
        ).toBe(true);
        // Keyboard: focus lands on the way back.
        if (!touch)
          await expect(
            bar.getByRole('button', { name: words.back })
          ).toBeFocused();
        const back = bar.getByRole('button', { name: words.back });
        if (touch) await back.tap();
        else await page.keyboard.press('Enter');
        await expect(page.locator('#investigationPanel')).toBeVisible();

        // And once more, to keep.
        await openMore(page);
        await explore.scrollIntoViewIfNeeded();
        if (touch) await explore.tap();
        else {
          await explore.focus();
          await page.keyboard.press('Enter');
        }
        const keep = bar.getByRole('button', { name: words.keep });
        if (touch) await keep.tap();
        else {
          await keep.focus();
          await page.keyboard.press('Enter');
        }
        await expect(bar).toBeHidden();
      });
    });
