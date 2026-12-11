// =============================================================================
// axe and the disclosure's states on Find and the adopter's guide
// -----------------------------------------------------------------------------
// Development only, outside the gate. axe-sweep.mjs covers the 146 investigation
// pages and 3 activity pages; this covers the two pages the sweep leaves out,
// with the filters' disclosure in each state it can be in:
//
//   /teaching/find/                          shut (375) or open (1024, 1366)
//   /teaching/find/                          the other state, by its summary
//   /teaching/find/?level=intro&chapter=3    open by the address, at any width
//   /teaching/adopt/                         the guide, Start here first
//
// at 1366 by 800 and 1024 by 768 (English and Spanish, Midnight; English,
// Daylight) and 375 by 812 (touch; English and Spanish, Midnight). The rule set
// is the sweep's, no rule off. Each run also records whether the disclosure is
// open, its summary's text and box, and the filters' count.
//
//   node docs/performance/teaching-pages/find-adopt-axe.mjs <output.json>
// =============================================================================

import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';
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
  { id: '1366x800 en midnight', w: 1366, h: 800, l: 'en', t: 'midnight' },
  { id: '1366x800 es midnight', w: 1366, h: 800, l: 'es', t: 'midnight' },
  { id: '1024x768 en midnight', w: 1024, h: 768, l: 'en', t: 'midnight' },
  { id: '1024x768 es midnight', w: 1024, h: 768, l: 'es', t: 'midnight' },
  { id: '1024x768 en daylight', w: 1024, h: 768, l: 'en', t: 'daylight' },
  {
    id: '375x812 en midnight',
    w: 375,
    h: 812,
    l: 'en',
    t: 'midnight',
    touch: 1,
  },
  {
    id: '375x812 es midnight',
    w: 375,
    h: 812,
    l: 'es',
    t: 'midnight',
    touch: 1,
  },
  {
    id: '375x812 en daylight',
    w: 375,
    h: 812,
    l: 'en',
    t: 'daylight',
    touch: 1,
  },
];
const STATES = [
  { id: 'find', path: '/teaching/find/' },
  { id: 'find toggled', path: '/teaching/find/', toggle: true },
  {
    id: 'find filtered',
    path: '/teaching/find/?level=intro&chapter=3',
  },
  { id: 'adopt', path: '/teaching/adopt/' },
];

const summarise = vs =>
  vs.map(v => ({
    id: v.id,
    impact: v.impact,
    nodes: v.nodes.slice(0, 3).map(n => n.target.join(' ')),
  }));

async function main([outFile]) {
  if (!outFile) throw new Error('usage: find-adopt-axe.mjs <output.json>');
  const server = await serveStatic({ root: ROOT, port: 0 });
  const base = server.url.replace(/\/$/, '');
  const browser = await chromium.launch();
  const runs = [];
  try {
    for (const c of CELLS) {
      const context = await browser.newContext({
        viewport: { width: c.w, height: c.h },
        hasTouch: Boolean(c.touch),
        isMobile: Boolean(c.touch),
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
        [c.l, c.t]
      );
      for (const s of STATES) {
        const page = await context.newPage();
        try {
          await page.goto(`${base}${s.path}`, { waitUntil: 'load' });
          await page.waitForSelector('main h1', { state: 'visible' });
          await page.waitForLoadState('networkidle').catch(() => {});
          await page.waitForTimeout(150);
          if (s.toggle) await page.locator('#adFiltersBox > summary').click();
          const facts = await page.evaluate(() => {
            const box = document.getElementById('adFiltersBox');
            const sum = box?.querySelector('summary');
            const r = sum?.getBoundingClientRect();
            return {
              lang: document.documentElement.lang,
              open: box ? box.open : null,
              summary: sum ? sum.textContent.replace(/\s+/g, ' ').trim() : null,
              summary_h: r ? Math.round(r.height) : null,
              summary_w: r ? Math.round(r.width) : null,
              hscroll:
                document.documentElement.scrollWidth >
                document.documentElement.clientWidth,
            };
          });
          const { violations } = await new AxeBuilder({ page })
            .withTags(TAGS)
            .analyze();
          runs.push({
            state: s.id,
            cell: c.id,
            ...facts,
            violations: summarise(violations),
          });
        } catch (err) {
          runs.push({
            state: s.id,
            cell: c.id,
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
  writeFileSync(outFile, `${JSON.stringify({ tags: TAGS, runs })}\n`);
  console.log(
    `${runs.length} runs; ${bad.length} with a violation or an error; wrote ${outFile}`
  );
}

await main(process.argv.slice(2));
