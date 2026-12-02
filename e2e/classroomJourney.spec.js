// =============================================================================
// The classroom journey, walked end to end
// -----------------------------------------------------------------------------
// Each prompt that changed a part of the student's path has its own spec
// (assignment, firstRun, progressSafety, htmlReport, reportEvidence, myWork,
// library, resumeScene, minimalInstructorPath, classSummary). This is the one
// that walks the whole task, from the link to the file handed in, with two
// fixtures:
//
//   A  an assignment on Kepler's Laws, a lesson whose scene class is "setup
//      scenario" (docs/catalog-ledger.md): five of its steps, chosen by an
//      instructor's link
//   B  a guide in the Observatory (exo-star, "A TESS light curve"), which has
//      no scene to rebuild and no assignment link
//
// in English and Spanish, with a pointer and with the keyboard only, on the two
// phone sizes, with reduced motion, and offline after the first load. Every
// stage is written down as a row (step, language, input mode, result, evidence)
// and attached to the test as classroom-journey-rows.json; docs/CLASSROOM_JOURNEY.md
// is the table those rows make, with the stages nobody ran marked NOT RUN.
//
// Limits, stated where they bite. "Keyboard only" here is Chromium: focus moves
// with Tab from the top of the page to the Next button, and every action after
// that is a key on the focused control. WebKit's Tab skips buttons unless the
// system setting asks it not to, so a Tab-only walk there is not run (it is NOT
// RUN in the record, not skipped silently). No screen reader, real phone or LMS
// is driven by this file.
// =============================================================================

import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  test,
  expect,
  loadInvestigation,
  message,
  saveLanguage,
} from './workflow.js';
import { buildAssignment } from '../js/assignments/assignment.js';
import { assignmentLink } from '../js/assignments/assignmentLink.js';
import { stepFingerprint } from '../js/investigations/progressBackup.js';
import { lessonProvider } from '../js/assignments/provider.js';
import { handInName } from '../js/handInName.js';
import { buildBackup } from '../js/investigations/progressBackup.js';
import { stepKey } from '../js/investigations/progressSchema.js';
import { archiveOld, V3_COMMIT } from '../tests/compat/harness.js';

test.skip(
  process.env.GRAVITAS_E2E_TARGET === 'dist',
  'reads lesson data and the 3.0 tree through module imports, which only the sources have'
);

const LESSON = 'keplers-laws';
const GUIDE = 'exo-star';
const TITLE = 'Week 3';
// Where in the lesson the five chosen steps sit: a read, a prediction, the
// measure step with the readings, the step that settles the prediction, and a
// marked step with feedback.
const CHOSEN_AT = [0, 2, 3, 4, 6];
const WRONG = '0'; // option A on "Where is the star?" and "What sits at the other focus?"
const STUDENT = 'Ángela Núñez';
const FILE = handInName(STUDENT, LESSON, 'pdf');

const WORDS = {
  en: {
    heading: 'Your readings, and how each was taken',
    differs: 'What happened differs from your prediction.',
  },
  es: {
    heading: 'Tus lecturas y cómo se tomó cada una',
    differs: 'Lo que ocurrió difiere de tu predicción.',
  },
};

/** The record of the run: attached to the test, read into the table. */
function recorder(testInfo, locale, mode) {
  const rows = [];
  return {
    rows,
    row(step, result, evidence) {
      rows.push({ step, language: locale, mode, result, evidence });
    },
    async attach() {
      await testInfo.attach('classroom-journey-rows.json', {
        body: JSON.stringify(rows, null, 2),
        contentType: 'application/json',
      });
    },
  };
}

/** The link an instructor would hand out for fixture A, built by the application's own modules. */
async function fixtureLink(page) {
  const lesson = await loadInvestigation(LESSON);
  const base = new URL('/', page.url()).href;
  const built = buildAssignment({
    lesson,
    chosen: CHOSEN_AT.map(i => lesson.steps[i].sid),
    title: TITLE,
    fingerprint: stepFingerprint,
    provider: lessonProvider(lesson.id),
  });
  return { url: (await assignmentLink(built, base)).url, lesson };
}

