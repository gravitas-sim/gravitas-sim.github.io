// =============================================================================
// Text spacing, zoom, reflow and focus on the lesson layout
// -----------------------------------------------------------------------------
// WCAG 1.4.12 Text Spacing, 1.4.4 Resize Text, 1.4.10 Reflow and 2.4.7 Focus
// Visible, asked of the lesson layout, the lowered sheet, the finish dialog,
// My work and the Settings dialog, in English and Spanish.
//
//   1. Spacing. The four overrides of 1.4.12 go in through an injected
//      stylesheet (line height 1.5, paragraph spacing 2 times the font size,
//      letter spacing 0.12 and word spacing 0.16 times the font size), and on
//      each surface no text may be clipped by a container that hides its
//      overflow and no two text boxes may overlap.
//   2. Zoom. A browser's page zoom of 200% and 400% on a 1280 by 720 window is
//      a viewport of 640 by 360 and 320 by 180 CSS pixels at a device scale of
//      2 and 4. The spec emulates exactly that (viewport and device scale; it
//      does not drive the browser's own zoom command, and it does not scale
//      text alone). Nothing may lie beyond the viewport horizontally outside
//      the canvas, a plot's own scroll region and a table's own wrapper.
//   3. Focus. Through a lesson step: opening, the controls of the panel, the
//      lowered sheet, a dialog reached from the lesson. Focus always lands on
//      something that exists and can be seen, the ring is at least 3:1 against
//      what is behind it, the dialog gives focus back, and the order of the
//      stops follows the order on the screen.
//   4. Settings. A folded section's controls are not in the Tab order.
//
// What this does not test: assistive technology, a browser that scales text
// alone, a real device. See ACCESSIBILITY_CONFORMANCE.md.
// =============================================================================

/* global innerHeight, requestAnimationFrame */
import { test, expect } from './fixtures.js';
import { open } from './sweepOpen.js';
import { LESSON_PILOTS, openLessonStep } from '../tools/visual-criteria.mjs';

const LANGUAGES = ['en', 'es'];

/** The four overrides of WCAG 1.4.12, as a stylesheet. */
const SPACING = `
  * {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  p {
    margin-bottom: 2em !important;
  }
`;
const applySpacing = page => page.addStyleTag({ content: SPACING });

/** Two frames on and no transition or animation still running: the layout is at rest. */
async function settled(page) {
  await page.evaluate(
    () =>
      new Promise(done =>
        requestAnimationFrame(() => requestAnimationFrame(() => done()))
      )
  );
  await page.waitForFunction(() =>
    document.getAnimations().every(a => a.playState !== 'running')
  );
}

