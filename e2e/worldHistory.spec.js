// =============================================================================
// Getting a world back: the same seed, Undo and Redo, and the opening world
// -----------------------------------------------------------------------------
// Restart Scenario builds the world it was first given, to the digit the world
// golden records (e2e/golden/world-construction.json); New Random Version does
// not. Every named reset and restore is walked once from the keyboard at
// 1366 px and once by touch at 375 px, each pressed the way a reader reaches
// it, and each checked for its effect in the page. Tolerances:
// tests/fixtures/world-history/thresholds.json.
// =============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from './fixtures.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const GOLDEN = JSON.parse(
  fs.readFileSync(path.join(here, 'golden', 'world-construction.json'), 'utf8')
);
// The golden's own seed (e2e/worldConstruction.spec.js).
const SEED = 'characterization';

/**
 * Define window.__read in the page: what a named action can change, with the
 * world golden's body digest computed the way e2e/worldConstruction.spec.js
 * computes it (every list in order, twelve figures, hashed). Synchronous, so it
 * can run inside a press, before the frame a running world would take.
 */
const install = () =>
  Promise.all([
    import('/js/ui.js'),
    import('/js/physics.js'),
    import('/js/rng.js'),
  ]).then(([ui, p, rng]) => {
    const LISTS = [
      'bh_list',
      'stars',
      'planets',
      'gas_giants',
      'asteroids',
      'comets',
      'neutron_stars',
      'white_dwarfs',
      'galaxies',
    ];
    const hash = str => {
      let h1 = 0x811c9dc5;
      let h2 = 0x01000193;
      for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
        h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0;
      }
      return (
        (h1 >>> 0).toString(16).padStart(8, '0') +
        (h2 >>> 0).toString(16).padStart(8, '0')
      );
    };
    const num = v =>
      typeof v === 'number' && Number.isFinite(v)
        ? Number(v.toPrecision(12))
        : String(v);
    const digest = () => {
      const rows = [];
      for (const list of LISTS)
        (p[list] || []).forEach((b, i) =>
          rows.push(
            [
              list,
              i,
              b?.kind,
              b?.id,
              b?.name ?? '',
              num(b?.mass),
              num(b?.radius),
              num(b?.pos?.x),
              num(b?.pos?.y),
              num(b?.vel?.x),
              num(b?.vel?.y),
              b?.persistent ? 'P' : '',
              b?.alive === false ? 'dead' : '',
            ].join('|')
          )
        );
      return hash(rows.join('\n'));
    };
    window.__read = () => ({
      scenario: ui.current_scenario_name,
      seed: rng.getWorldSeed(),
      bodies: LISTS.reduce(
        (n, k) => n + p[k].filter(b => b.alive !== false).length,
        0
      ),
      clock: p.getSimulationTime(),
      zoom: ui.state.zoom,
      trail: ui.SETTINGS.trail_length,
      digest: digest(),
      toast: document.querySelector('.toast.is-visible')?.textContent ?? '',
    });
  });

const read = page => page.evaluate(() => window.__read());

/**
 * Arm a read in the press's own task, press, and return what it read. Undo and
 * Redo apply once their half has arrived (js/history.js), so for them the read
 * waits for the sentence that says what they did.
 */
async function pressed(page, id, act) {
  if (id === 'undoBtn' || id === 'redoBtn') {
    await page.evaluate(() => {
      const el = document.querySelector('.toast');
      if (el) el.textContent = '';
    });
    await act();
    await expect(page.locator('.toast')).toContainText(/^(Undone|Redone)/);
    return read(page);
  }
  await page.evaluate(buttonId => {
    document.getElementById(buttonId).addEventListener(
      'click',
      () => {
        window.__after = window.__read();
      },
      { once: true }
    );
  }, id);
  await act();
  return page.evaluate(() => window.__after);
}

const placeOne = page =>
  page.evaluate(async () => {
    const ui = await import('/js/ui.js');
    ui.placeBody({ x: 900, y: 900 }, { x: 0, y: 0 });
  });

