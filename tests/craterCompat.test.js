/**
 * @jest-environment jsdom
 */
// =============================================================================
// Saved work under the step What a Crater Diameter Is Worth retired
// -----------------------------------------------------------------------------
// A progress record made when `the-budget` asked for the two terms at the one
// setting the circle started at (answers 1.6 and 5.0) is read by the revised
// lesson: the answers under the retired step are kept as answers from an earlier
// version, named with the step they went to, and never read as an answer to a
// live step; the prediction that was reworded, and the steps that kept their
// task, keep their answers; and saving after reading loses no key. The first
// two crater lessons change no step id. The reader and the rule are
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

const P = 'what-a-crater-diameter-is-worth';
const record = (lesson, stepSid, responses) => ({
  schema: 2,
  lesson,
  stepSid,
  responses,
  attempts: {},
  visited: [stepSid],
  startedAt: '2026-10-01T00:00:00.000Z',
});
const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));

describe('What a Crater Diameter Is Worth', () => {
  const L = lessonOf(P);
  const SAVED = record(P, 'the-correction', {
    [`${P}:read-the-diameter:D`]: '112.0',
    [`${P}:largest-term-predict`]: 2,
    [`${P}:the-budget:fit`]: '1.6',
    [`${P}:the-budget:rim`]: '5.0',
    [`${P}:the-correction:D`]: '101.1',
  });
  const read = readProgress(SAVED, L);

  test('the two answers under the retired step are set aside; the prediction and the other steps keep theirs', () => {
    expect(read.responses[`${P}:largest-term-predict`]).toBe(2);
    expect(read.responses[`${P}:read-the-diameter:D`]).toBe('112.0');
    expect(read.responses[`${P}:the-correction:D`]).toBe('101.1');
    expect(read.responses[`${P}:the-budget:fit`]).toBeUndefined();
    expect(read.responses[`${P}:the-budget:rim`]).toBeUndefined();
    expect(Object.keys(read.earlier.responses).sort()).toEqual([
      `${P}:the-budget:fit`,
      `${P}:the-budget:rim`,
    ]);
  });

  test('each earlier answer names the step it went to and says in both languages what it asked', () => {
    const rows = earlierAnswers(L, read.earlier.responses);
    expect(rows.map(r => [r.id, r.r.to])).toEqual([
      ['the-budget', 'the-budget-by-setting'],
    ]);
    expect(L.steps.map(s => s.sid)).toContain(rows[0].r.to);
    expect(wasIn(rows[0].r.was, 'en')).toMatch(/5 percent it starts at/);
    expect(wasIn(rows[0].r.was, 'es')).toMatch(/5 por ciento/);
  });

  test('saving after reading loses no saved key, and the next read sets the same answers aside', () => {
    const back = writeProgress({ lesson: L, ...read, depth: 'core' });
    expect(Object.keys(back.responses).sort()).toEqual(
      Object.keys(SAVED.responses).sort()
    );
    expect(Object.keys(readProgress(back, L).earlier.responses).sort()).toEqual(
      Object.keys(read.earlier.responses).sort()
    );
  });

  test('the two lessons that change no step id keep every answer', () => {
    for (const [id, keys] of [
      [
        'which-surface-is-older',
        [
          'which-is-older-predict',
          'per-area:highland',
          'reading-the-interval',
          'fewer-craters',
        ],
      ],
      [
        'craters-by-size',
        ['narrower-predict', 'roll-off:z', 'does-mare-differ'],
      ],
    ]) {
      const lesson = lessonOf(id);
      const saved = record(
        id,
        'what-you-worked-out',
        Object.fromEntries(keys.map(k => [`${id}:${k}`, 1]))
      );
      const got = readProgress(saved, lesson);
      expect(Object.keys(got.responses).sort()).toEqual(
        Object.keys(saved.responses).sort()
      );
      expect(Object.keys(got.earlier?.responses ?? {})).toEqual([]);
    }
  });
});