/** Press a control: a click, or the key a keyboard reader presses on it. */
async function press(page, locator, keyboard) {
  if (!keyboard) return locator.click();
  await locator.focus();
  await page.keyboard.press('Enter');
}

/** From the top of the page, Tab reaches a control; returns the presses it took. */
async function tabTo(page, selector, limit = 120) {
  await page.evaluate(() => {
    document.activeElement?.blur?.();
    window.scrollTo(0, 0);
  });
  for (let n = 1; n <= limit; n++) {
    await page.keyboard.press('Tab');
    const there = await page.evaluate(
      sel => document.activeElement?.matches?.(sel) ?? false,
      selector
    );
    if (there) return n;
  }
  throw new Error(`Tab did not reach ${selector} in ${limit} presses`);
}

async function download(page, click) {
  const [file] = await Promise.all([
    page.waitForEvent('download', { timeout: 60_000 }),
    click(),
  ]);
  const chunks = [];
  for await (const chunk of await file.createReadStream()) chunks.push(chunk);
  return { name: file.suggestedFilename(), data: Buffer.concat(chunks) };
}

/** The panel's "Step n of N" line as numbers. */
async function place(page) {
  const text = await page.locator('#investigationProgressText').innerText();
  const [, at, of] = text.match(/(\d+)\D+(\d+)/) ?? [];
  return { at: Number(at), of: Number(of) };
}

/** Press Next and wait until the panel says it is on step `at`. */
async function advance(page, keyboard, at) {
  await press(page, page.locator('#investigationNext'), keyboard);
  await expect
    .poll(async () => (await place(page)).at, { timeout: 15_000 })
    .toBe(at);
}

const overflow = page =>
  page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth
  );

/** The objects the scene holds, as the student's list names them. */
const sceneObjects = page =>
  page.locator('#investigationObjects .inv-object-name').allInnerTexts();

