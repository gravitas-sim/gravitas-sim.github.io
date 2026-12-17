// =============================================================================
// Accessibility: axe-core over every surface
// -----------------------------------------------------------------------------
// WCAG 2.2 AA, checked automatically where a machine can check it.
//
// What this can and cannot do
// -----------------------------------------------------------------------------
// axe finds a real and useful class of defect - a control with no accessible
// name, a contrast pair below 4.5:1, a broken heading order, a landmark that
// is missing or duplicated - and it finds it on every surface, in both
// languages, in both themes, on every run. That is worth having.
//
// It cannot tell whether the focus order makes sense, whether Escape does what
// a reader expects, whether a live region is announcing something useful or
// announcing it forty times a second, or whether the textual summary of the
// simulation actually describes the simulation. Those are checked by hand and
// by the assertions in e2e/accessibilityManual.spec.js, and the honest limits
// of both are written down in ACCESSIBILITY.md.
//
// The rule that governs the whole pass: nothing here is made to pass by hiding
// a control from assistive technology. aria-hidden on something a sighted
// reader can use is a worse defect than the one it silences.
//
// Both languages and both themes
// -----------------------------------------------------------------------------
// Language, because a translated string can be longer than its English
// original and break a layout, and because `lang` has to follow the interface
// or a screen reader pronounces Spanish with an English voice. Theme, because
// contrast is a property of the palette: Daylight and Midnight are different
// color systems and passing in one says nothing about the other.
// =============================================================================

import { test, expect } from './fixtures.js';
import { loadInvestigation, storeProgress } from './workflow.js';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { Buffer } from 'node:buffer';
import { INTRO_ASTRONOMY } from '../js/data/courses/intro-astronomy.js';
import { courseLink } from '../js/course/links.js';
import { axeExempt, uncoveredRoutes } from '../tools/a11y-shard.mjs';
import { itemOfEntry, savedPack } from '../js/library/collections.js';
import '../js/library/collectionsDeps.js'; // binds what collections.js needs

// What a student who saved two things and kept a collection has (Prompt 164).
const LIBRARY_INDEX = JSON.parse(readFileSync('library/library.json', 'utf8'));
const KEPT = LIBRARY_INDEX.starts.find(s => s.collection).collection;
const COLLECTIONS_RECORD = JSON.stringify({
  v: 1,
  saved: savedPack(
    ['investigation:tides', 'scenario:solar-system'].map(id =>
      itemOfEntry(LIBRARY_INDEX.entries.find(e => e.id === id))
    )
  ),
  received: [{ at: 1, pack: KEPT }],
});
// A first week as the course home leaves it for Home (Prompt 277): the most
// items a first week holds, from the Library's own entries.
const FIRST_WEEK_RECORD = JSON.stringify({
  v: 1,
  id: 'week-one',
  t: { en: 'Week one', es: 'Semana uno' },
  items: LIBRARY_INDEX.entries
    .filter(e => ['lesson', 'sandbox', 'observation'].includes(e.format))
    .slice(0, 7)
    .map(e => ({
      t: e.title,
      h: e.route,
      ...(e.format === 'lesson' ? { l: e.id.split(':')[1], n: e.steps } : {}),
    })),
});
/** Home in its first-week mode, over the running sandbox. */
const openFirstWeek = async page => {
  await page.evaluate(r => {
    window.localStorage.setItem('gravitas_first_week', r);
    window.location.hash = '#home';
  }, FIRST_WEEK_RECORD);
  await expect(page.locator('#welWeek .wel-week-item')).toHaveCount(7);
};
const withCollections = page =>
  page.addInitScript(
    r => window.localStorage.setItem('gravitas_collections', r),
    COLLECTIONS_RECORD
  );

/**
 * The rule set.
 *
 * wcag22aa is the target. `best-practice` is included because its findings -
 * a dialog without a label, a list containing something that is not a list
 * item - are real, and excluding them would be choosing not to know.
 */
const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];

/**
 * Rules disabled: none for any surface, with one recorded exception since
 * Prompt 281: `region` on the preserved original-version page, kept as it was
 * (tools/a11y-shard.json `axeExempt`, which names the reason).
 *
 * There were two candidates while this pass was in progress and neither
 * survived it - each turned out to be a real defect with a real fix, which is
 * the usual outcome when you look. An empty list is kept here, rather than the
 * concept being removed, because the next person to need an exemption should
 * have to write the reason next to it.
 */
