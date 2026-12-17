// The mission lab's Worker reads the planets' pack from the Sky Lab's sidecar
// (sky/ephemeris.json) and no longer imports the module that holds the same
// pack (js/data/ephemeris/solarSystem2025.js), which saved the second 107 KB
// copy in the lab's bundle and in the idle install. These checks hold that the
// two are the same numbers, that the lab computes the same answer from either,
// that the Worker's import graph no longer reaches the module, and that the
// sidecar is installed for an offline first open of the lab.

import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { URL } from 'node:url';
import { PACK, DATA } from '../js/data/ephemeris/solarSystem2025.js';
import { createEphemeris } from '../js/mission/ephemeris.js';
import { computeMission, DEFAULT_PLAN } from '../js/mission/solar.js';
import { PACK_URL, loadPack, pack, usePack } from '../js/mission/labPack.js';
import { EPHEMERIS_URL } from '../js/kernels/sky/packs.js';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const sidecar = JSON.parse(read('sky/ephemeris.json'));
const canonical = o =>
  createHash('sha256').update(JSON.stringify(o)).digest('hex');

describe('the sidecar is the module’s pack', () => {
  test('the same record and the same coefficients, by hash and by value', () => {
    expect(canonical(sidecar.pack)).toBe(canonical(PACK));
    expect(canonical(sidecar.data)).toBe(canonical(DATA));
    expect(sidecar.pack).toEqual(PACK);
    expect(sidecar.data).toEqual(DATA);
  });

  test('the lab and the Sky Lab name the same file', () => {
    expect(PACK_URL).toBe(EPHEMERIS_URL);
  });

  test('a mission is computed to the same bits from either', () => {
    const a = computeMission(createEphemeris(PACK, DATA), DEFAULT_PLAN);
    const b = computeMission(
      createEphemeris(sidecar.pack, sidecar.data),
      DEFAULT_PLAN
    );
    expect(a.ok).toBe(true);
    expect(JSON.stringify(b)).toBe(JSON.stringify(a));
  });
});

describe('the Worker’s loader', () => {
  test('fetches the sidecar once and holds it', async () => {
    usePack(null);
    const asked = [];
    const fetchImpl = async url => {
      asked.push(url);
      return { ok: true, status: 200, json: async () => sidecar };
    };
    expect(() => pack()).toThrow(/not loaded/);
    const [one, two] = await Promise.all([
      loadPack(fetchImpl),
      loadPack(fetchImpl),
    ]);
    expect(asked).toEqual([PACK_URL]);
    expect(one).toBe(two);
    expect(pack()).toBe(one);
    usePack(null);
  });

  test('a failed fetch is an error and the next call tries again', async () => {
    usePack(null);
    await expect(
      loadPack(async () => ({ ok: false, status: 404 }))
    ).rejects.toThrow(/HTTP 404/);
    const file = await loadPack(async () => ({
      ok: true,
      json: async () => sidecar,
    }));
    expect(file.pack.id).toBe(PACK.id);
    usePack(null);
  });
});

describe('the lab no longer carries the module', () => {
  const importsOf = src =>
    [...src.matchAll(/(?:from\s+|import\s*\(\s*)['"](\.[^'"]+)['"]/g)].map(
      m => m[1]
    );
  test('no module the Worker reaches imports the pack module', () => {
    const seen = new Set();
    const queue = ['js/mission/labWorker.js'];
    while (queue.length) {
      const file = queue.pop();
      if (seen.has(file)) continue;
      seen.add(file);
      for (const spec of importsOf(read(file))) {
        const next = new URL(spec, `file:///${file}`).pathname.slice(1);
        expect(next).not.toBe('js/data/ephemeris/solarSystem2025.js');
        if (next.endsWith('.js')) queue.push(next);
      }
    }
    expect(seen.has('js/mission/labPack.js')).toBe(true);
    expect(seen.has('js/data/ephemeris/solarSystem2025Check.js')).toBe(true);
  });

  test('the sidecar is in the idle install and the module is not installed', () => {
    const manifest = read('sw-manifest.js');
    const tier = name =>
      new RegExp(`__GRAVITAS_PRECACHE_${name} = \\[([\\s\\S]*?)\\];`).exec(
        manifest
      )[1];
    expect(tier('IDLE')).toContain("'./sky/ephemeris.json'");
    for (const name of ['CORE', 'OPTIONAL', 'IDLE'])
      expect(tier(name)).not.toContain('solarSystem2025.js');
  });
});
