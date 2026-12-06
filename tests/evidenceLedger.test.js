import { describe, test, expect } from '@jest/globals';

// =============================================================================
// The evidence ledger (Roadmap II, Prompt 70, parts 1 and 2)
// -----------------------------------------------------------------------------
// Every producer's entry holds its result as an envelope with where it was
// kept; an entry from before envelopes reads as one made after; the student's
// words are the only part that changes; and the report says the same numbers
// in English and Spanish.
// =============================================================================

import { webcrypto } from 'node:crypto';
import { TextDecoder } from 'node:util';
import { registerMessages, setLocale } from '../js/i18n/index.js';
import { EN_DEFERRED } from '../js/i18n/en.deferred.js';
import { ES_DEFERRED } from '../js/i18n/es.deferred.js';
import { EN_REPORT } from '../js/i18n/en.report.js';
import { ES_REPORT } from '../js/i18n/es.report.js';
import {
  SOURCE,
  SOURCES,
  annotate,
  buildEntry,
  provenanceOf,
  quantity,
  reviveEntry,
  snapshotFingerprint,
  withContext,
} from '../js/notebook/entry.js';
import { observedEntry } from '../js/notebook/observed.js';
import { solveNight, calibrate } from '../js/kernels/detector/photcal.js';
import { calibrationRecord } from '../js/instruments/photcal.js';
import { drawNight, drawTarget } from '../js/photcalField.js';
import { artifactEntry } from '../js/notebook/artifactEntry.js';
import {
  deriveEnvelope,
  envelopeOf,
  evidenceRows,
  ledgerDigest,
  ledgerRecord,
  observedRows,
} from '../js/notebook/ledger.js';
import { buildLedgerReport } from '../js/notebook/report.js';
import { artifact, validateArtifact } from '../js/platform/artifact.js';
import {
  TOKEN_ROWS,
  buildSubmission,
  encodeSubmission,
  readSubmissionToken,
  validateSubmission,
} from '../js/submission/submissionToken.js';
import { checkEvidence } from '../js/submission/ledgerDigest.js';
import { buildBackup } from '../js/investigations/progressBackup.js';

Object.defineProperty(globalThis, 'crypto', {
  configurable: true,
  value: webcrypto,
});

registerMessages('en', { ...EN_DEFERRED, ...EN_REPORT });
registerMessages('es', { ...ES_DEFERRED, ...ES_REPORT });

const at = 1_800_000_000_000;
const ctx = { lesson: 'keplers-laws', step: 'fit', assignment: 'a1' };
const sim = (source, extra = {}) =>
  withContext(ctx, () =>
    buildEntry({
      source,
      title: source,
      capturedAt: at,
      quantities: [
        quantity({
          label: 'Period',
          value: 3.5247,
          unit: 'd',
          uncertainty: 0.0012,
        }),
        quantity({ label: 'K', value: 85.2, unit: 'm/s', kind: 'truth' }),
        quantity({ label: 'chi2', value: 1.1, unit: '' }),
      ],
      provenance: provenanceOf({
        scenario: 'kepler',
        seed: 's1',
        integrator: 'rk4',
        timestep: 0.01,
        flags: ['truth-revealed'],
      }),
      ...extra,
    })
  );

const node = {
  id: 'n1',
  tool: 'line',
  version: '1.0.0',
  at: 2,
  params: { window: [6400, 6700] },
  quantities: [
    {
      id: 'ew',
      value: 7.01,
      unit: 'Angstrom',
      kind: 'measured',
      error: 0.16,
      errorKind: 'assumed',
    },
    { id: 'rest', value: 6564.6, unit: 'Angstrom', kind: 'assumed' },
    {
      id: 'velocity',
      value: -241,
      unit: 'km/s',
      kind: 'derived',
      error: 9.5,
    },
  ],
  warnings: [{ code: 'errorsFromScatter' }],
};
const source = {
  id: 'builtin:x',
  title: 'A star',
  source: { kind: 'builtin', id: 'sdss', version: '1' },
  license: { status: 'public-domain' },
  credit: 'SDSS',
  citations: [{ text: 'Abdurro’uf et al. 2022' }],
};
const digest = 'a'.repeat(64);

