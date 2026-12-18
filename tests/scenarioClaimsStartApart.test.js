import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { allBodies, buildAt } from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Five generated black-hole scenes that start with nothing in contact
// -----------------------------------------------------------------------------
// The Supermassive Core, the Stellar Graveyard, the Compact Object Zoo and the
// Micro BH Swarm drew their populations at random, and under the review seeds
// 3 and 4, 14 and 6, 2 and 0, and 10 and 22 pairs began overlapping
// (D-R4-482-02). Revision 2 gives each the Stellar Nursery's `separate-overlaps`
// place step (10 units clear, no speed changed, nothing more drawn); the zoo's
// three holes also weigh 6, 12 and 24 solar masses on every load. Revision 1
// stays behind the revision gate: its declaration has no placement step and the
// zoo's row has no pinned masses. The Galactic Collision joins them (3 pairs in
// contact under every seed tried, D-R4-466-02): its 972 bodies start apart.
// =============================================================================

const BODIES = {
  'supermassive-bh': 156,
  'stellar-graveyard': 229,
  'compact-object-zoo': 66,
  'micro-bh-swarm': 220,
  'galactic-collision': 972,
};
const SEEDS = ['audit', 'audit-2', 1, 2];

// The v3.0 worlds: a hash of every body (scenarioDigest) and of the settings,
// built at the base of this change (v4 8cb959481, revision 1 not yet a
// revision), under seed 1 and seed 'audit'. A link or lesson made before the
// correction means these worlds.
// Re-recorded after the pulsar status rule (D-R4-471-03): the neutron stars' flags
// are the only fields that differ from the v3.0 world these digests came from.
const V3 = {
  'supermassive-bh': {
    1: { bodies: 'ee24cbbb', settings: '62d139d3', n: 156 },
    audit: { bodies: '2a4a86ec', settings: '62d139d3', n: 156 },
  },
  'stellar-graveyard': {
    1: { bodies: 'b496f032', settings: 'b798f920', n: 229 },
    audit: { bodies: '4465b0a9', settings: 'b798f920', n: 229 },
  },
  'compact-object-zoo': {
    1: { bodies: '4ff143d6', settings: '33d383da', n: 66 },
    audit: { bodies: '4e6056b5', settings: '33d383da', n: 66 },
  },
  'micro-bh-swarm': {
    1: { bodies: '34ab87ba', settings: 'eaaf076a', n: 220 },
    audit: { bodies: '8aa2e9d3', settings: 'eaaf076a', n: 220 },
  },
  'galactic-collision': {
    1: { bodies: '7b8bd810', settings: 'fe189f37', n: 972 },
    audit: { bodies: 'e0f2a2bc', settings: 'fe189f37', n: 972 },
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

describe.each(Object.entries(BODIES))('%s starts apart', (id, count) => {
  test('it is revision 2 and revision 1 keeps an empty place step', () => {
    expect(currentRevision(id)).toBe(2);
    expect(SCENARIO_REVISIONS[id].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[id].geometry[1].place).toEqual([]);
    expect(ENGINE_GEOMETRY[id].place[0].rule).toMatchObject({
      name: 'separate-overlaps',
      params: { gap: 10 },
    });
  });

  for (const seed of SEEDS) {
    test(`under seed ${seed} the ${count} bodies start with no pair in contact`, () => {
      buildAt(id, seed);
      expect(allBodies()).toHaveLength(count);
      expect(overlaps()).toBe(0);
    });
  }

  test.each([1, 'audit'])(
    'a revision 1 build under seed %s rebuilds its v3.0 digest',
    seed => {
      const d = digest(id, seed, null, 1);
      expect({
        bodies: fnv(d.rows.join('\n')),
        settings: d.settings,
        n: d.rows.length,
      }).toEqual(V3[id][seed]);
      // The corrected world is another one.
      expect(fnv(digest(id, seed, null, 2).rows.join('\n'))).not.toBe(
        V3[id][seed].bodies
      );
    }
  );

  test('revision 1 still draws the overlapping start the old links meant', () => {
    let worst = 0;
    for (const seed of ['audit', 'audit-2']) {
      digest(id, seed, null, 1);
      worst = Math.max(worst, overlaps());
    }
    // The zoo's second seed happened to draw none; its first drew two.
    expect(worst).toBeGreaterThan(0);
    const old = digest(id, 'audit', null, 1).rows;
    const now = digest(id, 'audit', null, 2).rows;
    expect(old).not.toEqual(now);
  });
});

describe('the Compact Object Zoo pins its holes', () => {
  test.each(SEEDS)(
    'under seed %s the three holes weigh 6, 12 and 24 solar masses',
    seed => {
      buildAt('compact-object-zoo', seed);
      expect(physics.bh_list.map(b => b.mass / SOLAR_MASS_UNIT)).toEqual([
        6, 12, 24,
      ]);
    }
  );

  test('revision 1 drew the holes at the default mass', () => {
    digest('compact-object-zoo', 'audit', null, 1);
    expect(
      new Set(physics.bh_list.map(b => b.mass / SOLAR_MASS_UNIT)).size
    ).toBe(1);
  });
});
