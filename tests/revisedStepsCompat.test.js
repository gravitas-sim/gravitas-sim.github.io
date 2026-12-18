/**
 * @jest-environment jsdom
 */
// =============================================================================
// Saved work under steps whose task changed, and the new ids they went to
// -----------------------------------------------------------------------------
// Five steps changed what they ask while they kept their ids, or were removed
// with no record: What Is a Measurement? (`twenty-marks`), Weighing the Stars
// (`which-measurement-limits-you`), Sampling a Posterior (`refuse-a-short-run`),
// The Turning Sky (`predict-tomorrow`) and The First Rung
// (`predict-the-maser-check`). Each old id is now in the lesson's `retired`
// map with its successor, the release and what the step asked in both
// languages. A progress record written under the old id (the 3.0 shape) is
// read by the current lesson: the answer is kept as an answer from an earlier
// version, named with the step it went to, and is never read as an answer to
// the new step; saving after reading loses no key. The reader and the rule are
// js/investigations/progressSchema.js and tests/taskChangeContract.test.js.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import {
  readProgress,
  writeProgress,
} from '../js/investigations/progressSchema.js';
import { earlierAnswers, wasIn } from '../js/investigations/stepView.js';
import { retiredFindings } from '../tools/authoring/retiredRules.mjs';

// [lesson, old id, successor, the 3.0 answer's saved keys and values, a step that kept its task and its answer]
const CASES = [
  [
    'what-is-a-measurement',
    'twenty-marks',
    'marks-to-a-target',
    { ':sex': '0.17', ':factor': '2.06' },
    ['predict-the-truth', 1],
  ],
  [
    'what-is-a-measurement',
    'how-many-marks-by-hand',
    'marks-for-a-target',
    { '': '64' },
    ['predict-the-truth', 1],
  ],
  [
    'what-is-a-measurement',
    'a-pointer-offset',
    'the-offset-pointer',
    { ':sex': '0.14' },
    ['predict-the-truth', 1],
  ],
  [
    'weighing-stars',
    'which-measurement-limits-you',
    'which-reading-limits-the-mass',
    { '': 1 },
    ['which-pair-is-quicker', 1],
  ],
  [
    'sampling-a-posterior',
    'refuse-a-short-run',
    'predict-which-runs-are-refused',
    { '': 2 },
    ['why-narrower', 0],
  ],
  [
    'the-turning-sky',
    'predict-tomorrow',
    'predict-tomorrow-on-two-stars',
    { '': 2 },
    ['a-sky-that-turns:none', undefined],
  ],
  [
    'the-first-rung',
    'predict-the-maser-check',
    'predict-the-maser-gap',
    { '': 0 },
    ['the-maser-check:none', undefined],
  ],
];

const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));

describe.each(CASES)(
  '%s: a 3.0 record that holds an answer under %s',
  (id, old, next, saved, [kept, keptValue]) => {
    const L = lessonOf(id);
    const key = (sid, more = '') => `${id}:${sid}${more}`;
    const responses = Object.fromEntries(
      Object.entries(saved).map(([more, v]) => [key(old, more), v])
    );
    if (keptValue !== undefined) responses[key(kept)] = keptValue;
    const SAVED = {
      schema: 2,
      lesson: id,
      stepSid: L.steps[0].sid,
      responses,
      attempts: {},
      visited: [L.steps[0].sid],
      startedAt: '2026-10-01T00:00:00.000Z',
    };
    const read = readProgress(SAVED, L);

    test('the old id is retired to the successor, which is a live step, and the old id is not', () => {
      const live = new Set(L.steps.map(s => s.sid));
      expect(live.has(old)).toBe(false);
      expect(live.has(next)).toBe(true);
      expect(L.retired[old].to).toBe(next);
      expect(L.retired[old].release).toBe('3.1');
      expect(wasIn(L.retired[old].was, 'en').length).toBeGreaterThan(20);
      expect(wasIn(L.retired[old].was, 'es').length).toBeGreaterThan(20);
    });

    test('the answer is kept as an earlier one and is not read as an answer to the new step', () => {
      for (const more of Object.keys(saved)) {
        expect(read.responses[key(old, more)]).toBeUndefined();
        expect(read.earlier.responses[key(old, more)]).toBe(saved[more]);
        expect(read.responses[key(next, more)]).toBeUndefined();
      }
      const row = earlierAnswers(L, read.earlier.responses).find(
        r => r.id === old
      );
      expect(row.r.to).toBe(next);
    });

    test('a step that kept its task keeps its answer', () => {
      if (keptValue === undefined) return;
      expect(read.responses[key(kept)]).toBe(keptValue);
    });

    test('saving after reading loses no saved key, and the next read sets the same answers aside', () => {
      const back = writeProgress({ lesson: L, ...read, depth: 'advanced' });
      expect(Object.keys(back.responses).sort()).toEqual(
        Object.keys(SAVED.responses).sort()
      );
      expect(
        Object.keys(readProgress(back, L).earlier.responses).sort()
      ).toEqual(Object.keys(read.earlier.responses).sort());
    });
  }
);

describe('the retired maps of the five lessons', () => {
  test.each([...new Set(CASES.map(c => c[0]))])(
    '%s: the author check finds nothing wrong with its retired map',
    id => {
      const L = INVESTIGATIONS.find(l => l.id === id);
      const deeper = withAllDepths(L).steps.map(s => s.sid);
      expect(retiredFindings(L, deeper)).toEqual([]);
    }
  );
});
