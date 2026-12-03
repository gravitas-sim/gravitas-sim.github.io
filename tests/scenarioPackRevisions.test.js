import { describe, test, expect } from '@jest/globals';
import { GENERATED_SCENARIOS } from '../js/scenarioPack.js';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS } from '../js/shareState.js';
import { digest } from './scenarioDigest.js';

// =============================================================================
// Packs made from a corrected scenario
// -----------------------------------------------------------------------------
// A pack made from a built-in scenario carries its settings and not its bodies,
// and opens as scenario 'None'. A pack made before a scenario was corrected
// therefore holds the old row's settings, and still builds the old world: the
// same bodies as the retained revision 1. A pack made after the correction from
// a scenario whose world is now keyed on its name (the Stellar Nursery's place
// rule) or built from a setting a pack cannot carry (the Dyson swarm's satellite
// mass) would build a different world, so those two ids are not in
// GENERATED_SCENARIOS and Studio says they are hand-built when a pack starts
// from them (studio.caution.handBuilt), never offering them as an exact copy.
// =============================================================================

const IDS = [
  'alien-dyson-swarm-collapse',
  'stellar-nursery',
  'supermassive-bh',
  'stellar-graveyard',
  'micro-bh-swarm',
  'compact-object-zoo',
  'intermediate-mass-bh',
];

describe('packs and links that name a corrected scenario', () => {
  test.each(IDS)('%s is not offered as an exact copy', id => {
    expect(GENERATED_SCENARIOS).not.toContain(id);
  });

  test.each(IDS)(
    '%s: a pack made from the old row builds revision 1, body for body',
    id => {
      // The nursery keeps its row, so revision 1's settings are the current row's.
      const row = SCENARIO_REVISIONS[id].rows?.[1] ?? SCENARIO_PRESETS[id];
      for (const seed of [1, 0x5ca1ab1e]) {
        const named = digest(id, seed, null, 1).rows;
        expect(digest('None', seed, row).rows).toEqual(named);
      }
    }
  );

  test('the nursery needs no row of its own for revision 1: only its place step differs', () => {
    expect(SCENARIO_REVISIONS['stellar-nursery'].rows).toBeUndefined();
    expect(SCENARIO_REVISIONS['stellar-nursery'].geometry[1].place).toEqual([]);
  });
});
