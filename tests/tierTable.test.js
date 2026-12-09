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
//
// The prose under the data block (the effects table, the family table and the
// other drawers) states more than the data block does. What a test here holds is
// named in the last describe, "the prose rows"; what is read from a drawer's
// source rather than run is said there too.
// =============================================================================
/* global window */
import { describe, test, expect, afterEach, beforeEach } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

import {
  populationCaps,
  renderOverrides,
  renderScale,
  setTier,
  smallBodyMarks,
} from '../js/quality.js';
import {
  lodFor,
  glowStride,
  LOW_GLOW_DOTS,
  LOD_POINT_MAX_PX,
  LOD_SHADED_MAX_PX,
  CROWD_SOFT_START,
  DISPLAY_MIN_PX,
  DISPLAY_MIN_PX_CROWDED,
  displayFactorFor,
  clearVisualCaches,
} from '../js/bodyVisuals.js';
import {
  STARS_PER_MEGAPIXEL,
  CROWD_DETAIL_CAP,
  CROWD_TRAIL_BODIES,
  setBloomLayer,
} from '../js/bodyDrawSky.js';
import { NOTES } from '../js/sonify/series.js';
import { Planet, StarObject, stars, setStateReference } from '../js/physics.js';
import '../js/bodyDraw.js';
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

// --- The prose rows ---------------------------------------------------------------

/** A context that records every call; the drawers are asked, not rendered. */
function recorder() {
  const calls = [];
  const gradient = { addColorStop: () => {} };
  return new Proxy(
    { calls },
    {
      get(target, p) {
        if (p in target) return target[p];
        if (p === 'canvas') return { width: 800, height: 600 };
        return () => {
          calls.push(String(p));
          if (/Gradient$/.test(String(p))) return gradient;
          if (p === 'measureText') return { width: 10 };
          return undefined;
        };
      },
      set() {
        return true;
      },
    }
  );
}

const source = file =>
  readFileSync(new URL(`../js/${file}`, import.meta.url), 'utf8');

describe('the prose rows of the tier table', () => {
  const view = { paused: true, zoom: 1, pan: { x: 0, y: 0 }, frame_count: 0 };
  beforeEach(() => {
    setStateReference(view);
    stars.length = 0;
    clearVisualCaches();
    setBloomLayer(null);
  });
  afterEach(() => {
    stars.length = 0;
    setBloomLayer(null);
    delete window.devicePixelRatio;
  });

  /** What a drawer paints into the bloom layer for a body drawn `px` wide. */
  const bloomed = (body, px, family) => {
    const layer = recorder();
    setBloomLayer(() => layer);
    view.zoom = px / (body.radius * displayFactorFor(family));
    body.draw(recorder());
    return layer.calls.length;
  };

  test('the level boundaries are 3 and 10 px, and the low tier stops at shaded', () => {
    expect([LOD_POINT_MAX_PX, LOD_SHADED_MAX_PX]).toEqual([3, 10]);
    const level = (px, tier) => lodFor(px, { tier });
    expect(level(2.99, 'full')).toBe('point');
    expect(level(3, 'full')).toBe('shaded');
    expect(level(9.99, 'full')).toBe('shaded');
    expect(level(10, 'full')).toBe('detailed');
    expect(level(10, 'low')).toBe('shaded');
    expect(level(2.99, 'low')).toBe('point');
  });

  test('a crowd is 200 bodies or more: points to 10 px, shaded above, 16 granted detail at the full tier, 12 trails', () => {
    expect(CROWD_SOFT_START).toBe(200);
    expect(CROWD_DETAIL_CAP).toBe(16);
    expect(CROWD_TRAIL_BODIES).toBe(12);
    const crowded = (px, tier, detailed = false) =>
      lodFor(px, { tier, crowded: true, detailed });
    expect(crowded(10, 'full')).toBe('point');
    expect(crowded(10.5, 'full')).toBe('shaded');
    expect(crowded(10.5, 'full', true)).toBe('detailed');
    expect(crowded(10.5, 'low', true)).toBe('shaded');
  });

  test('the backing store is 0.7 at the low tier with no ratio or budget, and the ratio up to the budget at the full tier', () => {
    window.devicePixelRatio = 2;
    setTier('low');
    expect(renderScale(1000, 1000)).toBe(0.7);
    expect(renderScale(4000, 4000)).toBe(0.7);
    expect(0.7 ** 2).toBeCloseTo(0.49, 10);
    setTier('full');
    // The ratio where it fits the budget (4.2 million pixels) ...
    expect(renderScale(1000, 1000)).toBe(2);
    // ... and the budget where it does not, never below 1.
    expect(renderScale(2000, 1500)).toBeCloseTo(Math.sqrt(4.2e6 / 3e6), 10);
    expect(renderScale(4000, 4000)).toBe(1);
  });

  test('a planet’s halo is drawn at the full tier and never at the low tier (its 1 px test is always met: a planet is drawn at 1.35 px at least)', () => {
    expect(DISPLAY_MIN_PX_CROWDED).toBeGreaterThan(1);
    expect(DISPLAY_MIN_PX).toBeGreaterThan(DISPLAY_MIN_PX_CROWDED);
    stars.push(new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1));
    const planet = new Planet({ x: 200, y: 0 }, { x: 0, y: 0 }, 1);
    setTier('full');
    for (const px of [0.2, 1.5, 12])
      expect(bloomed(planet, px, 'Planet')).toBeGreaterThan(0);
    setTier('low');
    for (const px of [0.2, 12, 40])
      expect(bloomed(planet, px, 'Planet')).toBe(0);
  });

  test('a star’s corona is drawn from the shaded level (3 px) up, at both tiers', () => {
    const star = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
    stars.push(star);
    // The drawer also tests for over 2 px, which the shaded level always exceeds.
    expect(LOD_POINT_MAX_PX).toBeGreaterThan(2);
    for (const tier of ['full', 'low']) {
      setTier(tier);
      expect(bloomed(star, 2.9, 'Star')).toBe(0);
      expect(bloomed(star, 3.5, 'Star')).toBeGreaterThan(0);
      expect(bloomed(star, 40, 'Star')).toBeGreaterThan(0);
    }
  });

  test('the other drawers’ tier numbers are the prose’s (read from their source, as the unread overrides are)', () => {
    // The sound map of a plot: an exported constant.
    expect(NOTES).toEqual({ full: 48, low: 24 });
    // The lesson wave-front rings: the newest 4 crests and a 1 px line at the
    // low tier, every crest and 1.4 px at the full tier (js/render.js).
    const render = source('render.js');
    expect(render).toMatch(/lean \? crests\.slice\(-4\) : crests/);
    expect(render).toMatch(/lineWidth = lean \? 1 : 1\.4/);
    expect(render).toMatch(/lean = q\('quality_tier'\) === 'low'/);
    // The gravitational-wave lab: 26 rings and 16 ring particles, halved at
    // the low tier (js/gwWidgets.js).
    const lab = source('gwWidgets.js');
    expect(lab).toMatch(/const MAX_RINGS = 26;/);
    expect(lab).toMatch(/const RING_PARTICLES = 16;/);
    expect(lab).toMatch(/'low' \? Math\.round\(MAX_RINGS \/ 2\) : MAX_RINGS/);
    expect(lab).toMatch(/'low' \? RING_PARTICLES \/ 2 : RING_PARTICLES/);
    // The black hole's jet knots: 3 a jet, none at the low tier.
    const hole = source('blackHole/render.js');
    expect(hole).toMatch(/if \(tier === 'low'\) return;\s*const knots = 3;/);
  });
});
