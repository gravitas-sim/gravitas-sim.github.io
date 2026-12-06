import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import {
  allBodies,
  buildAt,
  elementsAbout,
  yearAt,
} from '../tools/scenario-review.mjs';
import { digest, fnv } from './scenarioDigest.js';

// =============================================================================
// Sagittarius A* and the Galactic Center: stars, S2 on its published orbit, and
// names only for bodies the world holds
// -----------------------------------------------------------------------------
// Neither had a Star body (D-R4-482-02): no S-star name landed in Sagittarius A*,
// ten planets carried circumbinary names about a lone hole in the Galactic Center,
// and every orbit was circular. Revision 2 adds 20 stars to each and moves every
// body out of contact; Sagittarius A* puts S2 on the orbit of Gillessen et al.
// (2017, ApJ 837, 30, Table 3: a = 0.1255 arcsec, e = 0.8839, P = 16.00 years, at
// 8.32 kpc and 4.28 million solar masses), its distances scaled by one factor,
// (4000 / 4.28e6) ** (1/3) = 0.0978, so the 4000 solar mass hole keeps the period;
// the Galactic Center names nothing it does not hold. Revision 1 rebuilds the v3.0
// world, names included (hashes taken at v4 8cb959481).
// =============================================================================

// Re-recorded after the pulsar status rule (D-R4-471-03): the neutron stars' flags
// are the only fields that differ from the v3.0 world these digests came from.
const V3 = {
  'sagittarius-a': {
    1: { bodies: '29ef1ff4', settings: 'a2ee2f65', n: 336 },
    audit: { bodies: '147f6a3b', settings: 'a2ee2f65', n: 336 },
  },
  'galactic-center': {
    1: { bodies: '1daa7925', settings: '790ba39f', n: 162 },
    audit: { bodies: '7d826ba3', settings: '790ba39f', n: 162 },
  },
};
const SEEDS = ['audit', 'audit-2', 1, 2];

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
  test('it is revision 2 and revision 1 keeps the old row and an empty place step', () => {
    expect(currentRevision(id)).toBe(2);
    expect(SCENARIO_REVISIONS[id].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[id].rows[1].num_stars).toBeUndefined();
    expect(SCENARIO_REVISIONS[id].geometry[1].place).toEqual([]);
    expect(ENGINE_GEOMETRY[id].place[0].rule.name).toBe('separate-overlaps');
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

  test.each(SEEDS)(
    'under seed %s there are 20 stars, a 4000 solar mass hole and nothing in contact',
    seed => {
      buildAt(id, seed);
      expect(physics.stars).toHaveLength(20);
      expect(physics.bh_list[0].mass / SOLAR_MASS_UNIT).toBeCloseTo(4000, 6);
      expect(overlaps()).toBe(0);
    }
  );
});

describe('Sagittarius A*: the S-stars and S2', () => {
  test.each(SEEDS)('under seed %s the stars carry the S-star names', seed => {
    buildAt('sagittarius-a', seed);
    const names = physics.stars.map(s => s.name);
    expect(names.slice(0, 6)).toEqual(['S2', 'S12', 'S14', 'S1', 'S8', 'S13']);
    expect(names.every(n => /^S\d+$/.test(n))).toBe(true);
  });

  test.each(SEEDS)(
    'under seed %s S2 is on its scaled published orbit: 16 years within 3%, e 0.88 within 0.01',
    seed => {
      const s = buildAt('sagittarius-a', seed);
      const hole = physics.bh_list[0];
      const s2 = physics.stars.find(b => b.name === 'S2');
      const el = elementsAbout(
        s2,
        {
          M: hole.mass,
          x: hole.pos.x,
          y: hole.pos.y,
          vx: hole.vel.x,
          vy: hole.vel.y,
        },
        s.gravitational_constant
      );
      expect(el.bound).toBe(true);
      expect(Math.abs(el.e - 0.8839)).toBeLessThan(0.01);
      const years = el.period / yearAt(s.gravitational_constant);
      expect(Math.abs(years / 16 - 1)).toBeLessThan(0.03);
    }
  );

  test('the one scale factor on the card is (4000 / 4.28e6) ** (1/3), 0.098', () => {
    expect(((4000 / 4.28e6) ** (1 / 3)).toFixed(3)).toBe('0.098');
    // 0.1255 arcsec at 8.32 kpc, times the factor, in units of 0.01 AU: the
    // semi-major axis 10,210 the periapsis 1,185 is read from (1 - e = 0.1161).
    const a = 0.1255 * 8320 * (4000 / 4.28e6) ** (1 / 3) * 100;
    expect(Math.abs(a - 10210)).toBeLessThan(5);
    expect(Math.round(10210 * (1 - 0.8839))).toBe(1185);
  });
});

describe('Galactic Center: no name for a body it does not hold', () => {
  test.each(SEEDS)(
    'under seed %s no planet carries a circumbinary name',
    seed => {
      buildAt('galactic-center', seed);
      expect(physics.planets.some(p => /^Kepler-/.test(p.name))).toBe(false);
      expect(physics.stars.some(s => / [AB]$/.test(s.name))).toBe(false);
    }
  );

  test('revision 1 named ten planets for circumbinary planets', () => {
    digest('galactic-center', 'audit', null, 1);
    expect(physics.planets.filter(p => /^Kepler-/.test(p.name))).toHaveLength(
      10
    );
  });
});
