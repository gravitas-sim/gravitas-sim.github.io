// =============================================================================
// The mobile sweep (Prompt 283)
// -----------------------------------------------------------------------------
// Prompt 155 defined how a finger operates an instrument (DESIGN_SYSTEM.md,
// "Touch measurement"): place then nudge, the loupe, handles at the target
// size, the spacing and inline exceptions. This spec holds the whole to that
// at the two touch sizes the platform model names: a phone (375 x 812) and a
// tablet (768 x 1024), with touch emulation and a coarse pointer, in Chromium.
//
//   1. Targets   every interactive target on every page of the walk
//                inventory, on its states and on the surfaces a student
//                reaches (the lesson panel, the Observatory with an image
//                open, the 3-D lab, the mission lab): 24 px, or the spacing
//                or inline exception, or a browser-drawn control; e2e/
//                touchTargets.js names the rules. Nothing under 24 px
//                that is none of those passes.
//   2. Layout    one column at phone width on the four surfaces, nothing
//                scrolling sideways.
//   3. Touch     the image marks panel by finger: the precision trials
//                (IMAGE_MEASUREMENT_GATE.md's T2 bounds, on the production
//                panel), the loupe while a finger is down, on every image
//                task; apertures by handles; the plot cursor by touch.
//   4. Workflows the ten student workflows and five instrument workflows
//                (tools/mobile-workflows.json) walked by touch in both
//                languages.
//
// Emulation covers the viewport, the touch events, the coarse pointer and the
// phone user agent. It does not cover a real fingertip's contact area, a
// device's pixel density in the hand, the on-screen keyboard's effect on the
// viewport, or a mobile browser's own chrome: OFFLINE_AND_LOW_END.md says so,
// and no real device was measured (UNKNOWN in tools/evidence-status.json).
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { mulberry32 } from '../js/rng.js';
import { test, expect } from './fixtures.js';
import { open } from './sweepOpen.js';
import { measureTargets } from './touchTargets.js';
import { frameObservation, asFile, SIZE, STARS, DISC } from './mobileFrames.js';
import {
  LESSON_PILOTS,
  openLessonStep,
  measureLayoutInPage,
} from '../tools/visual-criteria.mjs';

const contract = JSON.parse(
  readFileSync('tools/interaction-contract.json', 'utf8')
);
const inventory = contract.inventory;
const RECORD = 'tools/touch-targets.json';
const WRITE = process.env.GRAVITAS_TARGETS_WRITE === '1';

export const SIZES = [
  { id: 'phone', width: 375, height: 812 },
  { id: 'tablet', width: 768, height: 1024 },
];

/** Open a state's controls by finger, behind the phone's menu where the rail is. */
async function openState(page, controls) {
  for (const sel of controls) {
    const target = page.locator(sel).first();
    // A control a press has just opened (a list that arrives a moment later)
    // is waited for before the menu is taken to be shut.
    await target.waitFor({ state: 'visible', timeout: 1500 }).catch(() => {});
    if (!(await target.isVisible())) {
      const menu = page.locator('#mobileMenuToggle');
      if (await menu.isVisible()) await menu.tap();
    }
    // A control low in the menu is centred first, clear of the fixed footer.
    await target.evaluate(el => el.scrollIntoView({ block: 'center' }));
    await target.tap();
  }
}

/** A frame of settled layout: the transport bar and the sheets stand on a measurement. */
const settle = async page => {
  // A dialog that is still opening is measured at a scale it will not keep:
  // wait for every running animation that ends (one that repeats for ever
  // never does, and a paused one would never finish), for at most 3 s.
  await page.evaluate(() =>
    Promise.race([
      Promise.all(
        document
          .getAnimations()
          .filter(
            a =>
              a.playState === 'running' &&
              a.effect?.getComputedTiming().endTime !== Infinity
          )
          .map(a => a.finished.catch(() => {}))
      ),
      new Promise(r => setTimeout(r, 3000)),
    ])
  );
  await page.evaluate(
    () =>
      new Promise(r =>
        window.requestAnimationFrame(() => window.requestAnimationFrame(r))
      )
  );
};

const INSTRUMENT_SAMPLE = new Set(
  [
    'light',
    'tides',
    'stellar',
    'gw',
    'energy',
    'binary',
    'blackHole',
    'darkMatter',
    'sky',
    'survey',
    'observing',
    'spectrograph',
    'imaging',
    'powerLaw',
  ].map(f => `instrument.${f}`)
);

/** What a write run collects: one worker, so one process holds it all. */
const written = {};