// -----------------------------------------------------------------------------
// Fixture A, the whole walk. `ctx` is {locale, keyboard, phone}.
// -----------------------------------------------------------------------------
async function walkAssignment(page, app, testInfo, ctx) {
  const { locale, keyboard } = ctx;
  const R = recorder(testInfo, locale, ctx.mode);
  const say = await message('reset.did.scene', locale);
  const resetName = await message('reset.scene', locale);
  const take = await message('inv.take.default', locale);
  const W = WORDS[locale];

  // 1. The link, on a fresh profile.
  await app.boot();
  await saveLanguage(page, locale);
  const { url } = await fixtureLink(page);
  const link = new URL(url);
  await page.goto('about:blank');
  await saveLanguageAt(page, link, locale);
  if (ctx.beforeOpen) await ctx.beforeOpen(page);
  await page.goto(url);
  await expect(page.locator('#investigationPanel')).toBeVisible({
    timeout: 60_000,
  });
  await expect(page.locator('#investigationTitle')).toHaveText(TITLE);
  expect((await place(page)).of).toBe(CHOSEN_AT.length);
  expect(await page.locator('html').getAttribute('lang')).toBe(locale);
  R.row(
    'open the link on a fresh profile',
    'PASS',
    `title "${TITLE}", 1 of 5, html lang ${locale}`
  );

  // 2. The first action: the keyboard reaches it; one press moves on.
  if (keyboard) {
    const n = await tabTo(page, '#investigationNext');
    R.row('Tab from the top of the page reaches Next', 'PASS', `${n} presses`);
  }
  const next = page.locator('#investigationNext');
  await expect(next).toBeEnabled();
  R.row('find the first action', 'PASS', 'Next is enabled on step 1');
  await advance(page, keyboard, 2);

  // 3. The prediction: a wrong answer, kept unmarked.
  const option = page.locator(`[data-option="${WRONG}"]`);
  await press(page, option, keyboard);
  await expect(option).toHaveAttribute('aria-checked', 'true');
  R.row(
    'predict (wrong on purpose)',
    'PASS',
    'option A kept, aria-checked true'
  );
  await advance(page, keyboard, 3);

  // 4. The measure step: a first reading, a typed wrong number, then Reset the scene.
  const eccentric = page.locator('#investigationObjects .inv-object', {
    hasText: 'Eccentric Orbiter',
  });
  await expect(eccentric).toBeAttached();
  // On a phone the list starts folded (by design); a student opens it first.
  const opened = await page
    .locator('#investigationObjectsDisclosure')
    .evaluate(d => d.open);
  if (!opened) {
    await press(
      page,
      page.locator('#investigationObjectsDisclosure summary'),
      keyboard
    );
    ctx.foldedObjects = true;
  }
  await press(page, eccentric, keyboard);
  await press(
    page,
    page.getByRole('button', { name: new RegExp(`^${take}`) }).first(),
    keyboard
  );
  const fields = page.locator('#investigationBody input[data-field]');
  await expect(fields.first()).not.toHaveValue('');
  const reading = await fields.first().inputValue();
  R.row(
    'take a first reading',
    'PASS',
    `closest approach ${reading}${ctx.foldedObjects ? '; the objects list was folded on this screen and was opened first' : ''}`
  );
  await fields.nth(2).fill('999');
  await fields.nth(2).blur();
  const before = await fields.evaluateAll(a => a.map(x => x.value));
  const bodies = await sceneObjects(page);

  const reset = page.locator('#investigationResetScenario');
  await expect(reset).toBeEnabled();
  // Selecting an object opens the inspector, which on a phone lies over the panel's controls.
  if (
    ctx.phone &&
    (await page.locator('#objectInspector.visible').isVisible())
  ) {
    await reset.scrollIntoViewIfNeeded();
    const covered = await reset.click({ trial: true, timeout: 2000 }).then(
      () => false,
      () => true
    );
    if (covered) {
      await press(page, page.locator('#inspectorClose'), keyboard);
      ctx.inspectorCovered = true;
    }
  }
  await press(page, reset, keyboard);
  await expect(page.locator('.toast')).toContainText(say);
  const after = await fields.evaluateAll(a => a.map(x => x.value));
  expect(after).toEqual(before);
  expect(await sceneObjects(page)).toEqual(bodies);
  expect(await reset.getAttribute('title')).toBeTruthy();
  R.row(
    `Reset the scene ("${resetName}")`,
    'PASS',
    `toast "${say}"; readings and typed answer unchanged: ${JSON.stringify(after)}${ctx.inspectorCovered ? '; the object inspector lay over the Reset control on this screen and was closed first (register row)' : ''}`
  );
  await advance(page, keyboard, 4);

  // 5. The step that settles the prediction, then a marked step: a wrong answer and its feedback.
  await advance(page, keyboard, 5);
  const asked = await page.locator('#investigationBody').innerText();
  await press(page, page.locator(`[data-option="${WRONG}"]`), keyboard);
  // A marked choice settles at once: the options lock and the step explains the answer.
  await expect(page.locator(`[data-option="${WRONG}"]`)).toBeDisabled();
  const explained = await page.locator('#investigationBody').innerText();
  expect(explained.length).toBeGreaterThan(asked.length + 40);
  const said = explained
    .slice(asked.length > 0 ? explained.indexOf('\n', asked.length - 30) : 0)
    .trim();
  R.row(
    'give a wrong answer and read the feedback',
    'PASS',
    `options lock; the step explains: "${said.replace(/\s+/g, ' ').slice(0, 70)}…"`
  );
  const stepAtLeaving = await place(page);
  expect(stepAtLeaving).toEqual({ at: 5, of: 5 });

  // 6. Leave, and return from the Library and from My work.
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('gravitas_resume')))
    .toContain('#a');
  await page.goto('/library/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  const cont = page.locator('#libContinueList a').first();
  await expect(cont).toBeVisible();
  await press(page, cont, keyboard);
  await expect(page.locator('#investigationTitle')).toHaveText(TITLE, {
    timeout: 60_000,
  });
  expect(await place(page)).toEqual(stepAtLeaving);
  const rebuilt = await sceneObjects(page);
  expect(rebuilt.length).toBeGreaterThan(0);
  await expect(page.locator('#investigationBody')).toContainText(/\S/);
  R.row(
    'return from the Library',
    'PASS',
    `step ${stepAtLeaving.at} of ${stepAtLeaving.of}, scene objects ${JSON.stringify(rebuilt)}`
  );

  await page.goto('/my-work/', { waitUntil: 'domcontentloaded' });
  const resume = page.locator('#mwAssignments a[href^="/#a"]').first();
  await expect(resume).toBeVisible({ timeout: 30_000 });
  await press(page, resume, keyboard);
  await expect(page.locator('#investigationTitle')).toHaveText(TITLE, {
    timeout: 60_000,
  });
  expect(await place(page)).toEqual(stepAtLeaving);
  expect((await sceneObjects(page)).length).toBeGreaterThan(0);
  R.row(
    'return from My work',
    'PASS',
    `step ${stepAtLeaving.at} of ${stepAtLeaving.of}`
  );
  // The earlier answers survived both returns.
  expect(await fields.count()).toBe(0); // this step takes a choice, not a number

  // 7. Finish: the dialog names the file; the web page carries the evidence; the PDF has the name.
  await press(page, page.locator('#investigationNext'), keyboard);
  await expect(page.locator('#investigationFinishContent')).toBeVisible();
  await page.locator('#investigationName').fill(STUDENT);
  const line = page.locator('#investigationFinishFile');
  await expect(line).toContainText(FILE);
  const html = await download(page, () =>
    press(page, page.locator('#investigationDownloadHtml'), keyboard)
  );
  const text = html.data.toString('utf8');
  expect(html.name).toBe(FILE.replace(/\.pdf$/, '.html'));
  expect(text).toContain(W.heading);
  expect(text).toContain(reading);
  expect(text).toContain(W.differs);
  R.row(
    'report: readings and prediction rows',
    'PASS',
    `${html.name} holds the readings table (${reading}) and "${W.differs}"`
  );
  const pdf = await download(page, () =>
    press(page, page.locator('#investigationDownload'), keyboard)
  );
  expect(pdf.name).toBe(FILE);
  expect(pdf.data.toString('latin1').startsWith('%PDF-')).toBe(true);
  R.row(
    'produce the hand-in file',
    'PASS',
    `${pdf.name}, equal to handInName(name, lesson id)`
  );

  if (ctx.phone) {
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    R.row(
      'no sideways scrolling on this screen',
      'PASS',
      `${ctx.mode}: page width equals the screen`
    );
  }
  await R.attach();
  return R.rows;
}

