// =============================================================================
// Getting There From Here: burns worked from readings, and a burn made late
// -----------------------------------------------------------------------------
// The planner applies a burn to the velocity the spacecraft has at the moment
// the clock stands, so the same burn made after the top of the arc is a real
// alternative to the one made at it. This walks the lesson with the planner's
// own buttons: the first burn, the coast to the top of the arc, the second
// burn worked from the readings the lesson asked for, then Undo and the same
// burn a quarter of the transfer orbit later, and reads what each leaves.
// It runs in both languages, on a desktop and at the width of a phone.
// =============================================================================

import { test, expect } from './fixtures.js';
import {
  lessonPlan,
  openInvestigation,
  walkToSid,
} from './centralExperiment.js';

const AU = 100; // simulation length units to the astronomical unit
const KMS = 6.661; // kilometers a second to a simulation velocity unit

const SIZES = [
  ['desktop', { width: 1440, height: 900 }],
  ['412 wide', { width: 412, height: 900 }],
];

for (const locale of ['en', 'es']) {
  for (const [sizeName, viewport] of SIZES) {
    test.describe(`${locale}, ${sizeName}`, () => {
      test.use({ viewport });

      test('the second burn is worked from readings and the same burn made late misses the station', async ({
        page,
        app,
      }) => {
        test.slow();
        await page.addInitScript(l => {
          try {
            window.localStorage.setItem('gravitas_locale', l);
          } catch {
            /* the walk will say so */
          }
        }, locale);
        await openInvestigation(page, app, 'hohmann-transfer');
        const plan = await lessonPlan(page, 'hohmann-transfer');

        const orbit = () =>
          page.evaluate(async () => {
            const ls = await import('/js/lessonScene.js');
            const { orbitalElements } = await import('/js/orbital.js');
            const ui = await import('/js/ui.js');
            const craft = ls.roleBody('spacecraft');
            const sun = ls.roleBody('sun');
            if (!craft || !sun) return null;
            const el = orbitalElements(
              craft,
              sun,
              ui.SETTINGS.gravitational_constant
            );
            return {
              top: el.apoapsis,
              bottom: el.periapsis,
              e: el.e,
              r: el.r,
              v: el.v,
            };
          });
        const planner = async burn => {
          await page.evaluate(async () => {
            const ls = await import('/js/lessonScene.js');
            const g = await import('/js/inspectorGate.js');
            await g.openManeuverFor(ls.roleBody('spacecraft').id);
          });
          await page.locator('#maneuverRadial').fill('0');
          await page.locator('#maneuverTransverse').fill(String(burn));
          await page.locator('#maneuverApply').click();
        };
        const clockPaused = () =>
          page.evaluate(() =>
            /^(Play|Reanudar)/i.test(
              document
                .querySelector('#timelinePlay')
                ?.getAttribute('aria-label') ?? ''
            )
          );
        const pause = async () => {
          if (!(await clockPaused()))
            await page.locator('#timelinePlay').click();
          await expect.poll(clockPaused).toBe(true);
        };
        // Step the integrator, not the animation: the clock the lesson reads.
        const run = (seconds, untilApoapsis = false) =>
          page.evaluate(
            async ({ seconds, untilApoapsis }) => {
              const p = await import('/js/physics.js');
              const ui = await import('/js/ui.js');
              const ls = await import('/js/lessonScene.js');
              const craft = ls.roleBody('spacecraft');
              const sun = ls.roleBody('sun');
              const dt = 0.01;
              ui.SETTINGS.max_timestep = dt;
              p.updatePhysicsSettings(ui.SETTINGS);
              const climbing = () =>
                (craft.pos.x - sun.pos.x) * (craft.vel.x - sun.vel.x) +
                  (craft.pos.y - sun.pos.y) * (craft.vel.y - sun.vel.y) >
                0;
              if (untilApoapsis) {
                for (let i = 0; i < 400000 && (i < 100 || climbing()); i++)
                  p.updatePhysics(dt);
              } else {
                for (let t = 0; t < seconds; t += dt) p.updatePhysics(dt);
              }
            },
            { seconds, untilApoapsis }
          );
        // The live readout a step shows under its text.
        const probeRows = () => page.locator('.inv-probe-row').allInnerTexts();
        const bodyText = () => page.locator('#investigationPanel').innerText();

        // --- The first burn, converted from the student's own answer ----------
        await walkToSid(page, plan, 'apply-the-first-burn');
        await pause();
        expect(await bodyText()).not.toMatch(/0[.,]873|\b250\b/);
        await planner(5.815 / KMS);
        const first = await orbit();
        expect(
          first.top / AU,
          'the first burn reaches the station'
        ).toBeCloseTo(2.5, 1);

        // --- The coast to the top of the arc, and the speed there --------------
        await walkToSid(page, plan, 'watch-the-coast');
        await pause();
        await run(0, true);
        await walkToSid(page, plan, 'read-the-arc');
        await expect
          .poll(async () => (await probeRows()).length)
          .toBeGreaterThan(3);

        // The next step opens with the spacecraft still at the top, still paused.
        await walkToSid(page, plan, 'second-burn-from-readings');
        const atTop = await orbit();
        expect(atTop.r / AU).toBeCloseTo(2.5, 1);
        expect(atTop.v * KMS, 'the speed the student reads').toBeCloseTo(
          14.24,
          0
        );
        expect(await clockPaused(), 'the clock has not moved on').toBe(true);
        expect(await bodyText(), 'no speed is printed').not.toMatch(
          /18[.,]84|14[.,]24/
        );

        // --- The second burn, made where the arithmetic holds ------------------
        await walkToSid(page, plan, 'apply-the-second-burn');
        expect(await bodyText()).not.toMatch(/0[.,]690/);
        await planner(4.598 / KMS);
        const good = await orbit();
        expect(good.e, 'circular after the burn at the top').toBeLessThan(0.02);
        expect(good.top / AU).toBeCloseTo(2.5, 1);

        // --- The same burn, made late ------------------------------------------
        await walkToSid(page, plan, 'back-to-the-top');
        await page.evaluate(async () => {
          const ls = await import('/js/lessonScene.js');
          const g = await import('/js/inspectorGate.js');
          await g.openManeuverFor(ls.roleBody('spacecraft').id);
        });
        await page.locator('#maneuverUndo').click();
        // The next step opens on the restored world and binds its roles to it.
        await walkToSid(page, plan, 'fly-the-late-burn');
        await expect
          .poll(async () => (await probeRows()).length, { timeout: 10_000 })
          .toBeGreaterThan(3);
        expect(await bodyText()).not.toMatch(
          /not on the canvas|no está en el lienzo/
        );
        const back = await orbit();
        expect(
          back,
          'the spacecraft is still the lesson’s spacecraft after Undo'
        ).not.toBeNull();
        expect(back.r / AU).toBeCloseTo(2.5, 1);
        expect(back.e, 'back on the transfer ellipse').toBeGreaterThan(0.3);

        // A quarter of the transfer orbit: half of the 423-day coast.
        const quarter = 0.5 * Math.PI * Math.sqrt(175 ** 3 / 2000);
        await run(quarter);
        const mid = await orbit();
        expect(mid.r / AU, 'it has fallen back from the top').toBeLessThan(2.3);

        await planner(4.598 / KMS);
        const missed = await orbit();
        expect(
          missed.top / AU,
          'the far side lands beyond the station'
        ).toBeGreaterThan(3.4);
        expect(missed.top / AU).toBeLessThan(4.4);
        expect(
          missed.bottom / AU,
          'and the near side is no longer at 1 AU'
        ).toBeGreaterThan(1.3);

        // The reading step shows it, and the explanation step follows.
        await walkToSid(page, plan, 'read-the-late-burn');
        await expect
          .poll(async () => (await probeRows()).join(' '))
          .toMatch(/3[.,]\d\d/);
        await walkToSid(page, plan, 'explain-the-late-burn');
        // The lesson panel stays inside the screen, whatever its width.
        const box = await page.locator('#investigationPanel').boundingBox();
        expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1);
      });
    });
  }
}
