// =============================================================================
// The tier table is the code's: a removal cannot ship unwritten
// -----------------------------------------------------------------------------
// OFFLINE_AND_LOW_END.md ("The tier table: what each tier draws") holds a data
// block of everything the quality tier takes away from drawing and from the
// generated population. This reads that block and holds it equal to the code:
// the keys renderOverrides() and populationCaps() return, the detail cap, the
// render scale and the other tier constants. A key the code has and the table
// lacks fails here, by name, so a new removal has to be written down in the
// same change. (The one-world-at-every-tier check is tests/tierInvariance.test.js;
// COMPUTE_TIERS sizes computations, not appearance, and is tests/computeTier.test.js.)
// =============================================================================
import { describe, test, expect, afterEach } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

import {
  populationCaps,
  renderOverrides,
  renderScale,
  setTier,
  smallBodyMarks,
} from '../js/quality.js';
import { lodFor, glowStride, LOW_GLOW_DOTS } from '../js/bodyVisuals.js';
import { STARS_PER_MEGAPIXEL } from '../js/bodyDrawSky.js';
import { trailSampleInterval } from '../js/engine/state.js';
import { DRAWN } from '../js/blackHole/render.js';
import { state as appState } from '../js/appState.js';
import { Asteroid, Comet, Debris, StarObject } from '../js/physics.js';
import { setStateReference } from '../js/physics.js';
import { setBodyList, setLiveBodyCount } from '../js/engine/state.js';
import { auToSim } from '../js/constants.js';
import '../js/bodyDraw.js';

const DOC = 'OFFLINE_AND_LOW_END.md';

/** The data block between the tier-table markers, parsed. */
function readTable(
  text = readFileSync(new URL(`../${DOC}`, import.meta.url), 'utf8')
) {
  const m = text.match(
    /<!--tier-table-->\s*```json\n([\s\S]*?)```\s*<!--\/tier-table-->/
  );
  if (!m) throw new Error(`${DOC} has no tier-table data block`);
  return JSON.parse(m[1]);
}

/**
 * Compare what the code returns for a keyed object with what the table lists.
 * @returns {string[]} One sentence per difference, naming the key
 */
function keyProblems(name, tier, code, doc) {
  if (code === null || doc === null) {
    return code === doc
      ? []
      : [
          `${name}() at the ${tier} tier is ${code === null ? 'null' : 'an object'}; ${DOC} says ${doc === null ? 'null' : 'an object'}`,
        ];
  }
  const out = [];
  for (const key of Object.keys(code))
    if (!(key in doc))
      out.push(
        `${name}() at the ${tier} tier returns "${key}", which the tier table in ${DOC} does not list; add it to the table`
      );
  for (const key of Object.keys(doc))
    if (!(key in code))
      out.push(
        `the tier table in ${DOC} lists "${key}" for ${name}() at the ${tier} tier, which the code no longer returns; remove it from the table`
      );
  for (const key of Object.keys(code))
    if (key in doc && code[key] !== doc[key])
      out.push(
        `${name}() at the ${tier} tier has ${key} = ${JSON.stringify(code[key])}; the table says ${JSON.stringify(doc[key])}`
      );
  return out;
}

/**
 * The low tier's override keys that nothing reads. A value in renderOverrides()
 * that nothing asks for changes nothing, so the table must not call it an
 * effect that is off. A key is read when js/render.js asks for it through q(),
 * or when the table names the function that reads it (`renderOverridesReadBy`)
 * and the source bears that out: the function reads the key from
 * renderOverrides() and every file the table lists calls it.
 */
function unreadOverrides(table) {
  const read = path =>
    readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const source = read('js/render.js');
  setTier('low');
  const keys = Object.keys(renderOverrides());
  return keys.filter(key => {
    if (source.includes(`q('${key}')`)) return false;
    const by = table.renderOverridesReadBy?.[key];
    if (!by) return true;
    return !(
      read('js/quality.js').includes(`renderOverrides()?.${key}`) &&
      by.callers.every(file => read(file).includes(`${by.reader}()`))
    );
  });
}

const table = readTable();
afterEach(() => setTier('full'));

/** Run a read of the code at both tiers. */
const atTier = (tier, read) => {
  setTier(tier);
  return read();
};

