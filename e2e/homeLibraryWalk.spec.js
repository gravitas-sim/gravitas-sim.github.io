// =============================================================================
// Task walks of Home and the Library, by keyboard
// -----------------------------------------------------------------------------
// The surface ledger closes a Home or Library row only on a walk of the page's
// own tasks (docs/surface-ledger.md). The specs beside this one hold each
// feature (firstWeek, library, onboarding, collections); none walks a task from
// the first Tab to where it lands at the phone's width and in both languages.
// This one does, with the keyboard alone (Tab to the control, Enter), at 1366 by
// 800 and 375 by 812, in English and in Spanish:
//
//   Home      a first-time student skips the introduction and starts Kepler's
//             Laws; a returning student continues where they left off; a
//             student in a class opens the first item of the first week; an
//             instructor opens the course Home offers.
//   Library   the start card; a search to a result; browse to a row; a topic to
//             one of its sections; an item to its Open link.
//
// A walk counts the Tab presses from where focus starts, and the count is
// recorded as an annotation of the test; the only limit is a bound on the
// search for the control, so a walk fails when the control cannot be reached,
// not when it is far. Internal inspection by emulation: not a study, a person,
// a real phone or a screen reader.
// =============================================================================

import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures.js';

const LIBRARY = JSON.parse(readFileSync('library/library.json', 'utf8'));
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800 },
  { id: '375x812', width: 375, height: 812 },
];
const LOCALES = ['en', 'es'];
/** The most Tab presses a walk looks through for one control. */
const BOUND = 120;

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

/** Record the Tab presses of one stage on the test. */
const note = (stage, tabs) =>
  test
    .info()
    .annotations.push({ type: 'tabs', description: `${stage}: ${tabs}` });

async function keepLocale(page, locale, extra = {}) {
  await page.addInitScript(
    ([l, more]) => {
      try {
        localStorage.setItem('gravitas_locale', l);
        for (const [k, v] of Object.entries(more)) localStorage.setItem(k, v);
      } catch {
        /* the walk reads what it can */
      }
    },
    [locale, extra]
  );
}

async function openHome(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#welcomeScreen')).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('#welcomeSections')).toBeAttached();
}