/** Where text is clipped by its container, and where two text boxes overlap. */
function measureSpacing(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return { missing: rootSelector, clipped: [], overlaps: [] };
  const shown = el => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    // The body of a closed disclosure is not drawn, whatever its box says.
    for (let n = el.parentElement; n; n = n.parentElement)
      if (n.tagName === 'DETAILS' && !n.open) {
        const summary = [...n.children].find(c => c.tagName === 'SUMMARY');
        if (!summary || !summary.contains(el)) return false;
      }
    const b = el.getBoundingClientRect();
    return b.width > 2 && b.height > 2;
  };
  // A sticky or fixed bar (the footer of the lesson panel) stands over the
  // content that scrolls beneath it; what is beneath is reached by scrolling.
  const bar = el => {
    for (let n = el; n && n !== root.parentElement; n = n.parentElement)
      if (['sticky', 'fixed'].includes(getComputedStyle(n).position)) return n;
    return null;
  };
  const name = el =>
    `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${
      typeof el.className === 'string' && el.className
        ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
        : ''
    }`;
  const clipped = [];
  const els = [root, ...root.querySelectorAll('*')];
  for (const el of els) {
    if (['CANVAS', 'SVG', 'IMG'].includes(el.tagName.toUpperCase())) continue;
    if (!shown(el)) continue;
    const s = getComputedStyle(el);
    const hides = v => v === 'hidden' || v === 'clip';
    const text = el.textContent.trim();
    if (!text) continue;
    if (hides(s.overflowY) && el.scrollHeight > el.clientHeight + 1)
      clipped.push(
        `${name(el)} height ${el.clientHeight} of ${el.scrollHeight}`
      );
    else if (hides(s.overflowX) && el.scrollWidth > el.clientWidth + 1)
      clipped.push(`${name(el)} width ${el.clientWidth} of ${el.scrollWidth}`);
  }
  // Text boxes: the elements that hold words of their own, one box per line
  // fragment and cut to what its scrolling ancestors let through.
  const visibleRect = (el, r) => {
    let { left, top, right, bottom } = r;
    for (let n = el.parentElement; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
        const c = n.getBoundingClientRect();
        left = Math.max(left, c.left);
        top = Math.max(top, c.top);
        right = Math.min(right, c.right);
        bottom = Math.min(bottom, c.bottom);
      }
    }
    return { left, top, right, bottom };
  };
  const boxes = [];
  for (const el of els) {
    if (!shown(el)) continue;
    if (
      ![...el.childNodes].some(
        n => n.nodeType === 3 && n.textContent.trim().length > 0
      )
    )
      continue;
    for (const r of el.getClientRects()) {
      const b = visibleRect(el, r);
      if (b.right - b.left > 2 && b.bottom - b.top > 2) boxes.push({ el, b });
    }
  }
  const overlaps = [];
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const c = boxes[j];
      if (a.el === c.el || a.el.contains(c.el) || c.el.contains(a.el)) continue;
      if (bar(a.el) !== bar(c.el)) continue;
      const w = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left);
      const h = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top);
      if (w > 2 && h > 2)
        overlaps.push(
          `${name(a.el)} [${a.el.textContent.trim().slice(0, 24)}] and ${name(c.el)} [${c.el.textContent.trim().slice(0, 24)}] overlap by ${Math.round(w)}x${Math.round(h)} at ${Math.round(a.b.left)},${Math.round(a.b.top)}`
        );
    }
  return { clipped, overlaps: overlaps.slice(0, 10) };
}

/** What lies beyond the viewport on the right, outside the scroll containers a page owns. */
function measureReflow() {
  const width = document.documentElement.clientWidth;
  const owned = el => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (
        n !== el &&
        ['auto', 'scroll'].includes(s.overflowX) &&
        n.scrollWidth > n.clientWidth
      )
        return true;
      if (n.tagName === 'CANVAS' || n.tagName === 'svg') return true;
    }
    return false;
  };
  const beyond = [];
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') continue;
    if (s.position === 'fixed' && el.closest('[hidden],[inert]')) continue;
    const b = el.getBoundingClientRect();
    if (b.width < 2 || b.height < 2) continue;
    if (b.right > width + 1 && !owned(el) && el.tagName !== 'CANVAS')
      beyond.push(
        `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} right ${Math.round(b.right)} of ${width}`
      );
  }
  return {
    pageScroll: document.documentElement.scrollWidth - width,
    beyond: beyond.slice(0, 10),
  };
}

const SIZES = [
  { name: '1280x720', width: 1280, height: 720 },
  { name: '320x640', width: 320, height: 640 },
];

// --- 1. Text spacing -----------------------------------------------------------

