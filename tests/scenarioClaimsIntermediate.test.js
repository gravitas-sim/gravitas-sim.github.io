import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { allBodies, buildAt } from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Intermediate Mass BH: stars around the hole, and the share stated
// -----------------------------------------------------------------------------
// The card promised "dense stellar populations" in "a globular cluster
// environment"; the world had 30 planets, 60 asteroids and no Star body, and the
// hole held 97.7% of the mass (D-R4-482-02). Revision 2 swaps the planets and
// asteroids for 90 stars (the 5 gas giants, 2 neutron stars and 8 white dwarfs
// stay), moves everything out of contact, and the card says the hole holds about
// 70% of the mass, against the 1% of a real cluster: it claims no globular-cluster
// proportions. Revision 1 rebuilds the v3.0 world (hashes taken at v4 8cb959481).
// =============================================================================

const ID = 'intermediate-mass-bh';
// Re-recorded after the pulsar status rule (D-R4-471-03): the neutron stars' flags
// are the only fields that differ from the v3.0 world these digests came from.
const V3 = {
  1: { bodies: 'd38f48c0', settings: '68fd688f', n: 106 },
  audit: { bodies: 'a26b689d', settings: '68fd688f', n: 106 },
};

describe('Intermediate Mass BH, revision 2', () => {
  test('it is revision 2, revision 1 keeps the old row and an empty place step', () => {
    expect(currentRevision(ID)).toBe(2);
    expect(SCENARIO_REVISIONS[ID].earlier).toEqual({ 1: 'retained' });
    const old = SCENARIO_REVISIONS[ID].rows[1];
    // Revision 1 had no star count of its own (the default, none).
    expect([old.num_stars, old.num_planets, old.num_asteroids]).toEqual([
      undefined,
      30,
      60,
    ]);
    expect(SCENARIO_REVISIONS[ID].geometry[1].place).toEqual([]);
    expect(ENGINE_GEOMETRY[ID].place[0].rule.name).toBe('separate-overlaps');
    expect([
      SCENARIO_PRESETS[ID].num_stars,
      SCENARIO_PRESETS[ID].num_planets,
      SCENARIO_PRESETS[ID].num_asteroids,
    ]).toEqual([90, 0, 0]);
  });

  test.each([1, 'audit'])(
    'a revision 1 build under seed %s rebuilds its v3.0 digest, and revision 2 is another world',
    seed => {
      const d = digest(ID, seed, null, 1);
      expect({
        bodies: fnv(d.rows.join('\n')),
        settings: d.settings,
        n: d.rows.length,
      }).toEqual(V3[seed]);
      expect(fnv(digest(ID, seed, null, 2).rows.join('\n'))).not.toBe(
        V3[seed].bodies
      );
    }
  );

  test.each(['audit', 'audit-2', 1, 2])(
    'under seed %s: 90 stars, a 400 solar mass hole holding about 70% of the mass, nothing in contact',
    seed => {
      buildAt(ID, seed);
      expect(physics.stars).toHaveLength(90);
      expect(physics.planets).toHaveLength(0);
      expect(physics.asteroids).toHaveLength(0);
      const [hole] = physics.bh_list;
      expect(hole.mass / SOLAR_MASS_UNIT).toBeCloseTo(400, 6);
      const rest = [
        ...physics.stars,
        ...physics.gas_giants,
        ...physics.neutron_stars,
        ...physics.white_dwarfs,
      ].reduce((s, b) => s + b.mass, 0);
      const share = hole.mass / (hole.mass + rest);
      expect(share).toBeGreaterThan(0.65);
      expect(share).toBeLessThan(0.75);
      const all = allBodies();
      let pairs = 0;
      for (let i = 0; i < all.length; i++)
        for (let j = i + 1; j < all.length; j++)
          if (
            Math.hypot(
              all[i].pos.x - all[j].pos.x,
              all[i].pos.y - all[j].pos.y
            ) <
            all[i].radius + all[j].radius
          )
            pairs++;
      expect(pairs).toBe(0);
    }
  );
});