const every = () => [
  ...[
    SOURCE.RV_FIT,
    SOURCE.BENCH_COMPARISON,
    SOURCE.BENCH_RELIABILITY,
    SOURCE.BENCH_SWEEP,
    SOURCE.GW_OBSERVATION,
    SOURCE.STELLAR_LAB,
    SOURCE.BINARY_ORBIT,
    SOURCE.HORIZON_TRIALS,
  ].map(s => sim(s)),
  observedEntry({
    node,
    source,
    digest,
    changes: [{ op: 'crop' }, { op: 'normalize' }],
    title: 'Line',
    labels: { quantity: q => q.id, note: q => q.kind },
    capturedAt: at,
    context: { page: 'observatory', observation: source.id },
  }),
  observedEntry({
    node: {
      ...node,
      tool: 'guide:exo-star',
      quantities: [{ id: 's1', value: 1288, unit: '', kind: 'measured' }],
      warnings: [],
    },
    source,
    digest,
    changes: [],
    title: 'Guide',
    labels: { quantity: q => q.id, note: q => q.kind },
    steps: [['s1', 'done']],
    capturedAt: at,
    context: { page: 'observatory', guide: 'exo-star', path: 'intro' },
  }),
  artifactEntry({
    source: SOURCE.INFERENCE_FIT,
    title: 'Fit',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'fit-1',
      source: { kind: 'inference', id: 'rv', version: '1', digest },
      quantities: [
        {
          id: 'P',
          value: 3.5,
          unit: 'd',
          uncertainty: { kind: 'sigma', sigma: 0.01, basis: 'data' },
          origin: 'fitted',
        },
      ],
    }),
  }),
  artifactEntry({
    source: SOURCE.COMPUTE_CAPSULE,
    title: 'Capsule',
    capturedAt: at,
    context: { page: 'compute' },
    envelope: artifact({
      id: 'capsule-1',
      source: { kind: 'analysis', id: 'line-centroid', version: '1', digest },
      quantities: [
        {
          id: 'line.centroid',
          value: 6560.8,
          unit: 'Angstrom',
          uncertainty: { kind: 'sigma', sigma: 0.05, basis: 'data' },
          origin: 'measured',
        },
      ],
    }),
  }),
  artifactEntry({
    source: SOURCE.COMPARISON,
    title: 'Comparison',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'comparison-1',
      source: { kind: 'comparison', id: 'obs', version: '1.0.0', digest },
      quantities: [
        {
          id: 'objective:chi-square',
          value: 310.2,
          unit: '',
          uncertainty: { kind: 'none' },
          origin: 'derived',
        },
      ],
    }),
  }),
  // The marks on an image (js/measure/imageRecord.js, Prompt 179): replay and
  // the instrument are covered in tests/imageMeasure.test.js; here only that
  // it is an envelope the ledger can hold.
  artifactEntry({
    source: SOURCE.IMAGE_MARKS,
    title: 'Marks',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-marks-1',
      source: { kind: 'observation', id: 'frame', digest },
      quantities: [
        {
          id: 'm1.x',
          value: 30.2,
          unit: 'pix',
          uncertainty: { kind: 'sigma', sigma: 0.07, basis: 'data' },
          origin: 'measured',
        },
      ],
    }),
  }),
  // Photometry on an image (js/measure/photometry.js, Prompt 180): its replay
  // and the tool are covered in tests/photometry.test.js; here only that it is
  // an envelope the ledger can hold, with a limit and a failed quantity in it.
  artifactEntry({
    source: SOURCE.IMAGE_PHOTOMETRY,
    title: 'Photometry',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-photometry-1',
      source: { kind: 'observation', id: 'frame', digest },
      quantities: [
        {
          id: 'm1.net',
          value: 15012,
          unit: 'count',
          uncertainty: { kind: 'sigma', sigma: 158, basis: 'derived' },
          origin: 'measured',
        },
        {
          id: 'm2.net',
          value: 420,
          unit: 'count',
          uncertainty: {
            kind: 'limit',
            bound: 'upper',
            basis: 'derived',
            level: 0.99865,
          },
          origin: 'measured',
        },
        {
          id: 'm3.net',
          value: null,
          unit: 'count',
          uncertainty: { kind: 'failed', reason: 'saturated' },
          origin: 'measured',
        },
      ],
    }),
  }),
  // The calibration of an image (js/measure/calibrationRecord.js, Prompt 181):
  // the fit and its replay are covered in tests/astrometry.test.js; here only
  // that it is an envelope the ledger can hold.
  artifactEntry({
    source: SOURCE.IMAGE_CALIBRATION,
    title: 'Sky coordinates',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-calibration-1',
      source: { kind: 'observation', id: 'frame', digest },
      quantities: [
        {
          id: 'scale',
          value: 60.1,
          unit: 'arcsec',
          uncertainty: { kind: 'sigma', sigma: 0.2, basis: 'data' },
          origin: 'fitted',
        },
      ],
    }),
  }),
  // The PSF of an image (js/measure/detect.js, Prompt 183): its replay and the
  // tool are covered in tests/detection.test.js; here only that it is an
  // envelope the ledger can hold, with a fit-result record in it.
  artifactEntry({
    source: SOURCE.IMAGE_DETECTION,
    title: 'PSF',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-psf-1',
      source: { kind: 'observation', id: 'frame', digest },
      quantities: [
        {
          id: 'psf.fwhm',
          value: 3.02,
          unit: 'pix',
          uncertainty: { kind: 'sigma', sigma: 0.03, basis: 'data' },
          origin: 'fitted',
        },
      ],
      fit: {
        model: { id: 'psf-gaussian-mean', version: '1' },
        parameters: ['psf.fwhm'],
        covariance: {
          order: ['psf.fwhm'],
          values: [[0.0009]],
          units: ['pix'],
        },
        statistic: { name: 'chi2', value: 10.4, dof: 11 },
        residuals: { n: 12, rms: 0.04 },
        convergence: { converged: true },
        rank: { free: 1, rank: 1, status: 'full', notConstrained: [] },
      },
    }),
  }),
  // The completeness of an image (js/measure/inject.js, Prompt 184): its replay
  // and the tool are covered in tests/injection.test.js; here only that it is an
  // envelope the ledger can hold, with interval uncertainties in it.
  artifactEntry({
    source: SOURCE.IMAGE_INJECTION,
    title: 'Completeness',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-injection-1',
      source: { kind: 'observation', id: 'frame', digest },
      quantities: [
        {
          id: 'completeness.m50',
          value: -2.45,
          unit: 'mag',
          uncertainty: {
            kind: 'interval',
            lo: -2.52,
            hi: -2.38,
            level: 0.6827,
            basis: 'data',
          },
          origin: 'derived',
        },
        {
          id: 'completeness.bin.0',
          value: 0.9,
          unit: '',
          uncertainty: {
            kind: 'interval',
            lo: 0.8,
            hi: 0.96,
            level: 0.6827,
            basis: 'data',
          },
          origin: 'derived',
        },
      ],
    }),
  }),
  // A light curve from frames (js/measure/frameSeries.js, Prompt 185): its replay
  // and the tool are covered in tests/framePipeline.test.js; here only that it is
  // an envelope the ledger can hold, with sigma uncertainties in it.
  artifactEntry({
    source: SOURCE.IMAGE_SEQUENCE,
    title: 'Light curve from frames',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-sequence-1',
      source: { kind: 'observation', id: 'sequence', digest },
      quantities: [
        {
          id: 'lc.period',
          value: 0.1199,
          unit: 'd',
          uncertainty: { kind: 'sigma', sigma: 0.0004, basis: 'derived' },
          origin: 'measured',
        },
        {
          id: 'lc.amplitude',
          value: 0.051,
          unit: 'mag',
          uncertainty: { kind: 'sigma', sigma: 0.0012, basis: 'derived' },
          origin: 'measured',
        },
      ],
    }),
  }),
  // A sweep's analysis and an experiment's result, which js/experiments/
  // analysisPanel.js keeps as envelopes (P75 R-5: the list used to omit them).
  ...[
    [SOURCE.SWEEP_ANALYSIS, 'sweep-analysis', 'Sweep analysis'],
    [SOURCE.EXPERIMENT_RESULT, 'experiment-result', 'Experiment result'],
  ].map(([kind, id, title]) =>
    artifactEntry({
      source: kind,
      title,
      capturedAt: at,
      context: { page: 'experiments' },
      envelope: artifact({
        id: `${id}-1`,
        source: { kind: 'experiment', id, version: '1', digest },
        quantities: [
          {
            id: 'mean|P',
            value: 1.0004,
            unit: 'd',
            uncertainty: { kind: 'sigma', sigma: 0.0002, basis: 'data' },
            origin: 'derived',
          },
        ],
      }),
    })
  ),
  // A derived quantity (js/notebook/derivedEntry.js, Prompt 100): its formula
  // and inputs are covered in tests/formulaSurfaces.test.js; here only that it
  // is an envelope the ledger can hold.
  artifactEntry({
    source: SOURCE.DERIVED_QUANTITY,
    title: 'Derived quantity',
    capturedAt: at,
    context: { page: 'notebook' },
    envelope: artifact({
      id: 'derived-1',
      source: { kind: 'analysis', id: 'formula', version: '1', digest },
      quantities: [
        {
          id: 'q',
          value: 2,
          unit: 'm',
          uncertainty: { kind: 'sigma', sigma: 0.1, basis: 'derived' },
          origin: 'derived',
        },
      ],
    }),
  }),
  // A 3-D lab reading (js/lab3d/evidence.js, Prompt 105): its envelopes are
  // covered in tests/lab3dEvidence.test.js; here only that the ledger holds one.
  artifactEntry({
    source: SOURCE.LAB3D,
    title: '3-D lab reading',
    capturedAt: at,
    context: { page: 'lab3d' },
    envelope: artifact({
      id: 'lab3d:elements:0a1b2c3d:1',
      source: {
        kind: 'simulation',
        id: 'lab3d:system',
        version: '1.1.0',
        digest,
      },
      quantities: [
        {
          id: 'i',
          value: 12.5,
          unit: 'deg',
          uncertainty: { kind: 'none' },
          origin: 'derived',
        },
      ],
    }),
  }),
  // An astrometric time series (js/measure/astrometric-series.js, Prompt 186):
  // its fit and replay are covered in tests/astrometricSeries.test.js; here
  // only that it is an envelope the ledger can hold.
  artifactEntry({
    source: SOURCE.IMAGE_SERIES,
    title: 'Motion and parallax',
    capturedAt: at,
    context: { page: 'observatory' },
    envelope: artifact({
      id: 'image-series-1',
      source: { kind: 'observation', id: 'series', digest },
      quantities: [
        {
          id: 'parallax',
          value: 12.4,
          unit: 'mas',
          uncertainty: { kind: 'sigma', sigma: 0.3, basis: 'data' },
          origin: 'measured',
        },
      ],
    }),
  }),
  // A mission lab result (js/mission/evidence.js, Prompt 106): its envelopes
  // are covered in tests/missionEvidence.test.js; here only that the ledger
  // holds one.
  artifactEntry({
    source: SOURCE.MISSION_LAB,
    title: 'Mission budget',
    capturedAt: at,
    context: { page: 'mission' },
    envelope: artifact({
      id: 'mission:budget:0a1b2c3d:1',
      source: {
        kind: 'simulation',
        id: 'mission-lab',
        version: '1',
        digest,
      },
      quantities: [
        {
          id: 'dv.total',
          value: 5400,
          unit: 'm/s',
          uncertainty: { kind: 'none' },
          origin: 'derived',
        },
      ],
    }),
  }),
  // A photometric calibration of a synthetic night (js/photcalKeep.js, Prompt
  // 212): its kernel is covered in tests/photometricCalibration.test.js; here
  // only that the ledger holds one, with the atmospheric extinction in mag/airmass.
  (() => {
    const night = drawNight({ seed: 'ledger' });
    const solution = solveNight(night.observations);
    const target = drawTarget(night, {
      id: 'target',
      M: 13.2,
      C: 0.8,
      X: 1.9,
      sigma: 0.008,
      seed: 'ledger',
    });
    return artifactEntry({
      source: SOURCE.PHOTOMETRIC_CALIBRATION,
      title: 'Photometric calibration of a synthetic night',
      capturedAt: at,
      context: { page: 'sandbox' },
      envelope: calibrationRecord(solution, [calibrate(solution, target)], {
        id: 'photometric-calibration-ledger',
        source: { kind: 'forward-model', id: 'ledger', digest },
      }),
    });
  })(),
];