for (const size of SIZES) {
  test.describe(`targets at ${size.id} width (${size.width} px, touch)`, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      isMobile: true,
    });
    test.setTimeout(120_000);

    const rows = inventory.rows.filter(r => r.surface !== 'history-original');
    for (const row of rows) {
      test(`${row.surface} (${row.path})`, async ({ page }) => {
        await open(page, row.path, 'en');
        await settle(page);
        const m = await page.evaluate(measureTargets);
        written[`${size.id}:${row.surface}`] = m;
        expect(m.fail, 'targets under 24 px that no exception covers').toEqual(
          []
        );
      });
    }

    for (const state of inventory.states.filter(
      // The panel an instrument sits in is one panel: all 53 instrument states
      // were measured when the record was written, and the run measures one of
      // each kind of instrument (sliders and presets, a chart, a pointable
      // canvas, buttons) as a regression guard.
      s => !s.id.startsWith('instrument.') || INSTRUMENT_SAMPLE.has(s.id)
    )) {
      test(`${state.id} (state)`, async ({ page }) => {
        // What the state first saves, by finger, in the Library.
        for (const id of state.saved || []) {
          await open(page, `/library/?item=${encodeURIComponent(id)}`, 'en');
          await page.locator('[data-save]').tap();
          await expect(page.locator('[data-save]')).toHaveAttribute(
            'aria-pressed',
            'true'
          );
        }
        await open(page, state.path, 'en', state);
        await openState(page, state.touchOpen || state.open || []);
        await settle(page);
        const m = await page.evaluate(measureTargets);
        written[`${size.id}:${state.id}`] = m;
        expect(m.fail, 'targets under 24 px that no exception covers').toEqual(
          []
        );
      });
    }
  });
}

// -----------------------------------------------------------------------------
// 1b. The surfaces a student reaches, and their layout
// -----------------------------------------------------------------------------

/** Nothing scrolls sideways. */
const noSidewaysScroll = page =>
  page.evaluate(
    () =>
      Math.max(
        document.documentElement.scrollWidth,
        document.body.scrollWidth
      ) - window.innerWidth
  );

/**
 * One column: no two visible children of the region sit side by side. Runs in
 * the page. A pair is side by side if their boxes share a row (more than 4 px
 * of vertical overlap) and neither contains the other.
 */
function sideBySide(selector) {
  const root = document.querySelector(selector);
  if (!root) return ['missing'];
  const kids = [...root.children].filter(k => {
    const r = k.getBoundingClientRect();
    return (
      r.width > 1 && r.height > 1 && getComputedStyle(k).position !== 'fixed'
    );
  });
  const out = [];
  for (let i = 0; i < kids.length; i++)
    for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i].getBoundingClientRect();
      const b = kids[j].getBoundingClientRect();
      const rows = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      const cols = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (rows > 4 && cols < 1)
        out.push(
          `${kids[i].id || kids[i].className} | ${kids[j].id || kids[j].className}`
        );
    }
  return out;
}

/** Open disclosures of the "More" pattern (Prompt 167). Runs in the page. */
const openMore = () =>
  [...document.querySelectorAll('details.more[open]')].map(
    d => d.id || d.className
  );

const SURFACES = [
  {
    id: 'lesson-panel-read',
    column: '#investigationPanel',
    async open({ page, app }) {
      await app.boot({ url: '/?author=tides&step=1' });
      await expect(page.locator('#investigationPanel')).toBeVisible({
        timeout: 25_000,
      });
    },
  },
  {
    id: 'lesson-panel-measure',
    column: '#investigationPanel',
    async open({ page, app }) {
      await app.boot({ url: '/?author=tides&step=10' });
      await expect(page.locator('#investigationNext')).toBeVisible({
        timeout: 25_000,
      });
    },
  },
  {
    id: 'observatory-image-open',
    column: '#obsMarksBody',
    async open({ page }) {
      await open(page, '/observatory/', 'en');
      await page.locator('#obsFile').setInputFiles(asFile(frameObservation()));
      await expect(page.locator('#obsMarksPanel')).toBeVisible({
        timeout: 30_000,
      });
      await page.locator('#obsMarksPanel > summary').tap();
      await expect(page.locator('#obsMarksBody .im-over')).toBeVisible({
        timeout: 30_000,
      });
    },
  },
  {
    id: 'lab3d-running',
    column: '.l3-top',
    async open({ page }) {
      await open(page, '/3d/', 'en');
      await page.locator('#l3-play').tap();
    },
  },
  {
    id: 'mission-lab-computed',
    column: '.ml-wrap',
    async open({ page }) {
      await open(page, '/mission/lab/', 'en');
      await page.locator('#ml-go').tap();
    },
  },
  {
    id: 'settings-dialog',
    async open({ page, app }) {
      await app.boot();
      await openState(page, ['#settingsBtn']);
    },
  },
];

for (const size of SIZES) {
  test.describe(`surfaces at ${size.id} width`, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      isMobile: true,
    });
    test.setTimeout(120_000);

    for (const surface of SURFACES) {
      test(`${surface.id}: targets, one column on a phone, nothing sideways`, async ({
        page,
        app,
      }) => {
        await surface.open({ page, app });
        await settle(page);
        const m = await page.evaluate(measureTargets);
        written[`${size.id}:${surface.id}`] = m;
        expect(m.measured, 'something was measured').toBeGreaterThan(5);
        expect(m.fail, 'targets under 24 px that no exception covers').toEqual(
          []
        );
        expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(2);
        if (size.id === 'phone')
          expect(
            await page.evaluate(openMore),
            'a "More" disclosure (Prompt 167) is closed until opened'
          ).toEqual([]);
        if (size.id === 'phone' && surface.column) {
          expect(
            await page.evaluate(sideBySide, surface.column),
            `${surface.column} is one column at ${size.width} px`
          ).toEqual([]);
        }
      });
    }
  });
}

// -----------------------------------------------------------------------------
// 2. Touch measurement: the pattern of DESIGN_SYSTEM.md, on the production panels
// -----------------------------------------------------------------------------

