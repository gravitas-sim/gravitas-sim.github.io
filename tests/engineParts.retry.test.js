/**
 * @jest-environment jsdom
 */
// A part that cannot be fetched: the press is not recorded, the normal failure
// toast offers a retry that repeats the press, and nothing remembers the failure.
import { beforeAll, describe, expect, jest, test } from '@jest/globals';

let offline = true;
jest.unstable_mockModule('../js/blackHolePhysics.js', () => {
  if (offline)
    throw new TypeError('Failed to fetch dynamically imported module');
  return { blackHoleFacts: m => ({ rsKm: 2.95 * m }) };
});
const loadFailed = jest.fn();
jest.unstable_mockModule('../js/notify.js', () => ({
  announce: jest.fn(),
  toast: jest.fn(),
  loadFailed,
  refuseLink: jest.fn(),
}));

let parts;
beforeAll(async () => {
  parts = await import('../js/investigations/engineParts.js');
});
const tick = () => new Promise(r => setTimeout(r, 0));

describe('whenReady with the network down', () => {
  test('does not run the press, offers the toast, and the retry repeats the press', async () => {
    const run = jest.fn();
    parts.whenReady(['hole'], run);
    await tick();
    expect(run).not.toHaveBeenCalled();
    expect(parts.have('hole')).toBe(false);
    expect(loadFailed).toHaveBeenCalledTimes(1);
    const [retry, err] = loadFailed.mock.calls[0];
    expect(err).toBeInstanceOf(TypeError);

    // The failure is not remembered: back online, the retry fetches again.
    offline = false;
    jest.resetModules();
    retry();
    await tick();
    expect(run).toHaveBeenCalledTimes(1);
    expect(parts.have('hole')).toBe(true);
    expect(parts.holeFacts(10)).toEqual({ rsKm: 29.5 });
  });
});
