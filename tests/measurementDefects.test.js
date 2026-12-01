// =============================================================================
// Defects found in a review of the measurement kernels and instruments
// -----------------------------------------------------------------------------
// One test for each fix: a degenerate reference pair, a rate frame measured
// twice over, a Moffat that loses its wings, a star missing from a frame, the
// words of a range, a neutral greenhouse reading, the airmass of a plan, a
// prior row that has no column, a line's own depth, an outburst of one count,
// a refused redshift, the cone search's count, the unwrapped argument of a
// resonance, and a mass fraction that cannot be drawn.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { webcrypto } from 'node:crypto';
import { TextEncoder as NodeTextEncoder } from 'node:util';

import { scaleOf } from '../js/measure/scale.js';
import { place } from '../js/measure/marks.js';
import { adapt, measure } from '../js/measure/photometry.js';
import { expectedMap } from '../js/measure/inject.js';
import { runSequence } from '../js/measure/frameSeries.js';
import { DEMO, demoSequence } from '../js/measure/frameSource.js';
import { drawFraction } from '../js/measure/visualBinary.js';
import { permits } from '../js/dataKinds/contract.js';
import { sidecar, syntheticFrame } from '../tools/photometry-validate.mjs';
import { readingSuffix } from '../js/atmosphereWidgets.js';
import { planExposure } from '../js/kernels/detector/snr.js';
import * as P from '../js/kernels/detector/photcal.js';
import * as F from '../js/photcalField.js';
import * as ISM from '../js/kernels/ism/index.js';
import * as X from '../js/kernels/xray/index.js';
import * as A from '../js/kernels/agn/luminosity.js';
import * as C from '../js/kernels/crossmatch/match.js';
import { createCosmology } from '../js/kernels/cosmology/index.js';
import { SELECTION_ASSUMES } from '../js/kernels/smallbodies/selection.js';
import { EN_IMAGING } from '../js/i18n/en.imaging.js';
import { ES_IMAGING } from '../js/i18n/es.imaging.js';

if (!globalThis.crypto?.subtle)
  Object.defineProperty(globalThis, 'crypto', {
    value: webcrypto,
    configurable: true,
  });
if (!globalThis.TextEncoder) globalThis.TextEncoder = NodeTextEncoder;

describe('a reference pair', () => {
  const pair = (b, value = 10) => ({
    id: 'm1',
    kind: 'reference-pair',
    sigma: 0.3,
    pts: [
      [5, 5],
      [5 + b, 5],
    ],
    length: { value, unit: 'km', sigma: 0 },
  });
  test('with coincident points gives no scale, not an infinite one', () => {
    expect(scaleOf({ marks: [pair(0)] })).toBeNull();
    const s = scaleOf({ marks: [pair(20)] });
    expect(s.value).toBeCloseTo(0.5, 12);
    expect(Number.isFinite(s.sigma)).toBe(true);
  });
  test('is passed over for a later pair that spans something', () => {
    const s = scaleOf({ marks: [pair(0), { ...pair(10), id: 'm2' }] });
    expect(s.source).toBe('m2');
  });
  test('cannot be placed on one point', () => {
    const state = { nextId: 1, marks: [] };
    expect(() =>
      place(state, {
        kind: 'reference-pair',
        pts: [
          [3, 3],
          [3, 3],
        ],
      })
    ).toThrow(/different points/);
  });
});

describe('a frame in a rate unit with a variance plane and no gain', () => {
  test('is not divided by the exposure again', () => {
    const f = syntheticFrame({
      seed: 'defects-rate',
      sources: [{ x: 31, y: 32, rate: 400 }],
    });
    const frame = {
      ...f,
      variance: new Float64Array(f.data.length).fill(70),
      sidecar: sidecar(
        {
          planes: {
            data: { encoding: 'float64-le' },
            variance: {
              encoding: 'float64-le',
              unit: '(adu/s)^2',
              source: 'm',
            },
          },
        },
        {
          unit: 'adu/s',
          gain: undefined,
          readNoise: undefined,
          linearity: { status: 'linear', limit: 1e9, source: 'x' },
          saturation: { level: 1e9, source: 'x' },
        }
      ),
    };
    const a = adapt(frame, permits);
    expect(a.ok).toBe(true);
    expect(a.unit).toBe('adu/s');
    const m = measure(a, { x: 31, y: 32, r: 4, rIn: 8, rOut: 12 });
    expect(m.detected).toBe(true);
    expect(m.mag).toBeCloseTo(-2.5 * Math.log10(m.net), 12);
  });
});

describe('a Moffat source at small beta', () => {
  test('delivers the stated flux inside its window', () => {
    for (const beta of [1.05, 1.5, 3]) {
      const { map } = expectedMap(121, 121, [{ x: 60, y: 60, flux: 1000 }], {
        model: 'moffat',
        fwhm: 4,
        beta,
      });
      let sum = 0;
      for (const v of map) sum += v;
      expect(sum).toBeCloseTo(1000, 3);
    }
  });
});

describe('a star not detected in a frame', () => {
  test('refuses the light curve, naming the frame, and does not take its logarithm', async () => {
    const seq = demoSequence('defects-blind', {
      count: 10,
      replace: { 5: 'blind' },
    });
    const r = await runSequence(
      seq,
      {
        register: false,
        recentre: false,
        target: { x: DEMO.stars[0].x, y: DEMO.stars[0].y },
      },
      { check: permits, yieldNow: async () => {} }
    );
    expect(r.ok).toBe(false);
    expect(r.code).toBe('photometry');
    expect(r.frames).toEqual([5]);
    expect(r.reasons[5]).toBe('not-detected');
    expect('dm' in r).toBe(false);
  }, 120_000);
});

