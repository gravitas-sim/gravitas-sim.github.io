// =============================================================================
// My work, the rows a student's lessons give it (Prompt 370): lesson readings
// with their provenance, assignment rows that open the assignment, answers to a
// retired step kept apart, and the import that is off while it cannot succeed.
// Every row is read from the progress record the lessons already write.
// =============================================================================

import { describe, expect, test } from '@jest/globals';
import {
  describe as describeRecords,
  importBlock,
  savedCount,
} from '../js/myWork/model.js';
import {
  groupsOf,
  mayHaveRows,
  rowsOf,
  summarize,
} from '../js/myWork/lessonEvidence.js';
import keplers from '../js/data/investigations/keplers-laws.js';

const L = 'keplers-laws';
const responses = {
  [`${L}:find-the-foci:f_peri`]: '1.38',
  [`${L}:find-the-foci:f_peri:src`]: JSON.stringify({
    k: 'p',
    l: 'Orbit readout',
    b: 'Mars',
    t: 86400,
  }),
  [`${L}:find-the-foci:f_apo`]: '1.67',
  [`${L}:find-the-foci:f_apo:src`]: JSON.stringify({ k: 't', r: '1.66' }),
  [`${L}:measure-the-two-orbits`]: 'Mars is faster near the Sun',
  [`${L}:use-the-law`]: 'a=1.52',
};
const record = { schema: 2, lesson: L, responses, visited: ['find-the-foci'] };

describe('lesson readings as rows', () => {
  const { readings } = rowsOf({ lesson: keplers, record });

  test('a reading carries value, unit, instrument, object, lesson step and time', () => {
    const r = readings.find(x => x.value === '1.38');
    expect(r).toMatchObject({
      kind: 'reading',
      origin: 'lesson',
      sid: 'find-the-foci',
      unit: 'AU',
      how: 'taken',
      from: 'Orbit readout',
      body: 'Mars',
      time: 86400,
    });
  });

  test('a typed-over reading says so, with no instrument', () => {
    const r = readings.find(x => x.value === '1.67');
    expect(r).toMatchObject({ how: 'typed', from: '', body: '', time: null });
  });

  test('a lesson reading is never marked or composed by being read', () => {
    for (const r of readings) {
      expect(r.origin).toBe('lesson');
      expect(r.marked).toBeUndefined();
      expect(r.composed).toBeUndefined();
    }
  });

  test('a field with no record of how it was taken is not a row', () => {
    const only = rowsOf({
      lesson: keplers,
      record: { responses: { [`${L}:find-the-foci:f_sep`]: '0.5' } },
    });
    expect(only.readings).toEqual([]);
  });
});

describe('answers to a retired step', () => {
  const { earlier, answers } = rowsOf({ lesson: keplers, record });

  test('are rows of their own, shown as given, with the release that replaced them', () => {
    expect(earlier.map(e => e.id).sort()).toEqual([
      'measure-the-two-orbits',
      'use-the-law',
    ]);
    const e = earlier.find(x => x.id === 'use-the-law');
    expect(e).toMatchObject({
      kind: 'earlier',
      origin: 'lesson',
      text: 'a=1.52',
    });
    expect(e.release).toBe(keplers.retired['use-the-law'].release);
  });

  test('carry no comparison with the key, no verdict and no score', () => {
    for (const e of earlier)
      expect(Object.keys(e).sort()).toEqual(
        ['id', 'kind', 'origin', 'release', 'text', 'to', 'was'].sort()
      );
  });

  test('are not counted with the answers to the steps the lesson has', () => {
    expect(answers).toBe(0);
    const live = rowsOf({
      lesson: keplers,
      record: {
        responses: { ...responses, [`${L}:${keplers.steps[0].sid}`]: 'x' },
      },
    });
    expect(live.answers).toBe(1);
    expect(live.earlier).toHaveLength(2);
    const sum = summarize([{ ...live }]);
    expect(sum).toEqual({ readings: 2, answers: 1, earlier: 2 });
  });
});