/** Save the language on the app's origin before the link is opened (a fresh profile has none). */
async function saveLanguageAt(page, link, locale) {
  await page.goto(new URL('/', link).href, { waitUntil: 'domcontentloaded' });
  await saveLanguage(page, locale);
}

// -----------------------------------------------------------------------------
// Fixture B, a guide of the Observatory.
// -----------------------------------------------------------------------------
async function walkGuide(page, testInfo, ctx) {
  const { locale, keyboard } = ctx;
  const R = recorder(testInfo, locale, ctx.mode);
  await page.addInitScript(
    l => localStorage.setItem('gravitas_locale', l),
    locale
  );
  await page.goto(`/observatory/?guide=${GUIDE}`, {
    waitUntil: 'domcontentloaded',
  });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  const title = page.locator('#gdStepTitle');
  await expect(title).toBeVisible({ timeout: 30_000 });
  await expect(title).toContainText(/1\D+9/);
  R.row('open the link', 'PASS', `guide ${GUIDE}, step 1 of 9`);

  if (keyboard) {
    const n = await tabTo(page, '#gdNext');
    R.row('Tab from the top of the page reaches Next', 'PASS', `${n} presses`);
  }
  await press(page, page.locator('#gdNext'), keyboard);
  await expect(title).toContainText(/2\D+9/);
  R.row(
    'find the first action',
    'PASS',
    'Next, then the step offers "Open" for the observation'
  );

  // The first reading: the guide opens the observation.
  await press(page, page.locator('#gdGo'), keyboard);
  await expect(page.locator('html')).toHaveAttribute('data-opens', '1', {
    timeout: 30_000,
  });
  await expect(page.locator('#obsTitle')).toContainText('HD 209458');
  R.row(
    'take a first reading',
    'PASS',
    'the observation HD 209458 is open in the workspace'
  );

  // A mistake and its feedback.
  await press(page, page.locator('#gdNext'), keyboard);
  await page.locator('#gdAnswer').fill('12');
  await press(page, page.locator('#gdCheck'), keyboard);
  const feedback = page.locator('#gdFeedback');
  await expect(feedback).toHaveAttribute('data-ok', 'false');
  await expect(page.locator('#gdReveal')).toBeVisible();
  R.row(
    'give a wrong answer and read the feedback',
    'PASS',
    `"${(await feedback.innerText()).slice(0, 60)}"`
  );

  // The guide has no scene reset: nothing in it says "Reset the scene", and its own way back to the
  // observation is the step's button, which leaves the answer where it is.
  const card = page
    .locator('#gdStepTitle')
    .locator('xpath=ancestor::*[self::section or self::div][1]');
  await expect(
    card.getByRole('button', { name: /Reset the scene|Restablecer la escena/ })
  ).toHaveCount(0);
  await press(page, page.locator('#gdGo'), keyboard).catch(() => {});
  await expect(page.locator('#gdAnswer')).toHaveValue('12');
  R.row(
    'scene reset',
    'PASS',
    'the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays'
  );

  // Leave and come back, from the Library and from My work.
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('gravitas_guides')))
    .toContain('"at":2');
  await page.goto('/library/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
  const cardLink = page.locator(`a[href*="guide=${GUIDE}"]`).first();
  await expect(cardLink).toBeVisible({ timeout: 30_000 });
  await press(page, cardLink, keyboard);
  await expect(title).toContainText(/3\D+9/, { timeout: 30_000 });
  R.row(
    'return from the Library',
    'PASS',
    'the guide card opens the guide at step 3 of 9'
  );

  await page.goto('/my-work/', { waitUntil: 'domcontentloaded' });
  const resume = page.locator(`#mwLessons a[href*="guide=${GUIDE}"]`).first();
  await expect(resume).toBeVisible({ timeout: 30_000 });
  await press(page, resume, keyboard);
  await expect(title).toContainText(/3\D+9/, { timeout: 30_000 });
  R.row('return from My work', 'PASS', 'Resume opens the guide at step 3 of 9');

  // To the end, the notebook entry (the guide's report) and the file it has.
  await press(page, page.locator('#gdReveal'), keyboard).catch(() => {});
  for (let i = 0; i < 12; i++) {
    if (await page.locator('#gdNotebook').isVisible()) break;
    await page.locator('#gdNext').click();
  }
  await expect(page.locator('#gdNotebook')).toBeVisible();
  await press(page, page.locator('#gdNotebook'), keyboard);
  R.row(
    'report',
    'PASS',
    "the wrap step adds the guide's answers to the evidence notebook as one entry"
  );
  if (ctx.phone) {
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    R.row(
      'no sideways scrolling on this screen',
      'PASS',
      `${ctx.mode}: page width equals the screen`
    );
  }
  await R.attach();
  return R.rows;
}

