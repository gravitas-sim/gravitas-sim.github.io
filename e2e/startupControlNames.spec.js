// =============================================================================
// Controls have a name before their page's script runs
// -----------------------------------------------------------------------------
// /studio/ and /3d/ paint their controls from static markup and fill in the
// words from the catalogue when the page's module script runs. On a slow
// connection that script arrives seconds after the first paint, and until then
// a button with no text, a select with no label and a heading with nothing in
// it are painted and reachable by Tab with no accessible name. /lab3d/ does not
// have the problem: its markup carries English text before its script runs, and
// the script only replaces the words. The pages here do the same.
//
// e2e/accessibility.spec.js cannot see this: it waits for each page's script
// before it scans. This spec holds every external script back for 1.5 s, scans
// the page as it stands, and only then lets the script go and checks that what
// it writes is the catalogue's own words (nothing doubled, no English left in a
// Spanish page).
//
// The language is set in storage as a visitor's would be. The page's own
// script is what switches `lang`, so the unscripted page is English in both
// sessions; the Spanish rows check that the stored language does not change
// that and that the script then speaks Spanish.
//
// Against the sources (it reads the catalogues in Node, and holds back whatever
// scripts the page requests). The rules are axe's name rules; no rule is
// disabled and no node is hidden from assistive technology.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';
import { EN_STUDIO } from '../js/i18n/en.studio.js';
import { ES_STUDIO } from '../js/i18n/es.studio.js';
import { EN_LAB3DLAB } from '../js/i18n/en.lab3dLab.js';
import { ES_LAB3DLAB } from '../js/i18n/es.lab3dLab.js';

const HOLD_MS = 1500;
const RULES = [
  'button-name',
  'select-name',
  'empty-heading',
  'summary-name',
  'link-name',
];
const VIEWPORTS = [
  { name: '1280x900', width: 1280, height: 900 },
  { name: '375x812', width: 375, height: 812 },
];

/** The studio's controls whose words the script writes, by id. */
const STUDIO_TEXT = {
  '#st-new': 'studio.action.new',
  'button#st-open': 'studio.action.open',
  '#st-save': 'studio.action.save',
  '#st-undo': 'studio.action.undo',
  '#st-redo': 'studio.action.redo',
  '#st-copy': 'studio.action.copy',
  '#st-from-go': 'studio.action.from',
  '#st-drafts-open': 'studio.drafts.open',
  '#st-drafts-delete': 'studio.drafts.delete',
  '#st-preview-go': 'studio.action.preview',
  '#st-checks-h': 'studio.checks.heading',
  '#st-diff-h': 'studio.diff.heading',
  '#st-preview-h': 'studio.preview.heading',
  '#st-raw summary': 'studio.raw.heading',
  'label[for="st-from"]': 'studio.action.fromLabel',
  'label[for="st-drafts"]': 'studio.drafts.label',
};

/** The 3-D lab's pad buttons whose labels the script writes. */
const LAB_LABEL = {
  '#l3-pad-in': 'l3.pad.in',
  '#l3-pad-out': 'l3.pad.out',
  'button[data-cam="-1,0"]': 'l3.pad.turn.left',
  'button[data-cam="1,0"]': 'l3.pad.turn.right',
  'button[data-cam="0,1"]': 'l3.pad.turn.up',
  'button[data-cam="0,-1"]': 'l3.pad.turn.down',
};

const PAGES = [
  {
    name: 'studio',
    url: '/studio/',
    ready: 'body[data-ready="true"]',
    painted: '#st-preview-go',
  },
  {
    name: '3d',
    url: '/3d/?system=R3',
    ready: '#l3-canvas',
    painted: '#l3-pad-in',
  },
];

/** Hold every external script for HOLD_MS; `released()` says when they went. */
async function holdScripts(page) {
  let release;
  const released = new Promise(resolve => {
    release = resolve;
  });
  let timer = null;
  let done = false;
  void released.then(() => {
    done = true;
  });
  await page.route('**/*', async route => {
    if (route.request().resourceType() !== 'script') return route.continue();
    timer ??= setTimeout(release, HOLD_MS);
    await released;
    await route.continue().catch(() => {});
  });
  return { released, isReleased: () => done };
}

for (const pageCase of PAGES) {
  for (const locale of ['en', 'es']) {
    for (const vp of VIEWPORTS) {
      test(`${pageCase.name}: every painted control is named before its script runs (${locale}, ${vp.name})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.addInitScript(l => {
          try {
            window.localStorage.setItem('gravitas_locale', l);
          } catch {
            /* storage unavailable */
          }
        }, locale);
        const hold = await holdScripts(page);

        // 'commit', not 'domcontentloaded': a module script is deferred, and
        // the page's DOMContentLoaded waits for it.
        await page.goto(pageCase.url, { waitUntil: 'commit' });
        await expect(page.locator(pageCase.painted)).toBeVisible();
        // The scan is of the page before its script: that has to be true.
        expect(hold.isReleased()).toBe(false);

        const axe = await new AxeBuilder({ page }).withRules(RULES).analyze();
        const found = axe.violations.flatMap(v =>
          v.nodes.map(n => `${v.id}: ${n.target.join(' ')}`)
        );
        expect(found, 'unnamed nodes before the script runs').toEqual([]);

        // Then the script runs, and says what the catalogue says.
        await hold.released;
        await expect(page.locator(pageCase.ready)).toBeAttached({
          timeout: 30_000,
        });
        if (pageCase.name === 'studio') {
          const dict = locale === 'es' ? ES_STUDIO : EN_STUDIO;
          for (const [sel, key] of Object.entries(STUDIO_TEXT)) {
            await expect(page.locator(sel)).toHaveText(dict[key], {
              timeout: 15_000,
            });
          }
        } else {
          const dict = locale === 'es' ? ES_LAB3DLAB : EN_LAB3DLAB;
          for (const [sel, key] of Object.entries(LAB_LABEL)) {
            await expect(page.locator(sel)).toHaveAttribute(
              'aria-label',
              dict[key],
              { timeout: 15_000 }
            );
          }
        }
      });
    }
  }
}
