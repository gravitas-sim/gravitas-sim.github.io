/* global process */
// =============================================================================
// Photometric calibration (Roadmap III, Prompt 212)
// -----------------------------------------------------------------------------
// The validation contract of tests/fixtures/photometric-calibration/thresholds.json,
// committed before the calibration module existed. Every leg runs live through
// tools/photometric-calibration-validate.mjs (in a child process: the ensembles are
// thousands of fits and a Jest VM runs them several times slower) against the
// independent oracle's pinned results (numpy, SciPy, Astropy). The four legs that
// cross their bounds are kept failing and labelled in failed-legs.json. The quick
// tests hold the kernel's public contract.
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import * as K from '../js/kernels/detector/photcal.js';
import * as A from '../js/instruments/photcal.js';
import * as F from '../js/photcalField.js';
import { validateArtifact } from '../js/platform/artifact.js';

const read = f => JSON.parse(readFileSync(f, 'utf8'));
const THR = read('tests/fixtures/photometric-calibration/thresholds.json');
const FAILED = read('tests/fixtures/photometric-calibration/failed-legs.json');

describe('the committed thresholds', () => {
  test('every check of the contract is present and the amendments are recorded', () => {
    expect(THR.checks.map(c => c.id)).toEqual([
      'A1.exact',
      'A2.closedForm.constant',
      'A3.closedForm.line',
      'A4.bouguer',
      'A5.conventions',
      'A6.airmass',
      'A7.colourEquation',
      'A8.propagation',
      'A9.assumed.sigmaC',
      'B1.parameters',
      'B2.covariance',
      'B3.calibrated',
      'B4.secondOrder',
      'P1.physical.colourTerm',
      'P2.physical.extinction',
      'P3.physical.limit',
      'C1.coverage',
      'C2.coverage.underestimated',
      'C3.coverage.falseAlarm',
      'D1.twoStandards',
      'D2.airmassLimit',
      'D3.extinctionNotConstrained',
      'D4.colourSpan',
      'D5.misspecified.secondOrder',
      'D6.refusals',
      'D7.unknownColour',
      'F1.frames',
      'R1.record',
      'R2.site',
      'E1.authentic',
    ]);
    expect(THR.amendments.map(a => a.id)).toEqual(['AM1', 'AM2', 'AM3']);
  });
  test('the limits the kernel exports are the committed constants', () => {
    const c = THR.constants;
    expect(K.LIMITS.airmass).toBe(c.airmassLimit);
    expect(K.LIMITS.standards).toBe(c.minimumStandards);
    expect(K.LIMITS.airmassSpan).toBe(c.minimumAirmassSpan);
    expect(K.LIMITS.colourSpan).toBe(c.minimumColourSpan);
    expect(K.LIMITS.secondOrderStandards).toBe(c.secondOrderMinimumStandards);
    expect(K.LIMITS.lackOfFitP).toBe(c.lackOfFitP);
    expect(K.LIMITS.unconstrainedColourSigma).toBe(c.unconstrainedColourSigma);
    expect(K.LIMITS.extinctionTolerance).toBe(
      c.extinctionNotConstrainedTolerance
    );
    expect(K.LEVELS).toEqual(c.intervalLevels);
  });
});