const PHONE = { width: 375, height: 812 };
const fingerJitter = mulberry32(283);

/** Import the seeded frame and open one of the Observatory's image panels. */
async function openPanel(page, panel) {
  await open(page, '/observatory/', 'en');
  await page.locator('#obsFile').setInputFiles(asFile(frameObservation()));
  await expect(page.locator(`#${panel}Panel`)).toBeVisible({ timeout: 30_000 });
  await page.locator(`#${panel}Panel > summary`).tap();
}

/** A finger down and not yet lifted, which Playwright's tap does not hold. */
async function fingerDown(page, x, y) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type, points) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  await send('touchStart', [{ x, y }]);
  return {
    move: (nx, ny) => send('touchMove', [{ x: nx, y: ny }]),
    up: () => send('touchEnd', []),
  };
}

test.describe('the image marks panel by finger', () => {
  test.use({
    viewport: PHONE,
    hasTouch: true,
    isMobile: true,
  });
  test.setTimeout(240_000);

  const body = page => page.locator('#obsMarksBody');
  const act = (page, name) => body(page).locator(`button[data-act="${name}"]`);
  const live = page => page.locator('#obsMarksLive');

  /** Where on the screen the frame's pixel (x, y) is. */
  async function screenOf(page, x, y) {
    const over = body(page).locator('.im-over');
    await over.scrollIntoViewIfNeeded();
    const box = await over.boundingBox();
    return {
      x: box.x + ((x - 0.5) / SIZE) * box.width,
      y: box.y + ((SIZE + 0.5 - y) / SIZE) * box.height,
    };
  }

  /** The draft the last announcement names. */
  const draftOf = async page => {
    const text = await live(page).textContent();
    const m = /Marker at x ([\d.]+), y ([\d.]+)/.exec(text ?? '');
    return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
  };

  const pads = { n: 0 };

  /** Tap at the truth, then move the draft with the pad until it is within 1 px. */
  async function placeByFinger(page, truth) {
    const at = await screenOf(page, truth.x, truth.y);
    // A fingertip is not a point: the tap lands up to 8 CSS px (about 6 image
    // px here) from where it was aimed, at a seeded offset, and the pad
    // brings the draft the rest of the way.
    const miss = () => Math.round((fingerJitter() - 0.5) * 16);
    await page.touchscreen.tap(at.x + miss(), at.y + miss());
    await expect.poll(() => draftOf(page)).not.toBeNull();
    let draft = await draftOf(page);
    let pressed = 0;
    for (; pressed < 40; pressed++) {
      const dx = truth.x - draft.x;
      const dy = truth.y - draft.y;
      if (Math.hypot(dx, dy) <= 1) break;
      const coarse = Math.max(Math.abs(dx), Math.abs(dy)) >= 4;
      await body(page)
        .locator('label', { hasText: 'Step' })
        .locator('select')
        .selectOption(coarse ? 'coarse' : 'normal');
      const axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      const d = axis === 'x' ? dx : dy;
      const name =
        axis === 'x' ? (d > 0 ? 'right' : 'left') : d > 0 ? 'up' : 'down';
      const step = coarse ? 4 : 1;
      await act(page, name).tap();
      draft = {
        x: draft.x + (axis === 'x' ? Math.sign(d) * step : 0),
        y: draft.y + (axis === 'y' ? Math.sign(d) * step : 0),
      };
    }
    pads.n += pressed;
    return { draft, pressed };
  }

  const cell = (page, id, axis) =>
    body(page).locator(`tr[data-id="${id}"] input[data-axis="${axis}"]`);

  test("the precision trials of Prompt 178's T2, by touch on the production panel: a tap, the pad, Place, Refine", async ({
    page,
  }) => {
    await openPanel(page, 'obsMarks');
    await body(page).locator('button[data-tool="point"]').tap();
    const trials = [];
    for (const [n, star] of STARS.entries()) {
      const { draft } = await placeByFinger(page, star);
      await act(page, 'place').tap();
      const id = `m${n + 1}`;
      await expect(body(page).locator(`tr[data-id="${id}"]`)).toHaveCount(1);
      const placed = {
        x: Number(await cell(page, id, 'x').inputValue()),
        y: Number(await cell(page, id, 'y').inputValue()),
      };
      await body(page)
        .locator(`tr[data-id="${id}"] button[data-act="select"]`)
        .tap();
      await act(page, 'refine').tap();
      // Refinement moves the mark: wait for it to settle on a value.
      await expect
        .poll(async () => Number(await cell(page, id, 'x').inputValue()), {
          timeout: 20_000,
        })
        .not.toBe(placed.x);
      const refined = {
        x: Number(await cell(page, id, 'x').inputValue()),
        y: Number(await cell(page, id, 'y').inputValue()),
      };
      trials.push({
        hand: Math.hypot(placed.x - star.x, placed.y - star.y),
        refined: Math.hypot(refined.x - star.x, refined.y - star.y),
        draft,
      });
    }
    expect(pads.n, 'the pad did some of the work').toBeGreaterThan(0);
    const worstHand = Math.max(...trials.map(t => t.hand));
    const worstRefined = Math.max(...trials.map(t => t.refined));
    test.info().annotations.push({
      type: 'precision',
      description: `8 points by touch, ${pads.n} pad presses: hand placement worst ${worstHand.toFixed(3)} px, refined worst ${worstRefined.toFixed(3)} px`,
    });
    // The gate's bounds: the hand within 1.0 px, every refined source within 0.5 px.
    expect(
      worstHand,
      'a finger, then the pad, places within 1 px'
    ).toBeLessThanOrEqual(1.05);
    expect(
      worstRefined,
      'every refined source within 0.5 px'
    ).toBeLessThanOrEqual(0.5);
  });

  test('the loupe: a circle of the pixels above the finger while it is down, gone when it lifts', async ({
    page,
  }) => {
    await openPanel(page, 'obsMarks');
    const loupe = body(page).locator('.im-loupe');
    await expect(loupe).toBeHidden();
    const at = await screenOf(page, STARS[3].x, STARS[3].y);
    const finger = await fingerDown(page, Math.round(at.x), Math.round(at.y));
    await expect(loupe).toBeVisible();
    const box = await loupe.boundingBox();
    // 96 px across, drawn above the contact (below it near the top edge).
    expect(Math.round(box.width)).toBeGreaterThanOrEqual(96);
    expect(Math.round(box.width)).toBeLessThanOrEqual(100); // with its border
    const stage = await body(page).locator('.im-over').boundingBox();
    const above = at.y - stage.y >= 168;
    if (above) expect(box.y + box.height).toBeLessThanOrEqual(at.y - 60);
    else expect(box.y).toBeGreaterThanOrEqual(at.y + 60);
    await finger.up();
    await expect(loupe).toBeHidden();
    await expect.poll(() => draftOf(page)).not.toBeNull();
  });

  test('a circle by touch: centre, limb, Place each, Refine: the radius within 2 percent', async ({
    page,
  }) => {
    await openPanel(page, 'obsMarks');
    await body(page).locator('button[data-tool="circle"]').tap();
    for (const p of [DISC, { x: DISC.x + DISC.r, y: DISC.y }]) {
      await placeByFinger(page, p);
      await act(page, 'place').tap();
    }
    await expect(body(page).locator('tr[data-id="m1"]')).toHaveCount(1);
    await body(page)
      .locator('tr[data-id="m1"] button[data-act="select"]')
      .tap();
    await act(page, 'refine').tap();
    await expect(live(page)).toContainText(/refined|Refined/i, {
      timeout: 20_000,
    });
    const size = await body(page)
      .locator('tr[data-id="m1"] td')
      .nth(5)
      .textContent();
    const radius = Number.parseFloat(size);
    test.info().annotations.push({
      type: 'precision',
      description: `disc radius by touch: ${radius} px of ${DISC.r}`,
    });
    expect(Math.abs(radius - DISC.r) / DISC.r).toBeLessThanOrEqual(0.02);
  });
});

