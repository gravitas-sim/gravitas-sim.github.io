// Data defects in the derive tool, the notebook, the fit panel's settings and
// a few readers of files: each case is one that gave a wrong number, or no
// words, before.

import { describe, test, expect } from '@jest/globals';

import { OPS, replay, whyNot } from '../js/observatory/transforms.js';
import {
  correlationsOf,
  derivedEntry,
  uncertaintyStateOf,
} from '../js/notebook/derivedEntry.js';
import { FormulaError } from '../js/formula/parse.js';
import { unitOf } from '../js/notebook/ledger.js';
import { merged } from '../js/myWork/transfer.js';
import {
  describeComparison,
  compareEstimates,
} from '../js/compare/estimates.js';
import { systemFromFile, initialStateMatches } from '../js/systemSpec.js';
import { idWithTerm } from '../js/instructorTerm.js';
import { KEY_EVIDENCE_NOTEBOOK, ID_ORBITAL_SYSTEM } from '../js/names.js';
import { EN_COMPARE } from '../js/i18n/en.compare.js';
import { ES_COMPARE } from '../js/i18n/es.compare.js';

const column = (id, unit, values, extra = {}) => ({
  id,
  name: id,
  unit,
  role: 'value',
  values: Float64Array.from(values),
  ...extra,
});
const table = columns => ({
  kind: 'table',
  columns,
  masks: [],
  annotations: [],
});
const sum = (o, terms) =>
  replay(o, [{ op: 'derive', id: 'x', name: 'x', terms }]).o.columns;

describe('derive: columns in different units of one dimension', () => {
  const o = table([
    column('a', 'nm', [500, 600]),
    column('b', 'Angstrom', [10, 20]),
    column('ea', 'nm', [1, 1], { role: 'uncertainty', of: 'a' }),
    column('eb', 'Angstrom', [10, 10], { role: 'uncertainty', of: 'b' }),
  ]);

  test('a sum is taken in the first column’s unit', () => {
    const cols = sum(o, [
      { column: 'a', factor: 1 },
      { column: 'b', factor: 1 },
    ]);
    const x = cols.find(c => c.id === 'x');
    expect(x.unit).toBe('nm');
    expect(x.values[0]).toBeCloseTo(501, 9);
    expect(x.values[1]).toBeCloseTo(602, 9);
    // 10 Angstrom is 1 nm: the error is the quadrature of 1 and 1.
    expect(cols.find(c => c.id === 'x-err').values[0]).toBeCloseTo(
      Math.SQRT2,
      9
    );
  });

  test('the order decides the unit', () => {
    const x = sum(o, [
      { column: 'b', factor: 1 },
      { column: 'a', factor: -1 },
    ]).find(c => c.id === 'x');
    expect(x.unit).toBe('Angstrom');
    expect(x.values[0]).toBeCloseTo(10 - 5000, 9);
  });

  test('units that do not convert are refused', () => {
    const mixed = table([column('a', 'mag', [1]), column('b', 'Jy', [1])]);
    expect(
      whyNot(mixed, {
        op: 'derive',
        id: 'x',
        name: 'x',
        terms: [
          { column: 'a', factor: 1 },
          { column: 'b', factor: 1 },
        ],
      })
    ).toMatch(/same kind of quantity/);
    expect(OPS.derive).toBeDefined();
  });
});