describe('the words of a range', () => {
  test('come from the locale, in both', () => {
    expect(EN_IMAGING['imgW.range']).toBe('{lo} to {hi}');
    expect(ES_IMAGING['imgW.range']).toBe('{lo} a {hi}');
  });
});

describe('the greenhouse reading', () => {
  test('is neutral within a kelvin of the equilibrium, below under it', () => {
    expect(readingSuffix(0.2)).toBe('.neutral');
    expect(readingSuffix(-0.9)).toBe('.neutral');
    expect(readingSuffix(-5)).toBe('.below');
    expect(readingSuffix(33)).toBe('');
  });
});

describe('the selection statement', () => {
  test('gives the magnitudes the module’s own law gives', () => {
    const V = (r, H = 0) => H + 5 * Math.log10(r * (r - 1));
    for (const r of [2, 3]) expect(V(2 * r) - V(r)).toBeGreaterThan(3);
    expect(SELECTION_ASSUMES.join(' ')).not.toMatch(/2\.5 magnitudes/);
  });
});

describe('an exposure plan with an airmass that is not a number', () => {
  test('is bad input, not below the horizon', () => {
    const plan = airmass =>
      planExposure({
        zeroPoint: 1e9,
        source: { kind: 'point', mag: 20 },
        pixelScale: 0.5,
        fwhm: 1.2,
        skyMag: 21,
        readNoise: 5,
        targetSnr: 10,
        airmass,
      });
    expect(plan(NaN).reason).toBe('bad-input');
    expect(plan(Infinity).reason).toBe('below-horizon');
  });
});

describe('a night with the extinction held and a prior given', () => {
  test('adds no prior row', () => {
    const night = F.drawNight({ seed: 'defects' });
    const s = P.solveNight(night.observations, {
      fixed: { k: 0.2 },
      extinctionPrior: { k: 0.2, sigma: 0.05 },
    });
    expect(s.ok).toBe(true);
    expect(s.night.priorRow).toBe(false);
    expect(s.parameters.k.status).toBe('fixed');
  });
});

describe('a line whose peak is broadened by the instrument', () => {
  const line = fit => ({
    id: 'a',
    lambdaNm: 589,
    f: 0.45,
    fSource: 'invented',
    width: { widthNm: 0.002, sigmaNm: 1e-4 },
    fit,
  });
  const fit = {
    status: 'ok',
    lsfFwhmNm: 0.0235,
    sigmaNm: 0.0125,
    sigmaSigmaNm: 0.0005,
  };
  test('is tested at its own depth', () => {
    const sigmaLsf = fit.lsfFwhmNm / (2 * Math.sqrt(2 * Math.LN2));
    const observed = 0.2; // -ln(1 - 0.2) = 0.22, under the 0.3 cut as measured
    const r = ISM.columnDensity({
      lines: [line({ ...fit, peakDepth: observed })],
    });
    expect(sigmaLsf).toBeLessThan(fit.sigmaNm);
    expect(r.regime.tested).toBe(true);
    expect(r.regime.tau0).toBeGreaterThan(-Math.log(1 - observed));
    expect(r.regime.passed).toBe(r.regime.tau0 <= ISM.TAU0_MAX);
    expect(r.regime.passed).toBe(false);
  });
});

describe('an outburst search on a faint series', () => {
  test('does not take a few stray counts for an outburst', () => {
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const s = X.makeSyntheticSeries({
        seed,
        layout: { kind: 'segments', gtis: [[0, 40000]], binSeconds: 100 },
        netRates: { S: 0.004, H: 0.002 },
      }).series;
      const r = X.detectOutbursts(s);
      if (r.status === 'ok') expect(r.runs).toEqual([]);
    }
  });
});

describe('a luminosity at no redshift', () => {
  test('is refused', () => {
    const cosmology = createCosmology({ H0: 70, Om: 0.3, OL: 0.7 });
    const r = A.bandLuminosity({
      observedNm: 550,
      nuFnu: { value: 1e-13, sigma: 0 },
      z: 0,
      cosmology,
    });
    expect(r.status).not.toBe('ok');
    expect(r.code).toBe('bad-redshift');
  });
});

describe('a cone search', () => {
  test('counts the rows it could not propagate', () => {
    const cat = {
      ra: [10, 10.0001],
      dec: [20, 20],
      pmra: [0, NaN],
      pmdec: [0, 0],
      epoch: 2016,
    };
    const q = { raDeg: 10, decDeg: 20, radiusArcsec: 5 };
    expect(C.coneSearch(cat, q).unpropagated).toBe(0);
    const r = C.coneSearch(cat, { ...q, toEpoch: 2020 });
    expect(r.status).toBe('ok');
    expect(r.n).toBe(1);
    expect(r.unpropagated).toBe(1);
  });
});

describe('a mass fraction far outside 0 to 1', () => {
  test('is drawn within a cap, or reported as not drawable', () => {
    const g = () => 0;
    expect(drawFraction({ value: 0.4, sigma: 0.05 }, g)).toBeCloseTo(0.4, 12);
    expect(drawFraction({ value: 5, sigma: 0.05 }, g)).toBeNull();
  });
});