test.describe('the other image tasks by finger', () => {
  test.use({ viewport: PHONE, hasTouch: true, isMobile: true });
  test.setTimeout(120_000);

  test('the photometry stamp: the loupe under a finger, a ring chosen by its handle (a 56 px target), the radius set by a tap', async ({
    page,
  }) => {
    await openPanel(page, 'obsPhoto');
    const pic = page.locator('#obsPhotoBody canvas.ph-pic');
    await expect(pic).toBeVisible({ timeout: 30_000 });
    await pic.scrollIntoViewIfNeeded();
    const where = await pic.evaluate(c => ({
      handles: JSON.parse(c.dataset.handles),
      width: c.width,
    }));
    const box = await pic.boundingBox();
    const scale = box.width / where.width;
    // Each handle is its own target: 56 CSS px across, so a tap anywhere
    // within 28 px chooses it. The handle for the outer ring first.
    const [hx, hy] = where.handles.outer;
    const tapAt = [box.x + hx * scale, box.y + hy * scale];
    // 24 px below the handle, with the inner ring's handle 32 px away: the
    // outer ring's, inside its 56 px target. Only a selection says "outer".
    const live = page.locator('#obsPhotoBody [role=status]');
    await page.touchscreen.tap(Math.round(tapAt[0]), Math.round(tapAt[1] + 24));
    await expect(live).toContainText(/outer/i);
    // The loupe, while a finger is down on the stamp.
    const loupe = page.locator('#obsPhotoBody .im-loupe');
    const finger = await fingerDown(
      page,
      Math.round(tapAt[0]),
      Math.round(tapAt[1])
    );
    await expect(loupe).toBeVisible();
    await finger.up();
    await expect(loupe).toBeHidden();
    // The chosen ring's radius is then set by a tap beyond the handle.
    const before = await pic.getAttribute('data-handles');
    await page.touchscreen.tap(Math.round(tapAt[0] + 10), Math.round(tapAt[1]));
    await expect.poll(() => pic.getAttribute('data-handles')).not.toBe(before);
  });

  test('the pixel image: the loupe under a finger on the Observatory image', async ({
    page,
  }) => {
    await open(page, '/observatory/', 'en');
    await page.locator('#obsFile').setInputFiles(asFile(frameObservation()));
    const image = page.locator('#obsImage');
    await expect(image).toBeVisible({ timeout: 30_000 });
    await image.scrollIntoViewIfNeeded();
    const box = await image.boundingBox();
    const loupe = page.locator('.im-loupe').first();
    const finger = await fingerDown(
      page,
      Math.round(box.x + box.width / 2),
      Math.round(box.y + box.height / 2)
    );
    await expect(
      page.locator('#obsImage ~ .im-loupe, .im-loupe:visible').first()
    ).toBeVisible();
    await finger.up();
    await expect(loupe).toBeHidden();
  });
});

