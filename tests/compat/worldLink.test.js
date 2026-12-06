import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import path from 'node:path';
import { REPO, V3_COMMIT, OLD_COMMIT, archiveOld, run } from './harness.js';

// =============================================================================
// A world link made now, against the readers of 2.0.0 and 3.0
// -----------------------------------------------------------------------------
// A link now records the settings as built in `k` and, with "include the time",
// the clock in `x.clock`. Neither is a new version: an older reader ignores both
// keys and rebuilds what it rebuilt before. A link for a scenario at revision 2
// is version 3 (SCENARIO_REVISIONS.md), which an older build refuses in words.
// The readers are archived from the tags; the current build is the control.
// =============================================================================

const DIR = path.join(REPO, 'tests', 'compat', 'world-link');
const read = (tree, doc) => run(tree, 'records', 'read', { doc }, DIR);

let made;
beforeAll(() => {
  const m = run(REPO, 'records', 'make', undefined, DIR);
  expect(m).toMatchObject({ ok: true });
  made = m.value;
});

describe('the current build', () => {
  test.each(['seeded', 'pinned', 'revised'])(
    'rebuilds the %s link the sender saw: settings, bodies, clock and pause',
    which => {
      const r = read(REPO, made[which]);
      expect(r.ok && r.value.accepted).toBe(true);
      expect(r.value.value.settings).toEqual(made[which].expected.settings);
      expect(r.value.value.bodies).toEqual(made[which].expected.bodies);
    }
  );

  test('the pinned link carries the clock and opens paused; a seeded one does not', () => {
    expect(read(REPO, made.pinned).value.value).toMatchObject({
      clock: 37.5,
      paused: true,
    });
    expect(read(REPO, made.seeded).value.value.clock).toBe(0);
  });

  test('the links carry `k`, which the reader reports it saw', () => {
    for (const which of ['seeded', 'pinned', 'revised'])
      expect(read(REPO, made[which]).value.value.kept).toBe(true);
  });
});

describe.each([
  ['2.0.0', OLD_COMMIT],
  ['3.0', V3_COMMIT],
])('%s, handed what the current build writes', (name, commit) => {
  let old;
  beforeAll(() => {
    old = archiveOld(commit);
  });
  afterAll(() => old?.cleanup());

  test.each(['seeded', 'pinned'])(
    'opens the %s version 2 link and rebuilds the same settings and bodies',
    which => {
      const r = read(old.tree, made[which]);
      expect(r.ok).toBe(true);
      expect(r.value.accepted).toBe(true);
      // The settings that build knows: 2.0.0 predates a few (body_labels), and
      // the sender's own change (sim_speed) is one it must read.
      const known = Object.fromEntries(
        Object.entries(made[which].expected.settings).filter(
          ([key]) => key in r.value.value.settings
        )
      );
      expect(r.value.value.settings).toEqual(known);
      expect(r.value.value.settings.sim_speed).toBe(9);
      expect(r.value.value.bodies).toEqual(made[which].expected.bodies);
    }
  );

  test('reads the pinned link’s clock and pause, and ignores the settings as built (it has no `k`)', () => {
    expect(read(old.tree, made.pinned).value.value).toMatchObject({
      clock: 37.5,
      paused: true,
    });
  });

  test('refuses the version 3 link of a world at revision 2, in the words it already has', () => {
    const r = read(old.tree, made.revised);
    expect(r.ok).toBe(true);
    expect(r.value.accepted).toBe(false);
    expect(r.value.problems.join('; ')).toContain(
      'This link was made by a newer version of Gravitas'
    );
  });
});
