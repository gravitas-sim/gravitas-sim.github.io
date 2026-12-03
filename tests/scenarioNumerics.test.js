// =============================================================================
// The numerical behaviour of the lesson scenes: the record, the budgets, the rows
// -----------------------------------------------------------------------------
// tools/scenario-numerics.mjs measures each scene a lesson loads and writes
// tests/fixtures/scenario-numerics/record.json; the budgets in
// js/validation/scenarioBudgets.js are generated from it; the validation group
// (js/validation/groups/lesson-scenarios.js) holds the engine to them. These
// tests hold the three together and hold the lessons to the scenes:
//
//   - the budgets are exactly what the rule makes of the record (no hand edit,
//     no budget moved after a result)
//   - every scene a lesson loads has a budget row, and no row names a scene
//     no lesson loads
//   - the rule's rounding
//   - every figure of tools/scenario-lesson-numbers.mjs that a lesson grades is
//     inside the tolerance that lesson sets, in the record
//
// Nothing here runs the engine: the runs are the validation group's.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import {
  budgetModule,
  budgetRows,
  ceil125,
  floor125,
  lessonVariants,
  mergeVariants,
  MARGIN,
  ROUNDOFF_FLOOR,
} from '../tools/scenario-numerics.mjs';
import { BUDGETS } from '../js/validation/scenarioBudgets.js';
import { SPECS, STAGE_VARIANTS } from '../js/validation/scenarioSpecs.js';

const record = JSON.parse(
  readFileSync('tests/fixtures/scenario-numerics/record.json', 'utf8')
);

describe('the budget rule', () => {
  test('rounds up to 1, 2 or 5 times a power of ten, and down for a lower bound', () => {
    expect(ceil125(3e-5)).toBe(5e-5);
    expect(ceil125(4.2e-3)).toBe(5e-3);
    expect(ceil125(1e-3)).toBe(1e-3);
    expect(ceil125(1.1e-3)).toBe(2e-3);
    expect(ceil125(5.1e-3)).toBe(1e-2);
    expect(floor125(14)).toBe(10);
    expect(floor125(29)).toBe(20);
    expect(floor125(5)).toBe(5);
    expect(floor125(4.99)).toBe(2);
  });

  test('the margin and the round-off floor are the ones the docs state', () => {
    expect(MARGIN).toBe(3);
    expect(ROUNDOFF_FLOOR).toBe(1e-12);
  });
});

describe('the budgets are the record, made by the rule', () => {
  test('the generated module is exactly what the record gives', () => {
    const text = readFileSync('js/validation/scenarioBudgets.js', 'utf8');
    // The file is committed after prettier; the generator's text is compared
    // with white space removed so formatting is not a difference.
    const squash = s => s.replace(/\s+/g, '');
    expect(squash(text)).toBe(squash(budgetModule(record)));
  });

  test('no budget is below the measurement it was set from', () => {
    for (const row of BUDGETS.rows) {
      if (row.failure === null) {
        expect(row.energy).toBeGreaterThanOrEqual(
          BUDGETS.margin * row.measured.energy * (1 - 1e-9)
        );
        expect(row.angular).toBeGreaterThanOrEqual(
          BUDGETS.margin * row.measured.angular * (1 - 1e-9)
        );
        expect(row.energy).toBeGreaterThanOrEqual(BUDGETS.roundoffFloor);
      }
      if (row.chaotic)
        expect(row.half).toBeGreaterThanOrEqual(
          BUDGETS.margin * row.measured.half * (1 - 1e-9)
        );
    }
  });

  test('the rows are the primary variants of the record', () => {
    expect(budgetRows(record).map(r => r.id)).toEqual(
      BUDGETS.rows.map(r => r.id)
    );
  });
});

describe('every scene a lesson loads has a budget row', () => {
  test('28 scenarios and the stages, each once', async () => {
    const variants = await mergeVariants(
      // The seed check needs an engine; the record already says which
      // scenarios the seed changes, so the merge is replayed from it.
      await (async () => {
        const { installDomShim } = await import('../js/validation/domShim.js');
        installDomShim();
        const { loadEngine } = await import('../js/validation/scenarioRuns.js');
        return loadEngine();
      })(),
      await lessonVariants()
    );
    const scenes = new Set(
      variants.filter(v => v.primary).map(v => v.scenario ?? v.id)
    );
    const rows = new Set(BUDGETS.rows.map(r => r.scenario ?? r.id));
    expect([...rows].sort()).toEqual([...scenes].sort());
    expect(scenes.size).toBe(28 + STAGE_VARIANTS.length);
  });

  test('every budget row has a spec, and a central body the record read', () => {
    for (const row of BUDGETS.rows) {
      expect(SPECS[row.scenario ?? row.id]).toBeDefined();
      const r = record.variants.find(v => v.id === row.id);
      expect(r.reading.omega).not.toBeNull();
    }
  });
});

describe('the lesson figures, from the engine', () => {
  const rows = record.lessonNumbers || [];
  // Findings, not failures: the record keeps what was measured against what
  // the lessons said before the repairs of D-R4-345-05. The Roche Pass step
  // said 1.3 planet radii and about sixteen times; the engine, at the step the
  // lesson pins, gives the closest approach of the clump's middle at 2.4 to 2.5
  // and, under other steps and seeds, 1.3 to 2.5, with the stream 9 to 21 times
  // the clump's start. The Coma worked answer quotes R to four figures, 2516,
  // against the 2519 the panel reads (0.12%, inside the answer's tolerance).
  const FINDINGS = [
    ['why-rings', 'a-pass-inside-the-limit'],
    ['missing-mass', 'weigh-the-cluster-by-its (the text)'],
  ];
  const isFinding = r =>
    FINDINGS.some(([l, s]) => r.lessonId === l && r.step === s);

  test('the record carries them', () => {
    expect(rows.length).toBeGreaterThan(20);
  });

  test('every figure a lesson grades is inside the lesson\u2019s own tolerance', () => {
    // A row with a tolerance is a figure the lesson grades or checks.
    const outside = rows.filter(r => r.within === false && !isFinding(r));
    expect(outside.map(r => `${r.lessonId}/${r.step}: ${r.what}`)).toEqual([]);
  });

  test('the Roche Pass step states the range the engine gives', () => {
    // The ranges the repaired step says: between 1.3 and about 2.5 planet radii,
    // roughly ten to twenty times longer. Every measured value is inside them
    // (with the half a unit of rounding the words allow).
    const pass = rows.filter(r => r.lessonId === 'why-rings');
    expect(pass.length).toBeGreaterThanOrEqual(18);
    for (const r of pass) {
      if (/periapsis/.test(r.what)) {
        expect(r.measured).toBeGreaterThanOrEqual(1.25);
        expect(r.measured).toBeLessThanOrEqual(2.55);
      } else {
        expect(r.measured).toBeGreaterThanOrEqual(9);
        expect(r.measured).toBeLessThanOrEqual(21.5);
      }
    }
  });
});