describe('the tier table in OFFLINE_AND_LOW_END.md', () => {
  test.each(['renderOverrides', 'populationCaps'])(
    '%s matches the table at both tiers',
    name => {
      const fn = { renderOverrides, populationCaps }[name];
      const problems = ['low', 'full'].flatMap(tier =>
        keyProblems(name, tier, atTier(tier, fn), table[name][tier])
      );
      expect(problems).toEqual([]);
      if (name === 'renderOverrides')
        expect(unreadOverrides(table)).toEqual(table.renderOverridesUnread);
    }
  );

  test('the detail cap is the table’s', () => {
    // A body far larger than any threshold: the highest level the tier allows.
    const cap = tier => lodFor(1e6, { tier });
    expect({ low: cap('low'), full: cap('full') }).toEqual(table.detailCap);
    // A crowd's grant of full detail never reaches the low tier.
    expect(lodFor(1e6, { tier: 'low', crowded: true, detailed: true })).toBe(
      table.detailCap.low
    );
  });

  test('the render scale, the sky and the trail constants are the table’s', () => {
    setTier('low');
    const lowScale = renderScale(1000, 1000);
    setTier('full');
    expect({ low: lowScale, full: renderScale(1000, 1000) }).toEqual(
      table.renderScale
    );
    expect(STARS_PER_MEGAPIXEL).toMatchObject(table.starsPerMegapixel);
    expect(Object.keys(STARS_PER_MEGAPIXEL).sort()).toEqual(['full', 'low']);
    expect(LOW_GLOW_DOTS).toBe(table.glowTrailSprites.low);
    expect(glowStride(1000, 'full')).toBe(1);
    expect(Math.ceil(1000 / glowStride(1000, 'low'))).toBeLessThanOrEqual(
      table.glowTrailSprites.low
    );
    setTier('low');
    const thinLow = trailSampleInterval();
    setTier('full');
    expect(thinLow / trailSampleInterval()).toBe(table.trailSampleThinning.low);
    expect(table.trailSampleThinning.full).toBe(1);
  });

  test('the black hole renderer’s tier constants are the table’s', () => {
    expect(DRAWN.stops).toEqual(table.blackHole.stops);
    expect(DRAWN.streaks).toEqual(table.blackHole.streaks);
    expect(DRAWN.wedges).toEqual(table.blackHole.wedges);
  });

  test('comets, asteroids and debris are drawn as the table says at each tier', () => {
    setStateReference(appState);
    appState.pan = { x: 0, y: 0 };
    appState.frameOffset = { x: 0, y: 0 };
    appState.selectedObject = null;
    const sun = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
    sun.alive = true;
    setBodyList('stars', [sun]);
    setLiveBodyCount(1);
    try {
      const probes = Object.fromEntries(
        Object.entries(table.smallBodyDrawing.probes).map(([name, p]) => {
          const make = {
            Asteroid: () => new Asteroid({ x: 100, y: 0 }, { x: 0, y: 1 }, 1),
            Debris: () =>
              new Debris({ x: 100, y: 0 }, { x: 0, y: 1 }, p.fragments),
            Comet: () => {
              const c = new Comet(
                { x: auToSim(p.au ?? 1), y: 0 },
                { x: 0, y: 1 },
                0.05
              );
              c.tailLength = p.tailLength;
              return c;
            },
          }[p.family]();
          make.alive = true;
          return [name, { make, zoom: p.zoom }];
        })
      );
      const drawn = tier => {
        setTier(tier);
        return Object.fromEntries(
          Object.entries(probes).map(([name, { make, zoom }]) => {
            appState.zoom = zoom;
            const ops = {};
            const ctx = new Proxy(
              {},
              {
                get: (_, k) => {
                  // A gradient is counted as the call that made it.
                  if (
                    k === 'createRadialGradient' ||
                    k === 'createLinearGradient'
                  )
                    return () => {
                      ops[k] = (ops[k] || 0) + 1;
                      return { addColorStop() {} };
                    };
                  return () => {
                    if (k !== 'save' && k !== 'restore')
                      ops[k] = (ops[k] || 0) + 1;
                  };
                },
                set: () => true,
              }
            );
            make.draw(ctx);
            return [name, ops];
          })
        );
      };
      const got = { low: drawn('low'), full: drawn('full') };
      expect(got.low).toEqual(
        Object.fromEntries(
          Object.entries(table.smallBodyDrawing.probes).map(([n, p]) => [
            n,
            p.low,
          ])
        )
      );
      expect(got.full).toEqual(
        Object.fromEntries(
          Object.entries(table.smallBodyDrawing.probes).map(([n, p]) => [
            n,
            p.full,
          ])
        )
      );
      expect(table.smallBodyDrawing.smallBodyMarks).toEqual({
        low: atTier('low', smallBodyMarks),
        full: atTier('full', smallBodyMarks),
      });
    } finally {
      setBodyList('stars', []);
      setLiveBodyCount(0);
    }
  });

  test('an undocumented key is named in the failure', () => {
    setTier('low');
    const withFake = { ...renderOverrides(), show_fake_effect: false };
    expect(
      keyProblems('renderOverrides', 'low', withFake, table.renderOverrides.low)
    ).toEqual([expect.stringContaining('"show_fake_effect"')]);
  });
});
