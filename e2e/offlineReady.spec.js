// =============================================================================
// Ready to open offline: said once, quietly, and true
// -----------------------------------------------------------------------------
// The first install of the service worker finishes some seconds after the
// lesson is usable (2 s on a fast link, over a minute on a slow one), and
// until now nothing said so. js/offline.js tells the student once, through the
// shared toast and its polite live region, when the worker that has just
// installed for the first time has taken the page and says its core files are
// all cached. This drives a real browser through that moment and then does
// what the sentence promises: cuts the network and reopens the lesson.
//
// A STAGED build, not the sources: tools/prepare-pages.mjs assembles the tree
// of the commit as the host would serve it (the manifest sealed over the
// stamped pages), and tools/static-server.mjs serves it with gzip and the
// host's cache headers on a port the OS picks. The sources server the rest of
// the suite uses re-reads files and blocks workers; neither is the install a
// student's browser makes.
//
//   - first install: the signal appears in English and in Spanish, in the
//     polite live region and as a toast, with no control to operate and no
//     focus moved; the worker's own status agrees; with the network then cut
//     the lesson reopens and the signal is not said again;
//   - axe finds nothing on the state that shows it, and the toast holds no
//     control the keyboard could land on;
//   - a browser that refuses service workers says nothing.
//
// Chromium only: the offline switch and the worker's lifetime are driven
// through Playwright's Chromium context.
// =============================================================================

import AxeBuilder from '@axe-core/playwright';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { EN } from '../js/i18n/en.js';
import { ES } from '../js/i18n/es.js';
import { preparePages } from '../tools/prepare-pages.mjs';
import { serveStatic } from '../tools/static-server.mjs';
import { test, expect } from './fixtures.js';

/* global navigator, MessageChannel */

const ROUTE = '/#investigation=keplers-laws';
const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];

let dir;
let server;

test.beforeAll(async () => {
  test.setTimeout(120_000);
  dir = mkdtempSync(join(tmpdir(), 'gravitas-offline-ready-'));
  // Whether the instructor bundle is current is judged by the release check
  // (and says so in its own words); what is staged is the tree either way.
  // GRAVITAS_STAGE_COMMIT names another commit to stage (the one before the
  // change, to see this spec fail there); the default is the tree under test.
  const staged = preparePages({
    out: join(dir, 'site'),
    commit: process.env.GRAVITAS_STAGE_COMMIT || undefined,
  });
  server = await serveStatic({
    root: staged.out,
    port: 0,
    gzip: true,
    cacheHeaders: true,
  });
});

test.afterAll(async () => {
  await new Promise(done => (server ? server.close(done) : done()));
  if (dir) rmSync(dir, { recursive: true, force: true });
});

/** The application is usable: its splash has gone and the lesson panel is up. */
async function usable(page) {
  await page.waitForFunction(() => window.splashScreenEnded === true, null, {
    timeout: 60_000,
  });
}

/**
 * A window to look through, not a pause to wait out: the page has been alive
 * for `ms`, so anything it was going to say on its own by then has been said.
 */
const observed = (page, ms) =>
  page.waitForFunction(t => performance.now() > t, ms, {
    timeout: ms + 30_000,
  });

/** Ask the worker what it holds, the way the diagnostics readout does. */
const workerStatus = page =>
  page.evaluate(
    () =>
      new Promise(resolve => {
        const worker = navigator.serviceWorker.controller;
        if (!worker) return resolve(null);
        const channel = new MessageChannel();
        channel.port1.onmessage = e => resolve(e.data);
        worker.postMessage({ type: 'status' }, [channel.port2]);
        setTimeout(() => resolve(null), 3000);
      })
  );

for (const { lang, locale, words } of [
  { lang: 'English', locale: 'en-US', words: EN['offline.ready'] },
  { lang: 'Spanish', locale: 'es-ES', words: ES['offline.ready'] },
]) {
  test.describe(`in ${lang}`, () => {
    test.use({ serviceWorkers: 'allow', locale });

    test('the first install says once that the app opens offline, and it does', async ({
      page,
      context,
    }, testInfo) => {
      testInfo.setTimeout(240_000);
      const toast = page.locator('.toast.is-visible');

      await page.goto(server.url + ROUTE);
      await usable(page);

      // The signal: a toast, said in the polite live region too.
      await expect(toast).toHaveText(words, { timeout: 120_000 });
      await expect(page.locator('#srStatus')).toHaveText(words);
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        locale.slice(0, 2)
      );

      // It asks nothing of the student: no control to operate, nothing the
      // keyboard could land on, and the focus is not where the toast is.
      await expect(toast.locator('button, a, input, [tabindex]')).toHaveCount(
        0
      );
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(
          () => document.activeElement?.closest('.toast') ?? null
        )
      ).toBeNull();

      // What it says is what the worker says.
      const status = await workerStatus(page);
      expect(status.coreComplete).toBe(true);
      expect(status.cachedCount).toBeGreaterThanOrEqual(status.coreCount);

      // No accessibility violation on the state that shows it.
      const violations = (
        await new AxeBuilder({ page }).withTags(TAGS).analyze()
      ).violations.map(v => ({
        id: v.id,
        nodes: v.nodes.slice(0, 3).map(n => n.target.join(' ')),
      }));
      expect(violations).toEqual([]);

      // The sentence is kept: with the network gone the lesson reopens, with
      // nothing failing, and the signal does not come again.
      await context.setOffline(true);
      const failed = [];
      page.on('requestfailed', r => {
        const { pathname } = new URL(r.url());
        // Chromium lets the worker's own revalidation through its offline
        // switch (the record of the offline measurements says so).
        if (!/\/sw(-manifest)?\.js$/.test(pathname)) failed.push(pathname);
      });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await usable(page);
      await expect(page.locator('#investigationPanel')).toBeVisible({
        timeout: 60_000,
      });
      await observed(page, 3000);
      await expect(page.locator('.toast.is-visible')).toHaveCount(0);
      await expect(page.locator('#srStatus')).not.toHaveText(words);
      expect(failed).toEqual([]);
    });
  });
}

test.describe('where there is no worker', () => {
  test.use({ serviceWorkers: 'block' });

  test('a browser that refuses service workers is told nothing', async ({
    page,
  }) => {
    await page.goto(server.url + ROUTE);
    await usable(page);
    // Longer than the first install takes on this link, so a signal that was
    // going to come would have.
    await observed(page, 8000);
    await expect(page.locator('.toast.is-visible')).toHaveCount(0);
    await expect(page.locator('#srStatus')).not.toHaveText(EN['offline.ready']);
  });
});