describe('the validation table', () => {
  let rows;
  beforeAll(() => {
    const out = execFileSync(
      process.execPath,
      ['tools/photometric-calibration-validate.mjs', '--json'],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
    );
    rows = JSON.parse(out);
  }, 240000);
  test('every row passes except the ones recorded as failed legs', () => {
    const failing = rows.filter(r => r.status === 'fail').map(r => r.id);
    expect(failing).toEqual(FAILED.failed.map(f => f.id));
    expect(rows.filter(r => r.status === 'not-run')).toEqual([]);
    // every committed check has a row (B4 is reported as B4a and B4b)
    for (const c of THR.checks)
      expect(
        rows.some(r => r.id === c.id || r.id.startsWith(c.id.split('.')[0]))
      ).toBe(true);
  });
  test('the failed legs report what they measured', () => {
    const b4b = rows.find(r => r.id === 'B4b.firstOrder.lackOfFit');
    expect(b4b.measured.p).toBeGreaterThan(0.01);
    expect(b4b.measured.nestedTest.p).toBeLessThan(1e-6);
    const p3 = rows.find(r => r.id === 'P3.physical.limit');
    expect(Math.abs(p3.measured.firstOrderError)).toBeGreaterThan(0.005);
    expect(Math.abs(p3.measured.secondOrderError)).toBeLessThan(0.002);
    expect(p3.measured.coverFirst).toBeLessThan(p3.measured.coverSecond);
    const c2 = rows.find(r => r.id === 'C2.coverage.underestimated');
    expect(c2.measured.flagged).toBeGreaterThan(0.95);
    expect(c2.measured.flagged).toBeLessThan(0.99);
    const e1 = rows.find(r => r.id === 'E1.authentic');
    expect(e1.measured.c[0]).toBeGreaterThan(0.8);
    expect(e1.measured.holdout).toBeLessThan(0.9);
  });
  test('the independent oracle agrees with the kernel on the authentic cross-match', () => {
    const o = rows.find(r => r.id === 'E1.oracle');
    expect(o.status).toBe('pass');
    expect(o.measured.kernel.matched).toBe(o.measured.oracle.matched);
  });
});

describe('the kernel’s public contract', () => {
  const night = F.drawNight({ seed: 'unit' });
  test('a night is recovered and its calibrated magnitude covers the truth', () => {
    const s = K.solveNight(night.observations);
    expect(s.ok).toBe(true);
    expect(s.parameters.Z1.status).toBe('constrained');
    expect(Math.abs(s.parameters.Z1.value - night.truth.Z1)).toBeLessThan(
      4 * s.parameters.Z1.sigma
    );
    const t = F.drawTarget(night, {
      M: 13.2,
      C: 0.3,
      X: 1.9,
      sigma: 0.008,
      seed: 'unit',
    });
    const c = K.calibrate(s, t);
    expect(c.ok).toBe(true);
    expect(Math.abs(c.M - 13.2)).toBeLessThan(4 * c.sigma);
    expect(c.intervals[1].hi - c.intervals[1].lo).toBeGreaterThan(
      c.intervals[0].hi - c.intervals[0].lo
    );
  });
  test('a night is a pure function of its seed', () => {
    const again = F.drawNight({ seed: 'unit' });
    expect(again.observations.map(o => o.m)).toEqual(
      night.observations.map(o => o.m)
    );
    expect(F.drawNight({ seed: 'other' }).observations[0].m).not.toBe(
      night.observations[0].m
    );
  });
  test('the zero point outside the atmosphere is Z1 + k: the equation is (Z1 + k) - k X + c C', () => {
    const s = K.solveNight(night.observations);
    const P = s.parameters;
    expect(P.Z0.value).toBeCloseTo(P.Z1.value + P.k.value, 12);
    // the intercept is the variance of Z1 + k: the covariance enters with a plus sign
    const C = s.cov;
    expect(P.Z0.sigma).toBeCloseTo(
      Math.sqrt(C[0][0] + C[1][1] + 2 * C[0][1]),
      12
    );
  });
  test('a standard above the limit is excluded and named, a target above it is refused', () => {
    const hi = { ...night.observations[0], id: 'hi', X: 2.9 };
    const s = K.solveNight([...night.observations, hi]);
    expect(s.excluded).toEqual(['hi']);
    expect(s.flags).toContainEqual(
      expect.objectContaining({ code: 'airmass-above-limit', id: 'hi' })
    );
    expect(
      K.calibrate(s, { id: 't', m: 4, sigma: 0.01, X: 2.6, C: 0.3 })
    ).toEqual(
      expect.objectContaining({ ok: false, code: 'airmass-above-limit' })
    );
  });
  test('two standards leave the colour term not constrained, with no value', () => {
    const two = night.observations.filter(
      o => o.star === 's00' || o.star === 's13'
    );
    const s = K.solveNight(two);
    expect(s.parameters.c.status).toBe('not-constrained');
    expect(s.parameters.c.value).toBeNull();
  });
  test('a refusal carries a code and no number', () => {
    expect(K.instrumentalMagnitude({ counts: -1, seconds: 1 })).toEqual({
      ok: false,
      code: 'non-positive-counts',
    });
    expect(K.solveNight([])).toEqual({ ok: false, code: 'empty-night' });
  });
  test('the record validates and carries the not-constrained states', () => {
    const s = K.solveNight(night.observations);
    const cal = K.calibrate(s, { id: 'a', m: 4, sigma: 0.01, X: 1.4, C: 0.5 });
    const doc = A.calibrationRecord(s, [cal], {
      id: 'unit',
      source: { kind: 'forward-model', id: 'unit' },
    });
    expect(validateArtifact(doc)).toEqual([]);
    expect(doc.quantities.map(q => q.id)).toEqual(
      expect.arrayContaining([
        'zero-point',
        'extinction',
        'colour-term',
        'magnitude.a',
      ])
    );
  });
  test('the site adapter returns the library’s coefficient or nothing', () => {
    expect(A.siteExtinction('rubin', 'r').k).toBe(0.126);
    expect(A.siteExtinction('lco-1m0', 'V')).toBeNull();
  });
});

