// =============================================================================
// Task walks of the seven page families, by keyboard
// -----------------------------------------------------------------------------
// The surface ledger closes a page row only on a walk of the page's own task
// (docs/surface-ledger.md), and e2e/homeLibraryWalk.spec.js does that for Home
// and the Library. The specs beside this one hold each feature (course,
// teaching, studio, composer, observatory, lab3d, missionLab, the reference
// pages); none walks a task from the first Tab to where it lands at the phone's
// width and in both languages. This one does, for the seven families, with the
// keyboard alone (Tab to the control, Enter, PageDown where a task asks the
// reader to scroll), at 1366 by 800 and 375 by 812, in English and in Spanish:
//
//   courses        a student opens a course from the Courses page and
//                  continues; a student goes to the first unit
//   teaching       an instructor finds a teaching page, opens it and reaches
//                  its hand-out; an instructor uses the first built-in course
//                  as is
//   authoring      the checks line on each of the three builders (the scenario
//                  studio, the investigation composer, the course-package
//                  builder) takes the reader to the checks
//   observatory    Open, then the panel index, to the fit summary
//   labs           Play in the 3-D lab; Compute in the mission lab
//   reference      the find tasks of the validation and glossary pages: an
//                  area, the limits, the control that reruns every check, one
//                  glossary entry, the retired words
//   sequence view  a sequence from the Library's start view to its first step;
//                  a course from the same view
//
// A walk counts the Tab presses from where focus starts, and the count is
// recorded as an annotation of the test; the only limit is a bound on the
// search for the control, so a walk fails when the control cannot be reached or
// the task does not land, not when the control is far. Where the page's
// first screen is what a row claims (title, progress, Continue and the first
// unit of a course), the positions are recorded beside the Tab presses and are
// not asserted here: whether they hold is the ledger row's to decide from the
// measurement, not this walk's. Internal inspection by emulation: not a study,
// a person, a real phone or a screen reader.
// =============================================================================

import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const LIBRARY = JSON.parse(readFileSync('library/library.json', 'utf8'));
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800 },
  { id: '375x812', width: 375, height: 812 },
];
const LOCALES = ['en', 'es'];
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];
/** The most Tab presses a walk looks through for one control. */
const BOUND = 250;
/** The most PageDown presses a find task makes. */
const PAGE_DOWNS = 12;

/**
 * Press Tab until the focused element matches `selector`.
 *
 * @param {import('@playwright/test').Page} page - The page
 * @param {string} selector - What the control to reach matches
 * @returns {Promise<number>} The Tab presses it took
 */
async function tabTo(page, selector) {
  for (let n = 1; n <= BOUND; n++) {
    await page.keyboard.press('Tab');
    if (
      await page.evaluate(
        sel => document.activeElement?.matches(sel) ?? false,
        selector
      )
    )
      return n;
  }
  throw new Error(`Tab did not reach ${selector} in ${BOUND} presses`);
}

/** Record one stage of the walk on the test (Tab presses, or what was seen). */
const note = (stage, value, type = 'tabs') =>
  test.info().annotations.push({ type, description: `${stage}: ${value}` });

/** Keep the language, and the first-visit introductions out of the way. */
async function keepLocale(page, locale, extra = {}) {
  await page.addInitScript(
    ([l, more]) => {
      try {
        localStorage.setItem('gravitas_locale', l);
        localStorage.setItem('gravitas_welcome_seen_v1', '1');
        localStorage.setItem('gravitas_orientation_seen_v1', '1');
        for (const [k, v] of Object.entries(more)) localStorage.setItem(k, v);
      } catch {
        /* the walk reads what it can */
      }
    },
    [locale, extra]
  );
}

/** The page is in the language the walk asked for. */
const inLocale = (page, locale) =>
  expect(page.locator('html')).toHaveAttribute('lang', locale);

async function openDoc(page, url, locale, extra) {
  await keepLocale(page, locale, extra);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1:visible').first()).toBeVisible({
    timeout: 30_000,
  });
  await inLocale(page, locale);
}

async function openReady(page, url, locale, extra) {
  await keepLocale(page, locale, extra);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 60_000,
  });
  await inLocale(page, locale);
}