test.describe('text spacing (1.4.12) on the lesson layout', () => {
  test.setTimeout(90_000);
  for (const language of LANGUAGES)
    for (const size of SIZES) {
      for (const pilot of LESSON_PILOTS)
        test(`${pilot.id} step, ${size.name}, ${language}`, async ({
          page,
        }) => {
          await page.setViewportSize(size);
          await openLessonStep(page, { ...pilot, language });
          await applySpacing(page);
          await settled(page);
          const m = await page.evaluate(measureSpacing, '#investigationPanel');
          expect(m.missing).toBeUndefined();
          expect(m.clipped, 'clipped containers').toEqual([]);
          expect(m.overlaps, 'overlapping text').toEqual([]);
        });

      test(`the finish dialog, ${size.name}, ${language}`, async ({ page }) => {
        await page.setViewportSize(size);
        await finishKepler(page, language);
        await applySpacing(page);
        await settled(page);
        const m = await page.evaluate(
          measureSpacing,
          '#investigationFinishContent'
        );
        expect(m.missing).toBeUndefined();
        expect(m.clipped, 'clipped containers').toEqual([]);
        expect(m.overlaps, 'overlapping text').toEqual([]);
      });

      test(`My work, ${size.name}, ${language}`, async ({ page }) => {
        await page.setViewportSize(size);
        await open(page, '/my-work/', language);
        await applySpacing(page);
        await settled(page);
        const m = await page.evaluate(measureSpacing, 'main');
        expect(m.missing).toBeUndefined();
        expect(m.clipped, 'clipped containers').toEqual([]);
        expect(m.overlaps, 'overlapping text').toEqual([]);
      });

      test(`the Settings dialog, ${size.name}, ${language}`, async ({
        page,
      }) => {
        await page.setViewportSize(size);
        await open(page, '/', language);
        await openSettings(page);
        await page.evaluate(() => {
          for (const f of document.querySelectorAll(
            '.settings-section-fold[aria-expanded="false"]'
          ))
            f.click();
        });
        await applySpacing(page);
        await settled(page);
        const m = await page.evaluate(measureSpacing, '#settingsPanel');
        expect(m.clipped, 'clipped containers').toEqual([]);
        expect(m.overlaps, 'overlapping text').toEqual([]);
      });
    }
});

/** Open Settings by keyboard, through the menu and the rail's Scenario group where the window is narrow. */
async function openSettings(page) {
  const menu = page.locator('#mobileMenuToggle');
  if (
    (await menu.isVisible()) &&
    (await menu.getAttribute('aria-expanded')) === 'false'
  ) {
    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
  }
  const group = page.locator('#railScenario');
  if ((await group.getAttribute('aria-expanded')) === 'false') {
    await group.focus();
    await page.keyboard.press('Enter');
    await expect(group).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#settingsBtn')).toBeVisible();
  }
  await page.focus('#settingsBtn');
  await page.keyboard.press('Enter');
  await expect(page.locator('#settingsPanel')).toBeVisible();
}

