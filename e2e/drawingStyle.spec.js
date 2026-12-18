// =============================================================================
// Two drawing styles, one world: the page's side of it
// -----------------------------------------------------------------------------
// tests/drawingStyle.test.js holds the resolver and the drawers. These are the
// claims that need the whole page:
//
//   Parity. The same seed, 300 steps, one run per style with the render loop
//     drawing every frame: the full state (captureShareState), the readout text
//     and the ordered list of events the page dispatches are equal, byte for
//     byte. A run in each style also has to differ in what it draws, or the
//     comparison would be of two copies of one picture.
//   The control. A labelled group of three, in the rail's Overlays list, by
//     keyboard and by touch, at 375 and 1366 px in English and Spanish, saying
//     in words which style is in force and why; the same row in Settings.
//   Memory. A choice is kept on this device, survives scenario loads, a saved
//     world and a reload, and never enters a share link.
//   A lesson's pin. Open a pinned lesson, close it, and the style is the
//     person's; then load a gallery scenario and it still is. The pin writes
//     nothing to storage.
// =============================================================================

import { test, expect } from './fixtures.js';
import { open } from './sweepOpen.js';

const KEY = 'gravitas_drawing_style';

/** Scenes whose families the drawing has landed for: rocky, giants, comets, remnants, black hole. */
const SCENES = [
  'earth-moon-system',
  'solar-system',
  'comets-and-the-sun',
  'compact-object-zoo',
  'tidal-disruption-event',
  'neutron-star-collision',
];

/**
 * 300 steps of a seeded scene in one style, the loop drawing after every step.
 * Returns what must be the same in both styles, and how much was drawn.
 */
async function run(page, scene, style) {
  return page.evaluate(
    async ({ scene, style }) => {
      const ui = await import('/js/ui.js');
      const render = await import('/js/render.js');
      const physics = await import('/js/physics.js');
      const { captureShareState } = await import('/js/world.js');
      // Pinned, not only set in SETTINGS: the adaptive tier may fall to low on a
      // loaded machine, and the low tier draws small bodies the same in both
      // styles, so the two pictures would stop differing.
      (await import('/js/quality.js')).setTier('full');
      // The same random stream for each run, so a difference between the runs
      // can only be the drawing's: a draw that took numbers from it, or that
      // changed the world, would show as a divergence.
      let seed = 0x9e3779b9;
      const realRandom = Math.random;
      Math.random = () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };

      ui.SETTINGS.quality_tier = 'full';
      ui.SETTINGS.drawing_style = style;
      ui.SETTINGS.preset_scenario = scene;
      await ui.initialize_simulation({ seed: 'drawing-parity' });
      ui.SETTINGS.drawing_style = style;
      ui.state.paused = true;
      // Large enough that a planet's surface and a star's disc are drawn in detail.
      ui.state.zoom = 6;
      ui.state.pan = { x: 0, y: 0 };
      // The transport says once that the world stopped (EV_WORLD_PAUSED, on the
      // next painted frame). Let it say so before listening, or only the first
      // run, which finds the world running after boot, would hear it.
      for (let i = 0; i < 2; i++)
        await new Promise(r => window.requestAnimationFrame(() => r()));

      const events = [];
      const dispatch = window.dispatchEvent.bind(window);
      window.dispatchEvent = e => {
        // `time` is performance.now() at the dispatch (js/engine/events.js): the
        // wall clock, which no two runs share. `simTime`, the world's own, stays.
        // eslint-disable-next-line no-unused-vars
        const { time, ...detail } = e.detail ?? {};
        events.push(
          `${e.type}:${JSON.stringify(e.detail == null ? null : detail)}`
        );
        return dispatch(e);
      };
      let drawn = 0;
      const proto = CanvasRenderingContext2D.prototype;
      const wrapped = ['fill', 'stroke', 'drawImage', 'fillText'].map(name => {
        const original = proto[name];
        proto[name] = function (...a) {
          drawn++;
          return original.apply(this, a);
        };
        return [name, original];
      });
      const frame = () =>
        new Promise(r => window.requestAnimationFrame(() => r()));
      try {
        for (let i = 0; i < 300; i++) {
          render.stepOnce();
          // Not idle: the loop repaints this frame, as it does while running.
          render.noteInteraction();
          await frame();
        }
      } finally {
        window.dispatchEvent = dispatch;
        Math.random = realRandom;
        for (const [name, original] of wrapped) proto[name] = original;
      }
      const bodies = [
        ...physics.stars,
        ...physics.planets,
        ...physics.gas_giants,
        ...physics.asteroids,
        ...physics.comets,
        ...physics.neutron_stars,
        ...physics.white_dwarfs,
        ...physics.bh_list,
        ...physics.galaxies,
      ].map(b => b.get_state());
      return {
        share: JSON.stringify(
          captureShareState({ kind: 'full', includeCamera: true })
        ),
        bodies: JSON.stringify(bodies),
        readout: document.getElementById('overlayStats')?.textContent ?? '',
        events,
        count: bodies.length,
        drawn,
      };
    },
    { scene, style }
  );
}

