// =============================================================================
// The instructor portal, through the door rather than around it
// -----------------------------------------------------------------------------
// The portal has one screen nothing could test: the dashboard. It appears only
// after a passphrase decrypts the bundle, and the production passphrase must
// not be in a test run or a CI log - so every check the portal had stopped at
// the login form. The dashboard's layout, its counts, its downloads and its
// accessibility had never been exercised by anything.
//
// The way in is a fixture. `node tools/build-instructor-materials.js --fixture`
// renders the same inventory through the same code path, replaces each
// document with a one-page placeholder, and encrypts it with a passphrase that
// is printed in the source because it is not a secret. The ids and names are
// identical to production by construction - the same builder produced them -
// so what this drives is the real lookup, not a model of it.
//
// The fixture reaches the page by intercepting the one request for the bundle.
// Nothing about the application changes: no test hook, no bypass, no alternate
// path to ship by accident. The page fetches `materials.enc.json` exactly as it
// always does and Playwright answers.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';

import { test, expect } from './workflow.js';
import { MANIFEST } from '../js/data/investigations/manifest.js';
import { ACTIVITIES } from '../js/data/activities.js';
import { DEEPER } from '../js/investigations/depthAll.js';
import { ensureFixture } from '../tools/instructor-fixture.mjs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

/**
 * How many lessons the portal should be showing.
 *
 * Derived rather than written down. These counts were three literal 22s and
 * a "22 investigations, 44 documents", which is a number that is only right
 * until somebody adds a lesson - and then fails here, in a file about the
 * instructor portal, for a reason that has nothing to do with the portal.
 */
const LESSONS = MANIFEST.length;
/** A guide and an answer key each. */
const BASE_DOCUMENTS = LESSONS * 2;
/**
 * Everything the bundle holds, which is what the version line counts.
 *
 * The lesson half is derived because it is the half that moves: every new
 * investigation adds two documents and used to leave a literal behind. The
 * other two terms are the three general documents (the adopters guide, the
 * curriculum map and the change guide) and the eight
 * activity documents the test below asserts separately - both stable, both
 * checked in their own right, and neither of them a reason to hard-code the
 * total.
 */
const GENERAL_DOCUMENTS = 3;
const ACTIVITY_DOCUMENTS = 8;
// Prompt 79: a key per Activity format in each language, a guide and a key in
// Spanish for every lesson, and a key per depth in each language for the
// lessons that have deeper steps.
const ACTIVITY_KEYS = ACTIVITIES.reduce((n, a) => n + a.formats.length * 2, 0);
const SPANISH_DOCUMENTS = LESSONS * 2;
// Prompt 170: one generated Spanish structured-notes page per investigation.
const NOTES_DOCUMENTS = LESSONS;
// A key per depth the lesson offers, in each language: three for most, two for
// Design the Schedule, whose upper depth (Prompt 214) has no quantitative layer.
const DEPTH_KEYS = Object.keys(DEEPER).reduce(
  (n, id) => n + (MANIFEST.find(m => m.id === id)?.depths ?? 3) * 2,
  0
);
/** What the investigation cards list: both languages and every depth. */
const DOCUMENTS =
  BASE_DOCUMENTS + SPANISH_DOCUMENTS + NOTES_DOCUMENTS + DEPTH_KEYS;
// The Observatory suites' guides and answer keys (EXOPLANET_OBSERVATORY.md,
// STELLAR_POPULATIONS.md): their investigations live in /observatory/, not in
// the lesson manifest.
const OBSERVATORY_DOCUMENTS = 4;
// The 3-D lab's curriculum (LAB3D_CURRICULUM.md): its guides live in /3d/.
const LAB3D_DOCUMENTS = 2;
// The mission lab's (MISSION_LAB.md): its guides live in /mission/lab/.
const MISSION_LAB_DOCUMENTS = 2;
const ALL_DOCUMENTS =
  GENERAL_DOCUMENTS +
  OBSERVATORY_DOCUMENTS +
  LAB3D_DOCUMENTS +
  MISSION_LAB_DOCUMENTS +
  ACTIVITY_DOCUMENTS +
  ACTIVITY_KEYS +
  DOCUMENTS;

const PASSPHRASE = 'gravitas-fixture-not-a-secret';