/**
 * Whether each named element is wholly inside the first screen, as a note.
 *
 * @param {import('@playwright/test').Page} page - The page, at its top
 * @param {Array<[string, string]>} named - [name, selector] pairs
 * @param {string} [label] - What the note is called
 * @returns {Promise<void>}
 */
async function noteFirstScreen(page, named, label = 'first screen') {
  const found = await page.evaluate(entries => {
    window.scrollTo(0, 0);
    const vh = window.innerHeight;
    return entries.map(([name, selector]) => {
      const el = [...document.querySelectorAll(selector)].find(
        e => e.getClientRects().length > 0
      );
      if (!el) return `${name} absent`;
      const r = el.getBoundingClientRect();
      const inside = r.top >= 0 && r.bottom <= vh;
      return `${name} ${inside ? 'in' : 'below'} (${Math.round(r.top)} to ${Math.round(r.bottom)} px)`;
    });
  }, named);
  note(label, found.join('; '), 'first-screen');
}

/**
 * Whether an element is wholly inside the window, to the whole CSS pixel: a
 * page that scrolls a heading to a fraction of a pixel above the top has not
 * hidden any of it, and layout puts such fractions in the positions.
 */
const wholly = (page, selector) =>
  page.evaluate(sel => {
    const el = [...document.querySelectorAll(sel)].find(
      e => e.getClientRects().length > 0
    );
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return Math.round(r.top) >= 0 && Math.round(r.bottom) <= window.innerHeight;
  }, selector);

/** Wait until the page has stopped scrolling (a link may scroll smoothly). */
const settled = page =>
  page.evaluate(
    () =>
      new Promise(resolve => {
        let last = -1;
        let still = 0;
        const tick = () => {
          const y = window.scrollY;
          still = y === last ? still + 1 : 0;
          last = y;
          if (still >= 5) resolve();
          else window.requestAnimationFrame(tick);
        };
        tick();
      })
  );

/** Where an element is, for a failure message. */
const whereIs = (page, selector) =>
  page.evaluate(sel => {
    const el = [...document.querySelectorAll(sel)].find(
      e => e.getClientRects().length > 0
    );
    if (!el) return 'not drawn';
    const r = el.getBoundingClientRect();
    return `${r.top.toFixed(1)} to ${r.bottom.toFixed(1)} px of ${window.innerHeight}, scrolled ${Math.round(window.scrollY)} of ${Math.round(document.documentElement.scrollHeight - window.innerHeight)}`;
  }, selector);

/**
 * A find task by keyboard alone. If the target is a control, Tab to it. If it
 * is a passage, Tab to the contents link that lands nearest before it (opening
 * a closed disclosure that holds the link when its summary is reached), press
 * Enter, and PageDown until the passage is wholly in view. The route is the
 * one the page offers; nothing but key presses moves the page.
 *
 * @param {import('@playwright/test').Page} page - The page, at its top
 * @param {string} target - The element that must end up wholly in view
 * @returns {Promise<{tabs: number, enters: number, pageDowns: number}>} Presses
 */
async function findByKeyboard(page, target) {
  const plan = await page.evaluate(sel => {
    const el = [...document.querySelectorAll(sel)].find(
      e => e.getClientRects().length > 0
    );
    if (!el) return { error: `${sel} is not on the page` };
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (el.matches('a[href], button, input, select, textarea, summary'))
      return { control: true };
    let best = null;
    for (const a of document.querySelectorAll('a[href^="#"]')) {
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const at = id ? document.getElementById(id) : null;
      if (!at || at.getClientRects().length === 0) continue;
      const y = at.getBoundingClientRect().top + window.scrollY;
      if (!(y <= top + 1 && y > vh * 0.5)) continue;
      const closed = Boolean(a.closest('details:not([open])'));
      if (
        !best ||
        y > best.y + 1 ||
        (Math.abs(y - best.y) <= 1 && best.closed && !closed)
      )
        best = { y, href: a.getAttribute('href'), closed };
    }
    return best ?? { error: `no link of the page lands before ${sel}` };
  }, target);
  if (plan.error) throw new Error(plan.error);
  const counted = { tabs: 0, enters: 0, pageDowns: 0 };
  const reached = plan.control
    ? sel => document.activeElement?.matches(sel) ?? false
    : href => document.activeElement?.getAttribute('href') === href;
  const goal = plan.control ? target : plan.href;
  for (let n = 1; n <= BOUND; n++) {
    await page.keyboard.press('Tab');
    counted.tabs = n;
    if (await page.evaluate(reached, goal)) {
      if (plan.control) return counted;
      await page.keyboard.press('Enter');
      counted.enters += 1;
      break;
    }
    // A closed disclosure that holds the link: its summary opens with Enter.
    const opens = await page.evaluate(
      href =>
        document.activeElement?.tagName === 'SUMMARY' &&
        Boolean(
          document.activeElement.parentElement?.matches(
            'details:not([open])'
          ) &&
          document.activeElement.parentElement.querySelector(
            `a[href="${href}"]`
          )
        ),
      plan.href
    );
    if (opens) {
      await page.keyboard.press('Enter');
      counted.enters += 1;
    }
  }
  if (!counted.enters)
    throw new Error(`Tab did not reach the link to ${target} in ${BOUND}`);
  for (let n = 0; n <= PAGE_DOWNS; n++) {
    await settled(page);
    if (await wholly(page, target)) return { ...counted, pageDowns: n };
    await page.keyboard.press('PageDown');
  }
  throw new Error(
    `${target} was not wholly in view after the walk (${await whereIs(page, target)})`
  );
}