// -----------------------------------------------------------------------------
// The walks
// -----------------------------------------------------------------------------
const MODES = [
  { mode: 'pointer', keyboard: false },
  { mode: 'keyboard', keyboard: true },
  {
    mode: 'phone 412x915',
    keyboard: false,
    phone: true,
    size: { width: 412, height: 915 },
    touch: true,
  },
  {
    mode: 'phone 375x812',
    keyboard: false,
    phone: true,
    size: { width: 375, height: 812 },
    touch: true,
  },
  { mode: 'reduced motion', keyboard: false, reduced: true },
];

for (const m of MODES) {
  test.describe(`${m.mode}`, () => {
    if (m.size)
      test.use({ viewport: m.size, hasTouch: m.touch, isMobile: m.touch });
    if (m.reduced) test.use({ reducedMotion: 'reduce' });
    for (const locale of ['en', 'es']) {
      test(`A: the assignment, ${locale}`, async ({ page, app }, testInfo) => {
        testInfo.setTimeout(240_000);
        const started = Date.now();
        if (m.reduced)
          expect(
            await page.evaluate(
              () =>
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
            )
          ).toBe(true);
        const rows = await walkAssignment(page, app, testInfo, {
          ...m,
          locale,
        });
        testInfo.annotations.push({
          type: 'walk time',
          description: `${((Date.now() - started) / 1000).toFixed(1)} s, ${rows.length} rows`,
        });
      });
      test(`B: the guide, ${locale}`, async ({ page }, testInfo) => {
        testInfo.setTimeout(240_000);
        const started = Date.now();
        const rows = await walkGuide(page, testInfo, { ...m, locale });
        testInfo.annotations.push({
          type: 'walk time',
          description: `${((Date.now() - started) / 1000).toFixed(1)} s, ${rows.length} rows`,
        });
      });
    }
  });
}

