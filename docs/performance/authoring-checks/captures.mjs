// The pictures of docs/captures/authoring-checks/: the checks line on the three
// builders as they were before it, as built (A) and as a docked strip (B), and
// the states the row lists (the author preview, the assignment builder, the
// conflict dialogs).
//
//   node docs/performance/authoring-checks/captures.mjs <root after> <root before> <output directory> [builders|states]
//
// <root before> is a tree of the commit before the line (`git worktree add
// --detach <dir> c312c0f^`). The docked strip is drawn by injecting a style rule
// into the page as it is; no file holds it. Each shot is the first window, at
// 1366 by 800 and 375 by 812, in English and Spanish, in the Midnight and
// Daylight themes, service workers blocked, scale 1. Run it with nothing else
// running in a browser.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { DOCKED } from './docked-style.mjs';

const [, , afterArg, beforeArg, outArg, only] = process.argv;
if (!afterArg || !beforeArg || !outArg)
  throw new Error('usage: captures.mjs <root after> <root before> <out dir>');
const serve = async root => {
  const { serveStatic } = await import(
    pathToFileURL(path.join(path.resolve(root), 'tools/static-server.mjs')).href
  );
  return serveStatic({ root: path.resolve(root), port: 0 });
};

const BUILDERS = [
  { id: 'studio', url: '/studio/', prefix: 'st' },
  { id: 'composer', url: '/studio/lesson/', prefix: 'cp' },
  { id: 'course-builder', url: '/studio/course/', prefix: 'cb' },
];
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800, touch: false },
  { id: '375x812', width: 375, height: 812, touch: true },
];
const LOCALES = ['en', 'es'];
const THEMES = ['midnight', 'daylight'];

const out = path.resolve(outArg);
for (const d of ['before', 'A-line', 'B-docked-strip', 'states'])
  mkdirSync(path.join(out, d), { recursive: true });
const after = await serve(afterArg);
const before = await serve(beforeArg);
const browser = await chromium.launch();
const manifest = [];

async function open(base, url, vp, locale, theme, ready) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    hasTouch: vp.touch,
    isMobile: vp.touch,
    deviceScaleFactor: 1,
    serviceWorkers: 'block',
  });
  const page = await context.newPage();
  await page.addInitScript(
    ([l, th]) => {
      try {
        localStorage.setItem('gravitas_locale', l);
        localStorage.setItem('gravitas_theme', th);
        localStorage.setItem('gravitas_welcome_seen_v1', '1');
        localStorage.setItem('gravitas_orientation_seen_v1', '1');
      } catch {
        /* storage unavailable */
      }
    },
    [locale, theme]
  );
  await page.goto(base + url, { waitUntil: 'load' });
  await ready(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(400);
  return { context, page };
}

/** The application's opening screen has gone. */
const afterSplash = p =>
  p.waitForFunction(() => window.splashScreenEnded === true, null, {
    timeout: 60_000,
  });

const settledChecks = prefix => page =>
  page.waitForFunction(
    p => {
      const s = document.getElementById(`${p}-checks-summary`);
      return (
        s &&
        s.textContent.trim() &&
        !/^(Checking|Comprobando)/.test(s.textContent.trim())
      );
    },
    prefix,
    { timeout: 30_000 }
  );

async function shot(page, dir, name) {
  const file = path.join(out, dir, `${name}.png`);
  await page.screenshot({ path: file });
  manifest.push(`${dir}/${name}.png`);
}

try {
  for (const vp of VIEWPORTS)
    for (const locale of LOCALES)
      for (const theme of THEMES)
        for (const b of only === 'states' ? [] : BUILDERS) {
          const name = `${b.id}-${vp.id}-${locale}-${theme}`;
          const ready = settledChecks(b.prefix);
          {
            const { context, page } = await open(
              before.url.replace(/\/$/, ''),
              b.url,
              vp,
              locale,
              theme,
              ready
            );
            await shot(page, 'before', name);
            await context.close();
          }
          {
            const { context, page } = await open(
              after.url.replace(/\/$/, ''),
              b.url,
              vp,
              locale,
              theme,
              ready
            );
            await shot(page, 'A-line', name);
            await page.addStyleTag({ content: DOCKED });
            await page.waitForTimeout(150);
            await shot(page, 'B-docked-strip', name);
            await context.close();
          }
          process.stderr.write(`. ${name}\n`);
        }

  // The states the row lists, from the tree as it is.
  const base = after.url.replace(/\/$/, '');
  for (const vp of VIEWPORTS)
    for (const locale of LOCALES)
      for (const theme of only === 'builders' ? [] : THEMES) {
        const name = `${vp.id}-${locale}-${theme}`;
        {
          const { context, page } = await open(
            base,
            '/?author=tides&step=3',
            vp,
            locale,
            theme,
            async p => {
              await afterSplash(p);
              await p.waitForFunction(
                () =>
                  document.getElementById('investigationAuthorStep')?.value ===
                  '3',
                null,
                { timeout: 60_000 }
              );
            }
          );
          await shot(page, 'states', `author-preview-tides-step-3-${name}`);
          await context.close();
        }
        {
          const { context, page } = await open(
            base,
            '/?assign=tides',
            vp,
            locale,
            theme,
            async p => {
              await afterSplash(p);
              await p.waitForFunction(
                () => document.getElementById('assignName'),
                null,
                { timeout: 60_000 }
              );
            }
          );
          await shot(page, 'states', `assign-tides-${name}`);
          await context.close();
        }
        process.stderr.write(`. states ${name}\n`);
      }

  // The conflict dialog of each builder, at the window a builder edits in.
  if (only !== 'builders') {
    const vp = VIEWPORTS[0];
    const starts = {
      studio: async page => {
        await page.locator('#st-from').selectOption('star-cluster');
        await page.locator('#st-from-go').click();
        await page.locator('#st-seed').fill('5');
        await page.keyboard.press('Tab');
      },
      composer: async page => {
        await page.locator('#cp-seed').fill('7');
        await page.keyboard.press('Tab');
      },
      'course-builder': async page => {
        await page.locator('#cb-version').fill('1.0.1');
        await page.keyboard.press('Tab');
      },
    };
    const theirs = {
      studio: d => ({ ...d, seed: 6 }),
      composer: d => ({ ...d, seed: 8 }),
      'course-builder': d => ({ ...d, version: '1.0.2' }),
    };
    for (const locale of LOCALES)
      for (const b of BUILDERS) {
        const { context, page } = await open(
          after.url.replace(/\/$/, ''),
          b.url,
          vp,
          locale,
          'midnight',
          settledChecks(b.prefix)
        );
        await starts[b.id](page);
        const mine = JSON.parse(
          await page.locator('#st-raw-text').inputValue()
        );
        await page.locator(`#${b.prefix}-file`).setInputFiles({
          name: 'theirs.json',
          mimeType: 'application/json',
          buffer: Buffer.from(JSON.stringify(theirs[b.id](mine), null, 2)),
        });
        await page
          .locator(`#${b.prefix}-conflict`)
          .waitFor({ state: 'visible' });
        await page.waitForTimeout(200);
        await shot(
          page,
          'states',
          `conflict-dialog-${b.id}-${vp.id}-${locale}-midnight`
        );
        await context.close();
      }
  }
} finally {
  await browser.close();
  after.close();
  before.close();
}