/** A course as the student's progress leaves it: every step of the lesson seen. */
function finished(lessonId) {
  const entry = LIBRARY.entries.find(e => e.id === `investigation:${lessonId}`);
  const visited = Array.from({ length: entry.steps + 2 }, (_, i) => `s${i}`);
  return {
    [`gravitas_investigation_${lessonId}`]: JSON.stringify({
      schema: 2,
      visited,
      startedAt: null,
    }),
  };
}

for (const vp of VIEWPORTS) {
  for (const locale of LOCALES) {
    const where = `at ${vp.id} in ${locale}`;

    // ---- courses ------------------------------------------------------------
    test.describe(`courses by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('a student opens the example course and continues', async ({
        page,
        context,
      }) => {
        await openDoc(page, '/course/', locale, finished('keplers-laws'));
        note(
          'to the example course',
          await tabTo(page, 'a[href="?course=intro-astronomy"]')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/course\/\?course=intro-astronomy/);
        await expect(page.locator('#ch-course')).toBeVisible();
        await expect(page.locator('#ch-continue')).toBeVisible();
        await noteFirstScreen(page, [
          ['title', '#ch-title'],
          ['progress', '#ch-progress'],
          ['Continue', '#ch-continue'],
          ['first unit', '.ch-units a'],
        ]);
        await page.evaluate(() => {
          window.scrollTo(0, 0);
          document.activeElement?.blur?.();
        });
        // Continue opens the next lesson in a tab of its own, the lesson after
        // the one the seeded progress says is finished.
        await expect(page.locator('#ch-continue')).toHaveAttribute(
          'href',
          /investigation=retrograde-motion/
        );
        note('to Continue', await tabTo(page, '#ch-continue'));
        const opened = context.waitForEvent('page');
        await page.keyboard.press('Enter');
        const lesson = await opened;
        await lesson.waitForURL(/investigation=retrograde-motion/);
        await expect(lesson.locator('#investigationPanel')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('the first screen of each of the six built-in courses, recorded', async ({
        page,
      }) => {
        const courses = LIBRARY.entries.filter(e => e.format === 'course');
        expect(courses).toHaveLength(6);
        await keepLocale(page, locale);
        for (const course of courses) {
          const id = course.id.split(':')[1];
          await page.goto(`/course/?course=${id}`, {
            waitUntil: 'domcontentloaded',
          });
          await expect(page.locator('#ch-course')).toBeVisible();
          await expect(page.locator('#ch-continue')).toBeVisible();
          await noteFirstScreen(
            page,
            [
              ['title', '#ch-title'],
              ['progress', '#ch-progress'],
              ['Continue', '#ch-continue'],
              ['first unit', '.ch-units a'],
            ],
            id
          );
        }
      });

      test('a student goes to the first unit of the course', async ({
        page,
      }) => {
        await openDoc(
          page,
          '/course/?course=intro-astronomy',
          locale,
          finished('keplers-laws')
        );
        await expect(page.locator('#ch-course')).toBeVisible();
        note('to the first unit', await tabTo(page, 'nav.ch-units a'));
        await page.keyboard.press('Enter');
        // The link scrolls to the unit and leaves the address as it was.
        await expect.poll(() => wholly(page, '#ch-unit-0')).toBe(true);
      });
    });

    // ---- teaching -----------------------------------------------------------
    test.describe(`teaching by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('an instructor finds a teaching page, opens it and reaches its hand-out', async ({
        page,
      }) => {
        await openDoc(page, '/teaching/find/', locale);
        note(
          'to the first found investigation',
          await tabTo(page, '#adTable tbody a[href]')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/teaching\/investigation\/[a-z0-9-]+\/$/);
        await expect(page.locator('h1:visible')).toHaveCount(1);
        await inLocale(page, locale);
        const handOut = 'main a.is-primary[href^="/?assign="]';
        note('to the hand-out (make an activity)', await tabTo(page, handOut));
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/\?assign=/);
        await expect(page.locator('#assignmentBuilder')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('an instructor uses the first built-in course as is', async ({
        page,
      }) => {
        await openDoc(page, '/teaching/', locale);
        note(
          'to the first course',
          await tabTo(page, '#teachMinimal a.is-primary')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/studio\/course\/\?use=intro-astronomy/);
        await expect(page.locator('h1:visible').first()).toBeVisible();
      });
    });

    // ---- authoring ----------------------------------------------------------
    test.describe(`the authoring checks line by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      for (const b of [
        { name: 'the scenario studio', url: '/studio/', prefix: 'st' },
        {
          name: 'the investigation composer',
          url: '/studio/lesson/',
          prefix: 'cp',
        },
        {
          name: 'the course-package builder',
          url: '/studio/course/',
          prefix: 'cb',
        },
      ]) {
        test(`on ${b.name} the checks line takes the reader to the checks`, async ({
          page,
        }) => {
          // Every state the line takes, with the summary it copied, from the
          // first paint: the line may not say pass or fail while the page says
          // it is still checking.
          await page.addInitScript(prefix => {
            window.__checksLineSeen = [];
            const watch = () => {
              const el = document.querySelector(
                `[data-checks-line="${prefix}"]`
              );
              if (!el) return window.requestAnimationFrame(watch);
              const record = () =>
                window.__checksLineSeen.push([
                  el.dataset.state,
                  document
                    .getElementById(`${prefix}-checks-summary`)
                    .textContent.trim(),
                ]);
              record();
              new window.MutationObserver(record).observe(el, {
                attributes: true,
                childList: true,
                subtree: true,
                characterData: true,
              });
            };
            watch();
          }, b.prefix);
          await openDoc(page, b.url, locale);
          const line = page.locator(`[data-checks-line="${b.prefix}"]`);
          await expect(line).toBeVisible();
          // The line copies the page's own summary, which first says it is
          // checking: record that, then wait for the checks to finish.
          const first = `${await line.getAttribute('data-state')}, "${(await line.innerText()).trim()}"`;
          const summary = page.locator(`#${b.prefix}-checks-summary`);
          await expect(summary).not.toHaveText(/^(Checking|Comprobando)/);
          await expect(summary).not.toHaveText('');
          await expect(line).not.toHaveAttribute('data-state', 'pending');
          const seen = await page.evaluate(() => window.__checksLineSeen);
          for (const [state, text] of seen) {
            if (/^(Checking|Comprobando)/.test(text) || text === '')
              expect(
                state,
                `the line said ${state} while the summary read "${text}"`
              ).toBe('pending');
          }
          expect(['pass', 'fail']).toContain(
            await line.getAttribute('data-state')
          );
          note('the line on first sight', first, 'checks');
          note(
            'the states the line took',
            [...new Set(seen.map(([state]) => state))].join(', '),
            'checks'
          );
          note(
            'the line once the checks are done',
            `${await line.getAttribute('data-state')}, "${(await line.innerText()).trim()}"`,
            'checks'
          );
          note(
            'to the checks line',
            await tabTo(page, `[data-checks-line="${b.prefix}"] a`)
          );
          await page.keyboard.press('Enter');
          await expect(page).toHaveURL(new RegExp(`#${b.prefix}-checks-h$`));
          await settled(page);
          expect(await wholly(page, `#${b.prefix}-checks-h`)).toBe(true);
        });
      }
    });

    // ---- authoring: the rest of the family ----------------------------------
    test.describe(`the other authoring pages by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('the figure builder: Tab reaches the play controls choice and Space changes the figure it describes', async ({
        page,
      }) => {
        await openDoc(page, '/figure/', locale);
        await expect(page.locator('#fbMarkup')).not.toHaveValue('', {
          timeout: 30_000,
        });
        const before = await page.locator('#fbMarkup').inputValue();
        note('to the play controls choice', await tabTo(page, '#fbControls'));
        await expect(page.locator('#fbControls')).toBeChecked();
        await page.keyboard.press('Space');
        await expect(page.locator('#fbControls')).not.toBeChecked();
        await expect(page.locator('#fbMarkup')).not.toHaveValue(before);
        expect(await page.locator('#fbMarkup').inputValue()).toContain(
          'controls=none'
        );
      });

      test('the packs page: Tab reaches the link box and Open and check it, and Enter says what the link was', async ({
        page,
      }) => {
        await openDoc(page, '/studio/course/packs/', locale);
        await expect(page.locator('body')).toHaveAttribute(
          'data-ready',
          'true',
          { timeout: 30_000 }
        );
        note('to the link box', await tabTo(page, '#pkLink'));
        await page.keyboard.type('#i1rAAAA');
        note(
          'from the link box to Open and check it',
          await tabTo(page, '#pkMake')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#pkStatus')).not.toBeEmpty({
          timeout: 30_000,
        });
        await expect(page.locator('#pkMade')).toBeHidden();
      });

      test('the author preview: Tab reaches the step box, a number and Next move the lesson', async ({
        page,
      }) => {
        await keepLocale(page, locale);
        await page.goto('/?author=tides&step=3', {
          waitUntil: 'domcontentloaded',
        });
        const step = page.locator('#investigationAuthorStep');
        await expect(step).toHaveValue('3', { timeout: 60_000 });
        await expect(page.locator('#investigationAuthorBar')).toBeVisible();
        await page.waitForFunction(
          () => window.splashScreenEnded === true,
          null,
          {
            timeout: 60_000,
          }
        );
        // Whether the step box can be seen before anything is pressed: the
        // element at its centre is the box itself. Recorded, not asserted (the
        // bar can be squeezed to its top padding in a short window).
        note(
          'the step box seen before any key',
          String(
            await page.evaluate(() => {
              const box = document.getElementById('investigationAuthorStep');
              const r = box.getBoundingClientRect();
              return (
                document.elementFromPoint(
                  r.left + r.width / 2,
                  r.top + r.height / 2
                ) === box
              );
            })
          ),
          'first-screen'
        );
        note('to the step box', await tabTo(page, '#investigationAuthorStep'));
        await page.keyboard.press('Control+A');
        await page.keyboard.type('5');
        await page.keyboard.press('Enter');
        await expect(step).toHaveValue('5');
        const facts = await page
          .locator('#investigationAuthorDiag')
          .innerText();
        note(
          'from the step box to Next',
          await tabTo(page, '#investigationAuthorNext')
        );
        await page.keyboard.press('Enter');
        await expect(step).toHaveValue('6');
        expect(
          await page.locator('#investigationAuthorDiag').innerText()
        ).not.toBe(facts);
        const cell = await page.evaluate(() => {
          const r = document
            .getElementById('investigationAuthorBar')
            .getBoundingClientRect();
          return `${Math.round(r.top)} to ${Math.round(r.bottom)} px of ${window.innerHeight}`;
        });
        note('the bar in the window', cell, 'first-screen');
      });

      for (const b of [
        {
          name: 'the scenario studio',
          url: '/studio/',
          prefix: 'st',
          start: async page => {
            await page.locator('#st-from').selectOption('star-cluster');
            await page.locator('#st-from-go').click();
            await page.locator('#st-seed').fill('5');
            await page.keyboard.press('Tab');
          },
          theirs: d => ({ ...d, seed: 6 }),
        },
        {
          name: 'the investigation composer',
          url: '/studio/lesson/',
          prefix: 'cp',
          start: async page => {
            await page.locator('#cp-seed').fill('7');
            await page.keyboard.press('Tab');
          },
          theirs: d => ({ ...d, seed: 8 }),
        },
        {
          name: 'the course-package builder',
          url: '/studio/course/',
          prefix: 'cb',
          start: async page => {
            await page.locator('#cb-version').fill('1.0.1');
            await page.keyboard.press('Tab');
          },
          theirs: d => ({ ...d, version: '1.0.2' }),
        },
      ]) {
        const raw = page =>
          page
            .locator('#st-raw-text')
            .inputValue()
            .then(text => JSON.parse(text));
        const offer = async page => {
          const mine = await raw(page);
          await page.locator(`#${b.prefix}-file`).setInputFiles({
            name: 'theirs.json',
            mimeType: 'application/json',
            buffer: Buffer.from(JSON.stringify(b.theirs(mine), null, 2)),
          });
          return mine;
        };

        test(`on ${b.name} a saved draft opens from ?open=, and a name it does not have opens the last one`, async ({
          page,
        }) => {
          // A phone reads a draft and does not edit one: make the draft in a
          // window wide enough to edit in, then open it at the walk's width.
          await page.setViewportSize({ width: 1366, height: 800 });
          await openDoc(page, b.url, locale);
          await expect(page.locator('body')).toHaveAttribute(
            'data-ready',
            'true',
            { timeout: 30_000 }
          );
          await b.start(page);
          const mine = await raw(page);
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.goto(`${b.url}?open=${encodeURIComponent(mine.id)}`, {
            waitUntil: 'domcontentloaded',
          });
          await expect(page.locator('body')).toHaveAttribute(
            'data-ready',
            'true',
            { timeout: 30_000 }
          );
          expect((await raw(page)).id).toBe(mine.id);
          await page.goto(`${b.url}?open=no-such-draft`, {
            waitUntil: 'domcontentloaded',
          });
          await expect(page.locator('body')).toHaveAttribute(
            'data-ready',
            'true',
            { timeout: 30_000 }
          );
          expect((await raw(page)).id).toBe(mine.id);
        });

        // A phone is read-only: no file is offered, so no conflict can arise.
        if (vp.width >= 768)
          test(`on ${b.name} the conflict dialog opens on Cancel, keeps focus in it, closes on Escape and keeps both on Enter`, async ({
            page,
          }) => {
            await openDoc(page, b.url, locale);
            await expect(page.locator('body')).toHaveAttribute(
              'data-ready',
              'true',
              { timeout: 30_000 }
            );
            await b.start(page);
            const mine = await offer(page);
            const dialog = page.locator(`#${b.prefix}-conflict`);
            await expect(dialog).toBeVisible();
            // The choice that loses nothing is the one a stray Enter makes.
            await expect(
              page.locator(`#${b.prefix}-conflict-cancel`)
            ).toBeFocused();
            // The dialog, open, has no violation axe can find.
            const scan = await new AxeBuilder({ page })
              .withTags(AXE_TAGS)
              .analyze();
            expect(scan.violations.map(v => `${v.id}: ${v.help}`)).toEqual([]);
            // Tab goes through the three choices and on, and never to a control
            // of the page behind the dialog.
            const behind = () =>
              page.evaluate(() => {
                const el = document.activeElement;
                return Boolean(
                  el && el !== document.body && !el.closest('dialog')
                );
              });
            for (let n = 0; n < 5; n++) {
              await page.keyboard.press('Tab');
              expect(await behind()).toBe(false);
            }
            await page.keyboard.press('Escape');
            await expect(dialog).toBeHidden();
            expect(await raw(page)).toEqual(mine);
            // Again, and Shift+Tab from Cancel to Keep both, then Enter.
            await offer(page);
            await expect(dialog).toBeVisible();
            await expect(
              page.locator(`#${b.prefix}-conflict-cancel`)
            ).toBeFocused();
            await page.keyboard.press('Shift+Tab');
            await expect(
              page.locator(`#${b.prefix}-conflict-both`)
            ).toBeFocused();
            await page.keyboard.press('Enter');
            await expect(dialog).toBeHidden();
            expect((await raw(page)).id).toBe(`${mine.id}-2`);
          });
      }
    });

    // ---- authoring: 200 percent zoom and text spacing -----------------------
    // 200 percent zoom of a 1366 by 800 window is a window of 683 by 400 CSS
    // pixels. Text spacing is the four properties of WCAG 1.4.12 set at once.
    for (const cond of [
      {
        id: '200 percent zoom of 1366 by 800 (683 by 400)',
        width: 683,
        height: 400,
        spacing: false,
      },
      {
        id: 'text spacing at 1366 by 800',
        width: 1366,
        height: 800,
        spacing: true,
      },
      {
        id: 'text spacing at 375 by 812',
        width: 375,
        height: 812,
        spacing: true,
      },
    ]) {
      // The zoom window is not one of the two widths: run it once per language.
      if (!cond.spacing && vp.id !== '1366x800') continue;
      if (cond.spacing && cond.width !== vp.width) continue;
      test.describe(`the authoring checks line at ${cond.id} in ${locale}`, () => {
        test.use({ viewport: { width: cond.width, height: cond.height } });

        for (const b of [
          { name: 'the scenario studio', url: '/studio/', prefix: 'st' },
          {
            name: 'the investigation composer',
            url: '/studio/lesson/',
            prefix: 'cp',
          },
          {
            name: 'the course-package builder',
            url: '/studio/course/',
            prefix: 'cb',
          },
        ]) {
          test(`on ${b.name} the line is read in full and takes the reader to the checks`, async ({
            page,
          }) => {
            await openDoc(page, b.url, locale);
            if (cond.spacing)
              await page.addStyleTag({
                content:
                  '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-block-end: 2em !important; }',
              });
            const line = page.locator(`[data-checks-line="${b.prefix}"]`);
            const summary = page.locator(`#${b.prefix}-checks-summary`);
            await expect(summary).not.toHaveText(/^(Checking|Comprobando)/);
            await expect(summary).not.toHaveText('');
            await expect(line).not.toHaveAttribute('data-state', 'pending');
            const fit = await page.evaluate(prefix => {
              const el = document.querySelector(
                `[data-checks-line="${prefix}"]`
              );
              const root = document.documentElement;
              return {
                sideways: root.scrollWidth > root.clientWidth + 1,
                clipped: el.scrollWidth > el.clientWidth + 1,
                height: Math.round(el.getBoundingClientRect().height),
              };
            }, b.prefix);
            expect(fit.sideways, 'the page scrolls sideways').toBe(false);
            expect(fit.clipped, 'the line is clipped').toBe(false);
            note('the line', `${fit.height} px high`, 'checks');
            note(
              'to the checks line',
              await tabTo(page, `[data-checks-line="${b.prefix}"] a`)
            );
            // Focus brings the link into the window; nothing sits over it.
            expect(
              await wholly(page, `[data-checks-line="${b.prefix}"] a`)
            ).toBe(true);
            await page.keyboard.press('Enter');
            await expect(page).toHaveURL(new RegExp(`#${b.prefix}-checks-h$`));
            await settled(page);
            expect(await wholly(page, `#${b.prefix}-checks-h`)).toBe(true);
          });
        }
      });
    }

    // ---- the Observatory ----------------------------------------------------
    test.describe(`the Observatory by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      /** Open the first observation the page offers, by keyboard. */
      async function openObservation(page) {
        await openReady(page, '/observatory/', locale);
        await expect(page.locator('#obsFixture')).toHaveValue(
          'tess-light-curve'
        );
        note('to Open', await tabTo(page, '#obsOpen'));
        await page.keyboard.press('Enter');
        await expect(page.locator('#obsWork')).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('#obsTable tbody tr').first()).toBeVisible();
      }

      test('Open, then the panel index, to the fit summary', async ({
        page,
      }) => {
        await openObservation(page);
        await expect(page.locator('#obsIndex .ow-ix-item')).toHaveCount(17);
        note(
          'from Open to the fit summary in the panel index',
          await tabTo(page, '#obsIndex a[href="#obsFitSum"]')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#obsFitSum')).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(page.locator('#obsFitPanel')).toHaveAttribute('open', '');
      });

      test('Open, then Tab alone, to the fit summary', async ({ page }) => {
        await openObservation(page);
        note(
          'from Open to the fit summary without the index',
          await tabTo(page, '#obsFitSum')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#obsFitPanel')).toHaveAttribute('open', '');
      });
    });

    // ---- the labs -----------------------------------------------------------
    test.describe(`the labs by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('Play in the 3-D lab starts and stops the system', async ({
        page,
      }) => {
        await openReady(page, '/3d/', locale);
        note('to Play', await tabTo(page, '#l3-play'));
        // The lab plays on opening: the first press stops it, the second plays.
        const playing = () => page.evaluate(() => window.gravitasLab3d.playing);
        const tau = () => page.evaluate(() => window.gravitasLab3d.tau);
        expect(await playing()).toBe(true);
        await page.keyboard.press('Enter');
        await expect.poll(playing).toBe(false);
        const held = await tau();
        await page.keyboard.press('Enter');
        await expect.poll(playing).toBe(true);
        await expect.poll(tau, { timeout: 15_000 }).toBeGreaterThan(held);
      });

      test('Compute in the mission lab computes the mission again', async ({
        page,
      }) => {
        await openReady(page, '/mission/lab/', locale);
        await expect(page.locator('#ml-status')).toHaveText(/^(Done|Hecho)/);
        await page.evaluate(() => {
          window.__statusSeen = [];
          new window.MutationObserver(() =>
            window.__statusSeen.push(
              document.querySelector('#ml-status').textContent
            )
          ).observe(document.querySelector('#ml-status'), {
            childList: true,
            characterData: true,
            subtree: true,
          });
        });
        note('to Compute', await tabTo(page, '#ml-go'));
        await page.keyboard.press('Enter');
        await expect
          .poll(() => page.evaluate(() => window.__statusSeen.length))
          .toBeGreaterThanOrEqual(2);
        await expect(page.locator('#ml-status')).toHaveText(/^(Done|Hecho)/, {
          timeout: 60_000,
        });
        const seen = await page.evaluate(() => window.__statusSeen);
        expect(seen.at(-1)).toMatch(/^(Done|Hecho)/);
        expect(seen.some(s => !/^(Done|Hecho)/.test(s))).toBe(true);
        await expect(page.locator('#ml-results tr').first()).toBeVisible();
      });
    });

    // ---- the reference pages ------------------------------------------------
    test.describe(`the reference pages by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      const FINDS = [
        {
          name: 'the validation page: find the area Eccentric Kepler orbit',
          page: '/validation/',
          target: '#g-eccentric-kepler-orbit h3',
        },
        {
          name: 'the validation page: find what it does not establish',
          page: '/validation/',
          target: '#limits',
        },
        {
          name: 'the validation page: reach the control that reruns the checks',
          page: '/validation/',
          target: '#valRunBtn',
        },
        {
          name: 'the glossary: find the entry Roche limit',
          page: '/glossary/',
          target: '#t-roche-limit dt',
        },
        {
          name: 'the glossary: find the words no longer used',
          page: '/glossary/',
          target: '#retired-h',
        },
      ];
      for (const f of FINDS) {
        test(f.name, async ({ page }) => {
          await openDoc(page, f.page, locale);
          const counted = await findByKeyboard(page, f.target);
          note('to the target', JSON.stringify(counted), 'find');
          note(
            'Tab presses and other key presses',
            counted.tabs + counted.enters + counted.pageDowns,
            'keys'
          );
          expect(await wholly(page, f.target)).toBe(true);
        });
      }
    });

    // ---- the sequence view --------------------------------------------------
    test.describe(`the sequence view by keyboard ${where}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('a sequence opens from the start view, and its first step opens', async ({
        page,
      }) => {
        await openReady(page, '/library/', locale);
        note(
          'to the first sequence',
          await tabTo(page, '#libStart a[href^="?sequence=the-sky"]')
        );
        await page.keyboard.press('Enter');
        await expect(page).toHaveURL(/\?sequence=the-sky/);
        // The view goes on to the sequence the path leads to: the first group is this one.
        const steps = page
          .locator('#libResults .lib-group')
          .first()
          .locator('ol > li');
        await expect(steps.first()).toBeVisible();
        const sequence = LIBRARY.sequences.find(s => s.id === 'the-sky');
        await expect(steps).toHaveCount(sequence.entries.length);
        await expect(steps.first()).toHaveAttribute(
          'data-entry',
          sequence.entries[0]
        );
        note(
          'to the first step',
          await tabTo(page, '#libResults .lib-group ol > li a.lib-link')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(u => !u.pathname.startsWith('/library'));
        await expect(page.locator('#investigationPanel')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('a course opens from the start view', async ({ page }) => {
        await openReady(page, '/library/', locale);
        note(
          'to the example course',
          await tabTo(
            page,
            '#libStart a[href="/course/?course=intro-astronomy"]'
          )
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/course\/\?course=intro-astronomy/);
        await expect(page.locator('#ch-course')).toBeVisible();
      });
    });
  }
}