describe('every producer writes an envelope with where it was kept', () => {
  test('each entry holds a valid gravitas.artifact/1 and its context', () => {
    for (const e of every()) {
      const env = e.snapshot.artifact;
      expect(validateArtifact(env)).toEqual([]);
      expect(env.quantities.length).toBeGreaterThan(0);
      expect(env.provenance.context).toBeTruthy();
      expect(envelopeOf(e)).toBe(env);
    }
  });

  test('the list covers every notebook source there is', () => {
    // The lesson reading is built in tests/readingCapture.test.js: one more row
    // here would pass the 40 rows a submission token carries.
    const made = [
      ...every().map(e => e.source),
      SOURCE.LESSON_READING,
      SOURCE.SANDBOX_READING,
    ];
    expect([...new Set(made)].sort()).toEqual([...SOURCES].sort());
  });

  test('a lesson capture names the lesson, the step and the assignment', () => {
    const e = sim(SOURCE.RV_FIT);
    expect(e.snapshot.context).toEqual(ctx);
    expect(e.snapshot.artifact.provenance.context).toEqual(ctx);
    const env = e.snapshot.artifact;
    expect(env.source).toMatchObject({ kind: 'simulation', id: 'kepler' });
    expect(env.provenance.settings).toMatchObject({
      integrator: 'rk4',
      step: 0.01,
      seed: 's1',
    });
    expect(env.warnings).toContain('truth-revealed');
    expect(env.quantities.map(q => [q.unit, q.origin])).toEqual([
      ['d', 'measured'],
      ['m/s', 'truth'],
      ['', 'measured'],
    ]);
  });

  test('a measurement on data cites the data by digest and keeps its assumption', () => {
    const e = every().find(x => x.source === 'observatory');
    const env = e.snapshot.artifact;
    expect(env.source).toMatchObject({ kind: 'pipeline', id: 'line', digest });
    expect(env.quantities.map(q => [q.id, q.origin])).toEqual([
      ['ew', 'measured'],
      ['velocity', 'derived'],
      ['assumed:rest', 'assumed'],
    ]);
    expect(env.quantities[0].uncertainty.basis).toBe('assumed');
    expect(env.provenance.citations).toEqual(['Abdurro’uf et al. 2022']);
    expect(e.snapshot.observed.rows).toBeUndefined();
  });
});

