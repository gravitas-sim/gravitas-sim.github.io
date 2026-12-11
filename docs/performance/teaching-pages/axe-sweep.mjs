// =============================================================================
// axe over every generated investigation page and activity page
// -----------------------------------------------------------------------------
// Development only, outside the gate. `e2e/accessibility.spec.js` gives the
// navigation inventory one page for each of the two families (the first it
// finds under the wildcard); this runs the same rule set on all 146
// investigation pages and 3 activity pages:
//
//   wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa and best-practice, no rule off
//
// at 1024 by 768 (the width the generator's 26 px link rule is held at) in
// English on Midnight, in Spanish on Midnight and in English on Daylight, and at
// 375 by 812 in English on Midnight. Service workers blocked, the static server
// of tools/static-server.mjs.
//
//   node docs/performance/teaching-pages/axe-sweep.mjs <output.json>
//   node docs/performance/teaching-pages/axe-sweep.mjs <output.json> --only keplers
// =============================================================================

import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from '../../../tools/static-server.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../..'
);
const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];
const CELLS = [
  {
    id: '1024x768 en midnight',
    width: 1024,
    height: 768,
    locale: 'en',
    theme: 'midnight',
  },
  {
    id: '1024x768 es midnight',
    width: 1024,
    height: 768,
    locale: 'es',
    theme: 'midnight',
  },
  {
    id: '1024x768 en daylight',
    width: 1024,
    height: 768,
    locale: 'en',
    theme: 'daylight',
  },
  {
    id: '375x812 en midnight',
    width: 375,
    height: 812,
    locale: 'en',
    theme: 'midnight',
    touch: true,
  },
];

const slugs = kind =>
  readdirSync(path.join(ROOT, 'teaching', kind), { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();

async function main(argv) {
  const outFile = argv[0];
  if (!outFile)
    throw new Error('usage: axe-sweep.mjs <output.json> [--only text]');
  const at = argv.indexOf('--only');
  const only = at >= 0 ? argv[at + 1] : null;
  const pages = [
    ...slugs('investigation').map(s => `investigation/${s}`),
    ...slugs('activity').map(s => `activity/${s}`),
  ].filter(p => !only || p.includes(only));
  const server = await serveStatic({ root: ROOT, port: 0 });
  const base = server.url.replace(/\/$/, '');
  const browser = await chromium.launch();
  const runs = [];
  try {
    for (const cell of CELLS) {
      const context = await browser.newContext({
        viewport: { width: cell.width, height: cell.height },
        hasTouch: Boolean(cell.touch),
        isMobile: Boolean(cell.touch),
        serviceWorkers: 'block',
      });
      await context.addInitScript(
        ([l, t]) => {
          try {
            localStorage.setItem('gravitas_locale', l);
            localStorage.setItem('gravitas_theme', t);
          } catch {
            /* storage unavailable */
          }
        },
        [cell.locale, cell.theme]
      );
      for (const p of pages) {
        const page = await context.newPage();
        try {
          await page.goto(`${base}/teaching/${p}/`, { waitUntil: 'load' });
          await page.waitForSelector('main h1', { state: 'visible' });
          await page.waitForLoadState('networkidle').catch(() => {});
          await page.waitForTimeout(150);
          const lang = await page.evaluate(() => document.documentElement.lang);
          const { violations } = await new AxeBuilder({ page })
            .withTags(TAGS)
            .analyze();
          runs.push({
            page: p,
            cell: cell.id,
            lang,
            violations: violations.map(v => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes
                .slice(0, 3)
                .map(n =>
                  `${n.target.join(' ')}: ${(n.failureSummary || '').split('\n').slice(0, 2).join(' ')}`.slice(
                    0,
                    240
                  )
                ),
            })),
          });
        } catch (err) {
          runs.push({
            page: p,
            cell: cell.id,
            error: String(err.message).split('\n')[0],
          });
        } finally {
          await page.close();
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  const bad = runs.filter(r => r.error || r.violations?.length);
  writeFileSync(
    outFile,
    `${JSON.stringify({ tags: TAGS, cells: CELLS.map(c => c.id), pages: pages.length, runs })}\n`
  );
  console.log(
    `${runs.length} runs over ${pages.length} pages; ${bad.length} with a violation or an error; wrote ${outFile}`
  );
}

await main(process.argv.slice(2));
