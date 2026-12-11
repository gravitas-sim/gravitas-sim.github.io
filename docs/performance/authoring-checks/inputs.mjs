// Input counts for the authoring tools' panels, from the top of the page.
//
//   node docs/performance/authoring-checks/inputs.mjs <root of the tree to measure> <output.json>
//
// For each builder (the scenario studio, the investigation composer, the
// course-package builder), each width and each language, once the page's own
// checks have finished, for each panel of the aside:
//
//   aside_y      the heading's distance from the top of the aside, in pixels,
//                with nothing scrolled
//   at_rest      the heading is wholly in the first window, nothing scrolled
//   page_downs   PageDown presses, from a fresh load, until the heading is
//                wholly in the window; null if the page stops moving first (the
//                aside is a sticky column from 901 px up, and a panel low in it
//                is reached by moving focus into it, which is `tabs`)
//   tabs         Tab presses, from a fresh load, until focus is on a control
//                inside the panel; null when the panel holds no control
//
// and, where the tree has the checks line: whether the line is wholly in the
// first window, the Tab presses to its link, and whether Enter then leaves the
// checks heading wholly in the window. Every count starts from a fresh load of
// the page, because the browser remembers where focus last was and a Tab starts
// from there. Run it on the tree before the line (`git worktree add --detach
// <dir> c312c0f^`) and on the tree after, with the same tool. Nothing else may
// run in a browser at the same time.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { writeFileSync } from 'node:fs';

const [, , rootArg, outArg] = process.argv;
if (!rootArg || !outArg) throw new Error('usage: inputs.mjs <root> <out.json>');
const ROOT = path.resolve(rootArg);
const { serveStatic } = await import(
  pathToFileURL(path.join(ROOT, 'tools/static-server.mjs')).href
);

const BUILDERS = [
  { id: 'studio', url: '/studio/', prefix: 'st' },
  { id: 'composer', url: '/studio/lesson/', prefix: 'cp' },
  { id: 'course-builder', url: '/studio/course/', prefix: 'cb' },
];
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800, touch: false },
  { id: '800x900', width: 800, height: 900, touch: false },
  { id: '375x812', width: 375, height: 812, touch: true },
];
const LOCALES = ['en', 'es'];
const BOUND = 250;
const PAGE_DOWN_BOUND = 80;

/** Wait until the document has stopped scrolling. */
async function still(page) {
  let last = -1;
  for (let i = 0; i < 40; i++) {
    const y = await page.evaluate(() => window.scrollY);
    if (y === last) return;
    last = y;
    await page.waitForTimeout(60);
  }
}

const wholly = (page, selector) =>
  page.evaluate(sel => {
    const el = document.querySelector(sel);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return Math.round(r.top) >= 0 && Math.round(r.bottom) <= window.innerHeight;
  }, selector);

const server = await serveStatic({ root: ROOT, port: 0 });
const base = server.url.replace(/\/$/, '');
const browser = await chromium.launch();
const rows = [];
try {
  for (const vp of VIEWPORTS) {
    for (const locale of LOCALES) {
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
          localStorage.setItem('gravitas_welcome_seen_v1', '1');
          localStorage.setItem('gravitas_orientation_seen_v1', '1');
        } catch {
          /* storage unavailable */
        }
      }, locale);
      for (const b of BUILDERS) {
        const page = await context.newPage();
        /** A fresh load, with the page's own checks finished. */
        const fresh = async () => {
          await page.goto(base + b.url, { waitUntil: 'load' });
          await page.waitForFunction(
            ([p, l]) => {
              const s = document.getElementById(`${p}-checks-summary`);
              return (
                document.documentElement.lang === l &&
                s &&
                s.textContent.trim() &&
                !/^(Checking|Comprobando)/.test(s.textContent.trim())
              );
            },
            [b.prefix, locale],
            { timeout: 30_000 }
          );
          await page.waitForLoadState('networkidle').catch(() => {});
          await page.waitForTimeout(250);
        };
        const tabsTo = async (test, arg) => {
          for (let n = 1; n <= BOUND; n++) {
            await page.keyboard.press('Tab');
            if (await page.evaluate(test, arg)) return n;
          }
          return null;
        };
        await fresh();
        const panels = await page.evaluate(() =>
          [...document.querySelectorAll('main .ui-split-aside > section')].map(
            s => {
              const h = s.querySelector('h2');
              return { id: h.id, title: h.textContent.trim() };
            }
          )
        );
        const row = { builder: b.id, viewport: vp.id, locale, panels: [] };
        for (const [i, p] of panels.entries()) {
          await fresh();
          const geometry = await page.evaluate(id => {
            const h = document.getElementById(id);
            const aside = document.querySelector('main .ui-split-aside');
            const r = h.getBoundingClientRect();
            return {
              y: Math.round(r.top + window.scrollY),
              aside_y: Math.round(r.top - aside.getBoundingClientRect().top),
              at_rest:
                Math.round(r.top) >= 0 &&
                Math.round(r.bottom) <= window.innerHeight,
            };
          }, p.id);
          let page_downs = null;
          for (let n = 0; n <= PAGE_DOWN_BOUND; n++) {
            if (await wholly(page, `#${p.id}`)) {
              page_downs = n;
              break;
            }
            const before = await page.evaluate(() => window.scrollY);
            await page.keyboard.press('PageDown');
            await still(page);
            if ((await page.evaluate(() => window.scrollY)) === before) break;
          }
          await fresh();
          const tabs = await tabsTo(
            ([n]) =>
              document.activeElement?.closest(
                `main .ui-split-aside > section:nth-of-type(${n})`
              ) != null,
            [i + 1]
          );
          row.panels.push({ ...p, ...geometry, page_downs, tabs });
        }
        await fresh();
        const line = await page.evaluate(prefix => {
          const l = document.querySelector(`[data-checks-line="${prefix}"]`);
          if (!l) return null;
          const r = l.getBoundingClientRect();
          return {
            text: l.innerText.trim(),
            state: l.dataset.state,
            y: Math.round(r.top + window.scrollY),
            height: Math.round(r.height),
            in_first_window: r.top >= 0 && r.bottom <= window.innerHeight,
          };
        }, b.prefix);
        if (line) {
          line.tabs = await tabsTo(
            p =>
              document.activeElement?.closest(`[data-checks-line="${p}"]`) !=
              null,
            b.prefix
          );
          await page.keyboard.press('Enter');
          await still(page);
          line.enter_leaves_heading_wholly_in_window = await wholly(
            page,
            `#${b.prefix}-checks-h`
          );
        }
        row.line = line;
        rows.push(row);
        await page.close();
        process.stderr.write(`. ${b.id} ${vp.id} ${locale}\n`);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
writeFileSync(outArg, JSON.stringify({ root: ROOT, rows }, null, 1) + '\n');
