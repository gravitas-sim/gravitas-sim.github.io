import { describe, test, expect } from '@jest/globals';

// =============================================================================
// How the inference validator reports a fit's warnings
// -----------------------------------------------------------------------------
// The warning objects below have the shape js/inference/infer.js emits: a
// `degenerate` warning carries the parameter pair and the correlation, a
// `notConstrained` warning a comma-joined string, and `scaled`,
// `correlatedNoise` and `unweighted` no parameters. The codes the JSON has
// always carried stay; `warningDetails` is added beside them.
// =============================================================================

import { warningDetail, warningLabel } from '../tools/inference-warnings.mjs';
import { MODELS } from '../js/inference/models.js';

const TRANSIT = MODELS['transit-quadratic'];
const warnings = [
  { code: 'degenerate', parameters: ['k', 'b'], correlation: 0.9612834 },
  { code: 'degenerate', parameters: ['aRs', 'b'], correlation: -0.9866178 },
  { code: 'degenerate', parameters: ['q1', 'q2'], correlation: -0.9703905 },
  { code: 'notConstrained', parameters: 'k, b' },
  { code: 'scaled', reducedChi2: 7.98 },
  { code: 'correlatedNoise', beta: 1.66 },
  { code: 'unweighted' },
];
const details = warnings.map(warningDetail);
const labels = details.map(d => warningLabel(d, TRANSIT));

describe('warningDetail', () => {
  test('keeps the code of every warning, so the JSON codes are unchanged', () => {
    expect(details.map(d => d.code)).toEqual(warnings.map(w => w.code));
  });

  test('carries the parameter pair and the correlation of a degenerate warning', () => {
    expect(details[0]).toEqual({
      code: 'degenerate',
      parameters: ['k', 'b'],
      correlation: 0.9612834,
    });
    expect(details[1].parameters).toEqual(['aRs', 'b']);
    expect(details[2].parameters).toEqual(['q1', 'q2']);
  });

  test('turns the notConstrained string into a list', () => {
    expect(details[3]).toEqual({
      code: 'notConstrained',
      parameters: ['k', 'b'],
    });
  });

  test('adds nothing for a warning without a parameter', () => {
    expect(details[4]).toEqual({ code: 'scaled' });
    expect(details[5]).toEqual({ code: 'correlatedNoise' });
    expect(details[6]).toEqual({ code: 'unweighted' });
  });
});

describe('warningLabel', () => {
  test('names three separate pairs, with the model labels, as three labels', () => {
    expect(labels.slice(0, 3)).toEqual([
      'degenerate (Rp/R*, impact parameter: r = 0.961)',
      'degenerate (a/R*, impact parameter: r = -0.987)',
      'degenerate (limb darkening q1, limb darkening q2: r = -0.970)',
    ]);
    expect(new Set(labels.slice(0, 3)).size).toBe(3);
  });

  test('names the parameters of a notConstrained warning', () => {
    expect(labels[3]).toBe('notConstrained (Rp/R*, impact parameter)');
  });

  test('prints a warning that has no parameter by design as its code', () => {
    expect(labels.slice(4)).toEqual([
      'scaled',
      'correlatedNoise',
      'unweighted',
    ]);
  });

  test('says so when a parameter warning carries no pair', () => {
    expect(warningLabel(warningDetail({ code: 'degenerate' }), TRANSIT)).toBe(
      'degenerate (no parameter detail)'
    );
  });

  test('prints an unknown code with the marker, and an unknown parameter by name', () => {
    expect(warningLabel(warningDetail({ code: 'somethingNew' }), TRANSIT)).toBe(
      'somethingNew (no parameter detail)'
    );
    expect(
      warningLabel(
        warningDetail({ code: 'degenerate', parameters: ['k', 'zz'] }),
        TRANSIT
      )
    ).toBe('degenerate (Rp/R*, zz)');
  });

  test('reports an object with no code, or no object, clearly', () => {
    const bad = 'unrecognised warning (no code, no parameter detail)';
    expect(warningLabel(warningDetail({ message: 'x' }), TRANSIT)).toBe(bad);
    expect(warningLabel(warningDetail(null), TRANSIT)).toBe(bad);
    expect(warningLabel(warningDetail('degenerate'), TRANSIT)).toBe(bad);
  });
});