test.describe('the world is the same in both styles', () => {
  test('300 steps from one seed: state, readout and events are equal', async ({
    page,
    app,
  }) => {
    test.slow();
    test.setTimeout(240_000);
    await app.boot();
    let richDrawn = 0;
    let plainDrawn = 0;
    const seen = {};
    for (const scene of SCENES) {
      const schematic = await run(page, scene, 'schematic');
      const rich = await run(page, scene, 'rich');
      expect(schematic.count, scene).toBeGreaterThan(0);
      expect(rich.share, `${scene}: share state`).toBe(schematic.share);
      expect(rich.bodies, `${scene}: every body's state`).toBe(
        schematic.bodies
      );
      expect(rich.readout, `${scene}: readout text`).toBe(schematic.readout);
      expect(rich.events, `${scene}: events, in order`).toEqual(
        schematic.events
      );
      seen[scene] = schematic.events.length;
      richDrawn += rich.drawn;
      plainDrawn += schematic.drawn;
    }
    // The loop drew, and the two styles drew differently: the comparison is of
    // two pictures, not of one picture twice.
    expect(plainDrawn).toBeGreaterThan(0);
    expect(richDrawn).toBeGreaterThan(plainDrawn);
    // At least one scene dispatched events, or the comparison of them proves nothing.
    expect(
      Object.values(seen).some(n => n > 0),
      JSON.stringify(seen)
    ).toBe(true);
  });
});

const SIZES = [
  { name: 'phone', width: 375, height: 812 },
  { name: 'desktop', width: 1366, height: 800 },
];
const WORDS = {
  en: {
    group: 'Choose how bodies are drawn: automatic, schematic or rich',
    schematic: 'Schematic',
    rich: 'Rich',
    auto: 'Auto',
    inForce: /Drawing: schematic, your choice\./,
    richForce: /Drawing: rich, your choice\./,
    autoForce: /Drawing: rich, automatic\./,
    device: /Drawing: schematic, limited by this device's quality setting\./,
  },
  es: {
    group:
      'Elegir cómo se dibujan los cuerpos: automático, esquemático o detallado',
    schematic: 'Esquemático',
    rich: 'Detallado',
    auto: 'Auto',
    inForce: /Dibujo: esquemático, tu elección\./,
    richForce: /Dibujo: detallado, tu elección\./,
    autoForce: /Dibujo: detallado, automático\./,
    device:
      /Dibujo: esquemático, limitado por el ajuste de calidad de este dispositivo\./,
  },
};

/** Open the rail's Overlays list as a reader does. */
async function openOverlays(page, size) {
  if (size.width < 800) await page.locator('#mobileMenuToggle').click();
  const tools = page.locator('#railTools');
  if ((await tools.getAttribute('aria-expanded')) !== 'true')
    await tools.click();
  const more = page.locator('#overlayMore');
  await more.locator('summary').scrollIntoViewIfNeeded();
  await more.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(more).toHaveJSProperty('open', true);
  return more;
}

const styleNow = page =>
  page.evaluate(async () => {
    const { SETTINGS } = await import('/js/appState.js');
    return SETTINGS.drawing_style;
  });
const stored = page => page.evaluate(k => localStorage.getItem(k), KEY);