test.describe('a plot cursor by touch', () => {
  test.use({ viewport: PHONE, hasTouch: true, isMobile: true });
  test.setTimeout(120_000);

  for (const locale of ['en', 'es']) {
    test(`a tap puts the readout on the nearest point, a drag scrubs it, the steps move it by one, and it stays, ${locale}`, async ({
      page,
    }) => {
      await open(page, '/', locale);
      await openState(page, ['#railTools', '#toggleLightCurve']);
      const svg = page.locator('#lightCurveChart svg[role=group]');
      await expect(svg).toBeVisible({ timeout: 30_000 });
      await svg.scrollIntoViewIfNeeded();
      const box = await svg.boundingBox();
      const status = page
        .locator('#lightCurveChart svg ~ [role=status]')
        .first();
      const steps = page.locator('#lightCurveChart button', {
        hasText: /Previous point|Next point|Punto anterior|Punto siguiente/,
      });
      await expect(steps).toHaveCount(0);
      await page.touchscreen.tap(
        box.x + box.width * 0.4,
        box.y + box.height / 2
      );
      await expect(steps).toHaveCount(2);
      await expect(steps.first()).toBeVisible();
      await expect.poll(() => status.textContent()).not.toBe('');
      const first = await status.textContent();
      // The readout stays on screen after the finger has lifted.
      const tip = page.locator('#lightCurveChart svg + div');
      await expect(tip).toBeVisible();
      // One point on, by a press, with no drag.
      await steps.last().tap();
      await expect.poll(() => status.textContent()).not.toBe(first);
      const second = await status.textContent();
      await steps.first().tap();
      await expect.poll(() => status.textContent()).toBe(first);
      expect(second).not.toBe(first);
      // The buttons are the words of the page's language, and finger-sized.
      const names = await steps.allTextContents();
      expect(names).toEqual(
        locale === 'es'
          ? ['Punto anterior', 'Punto siguiente']
          : ['Previous point', 'Next point']
      );
      for (const b of await steps.all()) {
        const r = await b.boundingBox();
        expect(r.height).toBeGreaterThanOrEqual(24);
        expect(r.width).toBeGreaterThanOrEqual(24);
      }
      // A finger dragged along the plot scrubs the cursor.
      await svg.scrollIntoViewIfNeeded();
      const now = await svg.boundingBox();
      const finger = await fingerDown(
        page,
        now.x + now.width * 0.3,
        now.y + now.height / 2
      );
      await finger.move(now.x + now.width * 0.7, now.y + now.height / 2);
      await finger.up();
      await expect.poll(() => status.textContent()).not.toBe(first);
    });
  }
});

// -----------------------------------------------------------------------------
// 3. The workflows, by finger, at both sizes and in both languages
// -----------------------------------------------------------------------------
// tools/mobile-workflows.json names them: the ten student workflows of
// ACCESSIBILITY_CONFORMANCE.md (S1 to S10) and five instrument workflows
// (N1 to N5), and the lesson instrument beside a step (L1). Each is a few real
// taps, an observable result, and no sideways scroll. A walk that needs a long computation runs at one size in each
// language, so that both sizes and both languages are still covered.

const LOCALES = ['en', 'es'];
const main = page =>
  page.evaluate(
    () => (document.querySelector('main') || document.body).innerText.length
  );
const fixture = async (page, id) => {
  await open(page, '/observatory/', page.__locale);
  await page.locator('#obsFixture').selectOption(id);
  await page.locator('#obsOpen').tap();
};

/** A tap at a fraction of an element, measured where the element is now. */
async function tapAt(page, locator, fx, fy) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  await page.touchscreen.tap(box.x + box.width * fx, box.y + box.height * fy);
}

// The revised lessons' central tasks (tools/mobile-workflows.json, T1 to T7).
// A slider is moved by a tap at each end of its track and then by a key, which
// is the non-drag way to a fine value; each must change the value it holds
// (a key on a slider already at its end changes nothing, so the tap comes
// first). The step's picture or instrument stays whole above the sheet.
const TASK_WALKS = [
  {
    id: 'T1',
    lesson: 'keplers-laws',
    sid: 'change-the-shape',
    subject: 'scene',
    slider: '#investigationEcc',
  },
  {
    id: 'T2',
    lesson: 'weighing-stars',
    sid: 'try-it',
    subject: 'instrument',
    slider: '#invTool-m1',
  },
  {
    id: 'T3',
    lesson: 'black-holes',
    sid: 'choose-three-masses',
    subject: 'instrument',
    slider: '#invTool-mass',
  },
  {
    id: 'T4',
    lesson: 'listening-to-spacetime',
    sid: 'predict-heavier',
    subject: 'instrument',
    slider: '#invTool-m1',
  },
  {
    id: 'T5',
    lesson: 'a-universe-of-stars',
    sid: 'three-stars-no-labels',
    subject: 'instrument',
    slider: '#invTool-size',
  },
  {
    id: 'T6',
    lesson: 'keplers-laws',
    sid: 'where-this-leaves-you',
    subject: 'scene',
  },
];