/**
 * The fixture bundle, rebuilt first unless it is the one these sources build.
 *
 * This used to rebuild only when the file was missing, so a checkout kept the
 * first fixture it ever built: one on the development machine was serving an
 * inventory from before two of the current lessons existed. The fixture now
 * carries a stamp of every input that decides what it says, and a missing,
 * stale, unstamped or corrupt one is rebuilt before a page sees it - see
 * tools/instructor-fixture.mjs. The bytes returned are the ones that were
 * judged, not a second read of a file another worker may be replacing.
 */
const fixtureBundle = () => ensureFixture().bytes;

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test.describe('the instructor portal, signed in', () => {
  let bundle;

  test.beforeAll(() => {
    bundle = fixtureBundle();
  });

  /** Open the portal with the fixture standing in for the real bundle. */
  async function openPortal(page) {
    await page.route('**/instructors/materials.enc.json*', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: bundle,
      })
    );
    await page.goto('/instructors/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#loginForm')).toBeVisible();
  }

  /** Sign in and wait for the dashboard. */
  async function signIn(page, secret = PASSPHRASE) {
    await page.locator('#passwordInput').fill(secret);
    await page.locator('#loginSubmit').click();
  }

  test('a wrong passphrase is refused, and says so', async ({ page }) => {
    await openPortal(page);
    await signIn(page, 'not the passphrase');
    await expect(page.locator('#loginError')).toBeVisible();
    await expect(page.locator('#dashboard')).toBeHidden();
    // And the refusal is announced, not only drawn.
    await expect(page.locator('#loginError')).toHaveAttribute('role', 'alert');
  });

  test('the right passphrase opens the dashboard', async ({ page }) => {
    await openPortal(page);
    await signIn(page);
    await expect(page.locator('#dashboard')).toBeVisible();
    await expect(page.locator('#loginScreen')).toBeHidden();
    await expect(page.locator('#logoutBtn')).toBeVisible();
  });

  test.describe('once inside', () => {
    test.beforeEach(async ({ page }) => {
      await openPortal(page);
      await signIn(page);
      await expect(page.locator('#dashboard')).toBeVisible();
    });

    test('every investigation has a card, a guide and a key', async ({
      page,
    }) => {
      const cards = page.locator('#investigationResources .res-card');
      await expect(cards).toHaveCount(LESSONS);
      // textContent, not innerText: `.res-count` is text-transform: uppercase,
      // so innerText reports what is painted and textContent what was written.
      // Asserting the painted form would make this test fail the day somebody
      // changes a CSS property that has nothing to do with the count.
      const count = await page
        .locator('#investigationCount')
        .evaluate(el => el.textContent.trim());
      expect(count).toBe(`${LESSONS} investigations, ${DOCUMENTS} documents`);
      // Three download buttons and two links on each card: the guide, the key
      // and the generated Spanish notes (Prompt 170), then "open" the
      // investigation and its public adoption page (ADOPTION.md).
      const first = cards.first();
      await expect(
        first.locator('.res-actions > button.ui-button')
      ).toHaveCount(3);
      // Spanish and per-depth documents sit in a disclosure, not among the two.
      await expect(first.locator('details.res-more button')).toHaveCount(
        2 + 3 + 3
      );
      await expect(first.locator('a.ui-button')).toHaveCount(2);
      await expect(
        first.locator('a.ui-button[href^="/teaching/investigation/"]')
      ).toHaveCount(1);
    });

    test('every card lists the generated Spanish notes beside the guide and the key, and says what they are', async ({
      page,
    }) => {
      const notes = page.locator(
        '#investigationResources .res-actions > button.ui-button',
        { hasText: 'Spanish structured notes, generated' }
      );
      await expect(notes).toHaveCount(LESSONS);
      // They are not repeated in the disclosure of the other documents.
      await expect(
        page.locator('details.res-more button', { hasText: 'Notas' })
      ).toHaveCount(0);
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        notes.first().click(),
      ]);
      expect(download.suggestedFilename()).toMatch(
        /Notas-estructuradas|Notas estructuradas/
      );
    });

    test('the filters narrow the notes with the investigations', async ({
      page,
    }) => {
      await page.locator('#resourceSearch').fill('kepler');
      await expect
        .poll(() =>
          page
            .locator(
              '#investigationResources button.ui-button:has-text("Spanish structured notes")'
            )
            .count()
        )
        .toBeLessThan(LESSONS);
      expect(
        await page
          .locator(
            '#investigationResources button.ui-button:has-text("Spanish structured notes")'
          )
          .count()
      ).toBe(await page.locator('#investigationResources .res-card').count());
    });

    test('every activity document is individually reachable', async ({
      page,
    }) => {
      const cards = page.locator('#activityResources .res-card');
      await expect(cards).toHaveCount(3);
      const activityCount = await page
        .locator('#activityCount')
        .evaluate(el => el.textContent.trim());
      expect(activityCount).toBe(
        `3 activities, ${ACTIVITY_DOCUMENTS + ACTIVITY_KEYS} documents`
      );
      // Three guides, five worksheets: the demonstration is projected and
      // answered aloud, and says so rather than leaving a gap.
      const buttons = page.locator('#activityResources button.ui-button');
      await expect(buttons).toHaveCount(ACTIVITY_DOCUMENTS + ACTIVITY_KEYS);
      await expect(page.locator('#activityResources .res-none')).toHaveCount(1);
      await expect(page.locator('#activityResources .res-format')).toHaveCount(
        6
      );
    });

    test('"Open in Gravitas" uses the canonical activity route', async ({
      page,
    }) => {
      const links = page.locator('#activityResources a.ui-button');
      await expect(links).toHaveCount(6);
      const hrefs = await links.evaluateAll(els =>
        els.map(e => e.getAttribute('href'))
      );
      for (const href of hrefs) {
        expect(href).toMatch(/^\/#activity=[a-z0-9-]+\/[a-z0-9-]+$/);
      }
      expect(hrefs).toContain('/#activity=orbital-speed/route');
      expect(hrefs).toContain('/#activity=binary-planets/route');
      expect(hrefs).toContain('/#activity=star-sizes/route');
    });

    test('a download actually delivers the document', async ({ page }) => {
      const button = page
        .locator('#activityResources button.ui-button')
        .first();
      const label = (await button.innerText()).trim();
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        button.click(),
      ]);
      expect(download.suggestedFilename()).toMatch(/\.pdf$/);
      // And the status line says so, for a reader who cannot see the chrome.
      await expect(page.locator('#downloadStatus')).toContainText('downloaded');
      expect(label.length).toBeGreaterThan(0);
    });

    test('the status region is polite and empty until something happens', async ({
      page,
    }) => {
      const status = page.locator('#downloadStatus');
      await expect(status).toHaveAttribute('aria-live', 'polite');
      await expect(status).toHaveAttribute('role', 'status');
      await expect(status).toHaveText('');
    });

    test('search narrows the investigations', async ({ page }) => {
      await page.locator('#resourceSearch').fill('kepler');
      await expect
        .poll(() => page.locator('#investigationResources .res-card').count())
        .toBeLessThan(LESSONS);
      await expect(page.locator('#investigationCount')).toContainText(
        `of ${LESSONS}`
      );
      await page.locator('#resourceSearch').fill('');
      await expect(
        page.locator('#investigationResources .res-card')
      ).toHaveCount(LESSONS);
    });

    test('search that matches nothing says so rather than showing nothing', async ({
      page,
    }) => {
      await page.locator('#resourceSearch').fill('zzzznotatopic');
      await expect(page.locator('#noMatches')).toBeVisible();
      await expect(
        page.locator('#investigationResources .res-card')
      ).toHaveCount(0);
    });

    test('the filters are three buttons and a select, not a wall of pills', async ({
      page,
    }) => {
      const pills = page.locator('#resourceFilters .res-filter');
      await expect(pills).toHaveCount(3);
      const select = page.locator('#topicFilter');
      await expect(select).toBeVisible();
      // Every option carries the count it would leave showing.
      const options = await select
        .locator('option')
        .evaluateAll(els => els.map(e => e.textContent.trim()));
      expect(options.length).toBeGreaterThan(3);
      for (const o of options) expect(o).toMatch(/\(\d+\)$/);
    });

    test('a duration filter actually filters', async ({ page }) => {
      const all = await page
        .locator('#investigationResources .res-card')
        .count();
      await page
        .locator('#resourceFilters .res-filter')
        .filter({ hasText: '45 min or less' })
        .click();
      const short = await page
        .locator('#investigationResources .res-card')
        .count();
      expect(short).toBeGreaterThan(0);
      expect(short).toBeLessThan(all);
    });

    test('a topic filter actually filters', async ({ page }) => {
      const select = page.locator('#topicFilter');
      const value = await select
        .locator('option')
        .nth(1)
        .evaluate(o => o.value);
      await select.selectOption(value);
      const shown = await page
        .locator('#investigationResources .res-card')
        .count();
      expect(shown).toBeGreaterThan(0);
      expect(shown).toBeLessThan(LESSONS);
    });

    test('three links open the three parts, and the third is one Tab from the search', async ({
      page,
    }) => {
      const links = page.locator('.portal-contents a');
      await expect(links).toHaveCount(3);
      const hrefs = await links.evaluateAll(els =>
        els.map(e => e.getAttribute('href'))
      );
      expect(hrefs).toEqual([
        '#generalHeading',
        '#activitiesHeading',
        '#investigationsHeading',
      ]);
      for (const href of hrefs) await expect(page.locator(href)).toHaveCount(1);
      // By keyboard: Enter on the third link, then one Tab, is the search.
      await links.nth(2).focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      await expect(page.locator('#resourceSearch')).toBeFocused();
    });

    test('the investigations are rows, and each is named in full', async ({
      page,
    }) => {
      const first = page.locator('#investigationResources .res-card').first();
      const title = await first.locator('h3').innerText();
      // The row draws the kind of document; the name a screen reader hears
      // still begins with the investigation's title.
      const guide = first.locator('.res-actions > button.ui-button').first();
      await expect(guide).toHaveText(`${title}: Instructor Guide (PDF)`);
      await expect(guide.locator('.gs-vh')).toHaveText(`${title}: `);
    });

    test('the version line names the catalog it is describing', async ({
      page,
    }) => {
      await expect(page.locator('#materialsVersion')).toContainText(
        `${ALL_DOCUMENTS} documents`
      );
    });
  });
});

