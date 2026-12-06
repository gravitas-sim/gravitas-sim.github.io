import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { allBodies, buildAt, run } from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Two generated scenes laid out once their bodies exist: the Hungry Hungry
// Holes' square and the Supernova Remnant's expanding shell
// -----------------------------------------------------------------------------
// The Hungry Hungry Holes card says four holes at the corners of a square, pulling
// stars from a central cluster; the world drew the holes at random (the source's
// comment said the square was "handled in initialization", and nothing did it).
// The Supernova Remnant card says high-velocity debris; half of it moved inward
// and none of it was shocked outward. Revision 2 of each sets `bh_layout`
// (`square-corners`, `expanding-shell`; js/world/separate.js applyPresetLayout)
// and leaves nothing in contact. Revision 1 is the row without the layout and
// rebuilds the v3.0 world (the hashes below, taken at v4 8cb959481).
// =============================================================================

const SEEDS = ['audit', 'audit-2', 1, 2];
// Re-recorded after the pulsar status rule (D-R4-471-03): the neutron stars' flags
// are the only fields that differ from the v3.0 world these digests came from.
const V3 = {
  'hungry-hungry-holes': {
    1: { bodies: '9c0ef51e', settings: 'b5632455', n: 81 },
    audit: { bodies: 'f2df5067', settings: 'b5632455', n: 81 },
  },
  'supernova-remnant': {
    1: { bodies: '7e0c5c5b', settings: '3fc4c664', n: 208 },
    audit: { bodies: '2e45cd7d', settings: '3fc4c664', n: 208 },
  },
};

const overlaps = () => {
  const all = allBodies();
  let pairs = 0;
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++)
      if (
        Math.hypot(all[i].pos.x - all[j].pos.x, all[i].pos.y - all[j].pos.y) <
        all[i].radius + all[j].radius
      )
        pairs++;
  return pairs;
};

describe.each(Object.keys(V3))('%s: revision 2 and revision 1', id => {
  test('it is revision 2, revision 1 is the row without a layout, and the row names the layout', () => {
    expect(currentRevision(id)).toBe(2);
    expect(SCENARIO_REVISIONS[id].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[id].rows[1].bh_layout).toBeUndefined();
    expect(SCENARIO_PRESETS[id].bh_layout).toBe(
      id === 'hungry-hungry-holes' ? 'square-corners' : 'expanding-shell'
    );
  });

  test.each([1, 'audit'])(
    'a revision 1 build under seed %s rebuilds its v3.0 digest, and revision 2 is another world',
    seed => {
      const d = digest(id, seed, null, 1);
      expect({
        bodies: fnv(d.rows.join('\n')),
        settings: d.settings,
        n: d.rows.length,
      }).toEqual(V3[id][seed]);
      expect(fnv(digest(id, seed, null, 2).rows.join('\n'))).not.toBe(
        V3[id][seed].bodies
      );
    }
  );

  test.each(SEEDS)('under seed %s nothing starts in contact', seed => {
    buildAt(id, seed);
    expect(overlaps()).toBe(0);
  });

  test('a pack made from the old row builds revision 1, from the new row builds revision 2', () => {
    for (const seed of [1, 0x5ca1ab1e]) {
      expect(digest('None', seed, SCENARIO_REVISIONS[id].rows[1]).rows).toEqual(
        digest(id, seed, null, 1).rows
      );
      expect(digest('None', seed, SCENARIO_PRESETS[id]).rows).toEqual(
        digest(id, seed, null, 2).rows
      );
    }
  });
});

describe('Hungry Hungry Holes: a square of four holes and a central cluster', () => {
  test.each(SEEDS)('under seed %s', seed => {
    buildAt('hungry-hungry-holes', seed);
    const h = physics.bh_list;
    expect(h).toHaveLength(4);
    const d = [];
    for (let i = 0; i < 4; i++)
      for (let j = i + 1; j < 4; j++)
        d.push(Math.hypot(h[i].pos.x - h[j].pos.x, h[i].pos.y - h[j].pos.y));
    d.sort((a, b) => a - b);
    for (const side of d.slice(0, 4)) expect(side).toBeCloseTo(600, 6);
    for (const diag of d.slice(4))
      expect(diag).toBeCloseTo(600 * Math.SQRT2, 6);
    // Static holes ignore their velocity; the momentum balance leaves them a little.
    expect(h.every(b => Math.hypot(b.vel.x, b.vel.y) < 2)).toBe(true);
    const stars = physics.stars.map(s => Math.hypot(s.pos.x, s.pos.y)).sort();
    expect(stars).toHaveLength(50);
    // Median of the stars against half the holes' distance from the centre.
    expect(stars[25]).toBeLessThan(0.5 * 300 * Math.SQRT2);
  });
});

describe('Supernova Remnant: debris moving out from the neutron star', () => {
  test.each(SEEDS)('under seed %s', seed => {
    const s = buildAt('supernova-remnant', seed);
    const [ns] = physics.neutron_stars;
    expect(physics.neutron_stars).toHaveLength(1);
    const shell = [
      ...physics.planets,
      ...physics.gas_giants,
      ...physics.asteroids,
    ];
    expect(shell).toHaveLength(207);
    const out = shell.filter(b => {
      const rx = b.pos.x - ns.pos.x;
      const ry = b.pos.y - ns.pos.y;
      return rx * (b.vel.x - ns.vel.x) + ry * (b.vel.y - ns.vel.y) > 0;
    });
    expect(out.length).toBe(207);
    const median = () =>
      shell
        .filter(b => physics.asteroids.includes(b))
        .map(b => Math.hypot(b.pos.x - ns.pos.x, b.pos.y - ns.pos.y))
        .sort((a, b) => a - b)[100];
    const m0 = median();
    run(s, 60, seed, 20, () => {});
    expect(median()).toBeGreaterThan(2 * m0);
    expect(physics.neutron_stars).toContain(ns);
  });
});
