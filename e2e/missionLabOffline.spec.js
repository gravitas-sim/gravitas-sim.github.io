// The mission lab's Worker reads the planets' pack from the sidecar the Sky Lab
// also uses (js/mission/labPack.js), so a lab opened offline after the idle
// install must still solve a mission: the Worker script, its pack loader and the
// sidecar all come from the cache. One walk, no language (the Worker computes
// and has no words).

import { test, expect } from './fixtures.js';

test.use({ serviceWorkers: 'allow' });

async function waitForPrecache(page, timeout = 120_000) {
  const deadline = Date.now() + timeout;
  let last = null;
  while (Date.now() < deadline) {
    last = await page.evaluate(async () => {
      const m = await import('/js/offline.js');
      return m.cacheStatus(2000);
    });
    if (last && last.cachedCount >= last.precacheCount) return last;
    await page.waitForTimeout(500);
  }
  throw new Error(
    `The precache never completed. Last status: ${JSON.stringify(last)}`
  );
}

test('the mission lab solves a mission offline from the installed sidecar', async ({
  page,
  context,
  app,
}, testInfo) => {
  testInfo.setTimeout(180_000);
  await app.boot();
  const status = await waitForPrecache(page);
  expect(status.idleCached).toBe(status.idleCount);
  await context.setOffline(true);
  await page.goto('/mission/lab/', { waitUntil: 'domcontentloaded' });
  const answer = await page.evaluate(async () => {
    const { DEFAULT_PLAN } = await import('/js/mission/solar.js');
    const worker = new Worker('/js/mission/labWorker.js', { type: 'module' });
    return new Promise(done => {
      worker.onmessage = ({ data }) => {
        if (['result', 'error', 'refused'].includes(data.type))
          done({
            type: data.type,
            ok: data.result?.ok,
            pack: data.result?.pack,
            message: data.message,
          });
      };
      worker.postMessage({
        type: 'solve',
        id: 'offline',
        problem: { kind: 'mission', plan: DEFAULT_PLAN },
      });
    });
  });
  expect(answer.message).toBeUndefined();
  expect(answer.type).toBe('result');
  expect(answer.ok).toBe(true);
  expect(answer.pack.id).toBe('solar-system-2025-2045');
});