test.describe('the portal in a Spanish browser', () => {
  test.use({ locale: 'es-ES' });
  let bundle;
  test.beforeAll(() => {
    bundle = fixtureBundle();
  });

  test('opens with the passphrase, draws the dashboard in Spanish, and lists the Spanish notes for every investigation', async ({
    page,
  }) => {
    await page.route('**/instructors/materials.enc.json*', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: bundle,
      })
    );
    await page.addInitScript(() =>
      localStorage.setItem('gravitas_locale', 'es')
    );
    await page.goto('/instructors/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#loginForm')).toBeVisible();
    await page.locator('#passwordInput').fill(PASSPHRASE);
    await page.locator('#loginSubmit').click();
    await expect(page.locator('#dashboard')).toBeVisible();
    await expect(
      page.locator('#investigationResources .res-actions > button.ui-button', {
        hasText: 'Notas estructuradas en español, generadas',
      })
    ).toHaveCount(LESSONS);
    // What the script draws is in the page's language: the counts, the search,
    // the filters and the title of the document.
    await expect(page.locator('#investigationCount')).toHaveText(
      new RegExp(`^${LESSONS} investigaciones, \\d+ documentos$`)
    );
    await expect(page.locator('#resourceSearch')).toHaveAttribute(
      'placeholder',
      'Título, tema o asunto'
    );
    await expect(page.locator('#resourceFilters')).toHaveAttribute(
      'aria-label',
      'Filtrar investigaciones'
    );
    await expect(page).toHaveTitle('Recursos para docentes | Gravitas');
  });
});

