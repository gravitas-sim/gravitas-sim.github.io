// =============================================================================
// The twelve lab guide routes: placed as the workspace composition records, and done by keyboard
// -----------------------------------------------------------------------------
// `/3d/?guide=<id>` (nine guides) and `/mission/lab/?guide=<id>` (three), at
// 1366x800 and 375x812 in English and Spanish. For each route:
//
//   Opens    the guide panel is on the page with its first step, nothing is
//            thrown or logged as an error, the page has no sideways scroll.
//   Placed   the run control (Play, Compute) is where the lab pages' own
//            composition puts it (D-R4-494-01: inside the first screen, 202 px
//            on a wide screen), and the view and the guide panel are found.
//            Where they sit against each other is MEASURED and kept
//            (test-results, `guide-*`), not pinned: a route whose guide lies
//            far below the run control on a phone is a finding for its owner.
//   Keyboard focus the guide's Next button and press Enter: the step moves on;
//            then focus the run control and press Enter: the lab runs with the
//            guide open (the free lab is the same page), and what focus was on
//            after each press is kept.
//
// What this spec does not do: change a guide's text, or mark a route that
// fails by skipping it. The measurements go to docs/surface-closure.json
// through the same record the dialogs use (GRAVITAS_SURFACE_WRITE=1).
// =============================================================================

/* global innerWidth, innerHeight, scrollY, MutationObserver, requestAnimationFrame */
import { mkdirSync, writeFileSync } from 'node:fs';
import { test, expect } from './fixtures.js';

const WRITE = process.env.GRAVITAS_SURFACE_WRITE === '1';
const SIZES = [
  [1366, 800],
  [375, 812],
];
const LANGS = ['en', 'es'];
// What CI runs: every route in English at both widths, and in Spanish one guide of each lab
// at both widths. GRAVITAS_GUIDE_ALL=1 runs all twelve in both languages at both widths.
const ALL = process.env.GRAVITAS_GUIDE_ALL === '1';
const SPANISH_SAMPLE = new Set(['l3-planes', 'ml-orbit']);
const LAB3D = [
  'l3-planes',
  'l3-eclipse',
  'l3-mutual',
  'l3-kozai',
  'l3-elements',
  'l3-frames',
  'l3-seen',
  'l3-tilts',
  'l3-resonant',
];
const MISSION = ['ml-orbit', 'ml-window', 'ml-cruise'];

const ROUTES = [
  ...LAB3D.map(id => ({
    id,
    path: `/3d/?guide=${id}`,
    heading: '#l3-guide-h',
    panel: '#l3-guide',
    run: '#l3-play',
    view: '#l3-view',
    next: page => page.locator('#l3-guide-next'),
    step: page => page.locator('#l3-guide-h'),
  })),
  ...MISSION.map(id => ({
    id,
    path: `/mission/lab/?guide=${id}`,
    heading: '#ml-guide-h',
    panel: '#ml-step',
    run: '#ml-go',
    view: '#ml-views',
    next: page =>
      page.locator('#ml-step').getByRole('button', {
        name: /^(Next|Siguiente)$/,
      }),
    step: page => page.locator('#ml-step'),
  })),
];

const focusName = () => {
  const a = document.activeElement;
  if (!a || a === document.body) return 'body';
  return `${a.tagName.toLowerCase()}${a.id ? `#${a.id}` : ''}`;
};

