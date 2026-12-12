// =============================================================================
// Find and the adopter's guide: the first screen as built and as it would be
// under the alternatives the register row puts to the maintainer
// -----------------------------------------------------------------------------
// Development only. The alternatives are laid over the page in the browser (the
// generated files are not touched; nothing here is built), then measured the
// way tools/surface-measure.mjs measures: the document y of the first real
// action, the Tab presses from the top of the page to it and the page length.
//
//   Find (/teaching/find/), the first found investigation:
//     A  as built: nine filters, then the table
//     B  four filters in the row (Level, Time, Subject, Textbook chapter), the
//        other five in a native "More filters" disclosure, shut
//     C  all nine behind one native "Filters" disclosure, shut
//   The adopter's guide (/teaching/adopt/), the first link of the first step:
//     A  as built: the contents row, then "Start here"
//     B  "Start here", then the contents row
//     C  the contents row as a shut native disclosure, then "Start here"
//
//   node docs/performance/teaching-pages/alternatives.mjs <output.json> [<capture directory>]
//
// 1366 by 800 and 375 by 812 (touch), English and Spanish, service workers
// blocked, the static server of tools/static-server.mjs, Midnight.
// =============================================================================

import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from '../../../tools/static-server.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../..'
);
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800, touch: false },
  { id: '375x812', width: 375, height: 812, touch: true },
];
const LOCALES = ['en', 'es'];

/** Lay an alternative over the page. Runs in the page. */
function lay([row, alt]) {
  const es = document.documentElement.lang === 'es';
  const wrap = (summary, nodes) => {
    const d = document.createElement('details');
    d.className = 'ui-disclosure';
    const s = document.createElement('summary');
    s.textContent = summary;
    s.style.cssText =
      'min-height:44px;display:flex;align-items:center;cursor:pointer';
    d.append(s, ...nodes);
    return d;
  };
  if (row === 'find') {
    const form = document.getElementById('adFilters');
    const labels = [...form.querySelectorAll('label')];
    if (alt === 'B') {
      const keep = ['f-level', 'f-length', 'f-subject', 'f-chapter'];
      const rest = labels.filter(
        l => !keep.includes(l.querySelector('select').id)
      );
      const grid = document.createElement('div');
      grid.className = 'ad-find';
      grid.style.margin = '0';
      grid.append(...rest);
      form.append(wrap(es ? 'Más filtros' : 'More filters', [grid]));
      // The kept four stay in the row, ahead of the disclosure.
      form.prepend(...labels.filter(l => !rest.includes(l)));
    }
    if (alt === 'C') {
      const grid = document.createElement('div');
      grid.className = 'ad-find';
      grid.style.margin = '0';
      grid.append(...labels);
      form.prepend(wrap(es ? 'Filtros' : 'Filters', [grid]));
    }
  }
  if (row === 'adopt') {
    const toc = document.getElementById('toc-h');
    const nav = document.querySelector('nav.ad-toc');
    const start = document.querySelector(
      'section[aria-labelledby="minimal-h"]'
    );
    if (alt === 'B') start.after(toc, nav);
    if (alt === 'C') {
      const d = wrap(es ? 'En esta página' : 'On this page', [nav]);
      toc.replaceWith(d);
    }
  }
}

/** The document y of the first real action, and its box. Runs in the page. */
function place(sel) {
  const el = [...document.querySelectorAll(sel)].find(
    e => e.getClientRects().length > 0
  );
  if (!el) return null;
  el.setAttribute('data-alt-primary', '');
  const r = el.getBoundingClientRect();
  return {
    y: Math.round(r.top + window.scrollY),
    bottom: Math.round(r.bottom + window.scrollY),
    whole: r.top >= 0 && r.bottom <= window.innerHeight,
    height: Math.round(
      Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )
    ),
    vh: window.innerHeight,
  };
}

const CASES = [
  {
    row: 'find',
    path: '/teaching/find/',
    primary: '#adTable tbody a[href]',
    alts: ['A', 'B', 'C'],
  },
  {
    row: 'adopt',
    path: '/teaching/adopt/',
    primary: '#minimal-h ~ ol a[href]',
    alts: ['A', 'B', 'C'],
  },
];

async function main(argv) {
  const outFile = argv[0];
  const shots = argv[1];
  if (!outFile)
    throw new Error('usage: alternatives.mjs <output.json> [captures]');
  if (shots) mkdirSync(shots, { recursive: true });
  const server = await serveStatic({ root: ROOT, port: 0 });
  const base = server.url.replace(/\/$/, '');
  const browser = await chromium.launch();
  const out = [];
  try {
    for (const vp of VIEWPORTS)
      for (const locale of LOCALES)
        for (const c of CASES)
          for (const alt of c.alts) {
            const context = await browser.newContext({
              viewport: { width: vp.width, height: vp.height },
              hasTouch: vp.touch,
              isMobile: vp.touch,
              deviceScaleFactor: 1,
              serviceWorkers: 'block',
            });
            await context.addInitScript(l => {
              try {
                localStorage.setItem('gravitas_locale', l);
              } catch {
                /* storage unavailable */
              }
            }, locale);
            const page = await context.newPage();
            await page.goto(base + c.path, { waitUntil: 'load' });
            await page.waitForSelector('main h1', { state: 'visible' });
            await page.waitForLoadState('networkidle').catch(() => {});
            await page.waitForTimeout(150);
            await page.evaluate(lay, [c.row, alt]);
            const placed = await page.evaluate(place, c.primary);
            let tabs = null;
            if (placed) {
              await page.evaluate(() => {
                document.activeElement?.blur?.();
                window.scrollTo(0, 0);
              });
              for (let i = 1; i <= 120 && tabs === null; i++) {
                await page.keyboard.press('Tab');
                if (
                  await page.evaluate(() =>
                    Boolean(
                      document
                        .querySelector('[data-alt-primary]')
                        ?.matches(':focus')
                    )
                  )
                )
                  tabs = i;
              }
              await page.evaluate(() => window.scrollTo(0, 0));
            }
            const rec = {
              row: c.row,
              alt,
              viewport: vp.id,
              locale,
              y: placed?.y ?? null,
              wholly_in_first_screen: placed?.whole ?? null,
              tabs,
              height_viewports: placed
                ? Math.round((placed.height / placed.vh) * 10) / 10
                : null,
            };
            out.push(rec);
            if (shots && locale === 'en')
              await page.screenshot({
                path: path.join(shots, `${c.row}-${alt}-${vp.width}.png`),
              });
            await context.close();
          }
  } finally {
    await browser.close();
    server.close();
  }
  writeFileSync(outFile, `${JSON.stringify(out, null, 1)}\n`);
  console.log(`${out.length} measurements; wrote ${outFile}`);
}

await main(process.argv.slice(2));
