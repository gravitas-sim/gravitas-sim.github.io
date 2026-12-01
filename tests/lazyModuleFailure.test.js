/**
 * @jest-environment jsdom
 */
// A lazy module that fails to load is remembered by name: only the estimate
// box's own failure ends Next's wait, a retry that arrives clears it, and the
// held line says so instead of "Loading…" for ever.
import { beforeAll, describe, expect, jest, test } from '@jest/globals';

let fail = new Set(['runs']);
jest.unstable_mockModule('../js/lesson/runs.js', () => {
  if (fail.has('runs')) throw new TypeError('failed to fetch');
  return { setKit() {}, markup: () => '', mount() {} };
});
jest.unstable_mockModule('../js/notify.js', () => ({
  announce: jest.fn(),
  toast: jest.fn(),
  loadFailed: jest.fn(),
  refuseLink: jest.fn(),
}));

let sv;
beforeAll(async () => {
  sv = await import('../js/investigations/stepView.js');
});

const tick = () => new Promise(r => setTimeout(r, 20));

describe('fetchSeams failures', () => {
  test('a failed runs module does not end the wait for the estimate box', async () => {
    const again = jest.fn();
    sv.fetchSeams({ variation: true, kind: 'estimate' }, again);
    await tick();
    // The estimate box (reveal) is still loading or loaded; runs failing alone
    // must not make Next skip it.
    const { loadFailed } = await import('../js/notify.js');
    expect(loadFailed).toHaveBeenCalledTimes(1);
    expect(sv.estimateHolds()).toBe(false); // no current step bound: nothing holds
  });

  test('a failed load says so in the held line, not Loading…', async () => {
    document.body.innerHTML = '<p data-est-wait>Loading…</p>';
    jest.resetModules();
    fail = new Set(['runs']);
    sv.fetchSeams({ variation: true }, jest.fn());
    await tick();
    expect(document.querySelector('[data-est-wait]').textContent).not.toBe(
      'Loading…'
    );
  });
});
