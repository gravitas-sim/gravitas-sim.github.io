// =============================================================================
// The generated teaching pages, opened in a browser: every investigation page
// and every activity page, at both widths, in both languages
// -----------------------------------------------------------------------------
// Development only, outside the gate. `tests/adoptionPages.test.js` reads the
// 152 generated files as text (order, counts, ids, links); this opens the 146
// investigation pages and the 3 activity pages in headless Chromium and records
// what a reader and a keyboard meet:
//
//   height_viewports   the scroll height in viewport heights
//   hscroll            whether the page scrolls sideways
//   start_*            the first action of the page (the first `a.ui-button` of
//                      the main region: Open it on an investigation page, the
//                      first format's Open it on an activity page): the y of its
//                      top and bottom in the document, whether it is wholly in
//                      the first screen, and the Tab presses from the top of
//                      the page to it
//   preview_*          the same for "Preview as a student" (investigation pages)
//   handout_*          the same for "Make an activity from it" (the hand-out)
//   toc_*              the links of the labelled contents row, and how many
//                      lead to a heading that is drawn
//   picture            whether the page's picture is drawn, and loaded
//   links_under_26     the links that stand alone (not inside a sentence) and
//                      are under 26 CSS pixels tall: the generator's rule for a
//                      full-size target at 1024 px on the Linux CI machine
//   errors             script errors, console errors, failed requests
//
//   node docs/performance/teaching-pages/sweep.mjs <output.json>
//   node docs/performance/teaching-pages/sweep.mjs <output.json> --only keplers
//
// 1366 by 800 and 375 by 812 (touch), English and Spanish, service workers
// blocked, `tools/static-server.mjs` (no compression, no caching), unthrottled,
// local. A context for each page and cell: nothing is carried between them.
// =============================================================================

import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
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
const TAB_LIMIT = 120;

const slugs = kind =>
  readdirSync(path.join(ROOT, 'teaching', kind), { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();

/** What one open page says about itself. Runs in the page. */
function inPage() {
  const vh = window.innerHeight;
  const rendered = el => el.getClientRects().length > 0;
  const root = document.documentElement;
  const main = document.querySelector('main');
  const at = el => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      y: Math.round(r.top + window.scrollY),
      bottom: Math.round(r.bottom + window.scrollY),
      h: Math.round(r.height),
      text: (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60),
      whole: r.top >= 0 && r.bottom <= vh,
    };
  };
  const mark = (el, name) => el && el.setAttribute('data-sweep', name);
  const first = sel => [...main.querySelectorAll(sel)].find(rendered) ?? null;
  const start = first('a.ui-button');
  const preview = first('a[data-preview]');
  const handout = first('a.is-primary[href^="/?assign="]');
  mark(start, 'start');
  mark(preview, 'preview');
  mark(handout, 'handout');

  const tocLinks = [...main.querySelectorAll('nav.ad-toc a[href^="#"]')];
  const tocReached = tocLinks.filter(a => {
    const t = document.getElementById(a.getAttribute('href').slice(1));
    return t && rendered(t);
  }).length;
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
  const picture = main.querySelector('img');

  // Links that stand alone: not a word or two inside a sentence.
  const alone = a => {
    const p = a.parentElement;
    const own = (a.textContent || '').trim();
    const all = (p.textContent || '').trim();
    return (
      getComputedStyle(a).display !== 'inline' ||
      all.length - own.length < 4 ||
      p.tagName === 'LI' ||
      p.tagName === 'TD'
    );
  };
  const small = [...document.querySelectorAll('main a[href]')]
    .filter(a => rendered(a) && alone(a))
    .map(a => ({ h: a.getBoundingClientRect().height, a }))
    .filter(x => x.h < 26)
    .map(
      x => `${Math.round(x.h)}px ${(x.a.textContent || '').trim().slice(0, 40)}`
    );

  return {
    height_viewports:
      Math.round(
        (Math.max(root.scrollHeight, document.body.scrollHeight) / vh) * 10
      ) / 10,
    hscroll: root.scrollWidth > root.clientWidth + 1,
    lang: root.lang,
    h1: [...document.querySelectorAll('h1')].filter(rendered).length,
    h2: [...document.querySelectorAll('h2')].filter(rendered).length,
    words: (document.body.innerText.match(/\S+/g) || []).length,
    duplicate_ids: ids.length - new Set(ids).size,
    start: at(start),
    preview: at(preview),
    handout: at(handout),
    toc_links: tocLinks.length,
    toc_reached: tocReached,
    picture: picture
      ? {
          drawn: rendered(picture),
          loaded: picture.complete && picture.naturalWidth > 0,
        }
      : null,
    links_under_26: small,
  };
}