test.describe('the same seed builds the same world', () => {
  for (const key of ['solar-system', 'star-cluster', 'binary-bh']) {
    test(`${key}: Restart Scenario gives the golden world; New Random Version does not`, async ({
      page,
      app,
    }) => {
      await app.boot();
      await page.evaluate(install);
      await app.loadScenario(key, SEED, { run: false });
      expect((await read(page)).digest).toBe(GOLDEN[key].bodies);
      // Hand-made changes and a changed setting, which Restart discards.
      await placeOne(page);
      await page.evaluate(async () => {
        (await import('/js/ui.js')).SETTINGS.trail_length = 4321;
      });
      await app.railControl('refreshScenarioBtn');
      const restarted = await pressed(page, 'refreshScenarioBtn', () =>
        page.locator('#refreshScenarioBtn').click()
      );
      expect(restarted.digest).toBe(GOLDEN[key].bodies);
      expect(restarted.trail).not.toBe(4321);
      await expect(page.locator('.toast')).toContainText(
        'This world has changes you made. Undo brings them back.'
      );

      const random = await pressed(page, 'newRandomBtn', () =>
        page.locator('#newRandomBtn').click()
      );
      expect(random.seed).not.toBe(restarted.seed);
      expect(random.digest).not.toBe(GOLDEN[key].bodies);
    });
  }

  test('the seed is shown beside the scenario name, with Copy', async ({
    page,
    app,
  }) => {
    await app.boot();
    await app.loadScenario('solar-system', SEED, { run: false });
    await page.locator('#scenarioInfoBox summary').click();
    const shown = await page.evaluate(async () => {
      const rng = await import('/js/rng.js');
      return rng.formatSeed(rng.getWorldSeed());
    });
    await expect(page.locator('#scenarioSeedText')).toContainText(
      `Seed ${shown}`
    );
    await expect(page.locator('#scenarioSeedCopy')).toBeVisible();
    await page.locator('#scenarioSeedCopy').click();
    await expect(page.locator('.toast')).toContainText(`Seed ${shown} copied`);
  });
});

test('a gallery load is one Undo away from the world it replaced', async ({
  page,
  app,
}) => {
  await app.boot();
  await page.evaluate(install);
  await app.loadScenario('solar-system', SEED, { run: false });
  await placeOne(page);
  const edited = await read(page);
  await page.evaluate(async () => {
    (await import('/js/ui.js')).state.paused = true;
  });
  // What the gallery's card does.
  await page.evaluate(async () => {
    (await import('/js/ui.js')).loadScenarioByKey('star-cluster', {
      record: true,
    });
  });
  expect((await read(page)).scenario).toBe('star-cluster');
  await expect(page.locator('#undoBtn')).toBeEnabled();
  await expect(page.locator('.toast')).toContainText(
    'This world has changes you made. Undo brings them back.'
  );
  const undone = await pressed(page, 'undoBtn', () =>
    page.locator('#undoBtn').click()
  );
  await expect(page.locator('.toast')).toContainText(
    'Undone: loading a scenario'
  );
  expect(undone.scenario).toBe('solar-system');
  expect(undone.bodies).toBe(edited.bodies);
});

const VIEWS = [
  { name: 'keyboard at 1366 px', width: 1366, height: 800, touch: false },
  { name: 'touch at 375 px', width: 375, height: 812, touch: true },
];

for (const view of VIEWS) {
  test.describe(`every named action, ${view.name}`, () => {
    test.use({
      viewport: { width: view.width, height: view.height },
      hasTouch: view.touch,
    });

    test('each one is reached, pressed and does what it says', async ({
      page,
      app,
    }) => {
      await app.boot();
      await page.evaluate(install);
      const opening = await read(page);
      await app.loadScenario('solar-system', SEED, { run: false });

      const press = async id => {
        if (view.width <= 1024) {
          // The phone's rail is a drawer that closes after a press.
          const rail = page.locator('.ui-container');
          if (!/is-open/.test((await rail.getAttribute('class')) ?? ''))
            await page.locator('#mobileMenuToggle').tap();
          await expect(rail).toHaveClass(/is-open/);
        }
        await app.railControl(id);
        const el = page.locator(`#${id}`);
        await expect(el).toBeEnabled();
        return pressed(page, id, async () => {
          if (view.touch) await el.tap();
          else {
            await el.focus();
            await page.keyboard.press('Enter');
          }
        });
      };

      const start = await read(page);
      await placeOne(page);
      const undone = await press('undoBtn');
      expect(undone.bodies).toBe(start.bodies);
      await expect(page.locator('.toast')).toContainText('Undone: placing ');
      const redone = await press('redoBtn');
      expect(redone.bodies).toBe(start.bodies + 1);
      await expect(page.locator('.toast')).toContainText('Redone: placing ');

      const restarted = await press('refreshScenarioBtn');
      expect(restarted.seed).toBe(start.seed);
      expect(restarted.bodies).toBe(start.bodies);
      expect(restarted.digest).toBe(GOLDEN['solar-system'].bodies);
      // Undo brings back the world Restart replaced, placement and all.
      expect((await press('undoBtn')).bodies).toBe(start.bodies + 1);

      const random = await press('newRandomBtn');
      expect(random.scenario).toBe('solar-system');
      expect(random.seed).not.toBe(start.seed);

      const reset = await press('resetAllBtn');
      expect(reset.scenario).toBe('binary-bh');

      // Held still, so the count Undo must bring back is the one cleared.
      await page.evaluate(async () => {
        (await import('/js/ui.js')).state.paused = true;
      });
      const held = await read(page);
      const cleared = await press('cleanSimBtn');
      expect(cleared.bodies).toBe(0);
      expect(cleared.clock).toBe(0);
      const unCleared = await press('undoBtn');
      expect(unCleared.bodies).toBe(held.bodies);
      expect(unCleared.digest).toBe(held.digest);

      const back = await press('openedBtn');
      expect(back.scenario).toBe(opening.scenario);
      expect(back.bodies).toBe(opening.bodies);
      expect(back.seed).toBe(opening.seed);

      await page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        ui.state.paused = true;
        ui.state.zoom = 0.0123;
      });
      expect((await press('resetViewBtn')).zoom).not.toBe(0.0123);
    });
  });
}