const KEPLER = 'keplers-laws';
async function finishKepler(page, language) {
  await page.goto('/', { waitUntil: 'load' });
  await page.evaluate(
    ([id, lang]) => {
      localStorage.setItem('gravitas_welcome_seen_v1', '1');
      localStorage.setItem('gravitas_locale', lang);
      localStorage.setItem(
        `gravitas_investigation_${id}`,
        JSON.stringify({
          schema: 2,
          lesson: id,
          stepSid: 'why-the-speed-changes',
          responses: {
            [`${id}:where-is-the-star`]: 0,
            [`${id}:find-the-foci:f_peri`]: '0.51',
            [`${id}:find-the-foci:f_sep`]: '1.9',
            [`${id}:why-the-speed-changes`]: 'It speeds up near the star.',
          },
          attempts: {},
          visited: [],
          startedAt: 1700000000000,
        })
      );
    },
    [KEPLER, language]
  );
  await page.evaluate(async id => {
    const data = await import('/js/data/investigations.js');
    const sids = data.getInvestigation(id).steps.map(s => s.sid);
    const key = `gravitas_investigation_${id}`;
    const rec = JSON.parse(localStorage.getItem(key));
    rec.stepSid = sids.at(-1);
    rec.visited = sids;
    localStorage.setItem(key, JSON.stringify(rec));
  }, KEPLER);
  await page.goto(`/#investigation=${KEPLER}`, { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.splashScreenEnded === true);
  await expect(page.locator('#investigationPanel')).toBeVisible();
  await page.locator('#investigationNext').click();
  await expect(page.locator('#investigationFinishContent')).toBeVisible();
}

// --- 2. Zoom and reflow ----------------------------------------------------------

for (const zoom of [
  { name: '200%', width: 640, height: 360, deviceScaleFactor: 2 },
  { name: '400%', width: 320, height: 180, deviceScaleFactor: 4 },
]) {
  test.describe(`page zoom ${zoom.name} of a 1280 by 720 window`, () => {
    test.use({
      viewport: { width: zoom.width, height: zoom.height },
      deviceScaleFactor: zoom.deviceScaleFactor,
    });
    test.setTimeout(90_000);
    for (const language of LANGUAGES) {
      test(`a lesson step with the sheet, ${language}`, async ({ page }) => {
        await openLessonStep(page, { ...LESSON_PILOTS[0], language });
        const m = await page.evaluate(measureReflow);
        expect(m.beyond, 'beyond the viewport').toEqual([]);
        expect(m.pageScroll, 'the page scrolls sideways').toBeLessThanOrEqual(
          1
        );
      });
      test(`an instrument lesson step, ${language}`, async ({ page }) => {
        await openLessonStep(page, { ...LESSON_PILOTS[3], language });
        const m = await page.evaluate(measureReflow);
        expect(m.beyond, 'beyond the viewport').toEqual([]);
        expect(m.pageScroll).toBeLessThanOrEqual(1);
      });
      test(`the finish dialog, ${language}`, async ({ page }) => {
        await finishKepler(page, language);
        const m = await page.evaluate(measureReflow);
        expect(m.beyond, 'beyond the viewport').toEqual([]);
        expect(m.pageScroll).toBeLessThanOrEqual(1);
      });
      test(`My work, ${language}`, async ({ page }) => {
        await open(page, '/my-work/', language);
        const m = await page.evaluate(measureReflow);
        expect(m.beyond, 'beyond the viewport').toEqual([]);
        expect(m.pageScroll).toBeLessThanOrEqual(1);
      });
      test(`the Settings dialog, ${language}`, async ({ page }) => {
        await open(page, '/', language);
        await openSettings(page);
        const m = await page.evaluate(measureReflow);
        expect(m.beyond, 'beyond the viewport').toEqual([]);
        expect(m.pageScroll).toBeLessThanOrEqual(1);
      });
    }
  });
}

// --- 3. Focus --------------------------------------------------------------------

/** Where focus is, whether it can be seen, and the contrast of its ring. */
function focusState() {
  const el = document.activeElement;
  if (!el || el === document.body) return { where: 'the body' };
  const b = el.getBoundingClientRect();
  const s = getComputedStyle(el);
  const parse = c => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, bl, a = 1] = m[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    return { r, g, b: bl, a };
  };
  const lum = ({ r, g, b }) => {
    const f = v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const behind = node => {
    for (let n = node; n; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0.9) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  let ring = null;
  const w = parseFloat(s.outlineWidth);
  if (s.outlineStyle !== 'none' && w > 0) ring = parse(s.outlineColor);
  const ratio = ring
    ? (Math.max(lum(ring), lum(behind(el.parentElement || el))) + 0.05) /
      (Math.min(lum(ring), lum(behind(el.parentElement || el))) + 0.05)
    : 0;
  return {
    where: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}`,
    inside:
      b.width > 0 &&
      b.height > 0 &&
      b.right > 0 &&
      b.bottom > 0 &&
      b.left < document.documentElement.clientWidth &&
      b.top < innerHeight,
    ringWidth: ring ? w : 0,
    ratio: Math.round(ratio * 100) / 100,
    // Where it stands on the page as laid out, whatever the panel has
    // scrolled to; a scrolling region itself is not a place on the screen.
    top: Math.round(
      b.top +
        (() => {
          let y = 0;
          for (let n = el.parentElement; n; n = n.parentElement)
            y += n.scrollTop;
          return y;
        })()
    ),
    scroller: el.scrollHeight > el.clientHeight + 1,
    left: Math.round(b.left),
    box: !!(s.boxShadow && s.boxShadow !== 'none'),
  };
}

test.describe('focus through a lesson step', () => {
  test.setTimeout(90_000);

  for (const language of LANGUAGES)
    test(`opening, the controls of the panel, the sheet and a dialog, ${language}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await openLessonStep(page, { ...LESSON_PILOTS[0], language });
      const panel = page.locator('#investigationPanel');
      await expect(panel).toBeVisible();

      // Walk the stops inside the panel: each exists, can be seen and draws a ring.
      await page.locator('#investigationTitle').focus();
      const stops = [];
      for (let i = 0; i < 40; i++) {
        await page.keyboard.press('Tab');
        const inPanel = await page.evaluate(() =>
          document
            .getElementById('investigationPanel')
            .contains(document.activeElement)
        );
        if (!inPanel) break;
        stops.push(await page.evaluate(focusState));
      }
      expect(stops.length, 'the panel has controls').toBeGreaterThan(2);
      for (const s of stops) {
        expect(s.where, 'focus is somewhere').not.toBe('the body');
        expect(s.inside, `${s.where} is on the screen`).toBe(true);
        expect(
          s.ringWidth > 0 || s.box,
          `${s.where} draws a focus indicator`
        ).toBe(true);
        if (s.ringWidth > 0)
          expect(
            s.ratio,
            `${s.where}: ring against what is behind it`
          ).toBeGreaterThanOrEqual(3);
      }

      // The lowered sheet: the handle keeps focus when it lowers and raises the sheet.
      const handle = page.locator('#investigationSheet');
      await handle.focus();
      await page.keyboard.press('Enter');
      await expect(handle).toHaveAttribute('aria-expanded', 'false');
      await expect(handle).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(handle).toHaveAttribute('aria-expanded', 'true');
      await expect(handle).toBeFocused();

      // A dialog reached from the lesson: Settings. Focus goes in, stays in, and comes back.
      await openSettings(page);
      const inside = await page.evaluate(() =>
        document
          .getElementById('settingsPanel')
          .contains(document.activeElement)
      );
      expect(inside, 'focus moved into the dialog').toBe(true);
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab');
        const s = await page.evaluate(focusState);
        expect(s.where).not.toBe('the body');
        expect(s.inside, `${s.where} is on the screen`).toBe(true);
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('#settingsPanel')).toBeHidden();
      // On a phone the menu that held the opener closes with Escape, and focus
      // goes to the button that opens that menu; it is never left on nothing.
      await expect
        .poll(() => page.evaluate(() => document.activeElement?.id))
        .toMatch(/^(settingsBtn|mobileMenuToggle)$/);
    });

  test('the order of the stops in the panel follows the screen, top to bottom', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await openLessonStep(page, LESSON_PILOTS[0]);
    // Start at the first stop of the panel: one step back from the title.
    await page.locator('#investigationTitle').focus();
    await page.keyboard.press('Shift+Tab');
    expect((await page.evaluate(focusState)).where).toBe(
      'button#investigationSheet'
    );
    let last = -Infinity;
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab');
      const s = await page.evaluate(focusState);
      const inPanel = await page.evaluate(() =>
        document
          .getElementById('investigationPanel')
          .contains(document.activeElement)
      );
      if (!inPanel) break;
      if (s.scroller) continue;
      // A control may sit beside the one before it, never above it.
      expect(
        s.top,
        `${s.where} is above the stop before it`
      ).toBeGreaterThanOrEqual(last - 4);
      last = Math.max(last, s.top);
    }
  });
});

