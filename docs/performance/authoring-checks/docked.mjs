// What a docked strip costs a keyboard reader, against the line as built.
//
//   node docs/performance/authoring-checks/docked.mjs <root> <output.json>
//
// For each builder, window and language, once the page's checks have finished,
// Tab from the top through the page's controls (at most 250 stops) and, after
// each stop, note whether the focused control sits under the checks line. The
// line as built is in the flow of the page and covers nothing; the docked strip
// is the same line pinned to the foot of the window (the rule of captures.mjs,
// injected, no file holds it). A stop is "covered" when any part of the
// control's box is under the strip, "wholly covered" when all of it is.
//
// The windows: 1366 by 800 and 375 by 812 (the two widths), and 683 by 400 (a
// 1366 by 800 window at 200 percent zoom).
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { writeFileSync } from 'node:fs';
import { DOCKED, DOCKED_PADDED } from './docked-style.mjs';

const [, , rootArg, outArg] = process.argv;
if (!rootArg || !outArg) throw new Error('usage: docked.mjs <root> <out.json>');
const ROOT = path.resolve(rootArg);
const { serveStatic } = await import(
  pathToFileURL(path.join(ROOT, 'tools/static-server.mjs')).href
);
const BUILDERS = [
  { id: 'studio', url: '/studio/', prefix: 'st' },
  { id: 'composer', url: '/studio/lesson/', prefix: 'cp' },
  { id: 'course-builder', url: '/studio/course/', prefix: 'cb' },
];
const WINDOWS = [
  { id: '1366x800', width: 1366, height: 800, touch: false },
  { id: '683x400 (200% zoom)', width: 683, height: 400, touch: false },
  { id: '375x812', width: 375, height: 812, touch: true },
];
const LOCALES = ['en', 'es'];
const STOPS = 250;

const server = await serveStatic({ root: ROOT, port: 0 });
const base = server.url.replace(/\/$/, '');
const browser = await chromium.launch();
const rows = [];
try {
  for (const w of WINDOWS)
    for (const locale of LOCALES)
      for (const b of BUILDERS)
        for (const variant of [
          'A-line',
          'B-docked-strip',
          'B2-docked-strip-with-scroll-padding',
        ]) {
          const context = await browser.newContext({
            viewport: { width: w.width, height: w.height },
            hasTouch: w.touch,
            isMobile: w.touch,
            deviceScaleFactor: 1,
            serviceWorkers: 'block',
          });
          const page = await context.newPage();
          await page.addInitScript(l => {
            try {
              localStorage.setItem('gravitas_locale', l);
              localStorage.setItem('gravitas_welcome_seen_v1', '1');
              localStorage.setItem('gravitas_orientation_seen_v1', '1');
            } catch {
              /* storage unavailable */
            }
          }, locale);
          await page.goto(base + b.url, { waitUntil: 'load' });
          await page.waitForFunction(
            p => {
              const s = document.getElementById(`${p}-checks-summary`);
              return (
                s &&
                s.textContent.trim() &&
                !/^(Checking|Comprobando)/.test(s.textContent.trim())
              );
            },
            b.prefix,
            { timeout: 30_000 }
          );
          await page.waitForLoadState('networkidle').catch(() => {});
          if (variant !== 'A-line')
            await page.addStyleTag({
              content: variant === 'B-docked-strip' ? DOCKED : DOCKED_PADDED,
            });
          await page.waitForTimeout(300);
          await page.evaluate(() => {
            document.activeElement?.blur?.();
            window.scrollTo(0, 0);
          });
          let stops = 0;
          let covered = 0;
          let wholly = 0;
          const where = [];
          for (let n = 1; n <= STOPS; n++) {
            await page.keyboard.press('Tab');
            const r = await page.evaluate(prefix => {
              const el = document.activeElement;
              if (!el || el === document.body) return null;
              const line = document.querySelector(
                `[data-checks-line="${prefix}"]`
              );
              const a = el.getBoundingClientRect();
              const s = line.getBoundingClientRect();
              const fixed = getComputedStyle(line).position === 'fixed';
              if (!fixed || a.width === 0)
                return {
                  covered: false,
                  wholly: false,
                  id: el.id || el.tagName,
                };
              const overlap =
                Math.min(a.bottom, s.bottom) - Math.max(a.top, s.top);
              return {
                covered: overlap > 0,
                wholly: a.top >= s.top - 0.5 && a.bottom <= s.bottom + 0.5,
                id: el.id || el.tagName,
                strip: Math.round(s.height),
              };
            }, b.prefix);
            if (!r) break;
            stops = n;
            if (r.covered) {
              covered += 1;
              if (r.wholly) wholly += 1;
              if (where.length < 6) where.push(r.id);
            }
          }
          const strip = await page.evaluate(prefix => {
            const l = document.querySelector(`[data-checks-line="${prefix}"]`);
            const r = l.getBoundingClientRect();
            return {
              height: Math.round(r.height),
              fixed: getComputedStyle(l).position === 'fixed',
              document_height: document.documentElement.scrollHeight,
            };
          }, b.prefix);
          rows.push({
            window: w.id,
            locale,
            builder: b.id,
            variant,
            stops,
            covered,
            wholly_covered: wholly,
            first_covered: where,
            strip_height: strip.height,
            share_of_window: Math.round((strip.height / w.height) * 1000) / 10,
            document_height: strip.document_height,
          });
          await context.close();
          process.stderr.write(`. ${w.id} ${locale} ${b.id} ${variant}\n`);
        }
} finally {
  await browser.close();
  server.close();
}
writeFileSync(outArg, JSON.stringify({ root: ROOT, rows }, null, 1) + '\n');
