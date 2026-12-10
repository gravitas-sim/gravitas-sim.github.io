#!/usr/bin/env node
// =============================================================================
// The Observatory's states: captures and measurements, at both widths
// -----------------------------------------------------------------------------
// Development only, outside the gate (a browser run). For the closed page and
// four opened observations (a light curve, a spectrum, an image, a table) it
// measures, at 1366x800 and 375x812 in English and Spanish:
//
//   height      the page's scroll height, in viewport heights
//   first       the y (page coordinates) of the first control that measures:
//               the axis choice of a plot, or the image, for an opened
//               observation; the Open button for the closed page
//   summaries   the y of every visible panel summary
//   index       the y of the panel index, where there is one
//
// and takes a screenshot of each, once with the panels as they open ("open",
// the first panel open) and once with every panel closed ("closed").
//
//   node tools/observatory-states.mjs --out <dir outside the repo>
//        [--lang en|es|both] [--width 1366|375|both] [--label before|after]
//        [--base http://127.0.0.1:8123] [--no-shots]
//
// Serve the tree first (`node tools/static-server.mjs --root . --port 8123`).
// Writes <dir>/<label>/<state>-<mode>-<width>-<lang>.png and states.<label>.json.
// Theme: the page's default (dark), the date is not read. One machine, one tree.
// =============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const OUT = arg('out', null);
const LANG = arg('lang', 'both');
const WIDTH = arg('width', 'both');
const LABEL = arg('label', 'before');
const BASE = arg('base', 'http://127.0.0.1:8123');
const SHOTS = !process.argv.includes('--no-shots');
if (!OUT) {
  console.error('--out <dir outside the repository> is required');
  process.exit(2);
}

const STATES = [
  { id: 'closed', fixture: null },
  { id: 'tess-light-curve', fixture: 'tess-light-curve' },
  { id: 'sdss-g', fixture: 'sdss-g' },
  { id: 'tess-aperture', fixture: 'tess-aperture' },
  { id: 'gaia-solar-neighbourhood', fixture: 'gaia-solar-neighbourhood' },
];
const SIZES = {
  1366: { width: 1366, height: 800 },
  375: { width: 375, height: 812 },
};

const measure = () => {
  const y = el => Math.round(el.getBoundingClientRect().top + window.scrollY);
  const visible = el => el && el.getClientRects().length > 0;
  const root = document.scrollingElement;
  const work = document.getElementById('obsWork');
  const first =
    work && !work.hidden
      ? document.querySelector('#obsAxes select, #obsImage')
      : document.getElementById('obsOpen');
  return {
    heightPx: root.scrollHeight,
    heightVh: +(root.scrollHeight / window.innerHeight).toFixed(2),
    firstControl: first ? { id: first.id, y: y(first) } : null,
    index: visible(document.getElementById('obsIndex'))
      ? y(document.getElementById('obsIndex'))
      : null,
    summaries: [...document.querySelectorAll('details.ow-panel > summary')]
      .filter(visible)
      .map(s => ({
        text: s.textContent.trim().slice(0, 40),
        y: y(s),
        open: s.parentElement.open,
      })),
    scrollWidth: root.scrollWidth,
  };
};

const browser = await chromium.launch({
  executablePath: process.env.GRAVITAS_CHROME || undefined,
});
const result = [];
for (const lang of LANG === 'both' ? ['en', 'es'] : [LANG]) {
  for (const w of WIDTH === 'both' ? ['1366', '375'] : [WIDTH]) {
    const context = await browser.newContext({
      viewport: SIZES[w],
      deviceScaleFactor: 1,
    });
    await context.addInitScript(l => {
      try {
        localStorage.setItem('gravitas_locale', l);
      } catch {
        /* none */
      }
    }, lang);
    for (const st of STATES) {
      for (const mode of st.fixture ? ['open', 'closed'] : ['closed']) {
        const page = await context.newPage();
        await page.goto(`${BASE}/observatory/`, {
          waitUntil: 'domcontentloaded',
        });
        await page.waitForSelector('html[data-ready="true"]', {
          timeout: 30000,
        });
        if (st.fixture) {
          await page.selectOption('#obsFixture', st.fixture);
          await page.click('#obsOpen');
          await page.waitForSelector(
            '#obsWork:not([hidden]) #obsTable tbody tr',
            { timeout: 30000 }
          );
          await page.waitForTimeout(400);
          if (mode === 'closed')
            await page.evaluate(() =>
              document
                .querySelectorAll('details.ow-panel[open]')
                .forEach(d => d.removeAttribute('open'))
            );
        }
        const m = await page.evaluate(measure);
        result.push({ state: st.id, mode, width: w, lang, ...m });
        if (SHOTS) {
          const dir = join(OUT, LABEL);
          mkdirSync(dir, { recursive: true });
          await page.screenshot({
            path: join(dir, `${st.id}-${mode}-${w}-${lang}.png`),
            fullPage: true,
          });
        }
        await page.close();
      }
    }
    await context.close();
  }
}
await browser.close();
mkdirSync(join(OUT, LABEL), { recursive: true });
writeFileSync(
  join(OUT, LABEL, `states.${LABEL}.json`),
  JSON.stringify(result, null, 2)
);
for (const r of result)
  console.log(
    `${r.state.padEnd(26)} ${r.mode.padEnd(6)} ${r.width} ${r.lang}  ${String(r.heightPx).padStart(5)}px ${r.heightVh}vh  first y=${r.firstControl?.y}  summaries=${r.summaries.length}`
  );
