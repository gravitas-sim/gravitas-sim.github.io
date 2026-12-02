import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import {
  allBodies,
  buildAt,
  elementsAbout,
  run,
} from '../tools/scenario-review.mjs';

// =============================================================================
// Alien Dyson Swarm Collapse (`alien-dyson-swarm-collapse`): a swarm of
// satellites about a heavy hole, none in contact, about half falling in
// -----------------------------------------------------------------------------
// Revision 1 built 100 stars, 15 planets, 2 giants and 10 asteroids about a
// 1 solar mass hole with 150 pairs overlapping at the start (D-R4-466-02).
// Revision 2 builds 150 satellites of 0.001 solar masses from the micro-star
// generator about a 2,000 solar mass hole. Revision 1's row stays behind the
// revision gate.
// =============================================================================

const ID = 'alien-dyson-swarm-collapse';
const asPoint = b => ({
  M: b.mass,
  x: b.pos.x,
  y: b.pos.y,
  vx: b.vel.x,
  vy: b.vel.y,
});

describe('Alien Dyson Swarm Collapse: the corrected world', () => {
  test('it is revision 2 and revision 1 keeps its whole row', () => {
    expect(currentRevision(ID)).toBe(2);
    const entry = SCENARIO_REVISIONS[ID];
    expect(entry.earlier).toEqual({ 1: 'retained' });
    expect(entry.rows[1]).toMatchObject({
      bh_mass: 1,
      num_stars: 100,
      placement: 'Circular',
    });
    expect(entry.rows[1].num_micro_stars).toBeUndefined();
    expect(SCENARIO_PRESETS[ID]).toMatchObject({
      bh_mass: 2000,
      num_micro_stars: 150,
      micro_star_mass: 0.001,
    });
  });

  for (const seed of ['audit', 'audit-2']) {
    describe(`seed ${seed}`, () => {
      test('150 satellites of 0.001 solar masses, none in contact, all bound to the hole', () => {
        const s = buildAt(ID, seed);
        const [hole] = physics.bh_list;
        expect(physics.bh_list).toHaveLength(1);
        expect(hole.mass / SOLAR_MASS_UNIT).toBe(2000);
        const swarm = allBodies().filter(b => b !== hole);
        expect(swarm).toHaveLength(150);
        for (const b of swarm)
          expect(b.mass / SOLAR_MASS_UNIT).toBeCloseTo(0.001, 9);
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
        const G = s.gravitational_constant;
        expect(
          swarm.filter(b => elementsAbout(b, asPoint(hole), G).bound)
        ).toHaveLength(150);
      });

      test('about half the swarm falls into the hole within 100 time units', () => {
        const s = buildAt(ID, seed);
        const [hole] = physics.bh_list;
        const swarm = allBodies().filter(b => b !== hole);
        run(s, 60, seed, 100, () => {});
        const here = new Set(allBodies());
        const fell = swarm.filter(b => !here.has(b)).length / swarm.length;
        // Measured 0.48 and 0.53 at t = 100, and 0.49 to 0.54 at t = 3,000, under the two review seeds.
        expect(fell).toBeGreaterThan(0.4);
        expect(fell).toBeLessThan(0.6);
      });
    });
  }
});
