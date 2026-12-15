// =============================================================================
// Every lesson route opens, places its scene and ends as the lesson contract states
// -----------------------------------------------------------------------------
// One test for each lesson of the manifest (js/data/investigations/manifest.js)
// in each language, and one for each lesson that was retired into another.
// A route is judged on what a student meets, and nothing here reaches into the
// lesson engine to set state beyond the record the progress store itself reads:
//
//   Opens    `#investigation=<id>` opens the panel with the lesson's own title
//            (in the page's language) and its first step; the document does not
//            scroll sideways and the panel lies inside the window; nothing is
//            thrown and nothing is logged as an error (the shared fixture).
//   Places   what the first step declares is there: a step that binds or sets
//            up a scene has objects in the world (and bound roles where it
//            binds), a step that names an instrument has the instrument on
//            screen. A lesson that states a `scene` medium has its scene.
//   Ends     the last step's Next opens the finish dialog; the name field takes
//            focus; a lesson that states its question (docs/lesson-opening-and-
//            ending.md) shows it above the student's own work, and Escape gives
//            focus back to a control that is still on the page.
//
// The record is pinned once (the step the lesson opens on is the record's own
// `stepSid`), then the route is walked at its pace: the test waits on the
// application's signals (the splash, the step count, the bound roles), never on
// a timer alone.
//
//   GRAVITAS_LESSON_LANGS=en,es      the languages walked (default both)
//   GRAVITAS_LESSON_SIZE=1366x800    one window (default 1366x800; 375x812 is
//                                    the phone)
//   GRAVITAS_LESSON_ONLY=a,b         a few lessons while editing
//   GRAVITAS_LESSON_FULL=1           walk the ending in Spanish for every lesson
//                                    (by default only where a question is stated)
// =============================================================================

/* global innerWidth, innerHeight */
import { test, expect } from './fixtures.js';
import { MANIFEST } from '../js/data/investigations/manifest.js';
import { RETIRED_INVESTIGATIONS } from '../js/data/retiredInvestigations.js';

const LANGS = (process.env.GRAVITAS_LESSON_LANGS || 'en,es').split(',');
const [WIDTH, HEIGHT] = (process.env.GRAVITAS_LESSON_SIZE || '1366x800')
  .split('x')
  .map(Number);
const ONLY = process.env.GRAVITAS_LESSON_ONLY
  ? new Set(process.env.GRAVITAS_LESSON_ONLY.split(','))
  : null;

/** What the route holds before the page runs: the front door seen, a language, the lesson's own record. */
async function seed(page, { lang, id, stepSid, sids }) {
  await page.addInitScript(
    ([language, lesson, sid, visited]) => {
      try {
        const once = `lesson-routes-seeded:${lesson}`;
        window.localStorage.setItem('gravitas_welcome_seen_v1', '1');
        window.localStorage.setItem('gravitas_locale', language);
        if (window.sessionStorage.getItem(once)) return;
        window.sessionStorage.setItem(once, '1');
        if (sid)
          window.localStorage.setItem(
            `gravitas_investigation_${lesson}`,
            JSON.stringify({
              schema: 2,
              lesson,
              stepSid: sid,
              responses: {},
              attempts: {},
              visited,
              startedAt: 1700000000000,
            })
          );
      } catch {
        /* storage unavailable: the lesson opens at its first step */
      }
    },
    [lang, id, stepSid ?? null, sids ?? []]
  );
}

/** The lesson's own words and first step, as the data states them. */
async function facts(page, id, lang) {
  return page.evaluate(
    async ([lesson, language]) => {
      const data = await import('/js/data/investigations.js');
      let l = data.getInvestigation(lesson);
      if (language === 'es') {
        const { mergeTranslation } =
          await import('/js/data/investigations/i18n.js');
        l = mergeTranslation(
          l,
          (await import(`/js/data/investigations/es/${lesson}.js`)).default
        );
      }
      const first = l.steps[0];
      return {
        title: l.title,
        question: l.question ?? null,
        medium: l.medium ?? null,
        sids: l.steps.map(s => s.sid),
        firstSid: first.sid,
        binds: Boolean(first.bind),
        scene: Boolean(first.setup || first.stage || first.bind),
        tool: Boolean(first.tool),
      };
    },
    [id, lang]
  );
}

/** What is on screen for a student, read without changing anything. */
const onScreen = async () => {
  const ls = await import('/js/lessonScene.js');
  const phys = await import('/js/physics.js');
  const panel = document.getElementById('investigationPanel');
  const box = panel.getBoundingClientRect();
  const tool = document.getElementById('investigationTool');
  return {
    objects: phys.getAllPhysicsObjects().length,
    roles: ls.boundRoles().length,
    tool: !!tool && tool.getBoundingClientRect().height > 0,
    title: document.getElementById('investigationTitle')?.textContent.trim(),
    count: document.querySelector('.inv-step-count')?.textContent.trim(),
    body: (document.querySelector('.inv-step-body')?.textContent ?? '').trim()
      .length,
    sideways: document.documentElement.scrollWidth > innerWidth + 1,
    panel: {
      left: Math.round(box.left),
      right: Math.round(box.right),
      top: Math.round(box.top),
      bottom: Math.round(box.bottom),
    },
    win: { w: innerWidth, h: innerHeight },
  };
};