test('the scenarios the seed line calls fixed are the ones a seed does not change', async ({
  page,
  app,
}) => {
  await app.boot();
  const { listed, found } = await page.evaluate(async () => {
    const ui = await import('/js/ui.js');
    const p = await import('/js/physics.js');
    const info = await import('/js/data/scenarioInfo.js');
    const { FIXED } = await import('/js/history.js');
    const LISTS = [
      'bh_list',
      'stars',
      'planets',
      'gas_giants',
      'asteroids',
      'comets',
      'neutron_stars',
      'white_dwarfs',
      'galaxies',
    ];
    const bodies = () =>
      LISTS.flatMap(k =>
        p[k].map(b =>
          [
            k,
            b.id,
            b.name,
            b.mass,
            b.radius,
            b.pos.x,
            b.pos.y,
            b.vel.x,
            b.vel.y,
          ].join()
        )
      ).join('|');
    // A scenario's kits are fetched before its first build (js/world/kits.js).
    const build = async (key, seed) => {
      ui.SETTINGS.preset_scenario = key;
      await ui.initialize_simulation({ seed });
      return bodies();
    };
    const found = [];
    for (const key of Object.keys(info.SCENARIO_INFO))
      if ((await build(key, 'one seed')) === (await build(key, 'another seed')))
        found.push(key);
    ui.state.paused = true;
    return { listed: [...FIXED].sort(), found: found.sort() };
  });
  expect(listed).toEqual(found);
});

test('Z undoes and Shift+Z redoes, and each says what it did', async ({
  page,
  app,
}) => {
  await app.boot();
  await page.evaluate(install);
  await app.loadScenario('solar-system', SEED, { run: false });
  const start = await read(page);
  await placeOne(page);
  await page.locator('#simulationCanvas').focus();
  await page.keyboard.press('z');
  await expect(page.locator('.toast')).toContainText('Undone: placing');
  expect((await read(page)).bodies).toBe(start.bodies);
  await page.keyboard.press('Shift+Z');
  await expect(page.locator('.toast')).toContainText('Redone: placing');
  expect((await read(page)).bodies).toBe(start.bodies + 1);
});

test('memory per stored world, measured on star-cluster', async ({
  page,
  app,
}) => {
  await app.boot();
  await app.loadScenario('star-cluster', SEED, { run: false });
  const measured = await page.evaluate(async () => {
    const ui = await import('/js/ui.js');
    const capture = ui.captureShareState({
      kind: 'full',
      includeCamera: true,
      forExperiment: true,
    });
    return {
      bodies: capture.b.length,
      // UTF-16 in memory: two bytes a character of the serialized capture.
      bytes: JSON.stringify(capture).length * 2,
    };
  });
  console.log(
    `world entry on star-cluster: ${measured.bodies} bodies, about ${(measured.bytes / 1024).toFixed(1)} KiB`
  );
  expect(measured.bodies).toBe(GOLDEN['star-cluster'].count);
  // Five of them stay well under a megabyte.
  expect(measured.bytes * 5).toBeLessThan(1024 * 1024);
});
