// =============================================================================
// Retired steps that were written in a lesson's deeper-steps file
// -----------------------------------------------------------------------------
// Ten lessons kept the `retired` map of their removed steps inside the
// deeper-steps file, and nothing reads a map there: layDepth() lays only the
// steps, so the lesson's own `retired` (the one the progress reader, the
// answer key, the report, the activity text and the revision record read) never
// held them. A 3.0 record that held an answer under one of them showed no
// description. Each id is now in its lesson's own map; this test reads a 3.0
// record under every one (as tests/revisedStepsCompat.test.js does for the
// renamed steps) and holds the deeper-steps files to carrying none.
// =============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import {
  readProgress,
  writeProgress,
} from '../js/investigations/progressSchema.js';
import { earlierAnswers, wasIn } from '../js/investigations/stepView.js';
import { retiredFindings } from '../tools/authoring/retiredRules.mjs';
import { HOW_FAR_AND_HOW_SURE_DEEPER } from '../js/data/investigations/gaia-sequence.js';

// lesson -> [old id, successor, the saved key suffixes of a 3.0 answer to it]
const WRITTEN_IN_A_DEEPER_FILE = {
  'how-far-and-how-sure': [
    [
      'where-the-threshold-falls',
      'find-the-error-that-ends-the-distance',
      [''],
    ],
  ],
  'leavitts-law': [
    ['a-cepheid-at-thirty-days', 'a-period-of-your-own', [':value']],
    ['one-star-in-distance', 'your-miss-in-distance', [':pct']],
    ['the-brightness-ratio', 'the-tenfold-step', ['']],
  ],
  'phases-and-eclipses': [['eclipse-year', null, ['']]],
  'the-first-rung': [
    ['from-modulus-to-distance', null, ['']],
    ['the-error-in-percent', null, [':pct']],
    ['ten-hosts', null, ['']],
  ],
  'the-sun-through-the-year': [['distance-in-percent', null, ['']]],
  'the-turning-sky': [
    ['sidereal-day', null, ['']],
    ['time-above-the-horizon', null, ['']],
  ],
  'wanderers-on-the-sky': [['synodic-period', null, ['']]],
  'when-the-method-must-refuse': [
    ['the-95-percent-bound-by-hand', 'the-99-percent-bound-by-hand', ['']],
  ],
  'who-gets-counted': [
    ['how-far-can-it-see', 'reach-of-your-limit', ['']],
    ['the-average-star', 'read-the-two-means', ['']],
    ['limit-distance-by-hand', 'reach-of-your-limit', ['']],
    ['volume-per-magnitude', 'volume-from-two-limits', ['']],
  ],
  'why-the-bright-ones-win': [
    ['standard-candles', 'bias-at-two-limits', ['']],
    ['formula-doubled', 'formula-by-hand', ['']],
  ],
};

const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));
const CASES = Object.entries(WRITTEN_IN_A_DEEPER_FILE).flatMap(([id, rows]) =>
  rows.map(([old, to, suffixes]) => [id, old, to, suffixes])
);

describe.each(CASES)(
  '%s: a 3.0 record that holds an answer under %s',
  (id, old, to, suffixes) => {
    const L = lessonOf(id);
    const key = (sid, more = '') => `${id}:${sid}${more}`;
    const first = L.steps[0].sid;
    const SAVED = {
      schema: 2,
      lesson: id,
      stepSid: first,
      responses: Object.fromEntries(suffixes.map(s => [key(old, s), '1'])),
      attempts: {},
      visited: [first],
      startedAt: '2026-10-01T00:00:00.000Z',
    };
    const read = readProgress(SAVED, L);

    test('the id is in the lesson’s own retired map, with a successor that is live, and is not a step', () => {
      expect(L.steps.some(s => s.sid === old)).toBe(false);
      expect(Object.hasOwn(L.retired ?? {}, old)).toBe(true);
      expect(L.retired[old].release).toBe('3.1');
      if (to !== null) {
        expect(L.retired[old].to).toBe(to);
        expect(L.steps.some(s => s.sid === to)).toBe(true);
      }
      expect(wasIn(L.retired[old].was, 'en').length).toBeGreaterThan(20);
      expect(wasIn(L.retired[old].was, 'es').length).toBeGreaterThan(20);
    });

    test('the answer is set aside as an earlier one, with the description of what it asked', () => {
      for (const s of suffixes) {
        expect(read.responses[key(old, s)]).toBeUndefined();
        expect(read.earlier.responses[key(old, s)]).toBe('1');
      }
      const row = earlierAnswers(L, read.earlier.responses).find(
        r => r.id === old
      );
      expect(row).toBeDefined();
      expect(row.r).toBe(L.retired[old]);
      expect(wasIn(row.r.was, 'en')).toBe(L.retired[old].was.en);
    });

    test('saving after reading loses no saved key', () => {
      const back = writeProgress({ lesson: L, ...read, depth: 'advanced' });
      expect(Object.keys(back.responses).sort()).toEqual(
        Object.keys(SAVED.responses).sort()
      );
    });
  }
);

describe('the retired maps of the ten lessons', () => {
  test.each(Object.keys(WRITTEN_IN_A_DEEPER_FILE))(
    '%s: the author check finds nothing wrong with its retired map',
    id => {
      const L = INVESTIGATIONS.find(l => l.id === id);
      const deeper = withAllDepths(L).steps.map(s => s.sid);
      expect(retiredFindings(L, deeper)).toEqual([]);
    }
  );
});

describe('the deeper-steps files', () => {
  const DIR = path.join(
    path.dirname(path.dirname(fileURLToPath(import.meta.url))),
    'js/data/investigations/depth'
  );
  test('none carries a `retired` map, because nothing reads one there', () => {
    for (const f of fs.readdirSync(DIR).filter(n => n.endsWith('.js'))) {
      const src = fs.readFileSync(path.join(DIR, f), 'utf8');
      expect([f, /^ {2}retired:/m.test(src)]).toEqual([f, false]);
    }
    expect(HOW_FAR_AND_HOW_SURE_DEEPER.retired).toBeUndefined();
  });

  test('every id the ten lessons list is read by the revision record, as a retired step of its lesson', () => {
    for (const [id, old] of CASES.map(c => [c[0], c[1]])) {
      expect(Object.keys(lessonOf(id).retired)).toContain(old);
    }
  });
});