for (const size of SIZES)
  for (const locale of ['en', 'es'])
    test(`the control, by keyboard: ${size.name}, ${locale}`, async ({
      page,
    }) => {
      test.slow();
      await page.setViewportSize({ width: size.width, height: size.height });
      await open(page, '/', locale);
      await page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        ui.SETTINGS.quality_tier = 'full';
        const q = await import('/js/quality.js');
        q.setTier('full');
      });
      const w = WORDS[locale];
      const more = await openOverlays(page, size);
      const group = more.getByRole('group', { name: w.group });
      await expect(group.getByRole('button')).toHaveCount(3);
      const note = more.locator('p[aria-live="polite"]');

      // Auto is the person's choice until they make one, and it is rich here.
      await expect(group.getByRole('button', { name: w.auto })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
      await expect(note).toHaveText(w.autoForce);

      // Space and Enter both choose.
      const schematic = group.getByRole('button', { name: w.schematic });
      await schematic.focus();
      await page.keyboard.press('Space');
      await expect(schematic).toHaveAttribute('aria-pressed', 'true');
      await expect(note).toHaveText(w.inForce);
      expect(await stored(page)).toBe('schematic');
      expect(await styleNow(page)).toBe('schematic');
      const rich = group.getByRole('button', { name: w.rich });
      await rich.focus();
      await page.keyboard.press('Enter');
      await expect(rich).toHaveAttribute('aria-pressed', 'true');
      await expect(note).toHaveText(w.richForce);
      expect(await stored(page)).toBe('rich');

      // The device's quality tier is a ceiling the style cannot raise, and the
      // line says so.
      await page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        ui.SETTINGS.quality_tier = 'low';
        const q = await import('/js/quality.js');
        q.setTier('low');
      });
      await expect(note).toHaveText(w.device);

      // Nothing reaches past the disclosure, and the page does not scroll sideways.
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
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        )
      ).toBeLessThanOrEqual(0);
    });

test.describe('the control, by touch', () => {
  test.use({ hasTouch: true });
  for (const size of SIZES)
    for (const locale of ['en', 'es'])
      test(`one tap chooses: ${size.name}, ${locale}`, async ({ page }) => {
        await page.setViewportSize({ width: size.width, height: size.height });
        await open(page, '/', locale);
        const w = WORDS[locale];
        const more = await openOverlays(page, size);
        const group = more.getByRole('group', { name: w.group });
        const schematic = group.getByRole('button', { name: w.schematic });
        await schematic.tap();
        await expect(schematic).toHaveAttribute('aria-pressed', 'true');
        await expect(more.locator('p[aria-live="polite"]')).toContainText(
          locale === 'es' ? 'esquemático' : 'schematic'
        );
        // A target a finger can hit: at least 24 CSS pixels each way.
        const box = await schematic.boundingBox();
        expect(box.height).toBeGreaterThanOrEqual(24);
        expect(box.width).toBeGreaterThanOrEqual(24);
      });
});

const ROW = { en: 'Drawing style', es: 'Estilo de dibujo' };

test.describe('the Settings row', () => {
  for (const size of SIZES)
    for (const locale of ['en', 'es'])
      test(`it names the style, saves a keyboard choice and leaves the world alone: ${size.name}, ${locale}`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: size.width, height: size.height });
        await open(page, '/', locale);
        // The page says in its own words that Apply did not rebuild the world
        // (a rebuild never says it). A count of bodies would not do: the
        // world runs on, and a merger or an escape changes the count.
        await page.evaluate(() => {
          window.__applied = [];
          window.addEventListener('gravitasSettingsApplied', e =>
            window.__applied.push(e.detail.rebuilt)
          );
        });
        if (size.width < 800) await page.locator('#mobileMenuToggle').click();
        await page.locator('#settingsBtn').click();
        const select = page.getByRole('combobox', { name: ROW[locale] });
        await expect(select).toHaveValue('auto');
        // The three options are named in the reader's language.
        const names = await select.locator('option').allTextContents();
        expect(names).toEqual(
          locale === 'es'
            ? ['Automático', 'Esquemático', 'Detallado']
            : ['Automatic', 'Schematic', 'Rich']
        );
        // By keyboard: focus the row, press down once, then Apply.
        await select.focus();
        await page.keyboard.press('ArrowDown');
        await expect(select).toHaveValue('schematic');
        await page.locator('#settingsApply').focus();
        await page.keyboard.press('Enter');
        await expect(page.locator('#settingsPanel')).toBeHidden();
        expect(await stored(page)).toBe('schematic');
        expect(await styleNow(page)).toBe('schematic');
        // The world was not rebuilt by it.
        expect(await page.evaluate(() => window.__applied)).toEqual([false]);
      });
});