describe('an entry kept before envelopes were written', () => {
  test('reads as one made after, and is not rewritten', () => {
    const now = sim(SOURCE.RV_FIT);
    const old = JSON.parse(JSON.stringify(now));
    delete old.snapshot.artifact;
    delete old.snapshot.context;
    old.fingerprint = snapshotFingerprint(old.snapshot);
    const revived = reviveEntry(old);
    expect(revived.tampered).toBeUndefined();
    expect(revived.snapshot.artifact).toBeUndefined();
    const projected = envelopeOf(revived);
    expect(validateArtifact(projected)).toEqual([]);
    expect(projected.quantities).toEqual(now.snapshot.artifact.quantities);
  });

  test('an old observed entry with rows is read from its fields', () => {
    const e = every().find(x => x.source === 'observatory');
    const t = id => (id.startsWith('led.') ? EN_REPORT[id] : id);
    const rows = observedRows(e.snapshot.observed, t);
    expect(rows.map(r => r[0])).toContain('Tool');
    expect(observedRows({ rows: [['a', 'b']] }, t)).toEqual([['a', 'b']]);
  });
});

describe('the student may change only their own words', () => {
  test('annotate leaves the snapshot, its envelope and its checksum alone', () => {
    const e = sim(SOURCE.RV_FIT);
    const n = annotate(e, { claim: 'my claim', title: 'mine' });
    expect(n.snapshot).toBe(e.snapshot);
    expect(n.fingerprint).toBe(e.fingerprint);
    expect(Object.isFrozen(n.snapshot.artifact.quantities[0])).toBe(true);
    expect(() => {
      'use strict';
      n.snapshot.artifact.quantities[0].value = 9;
    }).toThrow();
  });

  test('an edited envelope no longer matches its checksum', () => {
    const e = sim(SOURCE.RV_FIT);
    const raw = JSON.parse(JSON.stringify(e));
    raw.snapshot.artifact.quantities[0].value = 9;
    expect(reviveEntry(raw).tampered).toBe(true);
  });
});