describe('a derived quantity’s inputs', () => {
  test('a limit, an unconstrained or failed value and a model floor are refused', () => {
    for (const kind of ['limit', 'not-constrained', 'failed', 'model-limited'])
      expect(uncertaintyStateOf({ kind, sigma: null })).toBe(kind);
    expect(uncertaintyStateOf({ kind: 'sigma', sigma: 1 })).toBe('sigma');
    expect(uncertaintyStateOf({ kind: 'none', sigma: null })).toBe('none');
  });

  test('an upper limit is not computed with as an exact value', async () => {
    const entry = {
      id: 'e1',
      snapshot: {
        quantities: [{ label: 'r', value: 5, unit: 'km' }],
        artifact: {
          quantities: [
            { id: 'r', value: 5, unit: 'km', uncertainty: { kind: 'limit' } },
          ],
        },
      },
    };
    const q = {
      name: 'q1',
      entry,
      index: 0,
      value: 5,
      unit: 'km',
      sigma: null,
      kind: 'limit',
    };
    await expect(
      derivedEntry({ formula: 'q1 * 2', title: 't', quantities: [q] })
    ).rejects.toBeInstanceOf(FormulaError);
  });

  test('a coefficient stated on one side is kept, by order and not by name', () => {
    const entry = {};
    const qs = Array.from({ length: 10 }, (_, i) => ({
      name: `q${i + 1}`,
      entry,
      envId: `id${i + 1}`,
      correlatedWith: [],
    }));
    // q10 states it about q9 only; q9 says nothing.
    qs[9].correlatedWith = [{ id: 'id9', rho: 0.5 }];
    expect(correlationsOf(qs)).toEqual([{ a: 'q9', b: 'q10', rho: 0.5 }]);
    // Both sides stating it gives one coefficient.
    qs[8].correlatedWith = [{ id: 'id10', rho: 0.5 }];
    expect(correlationsOf(qs)).toHaveLength(1);
  });
});

describe('a scaled unit the registry does not know', () => {
  test('is not scaled into the value', () => {
    expect(unitOf('1e-3 foo')).toEqual({ id: null, scale: 1 });
    expect(unitOf('1e-3 d')).toEqual({ id: 'd', scale: 1e-3 });
  });
});

describe('importing a notebook', () => {
  test('keeps the newest sixty entries', () => {
    const mk = (from, n) =>
      Array.from({ length: n }, (_, i) => ({ id: `e${from + i}` }));
    const key = KEY_EVIDENCE_NOTEBOOK;
    const file = {
      collections: { c: [{ id: key, value: { entries: mk(50, 30) } }] },
    };
    const here = [{ id: key, value: { entries: mk(0, 50) } }];
    const out = merged(file, here, 'replace').collections.c[0].value.entries;
    expect(out).toHaveLength(60);
    expect(out.at(-1).id).toBe('e79');
    expect(out[0].id).toBe('e20');
  });
});

describe('the smallest p-value', () => {
  test('is written as the locale writes it', () => {
    const a = { value: 10, uncertainty: { kind: 'sigma', sigma: 1 } };
    const b = { value: 0, uncertainty: { kind: 'sigma', sigma: 1 } };
    const r = compareEstimates(a, b);
    const t =
      lang =>
      (id, vars = {}) =>
        ((lang === 'es' ? ES_COMPARE : EN_COMPARE)[id] ?? id).replace(
          /\{(\w+)\}/g,
          (_, k) => vars[k] ?? ''
        );
    expect(r.p).toBeLessThan(1e-4);
    expect(describeComparison(r, t('en'), { locale: 'en' })).toMatch(
      /< 0\.0001/
    );
    expect(describeComparison(r, t('es'), { locale: 'es' })).toMatch(
      /< 0,0001/
    );
  });
});

describe('a saved system file with a hole in its bodies', () => {
  const file = bodies => ({
    format: ID_ORBITAL_SYSTEM,
    version: 1,
    bodies,
  });
  test('is refused in words, not thrown at', () => {
    const r = systemFromFile(file([{ name: 'a' }, null]));
    expect(r).toEqual({ ok: false, key: 'builder.file.notSystem' });
  });
  test('an initial state with a null body does not match', () => {
    expect(
      initialStateMatches(
        { initial: { G: 1, bodies: [null] } },
        {
          G: 1,
          bodies: [{ pos: { x: 0, y: 0 }, vel: { x: 0, y: 0 }, simMass: 1 }],
        }
      )
    ).toBe(false);
  });
});

describe('a term label with no letters or digits', () => {
  test('still gives the copy an id of its own, and a later term replaces it', () => {
    const a = idWithTerm('intro', '春学期');
    const b = idWithTerm('intro', '秋学期');
    expect(a).not.toBe('intro');
    expect(a).not.toBe(b);
    expect(idWithTerm(a, '秋学期', '春学期')).toBe(b);
  });
});