async function open(page, id) {
  await page.goto(`/#investigation=${id}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.splashScreenEnded === true, null, {
    timeout: 45_000,
  });
  await expect(page.locator('#investigationPanel')).toBeVisible({
    timeout: 30_000,
  });
  await page.waitForFunction(
    () => document.querySelector('.inv-step-count')?.textContent?.trim(),
    null,
    { timeout: 30_000 }
  );
}

test.describe.configure({ mode: 'parallel' });
test.setTimeout(120_000);

for (const lang of LANGS)
  for (const entry of MANIFEST) {
    if (ONLY && !ONLY.has(entry.id)) continue;
    test(`${entry.id}: opens, places its scene and ends (${lang}, ${WIDTH}×${HEIGHT})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: WIDTH, height: HEIGHT });

      // --- Opens -------------------------------------------------------------
      await seed(page, { lang, id: entry.id });
      await open(page, entry.id);
      const f = await facts(page, entry.id, lang);
      await expect(page.locator('#investigationTitle')).toHaveText(f.title);
      // The first step is the lesson's own, and it has words.
      const first = await page.evaluate(onScreen);
      expect(first.body, 'the first step has text').toBeGreaterThan(40);
      expect(first.sideways, 'the document scrolls sideways').toBe(false);
      expect(
        first.panel.left,
        'the panel starts inside the window'
      ).toBeGreaterThanOrEqual(-1);
      expect(
        first.panel.right,
        'the panel ends inside the window'
      ).toBeLessThanOrEqual(first.win.w + 1);

      // --- Places ------------------------------------------------------------
      if (f.scene) {
        await expect
          .poll(async () => (await page.evaluate(onScreen)).objects, {
            message: `${entry.id}: the first step's scene is in the world`,
            timeout: 30_000,
          })
          .toBeGreaterThan(0);
        if (f.binds)
          await expect
            .poll(async () => (await page.evaluate(onScreen)).roles, {
              message: `${entry.id}: the first step's roles are bound`,
              timeout: 30_000,
            })
            .toBeGreaterThan(0);
      }
      if (f.tool)
        await expect
          .poll(async () => (await page.evaluate(onScreen)).tool, {
            message: `${entry.id}: the first step's instrument is on screen`,
            timeout: 30_000,
          })
          .toBe(true);
      if (f.medium?.kind === 'scene')
        expect(
          (await page.evaluate(onScreen)).objects,
          'a scene medium has its scene'
        ).toBeGreaterThan(0);

      // The finish dialog's words are the same in both languages except where the lesson
      // states a question, so Spanish walks it only there (GRAVITAS_LESSON_FULL=1 walks all).
      if (lang === 'es' && !f.question && !process.env.GRAVITAS_LESSON_FULL)
        return;

      // --- Ends --------------------------------------------------------------
      await page.evaluate(
        ([id, sids]) =>
          window.localStorage.setItem(
            `gravitas_investigation_${id}`,
            JSON.stringify({
              schema: 2,
              lesson: id,
              stepSid: sids.at(-1),
              responses: {},
              attempts: {},
              visited: sids,
              startedAt: 1700000000000,
            })
          ),
        [entry.id, f.sids]
      );
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(
        () => window.splashScreenEnded === true,
        null,
        {
          timeout: 45_000,
        }
      );
      await expect(page.locator('#investigationPanel')).toBeVisible({
        timeout: 30_000,
      });
      await expect(page.locator('.inv-step-count')).toContainText(
        String(f.sids.length)
      );
      await page.locator('#investigationNext').click();
      await expect(page.locator('#investigationFinishContent')).toBeVisible({
        timeout: 15_000,
      });
      await expect(page.locator('#investigationName')).toBeFocused();
      if (f.question) {
        await expect(page.locator('#investigationEnding')).toBeVisible();
        await expect(page.locator('#investigationEndingQuestion')).toHaveText(
          f.question
        );
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('#investigationFinishContent')).toBeHidden();
      const where = await page.evaluate(() => {
        const a = document.activeElement;
        return a && a !== document.body ? a.tagName : 'BODY';
      });
      expect(where, 'focus is on a control that is still on the page').not.toBe(
        'BODY'
      );
    });
  }

for (const lang of LANGS)
  for (const [old, { to }] of Object.entries(RETIRED_INVESTIGATIONS)) {
    if (ONLY && !ONLY.has(old)) continue;
    test(`${old}: the retired link opens ${to} and says so (${lang}, ${WIDTH}×${HEIGHT})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: WIDTH, height: HEIGHT });
      await seed(page, { lang, id: old });
      await open(page, old);
      await expect(page.locator('#gravitasToast')).toContainText(/3\.1/);
      const f = await facts(page, to, lang);
      await expect(page.locator('#investigationTitle')).toHaveText(f.title);
    });
  }
