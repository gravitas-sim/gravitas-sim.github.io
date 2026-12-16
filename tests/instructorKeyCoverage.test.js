// =============================================================================
// The instructor key coverage of the steps revised since the task-change
// contract (docs/instructor-key-coverage.json, tools/instructor-key-coverage.mjs)
// =============================================================================
import { describe, test, expect } from '@jest/globals';
import {
  build,
  readRecord,
  pinnedOf,
  FORMAT,
} from '../tools/instructor-key-coverage.mjs';

const record = readRecord();

describe('the key coverage record', () => {
  test('is the one the sources give today (counts are generated)', async () => {
    const now = await build(pinnedOf(record));
    expect(now).toEqual(record);
  }, 60000);

  test('is in its own format and names a baseline', () => {
    expect(record.format).toBe(FORMAT);
    expect(record.base).toMatch(/^[0-9a-f]{7,40}$/);
    expect(record.rows.length).toBe(record.summary.steps);
  });

  test('every revised measuring step states the rule a marker applies', () => {
    const measures = record.rows.filter(r => r.kind === 'measure/-');
    expect(measures.length).toBeGreaterThan(0);
    for (const r of measures)
      expect({ id: `${r.lesson}/${r.step}`, rule: r.rule }).not.toEqual({
        id: `${r.lesson}/${r.step}`,
        rule: 'none',
      });
    expect(record.summary.open['no-rule']).toBe(0);
  });

  test('every revised written answer has a rubric, and none is graded by length', () => {
    expect(record.summary.open['no-rubric']).toBe(0);
    expect(record.summary.writtenWithRubric).toBe(
      record.summary.writtenAnswers
    );
  });

  test('every step says what it assesses', () => {
    expect(record.summary.open['assesses-not-recorded']).toBe(0);
    for (const r of record.rows) expect(r.assesses).toBeTruthy();
  });

  test('each closing reflection of the guides has a rubric', () => {
    for (const [name, g] of Object.entries(record.guides))
      expect({ name, ok: g.reflectionsWithRubric }).toEqual({
        name,
        ok: g.reflections,
      });
  });

  test('a numeric step with no named misconception is an open item, not a failure', () => {
    const open = record.rows.filter(r =>
      r.open.includes('numeric-without-misconception')
    );
    expect(open.length).toBe(
      record.summary.open['numeric-without-misconception']
    );
    for (const r of open) expect(r.misconceptions).toEqual([]);
  });
});