/** Tap a slider near each end of its track, then press a key: each changes it. */
async function slideByFinger(page, selector) {
  const slider = page.locator(selector);
  await slider.scrollIntoViewIfNeeded();
  await tapAt(page, slider, 0.1, 0.5);
  const low = await slider.inputValue();
  await tapAt(page, slider, 0.9, 0.5);
  const high = await slider.inputValue();
  expect(high, 'a tap near the far end moves the slider').not.toBe(low);
  await slider.focus();
  await page.keyboard.press('ArrowLeft');
  expect(await slider.inputValue(), 'a key moves it by a step').not.toBe(high);
}

/** The last step's Next opens the finish dialog, and its close is within a thumb's reach. */
async function finishLesson(page) {
  await page.locator('#investigationNext').tap();
  await expect(page.locator('#investigationFinishContent')).toBeVisible();
  await expect(page.locator('#investigationFinishClose')).toBeInViewport();
  await page.locator('#investigationFinishClose').tap();
  await expect(page.locator('#investigationFinishContent')).toBeHidden();
}

/** A 3-D guide's first choice, made by finger and answered. */
async function choosePlane(page) {
  await open(page, '/3d/?guide=l3-planes&path=intro', page.__locale);
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  await page.locator('#l3-guide-next').tap();
  await page.locator('input[name="l3-guide-choice"]').first().tap();
  await page.locator('#l3-guide-choose').tap();
  await expect(page.locator('#l3-guide-say')).not.toBeEmpty();
}

const LISTED = JSON.parse(
  readFileSync('tools/mobile-workflows.json', 'utf8')
).workflows;