// Prompt 170, the department route: a bundle a department builds under its own
// passphrase is opened by the portal with that passphrase and by no other. The
// project's passphrase is a secret this suite never holds, so the published
// fixture passphrase stands in for it. The bundle is the builder's own
// `--rehearse` output (placeholder pages, encrypted under the department's
// words), served through the one request the page makes.
test.describe("a department's own bundle (Prompt 170)", () => {
  const DEPARTMENT = 'a department chose these words for itself 2026';
  let bundle;
  let dir;

  test.beforeAll(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'gravitas-dept-e2e-'));
    const out = path.join(dir, 'department.enc.json');
    execFileSync(
      process.execPath,
      ['tools/build-instructor-materials.js', '--rehearse', out],
      {
        cwd: path.resolve(import.meta.dirname, '..'),
        env: { ...process.env, GRAVITAS_INSTRUCTOR_PASSWORD: DEPARTMENT },
        stdio: 'pipe',
      }
    );
    bundle = readFileSync(out);
  });
  test.afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  async function open(page) {
    await page.route('**/instructors/materials.enc.json*', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: bundle,
      })
    );
    await page.goto('/instructors/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#loginForm')).toBeVisible();
  }

  test("the department's passphrase opens it", async ({ page }) => {
    await open(page);
    await page.locator('#passwordInput').fill(DEPARTMENT);
    await page.locator('#loginSubmit').click();
    await expect(page.locator('#dashboard')).toBeVisible();
    await expect(page.locator('#investigationResources .res-card')).toHaveCount(
      LESSONS
    );
  });

  test("the project's passphrase does not", async ({ page }) => {
    await open(page);
    await page.locator('#passwordInput').fill(PASSPHRASE);
    await page.locator('#loginSubmit').click();
    await expect(page.locator('#loginError')).toBeVisible();
    await expect(page.locator('#dashboard')).toBeHidden();
  });
});

