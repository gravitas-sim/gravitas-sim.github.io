import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { buildAt, elementsAbout, planFor } from '../tools/scenario-review.mjs';
import { NEUTRON_STAR_RADIUS } from '../js/engine/bodies.js';

// =============================================================================
// Neutron Star Merger (`neutron-star-collision`): what its card says, held to
// the run
// -----------------------------------------------------------------------------
// Revision 1 multiplied the card's 1.4 by SOLAR_MASS_UNIT before the
// constructor did, so each star weighed 1,400 solar masses and the pair merged
// at the first step (D-R4-465-02). Revision 2 passes solar masses, so two stars
// of 1.4 solar masses weigh 2,800 units, and starts them on a bound orbit whose
// periapsis is inside contact. Revision 1 stays behind the revision gate.
// =============================================================================

const ROOT = path.resolve(import.meta.dirname, '..');
const ID = 'neutron-star-collision';
const read = f => readFileSync(path.join(ROOT, f), 'utf8');

describe('Neutron Star Merger: the corrected world', () => {
  test('it is revision 2 and revision 1 is retained with its geometry', () => {
    expect(currentRevision(ID)).toBe(2);
    const entry = SCENARIO_REVISIONS[ID];
    expect(entry.earlier).toEqual({ 1: 'retained' });
    expect(entry.geometry[1].place[0].rule.params).toEqual({
      type: 'NeutronStar',
      x: 50,
      speed: 15,
    });
    expect(ENGINE_GEOMETRY[ID].place[0].rule.params.speed).toBe(0.75);
  });

  test('two neutron stars of 1.4 solar masses weigh 2,800 units', () => {
    buildAt(ID, 1);
    const stars = physics.neutron_stars;
    expect(stars).toHaveLength(2);
    expect(stars.map(s => s.mass)).toEqual([
      1.4 * SOLAR_MASS_UNIT,
      1.4 * SOLAR_MASS_UNIT,
    ]);
    expect(stars[0].mass + stars[1].mass).toBeCloseTo(2800, 9);
  });

  test('they start bound, with a periapsis inside contact', () => {
    const settings = buildAt(ID, 1);
    const [a, b] = physics.neutron_stars;
    const el = elementsAbout(
      b,
      { M: a.mass, x: a.pos.x, y: a.pos.y, vx: a.vel.x, vy: a.vel.y },
      settings.gravitational_constant
    );
    expect(el.bound).toBe(true);
    const periapsis = el.a * (1 - el.e);
    expect(periapsis).toBeLessThan(a.radius + b.radius);
    expect(a.radius + b.radius).toBe(2 * NEUTRON_STAR_RADIUS);
  });

  test('they merge within 200 time units at 30, 60 and 120 frames a second, after more than one step', () => {
    for (const rate of ['30', '60', '120']) {
      const settings = buildAt(ID, 1);
      const [a, b] = physics.neutron_stars;
      const plan = planFor(settings, rate);
      let steps = 0;
      while (
        physics.getSimulationTime() < 200 &&
        physics.neutron_stars.includes(a) &&
        physics.neutron_stars.includes(b)
      ) {
        physics.updatePhysics(plan.step);
        steps++;
      }
      expect(physics.getSimulationTime()).toBeLessThan(200);
      expect(steps).toBeGreaterThan(50);
    }
  });

  test('the card says what the world does and no more', () => {
    for (const f of ['js/i18n/en.js', 'js/i18n/es.js']) {
      const src = read(f);
      const m = new RegExp(`'scenario\\.${ID}\\.summary':\\s*'([^']*)'`).exec(
        src
      )[1];
      expect(m).not.toMatch(/spiral|espiral/i);
      expect(m).toMatch(/1[.,]4 M☉/);
    }
  });
});