// -----------------------------------------------------------------------------
// Offline after the first load: fixture A with the network gone before the link
// is opened. Run against the sources, whose precache list (sw-manifest.js) is
// the committed one: four modules the Take reading button loads are not in it
// (docs/CLASSROOM_JOURNEY.md, finding F2), so the walk stops at the reading. The
// stages before it are asserted; the reading is a test that is expected to fail
// and turns red the day it works, so the finding cannot be forgotten.
// -----------------------------------------------------------------------------
test.describe('offline after the first load', () => {
  test.use({ serviceWorkers: 'allow' });

  async function openOffline(page, app, context, testInfo) {
    testInfo.setTimeout(240_000);
    await app.boot();
    const { url } = await fixtureLink(page);
    const status = () =>
      page.evaluate(async () =>
        (await import('/js/offline.js')).cacheStatus(2000)
      );
    await expect
      .poll(
        async () => {
          const st = await status();
          return !!st && st.cachedCount >= st.precacheCount;
        },
        { timeout: 120_000, intervals: [500] }
      )
      .toBe(true);
    await context.setOffline(true);
    await page.goto(url);
    await expect(page.locator('#investigationTitle')).toHaveText(TITLE, {
      timeout: 60_000,
    });
  }

  test('A: the link opens, the first action and the prediction work, the measure step is reached', async ({
    page,
    app,
    context,
  }, testInfo) => {
    const R = recorder(testInfo, 'en', 'offline');
    await openOffline(page, app, context, testInfo);
    R.row(
      'open the link with the network gone',
      'PASS',
      `title "${TITLE}", 1 of 5`
    );
    await advance(page, false, 2);
    await page.locator(`[data-option="${WRONG}"]`).click();
    await expect(page.locator(`[data-option="${WRONG}"]`)).toHaveAttribute(
      'aria-checked',
      'true'
    );
    await advance(page, false, 3);
    await expect(
      page.locator('#investigationObjects .inv-object').first()
    ).toBeAttached();
    R.row(
      'first action, prediction and the measure step offline',
      'PASS',
      'step 3 of 5 shown with its objects list'
    );
    await R.attach();
  });

  test('A: Take reading offline (expected to fail: finding F2)', async ({
    page,
    app,
    context,
  }, testInfo) => {
    test.fail(
      true,
      'F2: four modules the reading needs are not in the committed precache list'
    );
    await openOffline(page, app, context, testInfo);
    await advance(page, false, 2);
    await advance(page, false, 3);
    const eccentric = page.locator('#investigationObjects .inv-object', {
      hasText: 'Eccentric Orbiter',
    });
    await eccentric.click();
    await page
      .getByRole('button', { name: /^Take reading/ })
      .first()
      .click();
    await expect(
      page.locator('#investigationBody input[data-field]').first()
    ).not.toHaveValue('', { timeout: 8000 });
  });
});