const WORKFLOWS = [
  {
    id: 'S1',
    async run(page) {
      await open(page, '/#investigations', page.__locale);
      await page
        .locator('#investigationBrowserContent .inv-card')
        .first()
        .tap();
      await expect(page.locator('#investigationPanel')).toBeVisible({
        timeout: 25_000,
      });
    },
  },
  {
    id: 'S2',
    async run(page) {
      await open(page, '/', page.__locale);
      await openState(page, ['#loadScenarioBtn']);
      await expect(page.locator('#scenarioListModal')).toBeVisible();
    },
  },
  {
    id: 'S3',
    async run(page) {
      await open(page, '/?author=tides&step=1', page.__locale);
      await expect(page.locator('#investigationNext')).toBeVisible({
        timeout: 25_000,
      });
      const before = await page.locator('#investigationPanel').innerText();
      await page.locator('#investigationNext').tap();
      await expect
        .poll(() => page.locator('#investigationPanel').innerText())
        .not.toBe(before);
    },
  },
  {
    id: 'S4',
    async run(page) {
      await fixture(page, 'tess-light-curve');
      const plot = page.locator('#obsPlot');
      await expect(plot).toBeVisible({ timeout: 30_000 });
      // A tap is a click: the nearest row takes the focus and is said.
      await tapAt(page, plot, 0.5, 0.5);
      await expect(page.locator('#obsPlot')).toBeFocused();
      await expect(page.locator('#obsStatus')).not.toBeEmpty();
    },
  },
  {
    id: 'S5',
    async run(page) {
      await open(page, '/observatory/', page.__locale);
      await page.locator('#obsOpen').tap();
      await expect(page.locator('#obsPlot')).toBeVisible({ timeout: 30_000 });
      await expect(page.locator('#obsTitle')).not.toBeEmpty();
    },
  },
  {
    id: 'S6',
    async run(page) {
      await open(page, '/sky/', page.__locale);
      await page.locator('#skySite').selectOption('syd');
      await expect(page.locator('#skyLat')).toHaveValue('-33.87');
      const before = await page.evaluate(
        () => window.skyLab.state.model.sun.altDeg
      );
      await page.locator('#skyFwd1h').tap();
      await page.locator('#skyFwd1h').tap();
      await expect
        .poll(() => page.evaluate(() => window.skyLab.state.model.sun.altDeg))
        .not.toBe(before);
    },
  },
  {
    id: 'S7',
    async run(page) {
      await open(page, '/experiments/', page.__locale);
      const before = await main(page);
      await page.locator('#xpRun').tap();
      await expect.poll(() => main(page), { timeout: 60_000 }).not.toBe(before);
    },
  },
  {
    id: 'S8',
    async run(page) {
      await open(page, '/my-work/', page.__locale);
      const summary = page.locator('main summary').first();
      await summary.tap();
      await expect(page.locator('main details[open]').first()).toBeVisible();
    },
  },
  {
    id: 'S9',
    async run(page) {
      await open(page, '/library/?item=investigation:tides', page.__locale);
      await page.locator('[data-save]').tap();
      await expect(page.locator('[data-save]')).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    },
  },
  {
    id: 'S10',
    async run(page, app) {
      await page.addInitScript(l => {
        try {
          localStorage.setItem('gravitas_locale', l);
        } catch {
          /* none */
        }
      }, page.__locale);
      await app.boot();
      await app.loadScenario('binary-pair');
      await app.waitForFrames(10);
      const menu = page.locator('#mobileMenuToggle');
      if (await menu.isVisible()) await menu.tap();
      await app.railControl('shareBtn');
      await page.locator('#shareBtn').tap();
      await expect(page.locator('#shareModal')).toBeVisible();
      await expect
        .poll(
          async () => (await page.locator('#shareUrl').inputValue()).length,
          {
            timeout: 15_000,
          }
        )
        .toBeGreaterThan(20);
    },
  },
  {
    id: 'N1',
    async run(page) {
      await openPanel(page, 'obsMarks');
      await page.locator('#obsMarksBody button[data-tool="point"]').tap();
      await tapAt(page, page.locator('#obsMarksBody .im-over'), 0.3, 0.3);
      await page.locator('#obsMarksBody button[data-act="place"]').tap();
      await expect(page.locator('#obsMarksBody tbody tr')).toHaveCount(1);
    },
  },
  {
    id: 'N2',
    async run(page) {
      await openPanel(page, 'obsMarks');
      await page.locator('#obsMarksBody button[data-tool="point"]').tap();
      await tapAt(page, page.locator('#obsMarksBody .im-over'), 0.3, 0.3);
      await page.locator('#obsMarksBody button[data-act="place"]').tap();
      await page.locator('#obsPhotoPanel > summary').tap();
      await page
        .getByRole('button', {
          name: /Measure all marks|Medir todas las marcas/,
        })
        .tap();
      await expect(
        page.locator('#obsPhotoBody table tbody tr').first()
      ).toBeVisible({
        timeout: 30_000,
      });
    },
  },
  {
    id: 'N3',
    async run(page) {
      await fixture(page, 'sdss-a');
      await expect(page.locator('#obsSpecPanel')).toBeVisible({
        timeout: 30_000,
      });
      await page.locator('#obsSpecPanel summary').tap();
      await page.locator('#obsSpecLine').selectOption('h-beta');
      await page.locator('#obsSpecR').fill('1200');
      await page.locator('#obsSpecFit').tap();
      const out = page.locator('#obsSpecOut');
      await expect(out).toContainText(/km\/s/, { timeout: 30_000 });
      await expect(out).not.toContainText(/NaN|undefined/);
    },
  },
  {
    id: 'N4',
    async run(page) {
      await open(page, '/mission/', page.__locale, { ready: '#mn-window-go' });
      await page.locator('#mn-window-steps').fill('21');
      await page.locator('#mn-window-go').tap();
      await expect(page.locator('#mn-window-browse')).toBeEnabled({
        timeout: 60_000,
      });
      await page.locator('#mn-window-browse').tap();
      const cell = page.locator(
        '#mn-window-grid [role="gridcell"][data-i="10"][data-j="10"]'
      );
      await cell.scrollIntoViewIfNeeded();
      await cell.tap();
      const label = await cell.getAttribute('aria-label');
      await expect(page.locator('.mn-grid-cursor')).toHaveText(label);
    },
  },
  {
    // Measuring the Moon, the step that marks the disc: the lesson opens from
    // its link, the picture shows whole above the step (nothing of it under
    // another panel), each end of the reference pair is moved by a tap on its
    // slider, and the step's own reading is taken from the instrument.
    id: 'L1',
    async run(page) {
      const moon = LESSON_PILOTS.find(p => p.id === 'moon-image');
      await openLessonStep(page, { ...moon, language: page.__locale });
      const m = await page.evaluate(measureLayoutInPage);
      expect(m.instrument.reason).toBe('in view');
      const left = page.locator('[data-tool-out="x1"]');
      const right = page.locator('[data-tool-out="x2"]');
      const [x1, x2] = [await left.innerText(), await right.innerText()];
      await tapAt(page, page.locator('#invTool-x1'), 0.15, 0.5);
      await tapAt(page, page.locator('#invTool-x2'), 0.85, 0.5);
      await expect.poll(() => left.innerText()).not.toBe(x1);
      await expect.poll(() => right.innerText()).not.toBe(x2);
      const field = page
        .locator('#investigationBody input:not([type="range"])')
        .first();
      await page.locator('#investigationBody .inv-import-btn').first().tap();
      await expect(field).toHaveValue(/\d/);
    },
  },
  // The revised lessons' central tasks, one per scene class and family, walked
  // by touch (T1 to T7; tools/mobile-workflows.json says which lesson and why).
  ...TASK_WALKS.map(w => ({
    id: w.id,
    async run(page) {
      await openLessonStep(page, {
        lesson: w.lesson,
        sid: w.sid,
        language: page.__locale,
        subject: w.subject,
      });
      if (w.slider) await slideByFinger(page, w.slider);
      if (w.id === 'T6') await finishLesson(page);
    },
  })),
  {
    id: 'T7',
    async run(page) {
      await choosePlane(page);
    },
  },
  {
    id: 'N5',
    heavy: true,
    async run(page) {
      await open(page, '/observatory/?open=ngc2420-segue', page.__locale);
      await page.locator('#obsClusterPanel > summary').tap();
      await page.locator('#obsClFit').tap();
      await expect(page.locator('#obsClTable')).toBeVisible({
        timeout: 120_000,
      });
    },
  },
];

