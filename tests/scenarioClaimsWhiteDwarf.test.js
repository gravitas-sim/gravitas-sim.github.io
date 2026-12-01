import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as physics from '../js/physics.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { buildAt, elementsAbout, planFor } from '../tools/scenario-review.mjs';

// =============================================================================
// White Dwarf Binary (`white-dwarf-binary`): what its card says, held to the run
// -----------------------------------------------------------------------------
// Revision 1 started the pair at 40 units a time unit relative to each other
// against an escape speed near 5, so it was unbound from the first step.
// Revision 2 starts it at 1 relative: bound for every mass the generator can
// draw (0.5 to 1.1 solar masses each), with a periapsis inside contact, so the
// pair merges on its first pass. The model moves no mass between the dwarfs,
// and a merger above 1.4 solar masses leaves a neutron star.
// =============================================================================

const ROOT = path.resolve(import.meta.dirname, '..');
const ID = 'white-dwarf-binary';
const read = f => readFileSync(path.join(ROOT, f), 'utf8');
const SEEDS = ['audit', 'audit-2', 1, 2, 3, 4, 5, 6];

describe('White Dwarf Binary: the corrected world', () => {
  test('it is revision 2 and revision 1 keeps the unbound pair', () => {
    expect(currentRevision(ID)).toBe(2);
    expect(SCENARIO_REVISIONS[ID].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[ID].geometry[1].place[0].rule.params.speed).toBe(
      20
    );
    expect(ENGINE_GEOMETRY[ID].place[0].rule.params.speed).toBe(0.5);
  });

  test.each(SEEDS)('seed %s: bound, with a periapsis inside contact', seed => {
    const settings = buildAt(ID, seed);
    const [a, b] = physics.white_dwarfs;
    const el = elementsAbout(
      b,
      { M: a.mass, x: a.pos.x, y: a.pos.y, vx: a.vel.x, vy: a.vel.y },
      settings.gravitational_constant
    );
    expect(el.bound).toBe(true);
    expect(el.a * (1 - el.e)).toBeLessThan(a.radius + b.radius);
  });

  test('they merge within 300 time units at 30, 60 and 120 frames a second, into a neutron star when above 1.4 solar masses', () => {
    for (const rate of ['30', '60', '120']) {
      const settings = buildAt(ID, 'audit');
      const [a, b] = physics.white_dwarfs;
      const total = (a.mass + b.mass) / 1000;
      const plan = planFor(settings, rate);
      while (
        physics.getSimulationTime() < 300 &&
        physics.white_dwarfs.includes(a) &&
        physics.white_dwarfs.includes(b)
      )
        for (let i = 0; i < plan.substeps; i++)
          physics.updatePhysics(plan.step);
      expect(physics.getSimulationTime()).toBeLessThan(300);
      expect(total).toBeGreaterThan(1.4);
      expect(physics.neutron_stars).toHaveLength(1);
    }
  });

  test('the card says what the world does: no accretion, a neutron star, no supernova', () => {
    for (const f of ['js/i18n/en.js', 'js/i18n/es.js']) {
      const m = new RegExp(`'scenario\\.${ID}\\.summary':\\s*'([^']*)'`).exec(
        read(f)
      )[1];
      expect(m).not.toMatch(/acreci|accretion|steals|robando/i);
      expect(m).toMatch(/1[.,]4 M☉/);
    }
  });
});