for (const [width, height] of SIZES)
  for (const lang of LANGS)
    test.describe(`guide routes at ${width}x${height} in ${lang}`, () => {
      test.setTimeout(90_000);
      for (const r of ROUTES)
        if (ALL || lang === 'en' || SPANISH_SAMPLE.has(r.id))
          test(`${r.path}: opens, is placed, and its first step is done by keyboard`, async ({
            page,
          }) => {
            await page.setViewportSize({ width, height });
            await page.addInitScript(l => {
              try {
                window.localStorage.setItem('gravitas_locale', l);
                window.localStorage.setItem('gravitas_welcome_seen_v1', '1');
              } catch {
                /* storage unavailable */
              }
            }, lang);
            await page.goto(r.path, { waitUntil: 'load' });
            await expect(page.locator(r.heading)).toBeVisible({
              timeout: 40_000,
            });
            await expect(page.locator(r.run)).toBeVisible();
            // Two frames: the layout has settled when the page has drawn twice.
            await page.evaluate(
              () =>
                new Promise(r =>
                  requestAnimationFrame(() => requestAnimationFrame(r))
                )
            );

            // --- Placed ----------------------------------------------------------
            const placed = await page.evaluate(
              ([run, view, heading]) => {
                const t = s => {
                  const e = document.querySelector(s);
                  return e
                    ? Math.round(e.getBoundingClientRect().top + scrollY)
                    : null;
                };
                const hb = document
                  .querySelector(heading)
                  .getBoundingClientRect();
                return {
                  runY: t(run),
                  viewY: t(view),
                  guideY: t(heading),
                  guideInWindowOnArrival:
                    hb.top >= 0 && hb.bottom <= innerHeight,
                  scrolledTo: Math.round(scrollY),
                  sideways:
                    document.documentElement.scrollWidth > innerWidth + 1,
                  pageHeights:
                    Math.round(
                      (document.documentElement.scrollHeight / innerHeight) * 10
                    ) / 10,
                };
              },
              [r.run, r.view, r.heading]
            );
            expect(placed.sideways, 'sideways scroll').toBe(false);
            expect(
              placed.runY,
              'the run control is on the first screen'
            ).toBeLessThan(height);

            // --- Keyboard: the first step, then the free lab ----------------------
            const next = r.next(page);
            const step = r.step(page);
            // Ready: the guide has drawn its first step and its Next button is there and enabled.
            await expect(next).toBeVisible();
            await expect(next).toBeEnabled();
            const before = await step.textContent();
            // The panel may draw again while it settles, replacing the button: each attempt
            // finds it afresh, focuses it and presses Enter, and waits for the step to change.
            await expect(async () => {
              await next.focus();
              await expect(next).toBeFocused({ timeout: 2000 });
              await page.keyboard.press('Enter');
              await expect(step).not.toHaveText(before, { timeout: 4000 });
            }, 'Next moves the guide on').toPass({ timeout: 25_000 });
            const focusAfterNext = await page.evaluate(focusName);
            const runLoc = page.locator(r.run);
            const runBefore = await runLoc.evaluate(e => ({
              pressed: e.getAttribute('aria-pressed'),
              text: e.textContent.trim(),
            }));
            const statusBefore = await page.evaluate(
              () =>
                document.querySelector('#ml-status, #l3-clock')?.textContent ??
                ''
            );
            // A recompute may give the same words, so count the writes to the status line too.
            await page.evaluate(() => {
              window.__writes = 0;
              const t = document.querySelector('#ml-status, #l3-clock');
              if (t)
                new MutationObserver(() => window.__writes++).observe(t, {
                  childList: true,
                  characterData: true,
                  subtree: true,
                });
            });
            await runLoc.focus();
            await page.keyboard.press('Enter');
            // The answer is a change of state, a write to the status line or a new status;
            // wait for one rather than for a fixed time.
            const answered = async () => {
              const after = await runLoc.evaluate(e => ({
                pressed: e.getAttribute('aria-pressed'),
                text: e.textContent.trim(),
              }));
              const statusAfter = await page.evaluate(
                () =>
                  document.querySelector('#ml-status, #l3-clock')
                    ?.textContent ?? ''
              );
              const writes = await page.evaluate(() => window.__writes);
              return (
                writes > 0 ||
                after.pressed !== runBefore.pressed ||
                after.text !== runBefore.text ||
                statusAfter !== statusBefore
              );
            };
            await expect
              .poll(answered, {
                message:
                  'the run control answered a keypress with the guide open',
                timeout: 10_000,
              })
              .toBe(true);
            const ran = true;
            const focusAfterRun = await page.evaluate(focusName);

            if (WRITE) {
              mkdirSync('test-results', { recursive: true });
              writeFileSync(
                `test-results/surface-closure-guide-${r.id}-${width}x${height}-${lang}.json`,
                JSON.stringify({
                  guide: r.id,
                  route: r.path,
                  viewport: `${width}x${height}`,
                  locale: lang,
                  ...placed,
                  focusAfterNext,
                  focusAfterRun,
                  runAnswered: ran,
                })
              );
            }
          });
    });
