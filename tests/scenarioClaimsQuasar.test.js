import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { buildAt, elementsAbout, run } from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Quasar Cannon: the stars start at 0.7 of the circular speed and fall in
// -----------------------------------------------------------------------------
// The card said stars spiral inward; they started at the circular speed (1.00,
// eccentricity under 0.005) and none did (D-R4-482-02). Revision 2 starts each
// of the 50 stars where it was at 0.7 of the circular speed about the hole (the
// `slow-orbits` rule: an ellipse whose periapsis is about half its start), and
// the card says so. All 50 are absorbed by t = 563 (about 160 s of play at 60
// frames a second), half within about a minute. Revision 1 rebuilds the v3.0
// world (hashes taken at v4 8cb959481).
// =============================================================================

const ID = 'quasar-cannon';
const V3 = {
  1: { bodies: '1cce4d04', settings: '8272b721', n: 78 },
  audit: { bodies: 'd3d660e1', settings: '8272b721', n: 78 },
};

describe('Quasar Cannon, revision 2', () => {
  test('it is revision 2, revision 1 keeps an empty declaration, and the entry names the rule', () => {
    expect(currentRevision(ID)).toBe(2);
    expect(SCENARIO_REVISIONS[ID].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[ID].geometry[1].place).toEqual([]);
    expect(ENGINE_GEOMETRY[ID].steps[0].rule).toEqual({
      name: 'slow-orbits',
      params: { fraction: 0.7 },
    });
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
    'under seed %s every star starts at 0.7 of the circular speed, where it was, and the hole is a billion solar masses',
    seed => {
      const s = buildAt(ID, seed);
      const hole = physics.bh_list[0];
      expect(hole.mass / SOLAR_MASS_UNIT).toBeCloseTo(1e9, -2);
      expect(physics.stars).toHaveLength(50);
      const c = {
        M: hole.mass,
        x: hole.pos.x,
        y: hole.pos.y,
        vx: hole.vel.x,
        vy: hole.vel.y,
      };
      for (const star of physics.stars) {
        const el = elementsAbout(star, c, s.gravitational_constant);
        // The momentum balance moves each speed a little.
        expect(el.v / Math.sqrt(el.mu / el.r)).toBeGreaterThan(0.69);
        expect(el.v / Math.sqrt(el.mu / el.r)).toBeLessThan(0.71);
        expect(el.bound).toBe(true);
      }
    }
  );

  test.each(['audit', 'audit-2'])(
    'under seed %s fewer than 10 of the 50 stars are left at 500 t',
    seed => {
      const s = buildAt(ID, seed);
      run(s, 60, seed, 500, () => {});
      expect(physics.stars.length).toBeLessThan(10);
    }
  );
});
