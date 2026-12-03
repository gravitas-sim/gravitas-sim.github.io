import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { buildAt, planFor, run } from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Black Hole Billiards: the small holes move
// -----------------------------------------------------------------------------
// The card says a few small black holes orbit a supermassive one and perturb
// each other. Static holes (the default) never move, so they could do neither:
// over 2,000 t each small hole's distance from the heavy one changed by 0
// (D-R4-482-02). Revision 2 sets `bh_behavior: 'Orbiting'` and bounds the step
// at 0.05 (the innermost small hole's period is 12.1 t: 324 steps an orbit at the
// step the page takes at 60 frames a second, 162 before). The holes then pull on
// one another and on the heavy hole and, with the default inspiral, merge into it
// one by one: all three within about 37 s of play, measured. Revision 1 is the
// row without the two settings and rebuilds the v3.0 world (hashes taken at v4
// 8cb959481).
// =============================================================================

const ID = 'black-hole-billiards';
const V3 = {
  1: { bodies: '140a019d', settings: '32d5c8b0', n: 45 },
  audit: { bodies: 'ff834745', settings: '32d5c8b0', n: 45 },
};

describe('Black Hole Billiards, revision 2', () => {
  test('it is revision 2, revision 1 is the row without the two settings, and the row sets them', () => {
    expect(currentRevision(ID)).toBe(2);
    expect(SCENARIO_REVISIONS[ID].earlier).toEqual({ 1: 'retained' });
    const old = SCENARIO_REVISIONS[ID].rows[1];
    expect(old.bh_behavior).toBeUndefined();
    expect(old.max_timestep).toBeUndefined();
    expect(SCENARIO_PRESETS[ID].bh_behavior).toBe('Orbiting');
    expect(SCENARIO_PRESETS[ID].max_timestep).toBe(0.05);
  });

  test.each([1, 'audit'])(
    'a revision 1 build under seed %s rebuilds its v3.0 digest, and revision 2 differs in its settings',
    seed => {
      const d = digest(ID, seed, null, 1);
      expect({
        bodies: fnv(d.rows.join('\n')),
        settings: d.settings,
        n: d.rows.length,
      }).toEqual(V3[seed]);
      // The bodies at t = 0 are the same; the two settings are the difference.
      expect(digest(ID, seed, null, 2).settings).not.toBe(V3[seed].settings);
    }
  );

  test.each(['audit', 'audit-2'])(
    'under seed %s the step gives 200 steps an orbit or more to the innermost small hole',
    seed => {
      const s = buildAt(ID, seed);
      const [heavy, inner] = physics.bh_list;
      const G = s.gravitational_constant;
      const r = Math.hypot(
        inner.pos.x - heavy.pos.x,
        inner.pos.y - heavy.pos.y
      );
      const period = 2 * Math.PI * Math.sqrt(r ** 3 / (G * heavy.mass));
      expect(period / planFor(s, '60').step).toBeGreaterThanOrEqual(200);
      expect(period).toBeCloseTo(12.1, 0);
    }
  );

  test.each(['audit', 'audit-2'])(
    'under seed %s the small holes orbit, change their distance by 5% or more and merge into the heavy hole within 200 t',
    seed => {
      const s = buildAt(ID, seed);
      const [heavy, ...small] = physics.bh_list;
      expect(small.map(h => h.mass / SOLAR_MASS_UNIT)).toEqual([25, 25, 25]);
      const r0 = small.map(h =>
        Math.hypot(h.pos.x - heavy.pos.x, h.pos.y - heavy.pos.y)
      );
      const peak = small.map(() => 0);
      run(s, 60, seed, 200, () => {
        small.forEach((h, i) => {
          if (!physics.bh_list.includes(h)) return;
          const r = Math.hypot(h.pos.x - heavy.pos.x, h.pos.y - heavy.pos.y);
          peak[i] = Math.max(peak[i], Math.abs(r - r0[i]) / r0[i]);
        });
      });
      for (const p of peak) expect(p).toBeGreaterThanOrEqual(0.05);
      // One hole is left, the merger of all four (the heavy hole's 2,000 plus
      // the three small ones and what they swallowed).
      expect(physics.bh_list).toHaveLength(1);
      expect(physics.bh_list[0].mass / SOLAR_MASS_UNIT).toBeGreaterThan(2075);
    }
  );
});