async function one(browser, base, kind, slug, viewport, locale) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    hasTouch: viewport.touch,
    isMobile: viewport.touch,
    deviceScaleFactor: 1,
    serviceWorkers: 'block',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(`script: ${e.message}`.slice(0, 160)));
  page.on('console', m => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`.slice(0, 160));
  });
  page.on('requestfailed', r =>
    errors.push(`request: ${r.url().replace(base, '')}`.slice(0, 160))
  );
  const out = {
    page: `${kind}/${slug}`,
    viewport: viewport.id,
    locale,
  };
  try {
    await page.addInitScript(l => {
      try {
        localStorage.setItem('gravitas_locale', l);
        localStorage.setItem('gravitas_welcome_seen_v1', '1');
        localStorage.setItem('gravitas_orientation_seen_v1', '1');
      } catch {
        /* storage unavailable */
      }
    }, locale);
    await page.goto(`${base}/teaching/${kind}/${slug}/`, { waitUntil: 'load' });
    await page.waitForSelector('main h1', {
      state: 'visible',
      timeout: 30_000,
    });
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(150);
    Object.assign(out, await page.evaluate(inPage));
    // Tab from the top of the page to each of the three actions.
    const found = {};
    await page.evaluate(() => {
      document.activeElement?.blur?.();
      window.scrollTo(0, 0);
    });
    const want = ['start', 'preview', 'handout'].filter(k => out[k]);
    for (let i = 1; i <= TAB_LIMIT && want.some(k => !(k in found)); i++) {
      await page.keyboard.press('Tab');
      const on = await page.evaluate(
        () => document.activeElement?.getAttribute('data-sweep') ?? null
      );
      if (on && !(on in found)) found[on] = i;
    }
    out.start_tabs = found.start ?? null;
    out.preview_tabs = found.preview ?? null;
    out.handout_tabs = found.handout ?? null;
  } catch (err) {
    out.error = String(err.message || err)
      .split('\n')[0]
      .slice(0, 200);
  } finally {
    out.errors = errors;
    await context.close();
  }
  return out;
}

async function main(argv) {
  const outFile = argv[0];
  if (!outFile) throw new Error('usage: sweep.mjs <output.json> [--only text]');
  const at = argv.indexOf('--only');
  const only = at >= 0 ? argv[at + 1] : null;
  const pages = [
    ...slugs('investigation').map(s => ['investigation', s]),
    ...slugs('activity').map(s => ['activity', s]),
  ].filter(([k, s]) => !only || `${k}/${s}`.includes(only));
  const server = await serveStatic({ root: ROOT, port: 0 });
  const base = server.url.replace(/\/$/, '');
  const browser = await chromium.launch();
  const version = browser.version();
  const cells = [];
  const began = new Date().toISOString();
  try {
    for (const viewport of VIEWPORTS)
      for (const locale of LOCALES)
        for (const [kind, slug] of pages) {
          const r = await one(browser, base, kind, slug, viewport, locale);
          cells.push(r);
          if (r.error)
            process.stderr.write(
              `x ${r.page} ${viewport.id} ${locale} ${r.error}\n`
            );
        }
  } finally {
    await browser.close();
    server.close();
  }
  const record = {
    measuredAt: {
      began,
      ended: new Date().toISOString(),
      node: process.version,
      chromium: version,
      commit: execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], {
        cwd: ROOT,
        encoding: 'utf8',
      }).trim(),
    },
    conditions: {
      viewports: VIEWPORTS.map(v => v.id),
      locales: LOCALES,
      pages: pages.length,
      cells: cells.length,
      serviceWorkers: 'blocked',
      server: 'tools/static-server.mjs: no compression, no caching',
      keyboard: `Tab presses from the top of the page, at most ${TAB_LIMIT}`,
    },
    cells,
  };
  writeFileSync(outFile, `${JSON.stringify(record)}\n`);
  console.log(
    `${cells.length} cells for ${pages.length} pages; wrote ${outFile}`
  );
}

await main(process.argv.slice(2));