describe('the ledger rows and digest', () => {
  test('one row per quantity, with the same numbers in both languages', async () => {
    const entries = every();
    await setLocale('en', { persist: false });
    const { t: te } = await import('../js/i18n/index.js');
    const en = evidenceRows(entries, te, 'en');
    await setLocale('es', { persist: false });
    const es = evidenceRows(entries, te, 'es');
    expect(en.length).toBe(es.length);
    expect(en.map(r => [r.value, r.unitId, r.half, r.origin])).toEqual(
      es.map(r => [r.value, r.unitId, r.half, r.origin])
    );
    expect(en.some(r => r.label !== es.find(x => x.id === r.id)?.label)).toBe(
      false
    );
    await setLocale('en', { persist: false });
  });

  test('the digest is stable and moves with any value', async () => {
    const entries = every();
    const a = await ledgerDigest(ledgerRecord(entries));
    expect(a).toMatch(/^[0-9a-f]{64}$/);
    expect(await ledgerDigest(ledgerRecord(entries))).toBe(a);
    const other = every();
    other[0] = sim(SOURCE.RV_FIT, {
      quantities: [quantity({ label: 'x', value: 1.0000001, unit: 'd' })],
    });
    expect(await ledgerDigest(ledgerRecord(other))).not.toBe(a);
  });

  test('a unit the registry does not know is carried as a warning, not guessed', () => {
    const env = deriveEnvelope({
      id: 'x',
      quantities: [
        { label: 'a', value: 1, unit: 'furlongs', kind: 'measured' },
      ],
    });
    expect(env.quantities[0].unit).toBeNull();
    expect(env.warnings).toContain('unit:q1:furlongs');
    expect(validateArtifact(env)).toEqual([]);
  });
});