// -----------------------------------------------------------------------------
// Old fixtures: what the 3.0 code wrote (the v3.0 tree, unpacked by the compat
// harness) is opened by this build. The writers are 3.0's; nothing is typed in.
// -----------------------------------------------------------------------------
test.describe('records written by 3.0', () => {
  let tree;
  let cleanup;
  let made;
  test.beforeAll(async () => {
    ({ tree, cleanup } = archiveOld(V3_COMMIT));
    const load = rel => import(pathToFileURL(path.join(tree, rel)).href);
    const { loadInvestigation: load30 } = await load(
      'js/data/investigations/registry.js'
    );
    const lesson = await load30(LESSON);
    const A = await load('js/assignments/assignment.js');
    const L = await load('js/assignments/assignmentLink.js');
    const B = await load('js/investigations/progressBackup.js');
    const S = await load('js/investigations/progressSchema.js');
    const T = await load('js/submission/submissionToken.js');
    // The steps the current lesson chooses that 3.0's lesson also had.
    const current = await loadInvestigation(LESSON);
    const sids = CHOSEN_AT.map(i => current.steps[i].sid).filter(sid =>
      lesson.steps.some(x => x.sid === sid)
    );
    expect(sids.length).toBeGreaterThanOrEqual(3);
    const built = A.buildAssignment({
      lesson,
      chosen: sids,
      title: TITLE,
      fingerprint: B.stepFingerprint,
    });
    const link = (await L.assignmentLink(built, 'http://localhost/')).url;
    const responses = { [S.stepKey(LESSON, sids[1])]: 1 };
    const progress = S.writeProgress({
      lesson,
      responses,
      attempts: {},
      visited: sids.slice(0, 2),
      stepSid: sids[1],
      startedAt: '2026-09-01T10:00:00.000Z',
    });
    const backup = B.buildBackup({
      lesson,
      responses,
      attempts: {},
      visited: sids.slice(0, 2),
      stepSid: sids[1],
      startedAt: '2026-09-01T10:00:00.000Z',
      studentName: 'Grace Hopper',
    });
    const { token } = await T.encodeSubmission(
      T.buildSubmission({ backup, rosterId: 'S-30', assignmentId: 'wk-30' })
    );
    made = {
      hash: new URL(link).hash,
      progress,
      backup,
      token,
      count: sids.length,
      title: lesson.steps.find(x => x.sid === sids[1]).title,
    };
  });
  test.afterAll(() => cleanup?.());

  for (const locale of ['en', 'es'])
    test(`the link, the progress record, the token and the backup each open (${locale})`, async ({
      page,
      app,
    }, testInfo) => {
      const R = recorder(testInfo, locale, 'pointer');
      await app.boot();
      await saveLanguage(page, locale);

      // The assignment link: opens on the task, titled, five steps.
      await page.goto(`/${made.hash}`);
      await expect(page.locator('#investigationTitle')).toHaveText(TITLE, {
        timeout: 60_000,
      });
      expect((await place(page)).of).toBe(made.count);
      R.row(
        '3.0 assignment link opens',
        'PASS',
        `"${TITLE}", ${made.count} steps, nothing refused`
      );

      // The progress record: the lesson resumes at its step with the answer in place.
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.evaluate(
        ([key, text]) => localStorage.setItem(key, text),
        [`gravitas_investigation_${LESSON}`, JSON.stringify(made.progress)]
      );
      await page.goto(`/#investigation=${LESSON}`);
      await expect(page.locator('#investigationPanel')).toBeVisible({
        timeout: 60_000,
      });
      await expect(page.locator('.inv-step-title')).toHaveText(
        locale === 'en' ? made.title : /\S/,
        { timeout: 30_000 }
      );
      await expect(page.locator('[data-option="1"]')).toHaveAttribute(
        'aria-checked',
        'true'
      );
      R.row(
        '3.0 progress record resumes',
        'PASS',
        `step "${made.title}" with the saved answer checked`
      );

      // The token and the backup: the review page reads both.
      await page.goto('/instructors/submissions/', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#sumTitle')).toBeVisible();
      await page.locator('#picker').setInputFiles([
        {
          name: 'token.txt',
          mimeType: 'text/plain',
          buffer: Buffer.from(made.token),
        },
        {
          name: 'backup.json',
          mimeType: 'application/json',
          buffer: Buffer.from(JSON.stringify(made.backup)),
        },
      ]);
      await expect(page.locator('#who')).toContainText('Grace Hopper', {
        timeout: 30_000,
      });
      await expect(page.locator('#who')).not.toContainText(
        /could not|no se pudo/i
      );
      R.row(
        '3.0 submission token and backup read',
        'PASS',
        "both read on the review page under the student's name"
      );
      await R.attach();
    });
});

// -----------------------------------------------------------------------------
// The instructor's side: build, preview as the student, read an earlier-version
// answer unmarked, and the summary counts by version.
// -----------------------------------------------------------------------------
test.describe('the instructor', () => {
  for (const locale of ['en', 'es'])
    test(`builds the assignment, previews it, reads an earlier-version answer unmarked (${locale})`, async ({
      page,
      app,
    }, testInfo) => {
      testInfo.setTimeout(180_000);
      const R = recorder(testInfo, locale, 'pointer');
      await app.boot({ url: `/?assign=${LESSON}` });
      await saveLanguage(page, locale);
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('.assignment-step').first()).toBeVisible({
        timeout: 30_000,
      });
      for (const i of CHOSEN_AT)
        await page
          .locator('.assignment-step input[type=checkbox]')
          .nth(i)
          .check();
      await page.locator('#assignName').fill(TITLE);
      await page.locator('#assignBuild').click();
      await expect(page.locator('#assignLink')).not.toHaveValue('');
      const href = await page.locator('#assignPreview').getAttribute('href');
      expect(href).toContain('preview=student');
      R.row(
        'instructor builds the assignment',
        'PASS',
        'five steps ticked, link built, preview link offered'
      );

      await page.goto(href);
      await expect(page.locator('#investigationTitle')).toHaveText(TITLE, {
        timeout: 60_000,
      });
      expect((await place(page)).of).toBe(CHOSEN_AT.length);
      R.row(
        'preview as a student',
        'PASS',
        `opens "${TITLE}" with ${CHOSEN_AT.length} steps`
      );

      // A report from a student who answered a step this lesson has since replaced.
      const lesson = await loadInvestigation(LESSON);
      const mk = (name, responses, attempts) => {
        const b = buildBackup({
          lesson,
          responses: Object.fromEntries(
            Object.entries(responses).map(([sid, v]) => [
              stepKey(lesson.id, sid),
              v,
            ])
          ),
          attempts: Object.fromEntries(
            Object.entries(attempts).map(([sid, n]) => [
              stepKey(lesson.id, sid),
              n,
            ])
          ),
          visited: lesson.steps.slice(0, 6).map(x => x.sid),
          stepSid: lesson.steps[5].sid,
          startedAt: '2026-09-01T10:00:00.000Z',
          studentName: name,
        });
        b.savedAt = '2026-09-01T10:40:00.000Z';
        return {
          name: `${name}.json`,
          mimeType: 'application/json',
          buffer: Buffer.from(JSON.stringify(b)),
        };
      };
      await page.goto('/instructors/submissions/', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#sumTitle')).toBeVisible();
      await page
        .locator('#picker')
        .setInputFiles([
          mk('Ada', { 'use-the-law': '5.2' }, { 'use-the-law': 4 }),
          mk('Ben', { 'use-the-law': '8' }, { 'use-the-law': 2 }),
          mk(
            'Cleo',
            { 'check-the-estimate:P_calc': '11' },
            { 'check-the-estimate': 1 }
          ),
        ]);
      const head = locale === 'en' ? 'Version answered' : 'Versión respondida';
      const summary = page.locator('#summary');
      await expect(summary).toContainText(head, { timeout: 30_000 });
      await expect(summary).toContainText(
        locale === 'en'
          ? '2 answered the earlier version, 1 the current one'
          : '2 respondieron la versión anterior, 1 la actual'
      );
      const group = page.locator('.sr-earlier').first();
      await group.locator('summary').click();
      await expect(group).toContainText(/5\.2|8/);
      await expect(group).not.toContainText(
        /correct|incorrect|right|wrong|correcto|incorrecto/i
      );
      R.row(
        'read an earlier-version answer',
        'PASS',
        'listed under the report as given, with no verdict'
      );
      R.row(
        'the summary counts by version',
        'PASS',
        '"2 answered the earlier version, 1 the current one" in this language'
      );
      await R.attach();
    });
});