// An independent night, built here by hand and solved by a least-squares routine written in
// this file (normal equations on the columns 1, X, C, so the intercept IS the value at X = 0,
// C = 0 with no Z1 and k algebra), not the validator's nights and not the kernel's columns.
describe('the zero point outside the atmosphere against an independent fit', () => {
  const TRUTH = { Z0: 25, k: 0.2, c: 0.04 };
  // fixed noise, a hand-written list so no generator of the repository is involved
  const NOISE = [
    0.4, -1.1, 0.7, 0.2, -0.6, 1.3, -0.3, 0.9, -1.4, 0.1, 0.5, -0.8, 1.0, -0.2,
    -0.9, 0.6, 1.2, -0.5, 0.3, -1.0, 0.8, -0.4, 0.0, 1.1, -1.2, 0.35, -0.15,
    0.75, -0.65, 0.45,
  ];
  const colours = [-0.2, 0, 0.3, 0.6, 0.9, 1.2];
  const build = (airmasses, noiseScale) =>
    colours.flatMap((C, si) =>
      airmasses.map((X, j) => {
        const M = 11 + 0.5 * si;
        const e = NOISE[(si * airmasses.length + j) % NOISE.length];
        return {
          id: `s${si}-${j}`,
          star: `s${si}`,
          X,
          C,
          M,
          m: M - (TRUTH.Z0 - TRUTH.k * X + TRUTH.c * C) + 0.01 * noiseScale * e,
          sigma: 0.01,
          sigmaM: 0,
        };
      })
    );
  /** Weighted least squares by the normal equations: returns theta and (A' W A)^-1. */
  function wls(A, y, w) {
    const n = A[0].length;
    const N = Array.from({ length: n }, () => new Array(n).fill(0));
    const b = new Array(n).fill(0);
    A.forEach((row, i) => {
      for (let p = 0; p < n; p++) {
        b[p] += w[i] * row[p] * y[i];
        for (let q = 0; q < n; q++) N[p][q] += w[i] * row[p] * row[q];
      }
    });
    const I = N.map((row, i) => [
      ...row,
      ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
    ]);
    for (let c = 0; c < n; c++) {
      let piv = c;
      for (let r = c + 1; r < n; r++)
        if (Math.abs(I[r][c]) > Math.abs(I[piv][c])) piv = r;
      [I[c], I[piv]] = [I[piv], I[c]];
      const d = I[c][c];
      for (let j = 0; j < 2 * n; j++) I[c][j] /= d;
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = I[r][c];
        for (let j = 0; j < 2 * n; j++) I[r][j] -= f * I[c][j];
      }
    }
    const cov = I.map(row => row.slice(n));
    const theta = cov.map(row => row.reduce((a, v, j) => a + v * b[j], 0));
    return { theta, cov };
  }
  const wide = build([1.05, 1.3, 1.6, 2.0, 2.3], 1);

  test('a noise-free night returns the Z0 it was made with and Z1 = Z0 - k', () => {
    const s = K.solveNight(build([1.05, 1.3, 1.6, 2.0, 2.3], 0));
    expect(s.parameters.Z0.value).toBeCloseTo(TRUTH.Z0, 9);
    expect(s.parameters.Z1.value).toBeCloseTo(TRUTH.Z0 - TRUTH.k, 9);
    expect(s.parameters.k.value).toBeCloseTo(TRUTH.k, 9);
  });
  test('Z0 and its uncertainty equal the intercept of the independent fit', () => {
    const s = K.solveNight(wide);
    const fit = wls(
      wide.map(o => [1, o.X, o.C]),
      wide.map(o => o.M - o.m),
      wide.map(o => 1 / o.sigma ** 2)
    );
    expect(s.scale).toBe(1);
    expect(s.parameters.Z0.value).toBeCloseTo(fit.theta[0], 9);
    expect(s.parameters.Z0.sigma).toBeCloseTo(Math.sqrt(fit.cov[0][0]), 9);
    // the other two parameters of the same night agree as well (Z1 = a + b, k = -b)
    expect(s.parameters.Z1.value).toBeCloseTo(fit.theta[0] + fit.theta[1], 9);
    expect(s.parameters.k.value).toBeCloseTo(-fit.theta[1], 9);
    // and the old sign is not within reach: Z1 - k is 2 k below
    expect(
      s.parameters.Z0.value - (s.parameters.Z1.value - s.parameters.k.value)
    ).toBeCloseTo(2 * s.parameters.k.value, 9);
    // the truth lies within three sigma of the intercept
    expect(Math.abs(s.parameters.Z0.value - TRUTH.Z0)).toBeLessThan(
      3 * s.parameters.Z0.sigma
    );
  });
  test("with k held at a stated value, Z0 is Z1 plus that k and carries Z1's variance alone", () => {
    const s = K.solveNight(wide, { fixed: { k: 0.2 } });
    // M - m + k X = Z0 + c C: the intercept of a two-column fit
    const fit = wls(
      wide.map(o => [1, o.C]),
      wide.map(o => o.M - o.m + 0.2 * o.X),
      wide.map(o => 1 / o.sigma ** 2)
    );
    expect(s.parameters.Z0.value).toBeCloseTo(fit.theta[0], 9);
    expect(s.parameters.Z0.sigma).toBeCloseTo(Math.sqrt(fit.cov[0][0]), 9);
    expect(s.parameters.Z0.value).toBeCloseTo(s.parameters.Z1.value + 0.2, 12);
  });
  test('with k from a prior on a night too narrow to fix it, the prior row enters the intercept', () => {
    const narrow = build([1.3, 1.34, 1.38, 1.42], 1);
    const prior = { k: 0.2, sigma: 0.02 };
    const s = K.solveNight(narrow, { extinctionPrior: prior });
    expect(s.parameters.k.status).toBe('prior');
    // the prior is one more observation of -k, the coefficient of X
    const A = [...narrow.map(o => [1, o.X, o.C]), [0, 1, 0]];
    const y = [...narrow.map(o => o.M - o.m), -prior.k];
    const w = [...narrow.map(o => 1 / o.sigma ** 2), 1 / prior.sigma ** 2];
    const fit = wls(A, y, w);
    expect(s.parameters.Z0.value).toBeCloseTo(fit.theta[0], 9);
    expect(s.parameters.Z0.sigma).toBeCloseTo(
      Math.sqrt(fit.cov[0][0] * s.scale),
      9
    );
  });
});
