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
} from '../js/quality.js';
import { lodFor, glowStride, LOW_GLOW_DOTS } from '../js/bodyVisuals.js';
import { STARS_PER_MEGAPIXEL } from '../js/bodyDrawSky.js';
import { trailSampleInterval } from '../js/engine/state.js';
import { DRAWN } from '../js/blackHole/render.js';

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
 * The low tier's override keys that js/render.js never reads through q(): a
 * value in renderOverrides() that nothing asks for changes nothing, so the
 * table must not call it an effect that is off.
 */
function unreadOverrides() {
  const source = readFileSync(
    new URL('../js/render.js', import.meta.url),
    'utf8'
  );
  setTier('low');
  const keys = Object.keys(renderOverrides());
  return keys.filter(key => !source.includes(`q('${key}')`));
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
        expect(unreadOverrides()).toEqual(table.renderOverridesUnread);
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

  test('an undocumented key is named in the failure', () => {
    setTier('low');
    const withFake = { ...renderOverrides(), show_fake_effect: false };
    expect(
      keyProblems('renderOverrides', 'low', withFake, table.renderOverrides.low)
    ).toEqual([expect.stringContaining('"show_fake_effect"')]);
  });
});