describe('groups', () => {
  test('a record with no answers is not even read', async () => {
    let loads = 0;
    const g = await groupsOf({
      items: [
        { key: 'k', lessonId: L, record: { responses: {} } },
        { key: 'k2', lessonId: L, record: undefined },
      ],
      load: async () => void (loads += 1),
    });
    expect(g).toEqual([]);
    expect(loads).toBe(0);
    expect(mayHaveRows(record, L)).toBe(true);
  });

  test('every lesson read is a group, so the summary counts all current answers', async () => {
    const answered = {
      responses: { [`${L}:${keplers.steps[0].sid}`]: 'x' },
    };
    const g = await groupsOf({
      items: [
        { key: 'a', lessonId: L, record: answered },
        { key: 'b', lessonId: L, record: record },
      ],
      load: async () => keplers,
    });
    expect(g).toHaveLength(2);
    expect(g[0].readings).toEqual([]);
    expect(summarize(g).answers).toBe(1);
  });

  test('a lesson that cannot be read gives no group and no error', async () => {
    const g = await groupsOf({
      items: [{ key: 'k', lessonId: L, record }],
      load: async () => {
        throw new Error('gone');
      },
    });
    expect(g).toEqual([]);
  });

  test('an assignment record reads under its own lesson', async () => {
    const g = await groupsOf({
      items: [{ key: 'gravitas_assignment_x', lessonId: L, record }],
      load: async () => keplers,
    });
    expect(g[0].readings).toHaveLength(2);
    expect(g[0].key).toBe('gravitas_assignment_x');
  });
});

describe('assignment rows', () => {
  const lib = new Map([
    [
      'investigation:tides',
      { title: { en: 'Tides' }, route: '/#investigation=tides' },
    ],
  ]);
  const rec = (value, id = 'gravitas_assignment_abc') => ({
    collection: 'progress',
    id,
    value,
  });

  test('open the assignment by the link it was opened from', () => {
    const d = describeRecords(
      [rec({ lesson: 'tides', link: '#a1zabcdef', visited: [] })],
      lib
    );
    expect(d.assignments[0]).toMatchObject({
      href: '/#a1zabcdef',
      title: { en: 'Tides' },
    });
  });

  test('show a name and a due date only where the record has them, and never a score', () => {
    const plain = describeRecords(
      [rec({ lesson: 'tides', visited: [], score: 9 })],
      lib
    ).assignments[0];
    expect(plain.name).toBeUndefined();
    expect(plain.due).toBeUndefined();
    expect(JSON.stringify(plain)).not.toMatch(/score/);
    const named = describeRecords(
      [
        rec({
          lesson: 'tides',
          name: 'Week 3',
          due: '2026-12-04',
          visited: [],
        }),
      ],
      lib
    ).assignments[0];
    expect(named.name).toBe('Week 3');
    expect(named.due).toBe('2026-12-04T00:00:00.000Z');
    expect(
      describeRecords([rec({ lesson: 'tides', due: 'soon' })], lib)
        .assignments[0].due
    ).toBeUndefined();
  });
});

describe('what a delete would remove', () => {
  test('counts answers and readings the way the restart dialog does', () => {
    expect(savedCount(responses)).toEqual({ answers: 2, readings: 2 });
    expect(savedCount(null)).toEqual({ answers: 0, readings: 0 });
  });
});

describe('import', () => {
  test('is available when the browser keeps work and has room, or does not say', () => {
    expect(importBlock(true, { known: true, available: 1e6 })).toBeNull();
    expect(importBlock(true, { known: false, available: 0 })).toBeNull();
    expect(importBlock(true, null)).toBeNull();
    // Little room is not none: a small file still fits, and the preview says whether it does.
    expect(importBlock(true, { known: true, available: 1000 })).toBeNull();
  });

  test('is off, with the refusal made.js names, while it cannot succeed', () => {
    expect(importBlock(false, { known: true, available: 1e6 })).toBe(
      'unavailable'
    );
    expect(importBlock(true, { known: true, available: 0 })).toBe('quota');
  });
});
