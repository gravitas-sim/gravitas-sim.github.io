import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import path from 'node:path';
import { REPO, V3_COMMIT, OLD_COMMIT, archiveOld, run } from './harness.js';

// =============================================================================
// A course item that names an Observatory guide, against the archived readers
// -----------------------------------------------------------------------------
// The question this answers: could a `guide` item name the ten Observatory
// guides without a format change? A course made by an older build is opened by
// that build's reader, with one `guide` item added that names `exo-star`. The
// result, for the 2.0.0 reader, the 3.0 reader and the current one:
//
//   - the reader REFUSES the pack, in words, naming the item's path and the
//     guide (it does not open it with the item silently dropped, and it does
//     not throw);
//   - it refuses it only for that item: the same pack without it is accepted.
//
// So an older build never misreads the item, and the refusal is the whole
// course, not the one item. The current build reads it the same way, because
// `GUIDES` holds the 3-D lab's and the mission lab's guides only. Reading the
// item in the current build would take a table of the Observatory guides, their
// minutes and their route in js/course/pack.js and js/course/links.js, which is
// code on the course builder's route and not the text of the item (register row
// D-R4-425-01). The course data therefore names the guide in the note of the
// dataset item it goes with, and carries no `guide` item for it.
// =============================================================================

const DIR = path.join(REPO, 'tests', 'compat', 'course-guide-item');
const READ = (tree, doc) => run(tree, 'guide-item', 'read', doc, DIR);

const BUILDS = [
  ['2.0.0', OLD_COMMIT],
  ['3.0', V3_COMMIT],
  ['the current build', null],
];

describe.each(BUILDS)(
  'a guide item naming exo-star, read by %s',
  (name, commit) => {
    let old;
    let tree;
    let made;
    beforeAll(() => {
      old = commit ? archiveOld(commit) : null;
      tree = old ? old.tree : REPO;
      const m = run(tree, 'guide-item', 'make', undefined, DIR);
      expect(m.ok).toBe(true);
      made = m.value;
    });
    afterAll(() => old?.cleanup());

    test('the course without the item is read', () => {
      const r = READ(tree, made.control);
      expect(r.ok).toBe(true);
      expect(r.value.problems).toEqual([]);
      expect(r.value.accepted).toBe(true);
    });

    test('the course with the item is refused in words that name the item and the guide, and nothing else', () => {
      const r = READ(tree, made.withGuide);
      expect(r.ok).toBe(true);
      expect(r.value.accepted).toBe(false);
      expect(r.value.problems).toHaveLength(1);
      const at = `units[0].items[${made.control.units[0].items.length}].guide`;
      expect(r.value.problems[0]).toContain(at);
      expect(r.value.problems[0]).toContain('"exo-star"');
    });
  }
);