test.describe('the choice is kept', () => {
  test('through scenario loads, a saved world and a reload; never in a link', async ({
    page,
    app,
  }) => {
    test.slow();
    await app.boot();
    await page.evaluate(async () => {
      const { chooseDrawingStyle } = await import('/js/drawingStyle.js');
      chooseDrawingStyle('schematic');
    });
    for (const key of [
      'solar-system',
      'binary-star-system',
      'trappist-1-system',
    ]) {
      await app.loadScenario(key);
      expect(await styleNow(page), key).toBe('schematic');
    }
    // A saved world, opened again: the style the world was saved under is not
    // the style the person has now, so a load that took it from the record
    // would show. Saved in one task and opened in the next, because the world
    // runs on between frames; Load State replaces the world synchronously.
    const afterLoad = await page.evaluate(async () => {
      const { chooseDrawingStyle, isPinned } =
        await import('/js/drawingStyle.js');
      const app = await import('/js/appState.js');
      document.getElementById('saveBtn').click();
      // The record holds no style: it is the reader's view, not the world's.
      const saved = JSON.parse(
        localStorage.getItem('gravitas_simulation_save')
      );
      const carried = 'drawing_style' in saved.settings;
      chooseDrawingStyle('rich');
      document.getElementById('loadBtn').click();
      // The load replaces the settings object, so read it from the module.
      return {
        style: app.SETTINGS.drawing_style,
        pinned: isPinned(),
        carried,
      };
    });
    expect(afterLoad).toEqual({ style: 'rich', pinned: false, carried: false });
    expect(await stored(page)).toBe('rich');
    await page.evaluate(async () => {
      const { chooseDrawingStyle } = await import('/js/drawingStyle.js');
      chooseDrawingStyle('schematic');
    });
    // No link carries it.
    const link = await page.evaluate(async () => {
      const { captureShareState } = await import('/js/world.js');
      return JSON.stringify(captureShareState({ kind: 'full' }));
    });
    expect(link).not.toContain('drawing_style');
    // And a reload reads it back, as the theme is.
    await page.reload();
    await page.waitForFunction(() => window.splashScreenEnded === true);
    expect(await styleNow(page)).toBe('schematic');
    expect(await stored(page)).toBe('schematic');
  });

  test('a stored word that is not a style reads as auto', async ({ page }) => {
    await page.addInitScript(k => localStorage.setItem(k, 'sparkly'), KEY);
    await page.goto('/');
    await page.waitForFunction(() => window.splashScreenEnded === true);
    expect(await styleNow(page)).toBe('auto');
  });
});

test.describe("a lesson's pin", () => {
  test('is the lesson’s while it is open, writes nothing, and ends with it', async ({
    page,
    app,
  }) => {
    test.slow();
    await app.boot();
    await page.evaluate(async () => {
      const { chooseDrawingStyle } = await import('/js/drawingStyle.js');
      chooseDrawingStyle('rich');
      // No shipped lesson pins a style yet: pin one on the tides lesson's
      // Earth and Moon setup, so the lesson opens and closes by its own path.
      const { loadInvestigation } =
        await import('/js/data/investigations/registry.js');
      const lesson = await loadInvestigation('tides');
      for (const step of lesson.steps)
        if (/earth.moon/i.test(step.setup?.scenario ?? ''))
          step.setup = {
            ...step.setup,
            settings: {
              ...(step.setup.settings || {}),
              drawing_style: 'schematic',
            },
          };
    });
    await page.evaluate(async () => {
      const loader = await import('/js/investigationsLoader.js');
      const mod = await loader.ensureInvestigations();
      await mod.openInvestigation('tides');
    });
    await expect(page.locator('#investigationPanel')).toBeVisible();
    await expect
      .poll(() => styleNow(page), { message: 'the pin is in force' })
      .toBe('schematic');
    const said = await page.evaluate(async () => {
      const { drawingNow, isPinned } = await import('/js/drawingStyle.js');
      return { ...drawingNow(), pinned: isPinned() };
    });
    expect(said).toMatchObject({
      style: 'schematic',
      why: 'pin',
      pinned: true,
    });
    // The pin wrote nothing.
    expect(await stored(page)).toBe('rich');

    await page.locator('#investigationClose').click();
    await expect(page.locator('#investigationPanel')).toBeHidden();
    // The person's choice is back.
    await expect.poll(() => styleNow(page)).toBe('rich');
    expect(await stored(page)).toBe('rich');
    // A gallery scenario keeps it.
    await app.loadScenario('solar-system');
    expect(await styleNow(page)).toBe('rich');
    expect(await stored(page)).toBe('rich');
  });
});
