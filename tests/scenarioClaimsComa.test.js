import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { buildAt } from '../tools/scenario-review.mjs';

// =============================================================================
// Coma Cluster (`coma-cluster`): no two members start in contact
// -----------------------------------------------------------------------------
// Revision 1 drew three or four pairs of members closer than twice the drawn
// radius of 150 under the review seeds (D-R4-466-02). Revision 2 moves a member
// that starts closer than 300 units to an earlier one straight out of it, and
// draws nothing more, so the members keep their masses, their speeds and their
// count. Revision 1 stays behind the revision gate.
// =============================================================================

const ID = 'coma-cluster';

describe('Coma Cluster: the corrected world', () => {
  test('it is revision 2 and revision 1 keeps its declaration, without `apart`', () => {
    expect(currentRevision(ID)).toBe(2);
    const entry = SCENARIO_REVISIONS[ID];
    expect(entry.earlier).toEqual({ 1: 'retained' });
    expect(entry.geometry[1].steps[0].rule.params.apart).toBeUndefined();
    expect(ENGINE_GEOMETRY[ID].steps[0].rule.params.apart).toBe(300);
  });

  for (const seed of ['audit', 'audit-2', 'zwicky', 1]) {
    test(`under seed ${seed} 24 members start at least 300 units apart`, () => {
      buildAt(ID, seed);
      const g = physics.galaxies;
      expect(g).toHaveLength(24);
      let closest = Infinity;
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++)
          closest = Math.min(
            closest,
            Math.hypot(g[i].pos.x - g[j].pos.x, g[i].pos.y - g[j].pos.y)
          );
      expect(closest).toBeGreaterThanOrEqual(300 - 1e-9);
      for (const b of g) expect(closest).toBeGreaterThanOrEqual(b.radius * 2);
    });
  }

  test('the members keep the masses and speeds the draws gave them', () => {
    buildAt(ID, 'zwicky');
    const speeds = physics.galaxies.map(b => Math.hypot(b.vel.x, b.vel.y));
    expect(new Set(physics.galaxies.map(b => b.mass)).size).toBe(1);
    // The speed scale is vScale * (0.55 to 1.05) for every member.
    const ratio = Math.max(...speeds) / Math.min(...speeds);
    expect(ratio).toBeLessThan(1.05 / 0.55 + 1e-9);
  });
});