for (const size of SIZES) {
  test.describe(`the workflows at ${size.id} width`, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      isMobile: true,
    });
    test.setTimeout(240_000);

    for (const w of WORKFLOWS)
      for (const locale of LOCALES) {
        // The cluster fit is a long computation: one size per language.
        if (w.heavy && (size.id === 'phone') !== (locale === 'en')) continue;
        // A walk that names where it runs (`sizes` in the workflow file).
        const where = LISTED.find(x => x.id === w.id)?.sizes;
        if (!w.heavy && where && !where.includes(`${size.id}:${locale}`))
          continue;
        test(`${w.id}, ${locale}`, async ({ page, app }) => {
          page.__locale = locale;
          await w.run(page, app);
          expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(2);
        });
      }
  });
}

// -----------------------------------------------------------------------------
// 3b. An instrument beside its step
// -----------------------------------------------------------------------------
// The Twelve Nights planner, the step that commits the schedule, at both touch
// sizes and in both languages: the shared band gave every instrument step a
// 167 px scroller on a phone (and 252 px on a tablet) over a sheet whose
// readable rows came to 35 px, so the planner's sliders, presets and readout
// sat below the box's fold. The readout and the note go after the controls, the
// phone's sheet drops its step line, a tablet's dock is 320 px, and lowering the
// sheet gives a phone's instrument the room the sheet gave up.

import AxeBuilder from '@axe-core/playwright';

for (const size of SIZES) {
  test.describe(`an instrument step at ${size.id} width`, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      isMobile: true,
    });
    test.setTimeout(120_000);

    for (const locale of LOCALES)
      test(`the planner, ${locale}`, async ({ page }) => {
        await openLessonStep(page, {
          lesson: 'twelve-nights',
          sid: 'commit-and-observe',
          language: locale,
          subject: 'instrument',
        });
        const read = () =>
          page.evaluate(() => {
            const box = sel => {
              const el = document.querySelector(sel);
              const r = el?.getBoundingClientRect();
              return r && r.height > 0
                ? { top: r.top, bottom: r.bottom, height: r.height }
                : null;
            };
            const where = box('.inv-where-row');
            const tool = document.getElementById('investigationTool');
            const at = id => document.getElementById(id)?.offsetTop ?? -1;
            return {
              tool: box('#investigationTool'),
              sheet: box('#investigationPanel'),
              footer: box('#investigationPanel .inv-footer'),
              progress: box('#investigationPanel .inv-progress'),
              where,
              menu: box('#mobileMenuToggle'),
              scrolls: tool.scrollHeight > tool.clientHeight,
              controlsAt: at('investigationToolControls'),
              readoutAt: at('investigationToolReadout'),
              noteAt: at('investigationToolNote'),
              vh: window.innerHeight,
            };
          });
        const phone = size.id === 'phone';
        const m = await read();
        expect(m.tool, 'the planner is shown').not.toBeNull();
        // The controls come before the readout and the note, in the box.
        expect(m.controlsAt, 'sliders before the readout').toBeLessThan(
          m.readoutAt
        );
        expect(m.noteAt, 'note after the sliders').toBeGreaterThan(
          m.controlsAt
        );
        if (phone) {
          // Nothing overlaps: the box stands clear of the step's sheet.
          expect(m.tool.bottom).toBeLessThanOrEqual(m.sheet.top + 1);
          // The step line is gone, so the sheet's rows above the pinned
          // footer hold more of the step (35 px before, with it).
          expect(m.where, 'the step line is not in the sheet').toBeNull();
          const room = m.footer.top - m.progress.bottom;
          expect(room, 'rows of the step above the footer').toBeGreaterThan(60);
          // Lowering the sheet by its handle gives the instrument the room.
          await page.locator('#investigationSheet').tap();
          await expect(page.locator('body')).toHaveClass(/lesson-peek/);
          await expect
            .poll(async () => (await read()).tool.height)
            .toBeGreaterThan(m.vh * 0.5);
          const low = await read();
          expect(low.sheet.height).toBeGreaterThanOrEqual(150);
          expect(low.tool.top, 'under the menu button').toBeGreaterThanOrEqual(
            low.menu.bottom
          );
          expect(low.tool.bottom).toBeLessThanOrEqual(low.sheet.top + 1);
          // Next is still where a thumb finds it.
          await expect(page.locator('#investigationNext')).toBeInViewport({
            ratio: 1,
          });
          // And raising it puts the step back.
          await page.locator('#investigationSheet').tap();
          await expect(page.locator('body')).not.toHaveClass(/lesson-peek/);
          await expect
            .poll(async () => (await read()).sheet.height)
            .toBeGreaterThan(low.sheet.height + 40);
        } else {
          expect(m.tool.height, 'a tablet dock of 320 px').toBeGreaterThan(300);
        }
        // The step and its instrument, in the state left: no axe violation.
        const found = await new AxeBuilder({ page })
          .include('#investigationPanel')
          .include('#investigationTool')
          .analyze();
        expect(found.violations.map(v => v.id)).toEqual([]);
        expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(2);
      });
  });
}

test.afterAll(() => {
  if (!WRITE || !Object.keys(written).length) return;
  const rec = JSON.parse(readFileSync(RECORD, 'utf8'));
  rec.measured = {};
  for (const [k, v] of Object.entries(written).sort(([a], [b]) =>
    a.localeCompare(b)
  ))
    rec.measured[k] = {
      targets: v.measured,
      atSize: v.ok,
      spacing: v.spacing,
      inline: v.inline,
      control: v.control,
      under44: v.under44,
    };
  writeFileSync(RECORD, `${JSON.stringify(rec, null, 2)}\n`);
});
