import { describe, test, expect } from '@jest/globals';
import * as physics from '../js/physics.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';
import { allBodies, buildAt, run } from '../tools/scenario-review.mjs';

// =============================================================================
// Stellar Nursery (`stellar-nursery`): nothing starts in contact, and the card
// says what the run does
// -----------------------------------------------------------------------------
// Revision 1 started 94 pairs overlapping under the review seeds (D-R4-466-02).
// Revision 2 moves each body that starts in contact out of it (the
// `separate-overlaps` place rule, 10 units clear), changing no speed. Stars
// still merge when they touch, so nearly all have merged by t = 600: that is
// what the card now says. Revision 1 stays behind the revision gate (an empty
// `place`; the slice 5 goldens hold it).
// =============================================================================

const ID = 'stellar-nursery';

describe('Stellar Nursery: the corrected world', () => {
  test('it is revision 2 and revision 1 keeps an empty place step', () => {
    expect(currentRevision(ID)).toBe(2);
    expect(SCENARIO_REVISIONS[ID].earlier).toEqual({ 1: 'retained' });
    expect(SCENARIO_REVISIONS[ID].geometry[1].place).toEqual([]);
    expect(ENGINE_GEOMETRY[ID].place[0].rule).toEqual({
      name: 'separate-overlaps',
      params: { gap: 10 },
    });
  });

  for (const seed of ['audit', 'audit-2', 1, 2]) {
    test(`under seed ${seed} no two of the 128 bodies start in contact`, () => {
      buildAt(ID, seed);
      const all = allBodies();
      expect(all).toHaveLength(128);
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
    });
  }

  test('nearly every original body has merged by t = 600 (measured 0 or 1 of 128 under eight seeds)', () => {
    const s = buildAt(ID, 'audit');
    const before = allBodies();
    run(s, 60, 'audit', 600, () => {});
    const here = new Set(allBodies());
    expect(before.filter(b => here.has(b)).length).toBeLessThanOrEqual(5);
    expect(physics.bh_list.length).toBeGreaterThan(0);
  });
});