// --- 4. The Settings dialog, by keyboard -----------------------------------------

test.describe('the Settings dialog by keyboard', () => {
  test.setTimeout(90_000);
  for (const language of LANGUAGES)
    test(`a folded section's controls are not in the Tab order, ${language}`, async ({
      page,
    }) => {
      await open(page, '/', language);
      await openSettings(page);
      const folds = page.locator('.settings-section-fold');
      expect(await folds.count()).toBeGreaterThan(1);
      // Fold the first section by keyboard, then Tab through the dialog.
      const first = folds.first();
      await first.focus();
      if ((await first.getAttribute('aria-expanded')) === 'true')
        await page.keyboard.press('Enter');
      await expect(first).toHaveAttribute('aria-expanded', 'false');
      // The fold hides its controls from the Tab order when its transition ends.
      await settled(page);
      const folded = await page.evaluate(() => {
        const section = document.querySelector('.settings-section.collapsed');
        return [...section.querySelectorAll('.settings-section-content *')]
          .filter(el => el.matches('input,select,button,a[href],textarea'))
          .map(el => el.id || el.className);
      });
      const reached = [];
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press('Tab');
        const hit = await page.evaluate(() => {
          const el = document.activeElement;
          const section = el && el.closest('.settings-section.collapsed');
          return section && el.closest('.settings-section-content')
            ? el.id || el.className
            : null;
        });
        if (hit) reached.push(hit);
      }
      expect(folded.length, 'the folded section has controls').toBeGreaterThan(
        0
      );
      expect(reached, 'folded controls that took focus').toEqual([]);
    });
});