test.describe('the dashboard on a small screen and by keyboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/instructors/materials.enc.json*', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: fixtureBundle(),
      })
    );
    await page.goto('/instructors/', { waitUntil: 'domcontentloaded' });
    await page.locator('#passwordInput').fill(PASSPHRASE);
    await page.locator('#loginSubmit').click();
    await expect(page.locator('#dashboard')).toBeVisible();
  });

  // 320 is the narrowest viewport worth supporting, 390 a current phone, and
  // 640 is what 1280 looks like at 200% zoom.
  for (const [label, width, height] of [
    ['320x700', 320, 700],
    ['390x844', 390, 844],
    ['640x800 (200% zoom)', 640, 800],
    ['768x1024', 768, 1024],
    ['1440x900', 1440, 900],
  ]) {
    test(`${label}: nothing overflows, nothing is clipped`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      const report = await page.evaluate(() => {
        const de = document.documentElement;
        const small = [];
        for (const el of document.querySelectorAll(
          '#dashboard button, #dashboard a.ui-button, #dashboard input, #dashboard select'
        )) {
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.height < 44) {
            small.push(
              `${(el.textContent || el.id).trim().slice(0, 24)} h=${Math.round(r.height)}`
            );
          }
        }
        const clipped = [];
        for (const el of document.querySelectorAll(
          '#dashboard .res-card, #dashboard .res-format'
        )) {
          if (el.scrollWidth > el.clientWidth + 1) {
            clipped.push(
              el
                .querySelector('h3,.res-format-name')
                ?.textContent?.slice(0, 24) ?? '?'
            );
          }
        }
        return {
          overflowX: de.scrollWidth > de.clientWidth + 1,
          tooSmall: small,
          clipped,
        };
      });
      expect(report).toEqual({ overflowX: false, tooSmall: [], clipped: [] });
    });
  }

  test('the dashboard can be operated from the keyboard alone', async ({
    page,
  }) => {
    await page.locator('#resourceSearch').focus();
    // Tab forward and confirm focus keeps landing on something operable with a
    // visible ring, rather than disappearing into the page.
    const seen = [];
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const at = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        return {
          tag: el.tagName,
          focusVisible: el.matches(':focus-visible'),
          outline: cs.outlineStyle,
          width: Math.round(el.getBoundingClientRect().width),
        };
      });
      if (at) seen.push(at);
    }
    expect(seen.length).toBeGreaterThan(8);
    expect(
      seen.every(s =>
        ['BUTTON', 'A', 'INPUT', 'SELECT', 'SUMMARY'].includes(s.tag)
      )
    ).toBe(true);
    // Every stop draws a ring. A focus outline of `none` is the defect this
    // catches, and it is invisible in a screenshot taken without tabbing.
    expect(seen.filter(s => s.focusVisible && s.outline === 'none')).toEqual(
      []
    );
  });

  test('axe finds nothing on the dashboard', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    // Assert there is something to check before checking it. axe over an empty
    // container is a clean run that proves nothing, and an empty container is
    // exactly what a broken render looks like from here.
    await expect(page.locator('#investigationResources .res-card')).toHaveCount(
      LESSONS
    );
    await expect(page.locator('#activityResources .res-format')).toHaveCount(6);
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    const violations = results.violations.map(v => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.slice(0, 3).map(n => n.target.join(' ')),
    }));
    expect(violations).toEqual([]);
  });
});