async function openLibrary(page, query = '') {
  await page.goto(`/library/${query}`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
}

/** A first-week record as the course home leaves one, from Library entries. */
function weekOf(ids) {
  return {
    v: 1,
    id: 'week-one',
    t: { en: 'Week one', es: 'Semana uno' },
    items: ids.map(id => {
      const e = LIBRARY.entries.find(x => x.id === id);
      const lesson = e.format === 'lesson' ? id.split(':')[1] : null;
      return {
        t: e.title,
        h: e.route,
        ...(lesson ? { l: lesson, n: e.steps } : {}),
      };
    }),
  };
}

for (const vp of VIEWPORTS) {
  for (const locale of LOCALES) {
    test.describe(`Home by keyboard at ${vp.id} in ${locale}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('a first-time student skips the introduction and starts Kepler’s Laws', async ({
        page,
        app,
      }) => {
        await keepLocale(page, locale);
        await app.boot({ firstVisit: true });
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('#welOrient')).toBeVisible();
        note('to Skip', await tabTo(page, '[data-orient-act="skip"]'));
        await page.keyboard.press('Enter');
        await expect(page.locator('#welOrient')).toBeHidden();
        note(
          'to the first start item',
          await tabTo(page, '.wel-start a.wel-start-go[data-lesson]')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#welcomeScreen')).toBeHidden();
        await expect(page.locator('#investigationPanel')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('a returning student continues where they left off', async ({
        page,
      }) => {
        await keepLocale(page, locale, {
          gravitas_welcome_seen_v1: '1',
          gravitas_orientation_seen_v1: '1',
          gravitas_resume: JSON.stringify({
            v: 1,
            items: [
              {
                id: 'investigation:keplers-laws',
                route: '/#investigation=keplers-laws',
                at: 1,
              },
            ],
          }),
        });
        await openHome(page, '/#home');
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('#welContinue')).toBeVisible();
        note(
          'to Continue',
          await tabTo(page, '#welContinue .wel-lesson :is(a, button)')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#welcomeScreen')).toBeHidden();
        await expect(page.locator('#investigationPanel')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('a student in a class opens the first item of the first week', async ({
        page,
      }) => {
        await keepLocale(page, locale, {
          gravitas_orientation_seen_v1: '1',
          gravitas_first_week: JSON.stringify(
            weekOf(['investigation:keplers-laws', 'scenario:solar-system'])
          ),
        });
        await openHome(page, '/');
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('#welWeek')).toBeVisible();
        note(
          'to the first item',
          await tabTo(page, '#welWeek .wel-week-item .wel-week-go')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#welcomeScreen')).toBeHidden();
        await expect(page.locator('#investigationPanel')).toBeVisible({
          timeout: 30_000,
        });
      });

      test('an instructor opens the course Home offers', async ({ page }) => {
        await keepLocale(page, locale, {
          gravitas_welcome_seen_v1: '1',
          gravitas_orientation_seen_v1: '1',
        });
        await openHome(page, '/#home');
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        note(
          'to the course',
          await tabTo(page, '.wel-start a.wel-start-go[href^="/course/"]')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(/\/course\/\?course=intro-astronomy/);
      });
    });

    test.describe(`the Library by keyboard at ${vp.id} in ${locale}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('the start card of the start view opens what it names', async ({
        page,
      }) => {
        await keepLocale(page, locale);
        await openLibrary(page);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        const card = '#libStart .lib-card a.lib-link';
        note('to the first start card', await tabTo(page, card));
        const href = await page.evaluate(() =>
          document.activeElement.getAttribute('href')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(u => !u.pathname.startsWith('/library'));
        expect(new URL(page.url()).pathname + new URL(page.url()).hash).toBe(
          new URL(href, 'http://x').pathname + new URL(href, 'http://x').hash
        );
      });

      test('a search reaches a result and opens it', async ({ page }) => {
        await keepLocale(page, locale);
        await openLibrary(page);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        note('to the search box', await tabTo(page, '#libSearch'));
        await page.keyboard.type(
          locale === 'es' ? 'agujero negro' : 'black hole'
        );
        await expect(
          page.locator('#libResults .lib-card').first()
        ).toBeVisible();
        note(
          'to the first result',
          await tabTo(page, '#libResults .lib-card a.lib-link')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(u => !u.pathname.startsWith('/library'));
      });

      test('Browse everything lists rows and a row opens', async ({ page }) => {
        await keepLocale(page, locale);
        await openLibrary(page);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        note('to Browse', await tabTo(page, '#libBrowse'));
        await page.keyboard.press('Enter');
        await expect(
          page.locator('#libResults .lib-card.is-compact').first()
        ).toBeVisible();
        note(
          'to the first row',
          await tabTo(page, '#libResults .lib-card.is-compact a.lib-link')
        );
        await page.keyboard.press('Enter');
        await page.waitForURL(u => !u.pathname.startsWith('/library'));
      });

      test('a topic opens and its section list moves to a section', async ({
        page,
      }) => {
        await keepLocale(page, locale);
        await openLibrary(page);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        note(
          'to the topic',
          await tabTo(page, '.lib-topics a[href="?topic=stars"]')
        );
        await page.keyboard.press('Enter');
        await expect(page.locator('#libDetail nav.lib-toc')).toBeVisible();
        await expect(page.locator('h1:visible')).toHaveCount(1);
        note('to a section link', await tabTo(page, 'nav.lib-toc a'));
        const target = await page.evaluate(() =>
          document.activeElement.getAttribute('href')
        );
        await page.keyboard.press('Enter');
        await expect(page).toHaveURL(new RegExp(`${target}$`));
        await expect(page.locator(`#libDetail ${target}`)).toBeInViewport();
      });

      test('an item page reaches Open it, and Open it opens the item', async ({
        page,
      }) => {
        await keepLocale(page, locale);
        await openLibrary(page, '?item=investigation:tides');
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('h1:visible')).toHaveCount(1);
        note('to Open it', await tabTo(page, '.lib-actions a.is-primary'));
        await page.keyboard.press('Enter');
        await page.waitForURL(u => !u.pathname.startsWith('/library'));
      });
    });
  }
}