const OFF = {};

// The example course as a file, for the distribution kit's file input
// (Prompt 169). Outside the array: docs:sync counts the surfaces by their keys.
const COURSE_FILE = {
  name: 'intro-astronomy.course.json',
  mimeType: 'application/json',
  buffer: Buffer.from(JSON.stringify(INTRO_ASTRONOMY)),
};

/** Surfaces, and how to get to each one. */
const SURFACES = [
  {
    name: 'front door',
    open: async ({ app }) => app.boot({ firstVisit: true }),
    expect: '#welcomeScreen',
  },
  {
    name: 'front door, first-week mode',
    open: async ({ page }) => openFirstWeek(page),
    expect: '#welWeek .wel-week-go',
  },
  {
    name: 'front door, the introduction in a first week, five places',
    open: async ({ page }) => {
      await openFirstWeek(page);
      await page.locator('#welWeek [data-action="orient"]').click();
      await page.locator('[data-orient="0"] [data-orient-act="next"]').click();
    },
    expect: '#welWeek .wel-orient-places a',
  },
  {
    name: 'sandbox',
    covers: 'sandbox',
    open: async ({ app }) => app.boot(),
    expect: '#simulationCanvas',
  },
  {
    name: 'settings rail',
    open: async ({ page, app }) => {
      await app.boot();
      await page.evaluate(() =>
        document.getElementById('settingsBtn')?.click()
      );
    },
    expect: '#settingsPanel',
  },
  {
    name: 'scenario gallery',
    open: async ({ page, app }) => {
      await app.boot();
      await app.railControl('loadScenarioBtn');
      await page.locator('#loadScenarioBtn').click();
    },
    expect: '#scenarioListModal',
  },
  {
    name: 'object inspector',
    open: async ({ app }) => {
      await app.boot();
      await app.loadScenario('solar-system');
      await app.selectFirstObject();
    },
    expect: '#objectInspector',
  },
  {
    // Prompt 483: the card's three tiers all open, so the summary, the whole
    // property table and the editor are measured, not only the shut card.
    name: 'object inspector, all properties and the editor open',
    open: async ({ page, app }) => {
      await app.boot();
      await app.loadScenario('solar-system', null, { run: false });
      // A planet is too small to hit by the pixel here; the inspector's own
      // entry point is what a click or the Bodies list reaches.
      await page.evaluate(async () => {
        const p = await import('/js/physics.js');
        const ui = await import('/js/ui.js');
        ui.showObjectInspector(
          p.planets.find(b => b.alive !== false),
          'Planet'
        );
      });
      await page.locator('#bodyEditToggle').click();
      await page.locator('#inspectorMore > summary').click();
    },
    expect: '#bodyEditPanel:not([hidden])',
  },
  {
    name: 'system builder',
    open: async ({ page, app }) => {
      await app.boot();
      await app.railControl('systemBuilderBtn');
      await page.locator('#systemBuilderBtn').click();
    },
    expect: '#systemBuilderDialog',
  },
  {
    name: 'sound panel',
    open: async ({ page, app }) => {
      await app.boot();
      await page.locator('#sonificationToggle').click();
    },
    expect: '#soundPanel',
  },
  {
    name: 'investigations browser',
    covers: 'investigations',
    open: async ({ page, app }) => {
      await app.boot();
      await page.evaluate(() =>
        document.getElementById('investigationsBtn')?.click()
      );
    },
    expect: '#investigationBrowser',
  },
  {
    name: 'active investigation',
    open: async ({ app }) => app.boot({ url: '/#investigation=keplers-laws' }),
    expect: '#investigationPanel',
  },
  {
    // The note a link leaves when it opens another version than the one the
    // student chose: a sentence and a button under the where line.
    name: 'lesson opened at another version',
    open: async ({ page, app }) => {
      await app.boot();
      const lesson = await loadInvestigation('keplers-laws');
      const first = lesson.steps[0].sid;
      await storeProgress(page, 'keplers-laws', {
        depth: 'core',
        deepest: 'core',
        stepSid: first,
        visited: [first],
      });
      await app.boot({ url: '/#investigation=keplers-laws/advanced' });
      await page.waitForSelector('#investigationDepthNote:not([hidden])', {
        timeout: 20_000,
      });
    },
    expect: '#investigationDepthNote',
  },
  {
    // A measurement screen, which is a different surface from the first screen
    // of a lesson: it brings an instrument canvas with its readout, a scatter
    // plot with its table of points, and the response fields the reader types
    // into. None of those were being swept, because the lesson above opens on
    // a page of prose.
    name: 'lesson measurement screen',
    open: async ({ page, app }) => {
      await app.boot({ url: '/?author=tides&step=10' });
      await page.waitForSelector('#investigationToolCanvas', {
        timeout: 20_000,
      });
      // Fill the fields so the plot has points and the table has rows. They
      // are built with the step, so wait for them rather than fill none.
      await page.waitForSelector('#investigationBody input[data-field]', {
        timeout: 20_000,
      });
      await page.evaluate(() => {
        const fields = [
          ...document.querySelectorAll('#investigationBody input[data-field]'),
        ];
        const vals = [
          '0.25',
          '4.00',
          '0.50',
          '2.00',
          '1.00',
          '1.00',
          '2.00',
          '0.50',
        ];
        fields.forEach((f, i) => {
          f.value = vals[i] ?? '1';
          f.dispatchEvent(new Event('input', { bubbles: true }));
          f.dispatchEvent(new Event('change', { bubbles: true }));
        });
      });
      await page.waitForTimeout(500);
    },
    expect: '#investigationPlotTable',
  },
  {
    name: 'share dialog',
    open: async ({ page, app }) => {
      await app.boot();
      await app.railControl('shareBtn');
      await page.locator('#shareBtn').click();
    },
    expect: '#shareModal',
  },
  {
    name: 'A/B bench',
    open: async ({ app }) => {
      await app.boot();
      await app.railControl('toggleExperiments');
    },
    expect: '#experimentsBtnRow, #toggleExperiments',
  },
  {
    name: 'observing panels',
    open: async ({ app }) => {
      await app.boot();
      await app.openPanel('toggleLightCurve', 'lightCurveContainer');
    },
    expect: '#lightCurveContainer',
  },
  {
    name: 'lecture mode',
    open: async ({ page, app }) => {
      await app.boot();
      await page.keyboard.press('v');
      await expect
        .poll(() =>
          page.evaluate(() => document.body.getAttribute('data-presentation'))
        )
        .toBe('lecture');
    },
    expect: '#lectureBar',
  },
  {
    name: 'model page',
    covers: 'model',
    open: async ({ page }) => {
      await page.goto('/model/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'main, body',
    standalone: true,
  },
  {
    name: 'instructor portal',
    covers: 'instructors',
    open: async ({ page }) => {
      await page.goto('/instructors/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'main, body',
    standalone: true,
  },
  {
    // The showcase page tells its readers it is checked with axe-core in
    // continuous integration. That sentence is only true while this entry
    // exists, which is the reason it is here rather than a nice-to-have.
    name: 'teaching page',
    covers: 'teaching',
    open: async ({ page }) => {
      await page.goto('/teaching/', { waitUntil: 'domcontentloaded' });
    },
    // The generated sections, not `main`: the page's own module fills them, and
    // running axe over the empty shell would check the chrome and nothing else.
    expect: '#teachDemos article',
    standalone: true,
  },
  {
    name: 'figure builder',
    covers: 'figure-builder',
    open: async ({ page }) => {
      await page.goto('/figure/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#figureForm',
    // The preview is the application itself, in a frame, and axe caught its
    // splash mid-fade (a wordmark at 1.15:1 on its way in). The application
    // has its own surfaces above; this one is the builder around it.
    exclude: ['#fbPreview'],
    standalone: true,
  },
  {
    name: 'glossary',
    covers: 'glossary',
    open: async ({ page }) => {
      await page.goto('/glossary/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#nouns',
    standalone: true,
  },
  {
    name: 'evaluation kit',
    covers: 'evaluation',
    open: async ({ page }) => {
      await page.goto('/evaluation/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#ekTools',
    standalone: true,
  },
  {
    // Painted by js/validationPage.js from validation/data.json: a check row,
    // not the empty shell.
    name: 'validation report',
    covers: 'validation',
    open: async ({ page }) => {
      await page.goto('/validation/', { waitUntil: 'domcontentloaded' });
    },
    expect: '.val-row',
    standalone: true,
  },
  // The tool pages, which carry the shared shell since Prompt 50 Part 2 and
  // with it the stored theme: checked in all four, as the document pages are.
  // Each waits for the page's own content, not the shell.
  {
    name: 'observatory',
    covers: 'observatory',
    open: async ({ page }) => {
      await page.goto('/observatory/', { waitUntil: 'domcontentloaded' });
    },
    expect: '.gs-controls',
    standalone: true,
  },
  {
    name: 'catalog',
    covers: 'catalog',
    open: async ({ page }) => {
      await page.goto('/catalog/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'article[data-entry]',
    standalone: true,
  },
  {
    // Its cards, grouped by sequence too, so the headings are checked.
    name: 'library',
    covers: 'library',
    open: async ({ page }) => {
      await page.goto('/library/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'html[data-ready="true"] .lib-card',
    standalone: true,
  },
  {
    name: 'my work',
    covers: 'my-work',
    open: async ({ page }) => {
      await page.goto('/my-work/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'html[data-ready="true"] .mw-card',
    standalone: true,
  },
  {
    name: 'library by sequence',
    open: async ({ page }) => {
      await page.goto('/library/?browse=1&group=sequence', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: 'html[data-ready="true"] .lib-group',
    standalone: true,
  },
  {
    // Everything, with "More filters" open: every control labelled.
    name: 'library browse, all filters',
    open: async ({ page }) => {
      await page.goto('/library/?browse=1&q=transit', {
        waitUntil: 'domcontentloaded',
      });
      await page.locator('#libMore summary').click();
    },
    expect: 'html[data-ready="true"] .lib-why',
    standalone: true,
  },
  {
    name: 'library topic',
    open: async ({ page }) => {
      await page.goto('/library/?topic=exoplanets', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: 'html[data-ready="true"] .lib-topic .lib-rows',
    standalone: true,
  },
  {
    name: 'library item',
    open: async ({ page }) => {
      await page.goto(
        '/library/?item=investigation:keplers-laws&path=seq:gravity-and-orbits',
        { waitUntil: 'domcontentloaded' }
      );
    },
    expect: 'html[data-ready="true"] .lib-item .lib-rows',
    standalone: true,
  },
  {
    name: 'library, your collections',
    open: async ({ page }) => {
      await withCollections(page);
      await page.goto('/library/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'html[data-ready="true"] #libCollections .lib-collection',
    standalone: true,
  },
  {
    name: 'kit, the collection editor',
    open: async ({ page }) => {
      await withCollections(page);
      await page.goto('/teaching/kit/#collections', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: '#kitCollections .coll-item',
    standalone: true,
  },
  {
    name: 'course home, a collection',
    open: async ({ page }) => {
      const { url } = await courseLink(KEPT, { root: 'http://localhost/' });
      await page.goto(url.replace('http://localhost', ''), {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: '#ch-keep button',
    standalone: true,
  },
  {
    name: 'experiment runner',
    covers: 'experiments',
    open: async ({ page }) => {
      await page.goto('/experiments/', { waitUntil: 'domcontentloaded' });
    },
    expect: '.gs-controls',
    standalone: true,
  },
  {
    name: 'scenario studio',
    covers: 'scenario-studio',
    open: async ({ page }) => {
      await page.goto('/studio/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'body[data-ready="true"]',
    standalone: true,
  },
  {
    name: 'investigation composer',
    covers: 'composer',
    open: async ({ page }) => {
      await page.goto('/studio/lesson/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'body[data-ready="true"]',
    standalone: true,
  },
  {
    name: 'course builder',
    covers: 'course-builder',
    open: async ({ page }) => {
      await page.goto('/studio/course/', { waitUntil: 'domcontentloaded' });
    },
    expect: 'body[data-ready="true"]',
    standalone: true,
  },
  {
    name: 'investigations in a course',
    covers: 'course-packages',
    open: async ({ page }) => {
      await page.goto('/studio/course/packs/', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: 'body[data-ready="true"]',
    standalone: true,
  },
  {
    name: 'course home',
    covers: 'courses',
    open: async ({ page }) => {
      await page.goto('/course/?course=intro-astronomy', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: 'html[data-ready="true"]',
    standalone: true,
  },
  {
    name: '3-D kernel diagnostics',
    covers: 'kernel-diagnostics',
    open: async ({ page }) => {
      await page.goto('/lab3d/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#lb-problem',
    standalone: true,
  },
  {
    name: '3-D lab',
    covers: 'lab3d',
    open: async ({ page }) => {
      await page.goto('/3d/?system=R3', { waitUntil: 'domcontentloaded' });
    },
    expect: '#l3-canvas',
    standalone: true,
  },
  {
    name: '3-D lab guide',
    open: async ({ page }) => {
      await page.goto('/3d/?guide=l3-planes', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: '#l3-guide h2',
    standalone: true,
  },
  {
    name: '3-D lab, the view described (Prompt 281)',
    open: async ({ page }) => {
      await page.goto('/3d/?system=R3', { waitUntil: 'domcontentloaded' });
      await page.locator('#l3-describe').click();
    },
    expect: '#l3-description:not(:empty)',
    standalone: true,
  },
  {
    name: 'mission diagnostics',
    covers: 'mission-diagnostics',
    open: async ({ page }) => {
      await page.goto('/mission/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#mn-transfer-go',
    standalone: true,
  },
  {
    name: 'mission diagnostics, the window as a table (Prompt 281)',
    open: async ({ page }) => {
      await page.goto('/mission/', { waitUntil: 'domcontentloaded' });
      await page.locator('#mn-window-steps').fill('21');
      await page.locator('#mn-window-go').click();
      await expect(page.locator('#mn-window-browse')).toBeEnabled({
        timeout: 60_000,
      });
      await page.locator('#mn-window-browse').click();
    },
    expect: '#mn-window-grid [role="grid"]',
    standalone: true,
  },
  {
    name: 'mission lab',
    covers: 'mission-lab',
    open: async ({ page }) => {
      await page.goto('/mission/lab/', { waitUntil: 'domcontentloaded' });
    },
    expect: '#ml-go',
    standalone: true,
  },
  {
    name: 'submission review',
    covers: 'submissions',
    open: async ({ page }) => {
      await page.goto('/instructors/submissions/', {
        waitUntil: 'domcontentloaded',
      });
    },
    expect: '#drop',
    standalone: true,
  },
  {
    name: 'course builder, a course as it comes (Prompt 168)',
    open: async ({ page }) => {
      await page.goto('/studio/course/?use=intro-astronomy', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#cb-term-go')).toBeVisible({
        timeout: 60_000,
      });
      await page.locator('#cb-term-go').click();
    },
    expect: '#cb-term-ready',
    standalone: true,
  },
  {
    name: 'distribution kit, a new term (Prompt 168)',
    open: async ({ page }) => {
      await page.goto('/studio/course/?use=intro-astronomy', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#cb-term-go')).toBeVisible({
        timeout: 60_000,
      });
      await page.locator('#cb-term-go').click();
      await expect(page.locator('#cb-term-kit')).toBeVisible({
        timeout: 60_000,
      });
      await page.goto(await page.locator('#cb-term-kit').getAttribute('href'), {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#kitTermGo')).toBeVisible({ timeout: 30_000 });
    },
    expect: '#kitTermGo',
    standalone: true,
  },
  {
    name: 'course builder, the Common Cartridge panel (Prompt 169)',
    open: async ({ page }) => {
      await page.goto('/studio/course/', { waitUntil: 'domcontentloaded' });
      await page.locator('#cb-example').click();
      await page.waitForSelector('body[data-checked]', { timeout: 60_000 });
      await page.locator('#cb-cartridge').click();
    },
    expect: '#cc-go',
    standalone: true,
  },
  {
    name: 'distribution kit, the Common Cartridge panel (Prompt 169)',
    covers: 'teaching-kit',
    open: async ({ page }) => {
      await page.goto('/teaching/kit/', { waitUntil: 'domcontentloaded' });
      await page.locator('#kitFile').setInputFiles(COURSE_FILE);
      await expect(page.locator('#kitCcOpen')).toBeVisible({
        timeout: 60_000,
      });
      await page.locator('#kitCcOpen').click();
    },
    expect: '#kitCartridge #cc-go',
    standalone: true,
  },
  {
    name: 'course builder, the activity list panel with its outcomes (Prompt 174)',
    open: async ({ page }) => {
      await page.goto('/studio/course/', { waitUntil: 'domcontentloaded' });
      await page.locator('#cb-example').click();
      await page.waitForSelector('body[data-checked]', { timeout: 60_000 });
      await page.locator('#cb-plan').click();
      await expect(page.locator('#plan-print')).toBeEnabled({
        timeout: 60_000,
      });
      await page.locator('#plan-out-add').click();
      await page.locator('#plan-out-0-en').fill('Reason about the sky');
      await page.locator('#plan-out-0-es').fill('Razonar sobre el cielo');
      await page.locator('#plan-out-0-es').blur();
      await expect(page.locator('#plan-print')).toBeEnabled({
        timeout: 60_000,
      });
    },
    expect: '#plan-preview table',
    standalone: true,
  },
  {
    name: 'distribution kit, the activity list panel (Prompt 174)',
    open: async ({ page }) => {
      await page.goto('/teaching/kit/', { waitUntil: 'domcontentloaded' });
      await page.locator('#kitFile').setInputFiles(COURSE_FILE);
      await expect(page.locator('#kitPlanOpen')).toBeVisible({
        timeout: 60_000,
      });
      await page.locator('#kitPlanOpen').click();
      await expect(page.locator('#kitPlan #plan-print')).toBeEnabled({
        timeout: 60_000,
      });
    },
    expect: '#kitPlan #plan-preview table',
    standalone: true,
  },
];

/**
 * Every page of the navigation inventory no surface above names, with a run of
 * its own (Prompt 281): the inventory is the list of pages, so a page added to
 * it is checked without anyone adding it here. tests/a11yNet.test.js fails if
 * a page is in neither. tools/a11y-shard.mjs decides which these are.
 */
const ROUTES = uncoveredRoutes().map(r => ({
  name: `page ${r.id}`,
  covers: r.id,
  off: axeExempt()[r.id]?.rules,
  open: async ({ page }) => {
    await page.goto(r.path, { waitUntil: 'load' });
  },
  // The original-version page keeps its own markup and has no <main>.
  expect: 'body > *',
  standalone: true,
}));

/** The two extremes of the palette. Midnight is the default. */
const THEMES = [
  { id: 'midnight', label: 'dark' },
  { id: 'daylight', label: 'light' },
];

/**
 * All four, for the pages that carry the shared shell (Prompt 50): its theme
 * switch offers every one, so every one is checked where it is offered.
 */
const ALL_THEMES = [
  ...THEMES,
  { id: 'deep', label: 'deep space' },
  { id: 'observatory', label: 'observatory red' },
];

const LOCALES = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Spanish' },
];

/**
 * Run axe and return the violations, each flattened to something readable.
 *
 * The failure message names the rule, the impact, the help URL and the actual
 * elements, because an accessibility failure that says only "3 violations" is
 * a failure nobody fixes.
 */
/**
 * Wait until nothing is still animating.
 *
 * Panels fade in, and a contrast check taken during the fade measures the text
 * color blended toward the background rather than the color it settles at.
 * That produced a suite that failed on two or three different combinations
 * every full run - #828ca8 was reported as #707992, which is the same color
 * at about 85% opacity - and passed whenever the spec was run on its own,
 * because an idle machine finishes the transition inside the fixed wait.
 *
 * getAnimations() covers CSS transitions and animations both, so this is the
 * settled state rather than a longer guess.
 *
 * @param {import('@playwright/test').Page} page - The page under test
 */
async function waitForStableStyles(page) {
  await page
    .evaluate(async () => {
      const running = document
        .getAnimations()
        .filter(a => a.playState === 'running');
      // The simulation's own decorative loops never finish, so they are not
      // waited on - only transitions, which do.
      const finite = running.filter(
        a => (a.effect?.getTiming?.().iterations ?? 1) !== Infinity
      );
      await Promise.race([
        Promise.all(finite.map(a => a.finished.catch(() => {}))),
        new Promise(r => setTimeout(r, 3000)),
      ]);
    })
    .catch(() => {});
}

async function analyze(page, context, exclude = [], off = []) {
  await waitForStableStyles(page);
  let builder = new AxeBuilder({ page }).withTags(TAGS);
  for (const selector of exclude) builder = builder.exclude(selector);
  for (const [rule, on] of Object.entries(OFF)) {
    if (!on) builder = builder.disableRules(rule);
  }
  // A page with a recorded exemption (tools/a11y-shard.json `axeExempt`).
  for (const rule of off) builder = builder.disableRules(rule);
  const results = await builder.analyze();
  return results.violations.map(v => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    url: v.helpUrl,
    where: context,
    nodes: v.nodes.slice(0, 4).map(n => ({
      target: n.target.join(' '),
      summary: (n.failureSummary || '').split('\n').slice(0, 3).join(' '),
    })),
  }));
}

/**
 * Put the interface into a language and a theme, before it boots.
 *
 * Written into localStorage by an init script rather than by calling setTheme()
 * after the page loads. Both modules restore a saved preference during
 * start-up, so a post-boot call raced that restore: the theme was sometimes
 * applied and then immediately overwritten by the saved one, and the suite
 * failed on a different two or three combinations every run. Seeding the
 * storage the application itself reads makes it deterministic.
 *
 * @param {import('@playwright/test').Page} page - The page under test
 * @param {object} locale - {id, label}
 * @param {object} theme - {id, label}
 */
async function seedPreferences(page, locale, theme) {
  await page.addInitScript(
    ([localeId, themeId]) => {
      try {
        window.localStorage.setItem('gravitas_theme', themeId);
        window.localStorage.setItem('gravitas_locale', localeId);
      } catch {
        /* storage unavailable; the test will still measure something real */
      }
    },
    [locale.id, theme.id]
  );
}

/** Confirm the interface really is in the language and theme asked for. */
async function assertConfigured(page, locale, theme) {
  await expect
    .poll(
      () =>
        page.evaluate(() => ({
          // Midnight is the default and css/tokens.css defines it on bare
          // :root, so the attribute is absent rather than set to 'midnight'.
          // Normalized here so the assertion describes the theme in force
          // rather than the mechanism that selected it.
          theme:
            document.documentElement.getAttribute('data-theme') ?? 'midnight',
          lang: document.documentElement.getAttribute('lang'),
        })),
      { timeout: 15_000 }
    )
    .toEqual({ theme: theme.id, lang: locale.id });
}

// Order is cost. The a11y job runs this file in two Playwright `--shard` halves
// that split the listing by test count, in listing order, and a surface costs
// the same in every language and theme (each of the eight pairs measures about
// 290 s of the 2,330 s in tools/e2e-timings.json). Listed surface by surface
// the first half took 1,754 s and the second 576 s; listed pair by pair each
// half holds every surface once, 1,160 s and 1,169 s. The test titles, and so
// their recorded timings, are the same either way.
for (const locale of LOCALES) {
  for (const theme of ALL_THEMES) {
    for (const surface of [...SURFACES, ...ROUTES]) {
      test.describe(`axe: ${surface.name}`, () => {
        test(`${locale.label}, ${theme.label} theme`, async ({
          page,
          app,
        }, testInfo) => {
          testInfo.setTimeout(120_000);

          await seedPreferences(page, locale, theme);

          if (surface.standalone) {
            await surface.open({ page, app });
          } else {
            await app.boot();
            // Asserted, not assumed. A measurement taken while the interface
            // was still in the previous language would pass for the wrong
            // reason and hide a defect in the one being tested.
            await assertConfigured(page, locale, theme);
            await surface.open({ page, app });
          }

          if (surface.expect) {
            await expect(page.locator(surface.expect).first()).toBeVisible({
              timeout: 30_000,
            });
          }

          const violations = await analyze(
            page,
            `${surface.name} / ${locale.label} / ${theme.label}`,
            surface.exclude,
            surface.off
          );

          expect(
            violations,
            violations
              .map(
                v =>
                  `\n[${v.impact}] ${v.id}: ${v.help}\n  ${v.url}\n` +
                  v.nodes
                    .map(n => `    ${n.target}\n      ${n.summary}`)
                    .join('\n')
              )
              .join('\n')
          ).toEqual([]);
        });
      });
    }
  }
}