describe('the report', () => {
  const text = bytes => new TextDecoder('latin1').decode(bytes);

  test('is tagged, prints the evidence table and states a digest, in both languages', async () => {
    const entries = every();
    for (const loc of ['en', 'es']) {
      await setLocale(loc, { persist: false });
      const out = text(await buildLedgerReport({ entries, locale: loc }));
      expect(out).toContain('/StructTreeRoot');
      expect(out).toContain('/MarkInfo');
      expect(out).toContain('/S /Table');
      expect(out).toContain('/S /TH');
      expect(out).toContain(
        loc === 'en' ? 'Evidence ledger' : 'Registro de evidencia'
      );
      expect(out).toContain('3.5247'.replace('.', loc === 'es' ? ',' : '.'));
    }
    await setLocale('en', { persist: false });
  });
});

describe('the submission token carries the ledger', () => {
  const lesson = {
    id: 'keplers-laws',
    title: "Kepler's Laws",
    steps: [{ sid: 'one', type: 'read', title: 'A step' }],
  };
  const backup = () =>
    buildBackup({
      lesson,
      responses: {},
      attempts: {},
      visited: ['one'],
      stepSid: 'one',
      startedAt: '2026-09-01T10:00:00.000Z',
      studentName: 'A Student',
    });
  // Every source's entry together holds more rows than a token carries
  // (TOKEN_ROWS), so these leave out the calibration's, the PSF's, the completeness's, the light curve's and
  // the astrometric series' and the photometric calibration's one row each; the cut to the limit is tested on its own below.
  const withLedger = async (
    entries = every().filter(
      e =>
        e.source !== SOURCE.IMAGE_CALIBRATION &&
        e.source !== SOURCE.IMAGE_DETECTION &&
        e.source !== SOURCE.IMAGE_INJECTION &&
        e.source !== SOURCE.IMAGE_SEQUENCE &&
        e.source !== SOURCE.IMAGE_SERIES &&
        e.source !== SOURCE.PHOTOMETRIC_CALIBRATION
    )
  ) => {
    const record = ledgerRecord(entries);
    const digest = await ledgerDigest(record);
    return {
      record,
      digest,
      sub: buildSubmission({ backup: backup(), record, digest }),
    };
  };
  const back = async sub => {
    const { token } = await encodeSubmission(sub);
    const read = await readSubmissionToken(token);
    expect(read.ok).toBe(true);
    return read.submission;
  };

  test('a v2 token states the digest, the ids and the rows, and reads back verified', async () => {
    const { sub, digest, record } = await withLedger();
    expect(sub.v).toBe(2);
    const read = await back(sub);
    const check = await checkEvidence(read.ev);
    expect(check.state).toBe('verified');
    expect(check.digest).toBe(digest);
    expect(check.ids).toEqual(record.ids);
    expect(check.rows.length).toBe(Math.min(record.rows.length, TOKEN_ROWS));
  });

  test('a v1 token, which has no evidence, is still read and says so', async () => {
    const v1 = { ...buildSubmission({ backup: backup() }), v: 1 };
    expect(validateSubmission(v1).ok).toBe(true);
    const read = await back(v1);
    expect(read.v).toBe(1);
    expect((await checkEvidence(read.ev)).state).toBe('none');
  });

  test('a table with one value changed no longer matches its digest', async () => {
    const { sub } = await withLedger();
    const read = await back(sub);
    const edited = JSON.parse(JSON.stringify(read.ev));
    const i = edited.r[0].findIndex(v => typeof v === 'number');
    edited.r[0][i] += 1;
    expect((await checkEvidence(edited)).state).toBe('mismatch');
    const dropped = { ...read.ev, r: read.ev.r.slice(1) };
    expect((await checkEvidence(dropped)).state).not.toBe('verified');
  });

  test('a token cut to its row limit says the rest cannot be checked', async () => {
    const { sub } = await withLedger();
    const cut = { ...sub, ev: { ...sub.ev, n: TOKEN_ROWS + 5, r: sub.ev.r } };
    expect((await checkEvidence(cut.ev)).state).toBe('partial');
  });

  test('a malformed ev is refused by name', async () => {
    const { sub } = await withLedger();
    expect(validateSubmission({ ...sub, ev: { d: 1 } })).toEqual({
      ok: false,
      reason: 'badEvidence',
    });
  });
});
