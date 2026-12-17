// =============================================================================
// The four cosmology investigations, in two languages (Roadmap II, P91)
// -----------------------------------------------------------------------------
// Every number a lesson writes is recomputed from the pipeline the instrument
// draws, in the form the readout prints it, and fed to the step's own validator;
// the two languages carry the same step structure; the instruments' words exist
// in both. The depth steps' expected values are recomputed here too.
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { loadCosmologyData } from '../js/cosmologyData.js';
// The shared module first: Jest's VM loses a module several imports link at once.
import { createCosmology } from '../js/kernels/cosmology/index.js';
import { EN_COSMOLOGY } from '../js/i18n/en.cosmology.js';
import { ES_COSMOLOGY } from '../js/i18n/es.cosmology.js';
import EXPANDING_DEEP from '../js/data/investigations/depth/the-expanding-universe.js';
import CANDLES_DEEP from '../js/data/investigations/depth/standard-candles.js';
import RUNG_DEEP from '../js/data/investigations/depth/the-first-rung.js';
import SHAPE_DEEP from '../js/data/investigations/depth/the-shape-of-expansion.js';
import WHERE_DEEP from '../js/data/investigations/depth/where-galaxies-live.js';
import ES from './cosmologyInvestigationsEs.js';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fileFetch = async url => ({
  ok: true,
  json: async () =>
    JSON.parse(readFileSync(path.join(REPO, url.slice(1)), 'utf8')),
});
// The instruments fetch their sidecar files by site URL; Node serves them from disk.
globalThis.fetch = fileFetch;
const W = await import('../js/cosmologyWidgets.js');
await W.cosmologyReady;
const { hubbleLawView, diagramView, wedgeView, bestFit, COSMOLOGY_WIDGETS } = W;
let data;
beforeAll(async () => {
  data = await loadCosmologyData(fileFetch);
});

const near = (got, want, tol) =>
  expect(Math.abs(got - want)).toBeLessThanOrEqual(tol);
const IDS = [
  'the-expanding-universe',
  'standard-candles',
  'the-shape-of-expansion',
  'where-galaxies-live',
];
const lesson = id => INVESTIGATIONS.find(l => l.id === id);
const grade = (id, sid, v) =>
  lesson(id)
    .steps.find(s => s.sid === sid)
    .validate(v)?.level;
const deep = (d, sid) => d.steps.find(s => s.sid === sid);
/** The redshift whose comoving distance is r (Mpc), by bisection. */
const zOf = (c, r) => {
  let lo = 0;
  let hi = 0.5;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (c.comovingDistance(mid) < r) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

describe('the lessons exist and are wired', () => {
  test.each(IDS)('%s has unique step ids and a tool on every step', id => {
    const l = lesson(id);
    expect(l).toBeTruthy();
    const sids = l.steps.map(s => s.sid);
    expect(new Set(sids).size).toBe(sids.length);
    for (const s of l.steps) expect(s.tool?.id).toBeTruthy();
  });
  test('every tool value names a control of its instrument', () => {
    const controls = Object.fromEntries(
      COSMOLOGY_WIDGETS.map(w => [w.id, w.controls.map(c => c.id)])
    );
    for (const id of IDS)
      for (const s of lesson(id).steps)
        for (const k of Object.keys(s.tool.values))
          expect(controls[s.tool.id]).toContain(k);
    for (const d of [EXPANDING_DEEP, CANDLES_DEEP, SHAPE_DEEP, WHERE_DEEP])
      for (const s of d.steps)
        for (const k of Object.keys(s.tool.values))
          expect(controls[s.tool.id]).toContain(k);
  });
});

describe('the instruments', () => {
  test('every readout lists numbers and no NaN, at the control values the lessons use', () => {
    for (const w of COSMOLOGY_WIDGETS) {
      for (const p of w.presets) {
        const rows = w.readout({ ...p.values });
        expect(rows.length).toBeGreaterThan(3);
        for (const r of rows) {
          expect(String(r.value)).not.toMatch(/NaN|undefined/);
        }
      }
    }
  });
  test('the words exist in both languages with the same keys', () => {
    expect(Object.keys(ES_COSMOLOGY).sort()).toEqual(
      Object.keys(EN_COSMOLOGY).sort()
    );
    for (const v of Object.values(ES_COSMOLOGY))
      expect(v.length).toBeGreaterThan(0);
  });
});

describe('The Expanding Universe', () => {
  const id = 'the-expanding-universe';
  const h = (sample, zmax = 0.1) => hubbleLawView({ sample, zmax }, data);
  const step = sid => lesson(id).steps.find(s => s.sid === sid);
  /** What a Take reading records: the slope's number and the settings it was taken at. */
  const took = (zmax, sample = 1) => ({
    s: { sample, zmax },
    h: h(sample, zmax).origin.H0,
  });
  const scan = zs =>
    Object.fromEntries(zs.map((z, i) => [`s${i + 1}`, took(z)]));
  const run = (zs, typed) => {
    const got = scan(zs);
    const v =
      typed ??
      Object.fromEntries(Object.entries(got).map(([k, r]) => [k, r.h]));
    return step('scan-the-range').validate(v, {}, got);
  };
  test('the steps accept the fit’s own numbers', () => {
    const a = h(0);
    expect(
      grade(id, 'hubbles-slope', {
        h0: a.origin.H0,
        sigma: a.origin.sigmaH0Scaled,
      })
    ).toBe('ok');
    const b = h(1, 0.1);
    expect(grade(id, 'a-modern-sample', { n: b.n, h0: b.origin.H0 })).toBe(
      'ok'
    );
    expect(grade(id, 'hubbles-slope', { h0: 70, sigma: 42 })).toBe('error');
  });
  test('the retired steps name successors the lesson has', () => {
    const l = lesson(id);
    const ids = new Set(l.steps.map(s => s.sid));
    for (const d of [EXPANDING_DEEP]) for (const s of d.steps) ids.add(s.sid);
    for (const [old, r] of Object.entries(l.retired)) {
      expect(ids.has(old)).toBe(false);
      expect(ids.has(r.to)).toBe(true);
      expect(r.was.en.length).toBeGreaterThan(0);
      expect(r.was.es.length).toBeGreaterThan(0);
    }
  });
  test('the readout rows a reading is taken from exist, and a reading keeps the range it was taken at', () => {
    const w = COSMOLOGY_WIDGETS.find(x => x.id === 'hubble-law');
    const rows = w.readout({ sample: 1, zmax: 0.3 });
    for (const rid of ['n', 'h0', 'sigma'])
      expect(rows.find(r => r.id === rid)?.text).toMatch(/^[0-9.]+$/);
    near(Number(rows.find(r => r.id === 'h0').text), h(1, 0.3).origin.H0, 0.01);
    // The step that holds the trend withholds the readout's own explanation of it.
    const held = w.readout({ sample: 1, zmax: 0.3 }, {}, { withhold: ['how'] });
    expect(held.find(r => r.id === 'how')).toBeUndefined();
    expect(held.find(r => r.id === 'h0')).toBeTruthy();
  });
  test('the scan accepts five spread ranges and finds the slope falling', () => {
    const r = run([0.05, 0.12, 0.25, 0.38, 0.5]);
    expect(r.level).toBe('ok');
    expect(r.message).toMatch(/falls as the range reaches farther/);
  });
  test('a scan that stops at one range fails with the authored message', () => {
    const narrow = run([0.1, 0.11, 0.12, 0.13, 0.14]);
    expect(narrow.level).toBe('error');
    expect(narrow.message).toMatch(
      /A scan that stays in one part of the control/
    );
    const repeated = run([0.1, 0.1, 0.3, 0.4, 0.5]);
    expect(repeated.level).toBe('error');
    expect(repeated.message).toMatch(/same range/);
    const nebulae = step('scan-the-range').validate(
      { s1: 1, s2: 2, s3: 3, s4: 4, s5: 5 },
      {},
      {
        s1: { s: { sample: 0, zmax: 0.1 } },
        s2: took(0.2),
        s3: took(0.3),
        s4: took(0.4),
        s5: took(0.5),
      }
    );
    expect(nebulae.level).toBe('error');
    expect(nebulae.message).toMatch(/Hubble’s nebulae/);
    // Typed values carry no range: five slopes that barely move are told so.
    const typed = step('scan-the-range').validate(
      { s1: 66.3, s2: 66.2, s3: 66.4, s4: 66.1, s5: 66.3 },
      {},
      {}
    );
    expect(typed.level).toBe('error');
    expect(typed.message).toMatch(/almost the same/);
  });
  test('the sentences about the numbers are true', () => {
    const a = h(0);
    expect(a.n).toBe(24);
    near(a.origin.H0, 423.9, 0.2);
    near(a.line.H0, 454.2, 0.5);
    near(a.line.sigmaH0Scaled, 75, 1);
    near(a.origin.H0 / 70, 6.06, 0.01);
    expect(Math.max(...a.y)).toBe(1090);
    expect(Math.max(...a.x)).toBe(2);
    near(Math.abs(a.line.H0 - a.origin.H0), 30, 1);
    const b = h(1, 0.1);
    const c = h(1, 0.5);
    expect([b.n, c.n]).toEqual([197, 955]);
    near(b.origin.H0, 66.33, 0.01);
    near(c.origin.H0, 59.35, 0.01);
    near(b.origin.sigmaH0Scaled, 0.245, 0.002);
    near(c.origin.sigmaH0Scaled, 0.196, 0.002);
    expect(c.origin.H0).toBeLessThan(b.origin.H0);
  });
  test('the slope falls as the range grows, from z ≤ 0.05 to z ≤ 0.50 (the trend the prediction holds)', () => {
    const zs = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5];
    const slopes = zs.map(z => h(1, z).origin.H0);
    for (let i = 1; i < slopes.length; i++)
      expect(slopes[i]).toBeLessThan(slopes[i - 1]);
    // "A few tenths" at the near end, as the which-range step says.
    expect(slopes[0] - slopes[1]).toBeLessThan(0.6);
    expect(h(1, 0.05).origin.sigmaH0Scaled).toBeLessThan(0.4);
  });
  test('depth', () => {
    const a = h(0);
    const b = h(1, 0.1);
    const c = h(1, 0.5);
    near(
      deep(EXPANDING_DEEP, 'the-hubble-time').answer,
      977.8 / a.origin.H0,
      0.01
    );
    // The age's error is the slope's fractional error.
    near(
      (977.8 / a.origin.H0) * (a.origin.sigmaH0Scaled / a.origin.H0),
      0.23,
      0.01
    );
    near(a.origin.sigmaH0Scaled / a.origin.H0, 0.1, 0.01);
    // The new distance: 150 Mpc is inside the supernovae and outside Hubble's table.
    const answer = deep(EXPANDING_DEEP, 'a-velocity-at-a-new-distance');
    near(answer.answer, 150 * b.origin.H0, 5);
    near(answer.misconceptions[0].equals, 150 * a.origin.H0, 60);
    const nearby = [...b.x]
      .map((x, i) => [x, b.y[i]])
      .filter(([x]) => x > 130 && x < 170);
    expect(nearby.length).toBeGreaterThan(20);
    const mean = nearby.reduce((t, [, y]) => t + y, 0) / nearby.length;
    near(mean, answer.answer, 400);
    expect(Math.max(...a.x)).toBeLessThan(150);
    near(
      deep(EXPANDING_DEEP, 'the-slopes-error').answer,
      (100 * b.origin.sigmaH0Scaled) / b.origin.H0,
      0.01
    );
    near(
      deep(EXPANDING_DEEP, 'how-many-errors-apart').answer,
      (b.origin.H0 - c.origin.H0) /
        Math.hypot(b.origin.sigmaH0Scaled, c.origin.sigmaH0Scaled),
      0.3
    );
    // 197 of the 955 are shared, and 758 are not.
    expect([b.n, c.n - b.n]).toEqual([197, 758]);
  });
});

describe('Standard Candles', () => {
  const id = 'standard-candles';
  const d = (calib, om = 0.3) =>
    diagramView({ om, h0: 70, calib, view: 0 }, data);
  const step = sid => lesson(id).steps.find(s => s.sid === sid);
  /** A reading as Take records it: the number and the settings it was taken at. */
  const at = (calib, om = 0.3, h0 = 70) => ({
    s: { om, h0, calib, view: 0 },
    h: d(calib, om).impliedH0,
    c: d(calib, om).at.chi2,
  });
  const scan = (calibs, extra = {}) => {
    const r = calibs.map(c => at(c));
    const got = {
      h1: r[0],
      chiA: r[0],
      h2: r[1],
      h3: r[2],
      h4: r[3],
      chiB: r[3],
      ...extra,
    };
    const v = {
      h1: r[0].h,
      chiA: r[0].c,
      h2: r[1].h,
      h3: r[2].h,
      h4: r[3].h,
      chiB: r[3].c,
      pct: 4.5,
    };
    return { v, got };
  };
  const run = (calibs, over = {}, extra) => {
    const { v, got } = scan(calibs, extra);
    return step('a-calibration-shift').validate({ ...v, ...over }, {}, got);
  };
  test('the steps accept the readout’s numbers', () => {
    const f = d(0);
    expect(grade(id, 'the-sample', { n: f.best.n, chi2: f.best.chi2 })).toBe(
      'ok'
    );
    expect(run([0.1, 0.2, -0.1, 0.3]).level).toBe('ok');
    expect(run([0.05, 0.15, 0.25, -0.2], { pct: 4.4 }).level).toBe('ok');
  });
  test('a Hubble constant at or below zero is not a reading', () => {
    for (const h of ['h1', 'h2', 'h3', 'h4'])
      for (const x of [-70, 0]) {
        const r = run([0.1, 0.2, -0.1, 0.3], { [h]: x });
        expect(r.level).toBe('error');
        expect(r.message).toMatch(/above zero/);
      }
  });
  test('the retired steps name successors the lesson has', () => {
    const l = lesson(id);
    const ids = new Set(l.steps.map(s => s.sid));
    for (const s of CANDLES_DEEP.steps) ids.add(s.sid);
    for (const [old, r] of Object.entries(l.retired)) {
      expect(ids.has(old)).toBe(false);
      expect(ids.has(r.to)).toBe(true);
      expect(r.was.en.length).toBeGreaterThan(0);
      expect(r.was.es.length).toBeGreaterThan(0);
    }
  });
  test('the readout rows a reading is taken from exist, and the rows that answer are withheld on request', () => {
    const w = COSMOLOGY_WIDGETS.find(x => x.id === 'hubble-diagram');
    const rows = w.readout({ om: 0.3, h0: 70, calib: 0.2, view: 0 });
    near(Number(rows.find(r => r.id === 'implied').text), 63.84, 0.01);
    expect(rows.find(r => r.id === 'chi2at').text).toMatch(/^[0-9.]+$/);
    const held = w.readout(
      { om: 0.3, h0: 70, calib: 0.2, view: 0 },
      {},
      { withhold: ['how', 'perTenth', 'h0range'] }
    );
    for (const rid of ['how', 'perTenth', 'h0range'])
      expect(held.find(r => r.id === rid)).toBeUndefined();
    expect(held.find(r => r.id === 'implied')).toBeTruthy();
    expect(held.find(r => r.id === 'chi2at')).toBeTruthy();
  });
  test('a scan at one shift, or a calibration read without the Hubble constant moving, fails with the authored message', () => {
    const nearOne = run([0.1, 0.11, 0.12, 0.13]);
    expect(nearOne.level).toBe('error');
    expect(nearOne.message).toMatch(/A scan that stays near one value/);
    const same = run([0.1, 0.1, 0.2, 0.3]);
    expect(same.level).toBe('error');
    expect(same.message).toMatch(/same shift/);
    const zero = run([0, 0.1, 0.2, 0.3]);
    expect(zero.level).toBe('error');
    expect(zero.message).toMatch(/no shift/);
    // Missing the Hubble constant: the step has nothing to judge.
    const { v, got } = scan([0.1, 0.2, -0.1, 0.3]);
    delete v.h3;
    expect(step('a-calibration-shift').validate(v, {}, got)).toBeNull();
  });
  test('a scan that moves another control is told so, and a percent for a whole magnitude or a fraction is told how', () => {
    const { v, got } = scan([0.1, 0.2, -0.1, 0.3]);
    got.h2 = at(0.2, 0.36);
    const moved = step('a-calibration-shift').validate(v, {}, got);
    expect(moved.level).toBe('warn');
    expect(moved.message).toMatch(/matter density or the Hubble constant/);
    expect(run([0.1, 0.2, -0.1, 0.3], { pct: 45 }).message).toMatch(
      /whole magnitude/
    );
    expect(run([0.1, 0.2, -0.1, 0.3], { pct: 0.045 }).message).toMatch(
      /fraction/
    );
    expect(run([0.1, 0.2, -0.1, 0.3], { pct: 9 }).level).toBe('error');
    // The two chi-square readings must agree.
    const different = run([0.1, 0.2, -0.1, 0.3], { chiB: 1750 });
    expect(different.level).toBe('warn');
  });
  test('the sentences about the numbers are true', () => {
    const f = d(0);
    expect(f.best.n).toBe(1829);
    expect(f.best.dof).toBe(1827);
    near(f.best.chi2, 1687.9, 0.1);
    near(d(0.1).impliedH0, 66.85, 0.01);
    near(f.perTenth, 4.5, 0.01);
    // The chi-square of the curve does not move with the calibration, nor with H0.
    expect(d(0.1).at.chi2).toBe(f.at.chi2);
    for (const c of [-0.3, -0.1, 0.05, 0.2, 0.3])
      expect(d(c).at.chi2).toBe(f.at.chi2);
    expect(bestFit(data).degeneracy.range).toBeLessThan(1e-9);
    near(0.4605 * 0.051 * 100, 2.35, 0.01);
    // The percent per tenth of a magnitude from any shift of the scan is inside what the step accepts.
    for (const c of [-0.3, -0.2, -0.1, 0.1, 0.2, 0.3]) {
      const per =
        Math.abs(100 * (1 - d(c).impliedH0 / 70)) / (Math.abs(c) / 0.1);
      expect(per).toBeGreaterThan(3.9);
      expect(per).toBeLessThan(5);
    }
    // 5 sigma-free arithmetic quoted in the lesson
    near(70 * 10 ** (-0.15 / 5), 65.33, 0.01);
  });
  test('depth', () => {
    near(
      deep(CANDLES_DEEP, 'the-distance-factor').answer,
      100 * (10 ** 0.02 - 1),
      0.005
    );
    // The fall in H0 the distance factor implies is the percent the scan finds.
    near(100 * (1 - 1 / 10 ** 0.02), d(0.1).perTenth, 0.005);
    expect(
      CANDLES_DEEP.steps.find(s => s.sid === 'and-the-hubble-constant')
    ).toBeUndefined();
    near(
      deep(CANDLES_DEEP, 'the-calibration-for-one-percent').answer,
      5 * Math.log10(1.01),
      0.0001
    );
    near(
      deep(CANDLES_DEEP, 'a-five-percent-gap').answer,
      5 * Math.log10(1.05),
      0.001
    );
    // The scan constant (4.5 percent for 0.1 mag) agrees with the logarithms to the rounding the steps say.
    near(
      0.1 / 4.5,
      deep(CANDLES_DEEP, 'the-calibration-for-one-percent').answer,
      0.001
    );
    near(
      0.1 * (5 / 4.5),
      deep(CANDLES_DEEP, 'a-five-percent-gap').answer,
      0.006
    );
  });
});

describe('The Shape of Expansion', () => {
  const id = 'the-shape-of-expansion';
  const d = (om, calib = 0) =>
    diagramView({ om, h0: 70, calib, view: 0 }, data);
  const step = sid => lesson(id).steps.find(s => s.sid === sid);
  /** A reading as Take records it: the chi-square of the curve and the settings it was taken at. */
  const took = (om, calib = 0) => ({
    s: { om, h0: 70, calib, view: 0 },
    c: d(om, calib).at.chi2,
  });
  const scan = (oms, over = {}) => {
    const r = oms.map(om => took(om));
    const ids = ['c1', 'c2', 'c3', 'c4', 'c5'];
    const v = Object.fromEntries(ids.map((k, i) => [k, r[i].c]));
    const got = Object.fromEntries(ids.map((k, i) => [k, r[i]]));
    return {
      v: { ...v, best: 0.36, lo: 0.35, hi: 0.37, ...over },
      got,
    };
  };
  const run = (oms, over) => {
    const { v, got } = scan(oms, over);
    return step('scan-for-the-best-fit').validate(v, {}, got);
  };
  test('the steps accept the readout’s numbers', () => {
    const m = took(1);
    expect(
      step('matter-only-fit').validate({ chi2: m.c }, {}, { chi2: m })?.level
    ).toBe('ok');
    const b = bestFit(data).fit;
    expect(
      step('compare-with-the-printed-fit').validate({
        printed: Number(b.Om.toPrecision(3)),
        mine: 0.36,
      })?.level
    ).toBe('ok');
    const u = { s: { om: 0.3, h0: 70, calib: 0, view: 0 } };
    expect(
      step('the-usual-value').validate(
        { delta: Number(d(0.3).dchi2.toPrecision(4)) },
        {},
        { delta: u }
      )?.level
    ).toBe('ok');
    expect(grade(id, 'the-usual-value', { delta: 3 })).toBe('error');
  });
  test('Ωm = 1 taken at another Ωm is told so', () => {
    const r = step('matter-only-fit').validate(
      { chi2: took(0.5).c },
      {},
      { chi2: took(0.5) }
    );
    expect(r.level).toBe('error');
    expect(r.message).toMatch(/taken at Ωm = 0\.5/);
  });
  test('a scan that finds a minimum passes, and the scan the lesson’s numbers describe is among those accepted', () => {
    expect(run([0.3, 0.35, 0.36, 0.37, 0.5]).level).toBe('ok');
    expect(run([0.2, 0.33, 0.36, 0.4, 0.6]).level).toBe('ok');
  });
  test('a scan with no minimum found, at one corner of the control, or with a repeated value fails with the authored message', () => {
    // The lowest is at the edge: the chi-square falls to the end of the scan.
    const edge = run([0.1, 0.2, 0.25, 0.3, 0.33], { best: 0.31 });
    expect(edge.level).toBe('error');
    expect(edge.message).toMatch(/No minimum is found/);
    const corner = run([0.34, 0.35, 0.36, 0.37, 0.38]);
    expect(corner.level).toBe('error');
    expect(corner.message).toMatch(/one corner/);
    const same = run([0.3, 0.3, 0.36, 0.4, 0.5]);
    expect(same.level).toBe('error');
    expect(same.message).toMatch(/same Ωm/);
  });
  test('a best that does not lie beside the lowest reading, and a range that contradicts the readings, are told how', () => {
    const away = run([0.3, 0.35, 0.36, 0.37, 0.5], { best: 0.45 });
    expect(away.level).toBe('error');
    expect(away.message).toMatch(/between those two/);
    const swapped = run([0.3, 0.35, 0.36, 0.37, 0.5], { lo: 0.37, hi: 0.35 });
    expect(swapped.level).toBe('error');
    // 0.35 is 0.89 above the lowest, so a range that contains it only if it is within 1.5 passes;
    // 0.3 is 30.9 above and cannot be inside a range of within 1.
    const wide = run([0.3, 0.35, 0.36, 0.37, 0.5], { lo: 0.29, hi: 0.4 });
    expect(wide.level).toBe('warn');
    expect(wide.message).toMatch(/inside the range you gave/);
    const narrow = run([0.3, 0.35, 0.36, 0.37, 0.5], { lo: 0.355, hi: 0.365 });
    expect(narrow.level).toBe('warn');
    expect(narrow.message).toMatch(/outside the range you gave/);
    // A reading the step cannot place is not judged.
    const { v } = scan([0.3, 0.35, 0.36, 0.37, 0.5]);
    delete v.c3;
    expect(step('scan-for-the-best-fit').validate(v, {}, {})).toBeNull();
  });
  test('the printed fit is compared with the student’s own best', () => {
    const cmp = mine =>
      step('compare-with-the-printed-fit').validate({ printed: 0.361, mine });
    expect(cmp(0.35).level).toBe('ok');
    expect(cmp(0.35).message).toMatch(/inside/);
    expect(cmp(0.4).level).toBe('ok');
    expect(cmp(0.4).message).toMatch(/outside its 68% interval/);
    expect(cmp(0.6).level).toBe('warn');
    expect(
      step('compare-with-the-printed-fit').validate({ printed: 3, mine: 0.36 })
        .level
    ).toBe('error');
  });
  const shifted = (oms, calibs) => {
    const r = oms.map((om, i) => took(om, calibs[i]));
    const ids = ['a1', 'a2', 'a3'];
    return step('scan-at-a-shift').validate(
      Object.fromEntries(ids.map((k, i) => [k, r[i].c])),
      {},
      Object.fromEntries(ids.map((k, i) => [k, r[i]]))
    );
  };
  test('a scan at a shift finds the same minimum, and a zero or a moved shift, or a middle that is not the lowest, is told so', () => {
    expect(shifted([0.3, 0.36, 0.42], [0.15, 0.15, 0.15]).level).toBe('ok');
    // The chi-square at each Ωm is the unshifted one: the shift moves nothing the fit sees.
    for (const om of [0.3, 0.36, 0.42, 0.5])
      expect(d(om, 0.15).at.chi2).toBe(d(om, 0).at.chi2);
    expect(shifted([0.3, 0.36, 0.42], [0, 0, 0]).message).toMatch(
      /shift at zero/
    );
    expect(shifted([0.3, 0.36, 0.42], [0.1, 0.2, 0.3]).level).toBe('warn');
    expect(shifted([0.3, 0.36, 0.36], [0.1, 0.1, 0.1]).message).toMatch(
      /same Ωm/
    );
    const off = shifted([0.3, 0.45, 0.6], [0.15, 0.15, 0.15]);
    expect(off.level).toBe('warn');
    expect(off.message).toMatch(/not the lowest/);
  });
  test('the retired steps name successors the lesson has', () => {
    const l = lesson(id);
    const ids = new Set(l.steps.map(s => s.sid));
    for (const s of SHAPE_DEEP.steps) ids.add(s.sid);
    for (const [old, r] of Object.entries(l.retired)) {
      expect(ids.has(old)).toBe(false);
      expect(ids.has(r.to)).toBe(true);
      expect(r.was.en.length).toBeGreaterThan(0);
      expect(r.was.es.length).toBeGreaterThan(0);
    }
  });
  test('the rows that print the answer are withheld on request, and the rows a reading is taken from exist', () => {
    const w = COSMOLOGY_WIDGETS.find(x => x.id === 'hubble-diagram');
    const v = { om: 0.3, h0: 70, calib: 0, view: 0 };
    const all = w.readout(v);
    for (const rid of ['bestOm', 'interval', 'chi2', 'delta', 'chi2at'])
      expect(all.find(r => r.id === rid)).toBeTruthy();
    near(Number(all.find(r => r.id === 'bestOm').text), 0.361, 0.0005);
    near(Number(all.find(r => r.id === 'delta').text), 30.9, 0.05);
    const held = w.readout(
      v,
      {},
      {
        withhold: step('scan-for-the-best-fit').tool.withhold,
      }
    );
    for (const rid of ['bestOm', 'interval', 'chi2', 'delta', 'how', 'h0range'])
      expect(held.find(r => r.id === rid)).toBeUndefined();
    expect(held.find(r => r.id === 'chi2at')).toBeTruthy();
    // The compare step shows the fit, and still withholds the explanation of the scale.
    const cmp = w.readout(v, {}, step('compare-with-the-printed-fit').tool);
    expect(cmp.find(r => r.id === 'bestOm')).toBeTruthy();
    expect(cmp.find(r => r.id === 'how')).toBeUndefined();
  });
  test('the sentences about the numbers are true', () => {
    const b = bestFit(data).fit;
    near(b.Om, 0.361, 0.0005);
    near(b.omInterval[0], 0.349, 0.0006);
    near(b.omInterval[1], 0.372, 0.0006);
    near(d(0).at.chi2, 3683.7, 0.2);
    near(d(0.3).dchi2, 30.9, 0.05);
    near(Math.sqrt(d(0.3).dchi2), 5.56, 0.01);
    near(d(1).at.chi2, 3303, 4);
    expect(b.dof).toBe(1827);
    expect(Math.abs(b.Om - 0.352)).toBeLessThan(0.01);
    near(0.017 / ((b.omInterval[1] - b.omInterval[0]) / 2), 1.48, 0.01);
    near(d(0.36).at.chi2, 1687.93, 0.01);
    // The lesson’s example scan: lowest at 0.36, higher on both sides, 0.35 and 0.37 within 1 of it.
    const c = [0.3, 0.35, 0.36, 0.37, 0.5].map(om => d(om).at.chi2);
    expect(c[2]).toBeLessThan(c[1]);
    expect(c[2]).toBeLessThan(c[3]);
    expect(c[1] - c[2]).toBeLessThan(1);
    expect(c[3] - c[2]).toBeLessThan(1);
    // The published interval is 0.017; the left-out errors it implies, in quadrature, are about the counted ones.
    const half = (b.omInterval[1] - b.omInterval[0]) / 2;
    near(Math.sqrt(0.017 ** 2 - half ** 2), 0.0125, 0.0005);
  });
  test('depth', () => {
    const b = bestFit(data).fit;
    near(deep(SHAPE_DEEP, 'acceleration-today').answer, 1.5 * b.Om - 1, 0.002);
    near(
      deep(SHAPE_DEEP, 'the-dark-energy-share').answer,
      100 * (1 - b.Om),
      0.05
    );
    near(
      deep(SHAPE_DEEP, 'how-many-sigma-is-0-3').answer,
      Math.sqrt(d(0.3).dchi2),
      0.01
    );
    near(
      deep(SHAPE_DEEP, 'the-published-interval').answer,
      0.017 / ((b.omInterval[1] - b.omInterval[0]) / 2),
      0.03
    );
    expect(deep(SHAPE_DEEP, 'what-the-ratio-says').answer).toBe(0);
  });
});

describe('Where Galaxies Live', () => {
  const id = 'where-galaxies-live';
  const w = (zmax, om = 0.3) => wedgeView({ zmax, om, view: 0 }, data);
  const three = x => Number(x.toPrecision(3));
  const step = sid => lesson(id).steps.find(s => s.sid === sid);
  const tookAt = (om = 0.3) => ({ s: { zmax: 0.12, om, view: 1 } });
  const counts = (om = 0.3) => {
    const b = w(0.12, om);
    return {
      near: three(b.near.density),
      nearN: b.near.total,
      far: three(b.far.density),
      farN: b.far.total,
      nearErr: 100 / Math.sqrt(b.near.total),
      farErr: 100 / Math.sqrt(b.far.total),
    };
  };
  test('the steps accept the readout’s numbers', () => {
    const a = w(0.04);
    expect(
      grade(id, 'the-near-sample', { n: a.shown.length, r: three(a.rmax) })
    ).toBe('ok');
    const b = w(0.12);
    expect(
      grade(id, 'the-whole-strip', { n: b.shown.length, r: three(b.rmax) })
    ).toBe('ok');
    expect(grade(id, 'the-clumping', { vmr: three(b.vmr) })).toBe('ok');
    expect(grade(id, 'the-clumping', { vmr: 1 })).toBe('error');
    const v = counts();
    const got = Object.fromEntries(
      ['near', 'nearN', 'far', 'farN'].map(k => [k, tookAt()])
    );
    expect(step('densities-and-counts').validate(v, {}, got).level).toBe('ok');
  });
  test('the readout rows a reading is taken from exist, and the rows that state the cause are withheld on request', () => {
    const wd = COSMOLOGY_WIDGETS.find(x => x.id === 'redshift-wedge');
    const v = { zmax: 0.12, om: 0.3, view: 1 };
    const rows = wd.readout(v);
    const c = counts();
    for (const [rid, want] of [
      ['near', c.near],
      ['nearN', c.nearN],
      ['far', c.far],
      ['farN', c.farN],
    ])
      near(Number(rows.find(r => r.id === rid).text), want, 0);
    for (const rid of ['nearV', 'farV', 'vmr', 'shown'])
      expect(rows.find(r => r.id === rid).text).toMatch(/^[0-9.]+$/);
    // Held: the density rows and the explanation are withheld on the prediction.
    const held = wd.readout(v, {}, step('predict-the-thinning').tool);
    for (const rid of ['near', 'far', 'nearN', 'farN', 'how'])
      expect(held.find(r => r.id === rid)).toBeUndefined();
    expect(held.find(r => r.id === 'shown')).toBeTruthy();
    // The explanation names the limit as a cause: no step before the closing one shows it.
    for (const s of lesson(id).steps.slice(0, -1))
      expect(s.tool.withhold ?? []).toContain('how');
  });
  test('the densities step names the slips it invites', () => {
    const v = counts();
    const got = Object.fromEntries(
      ['near', 'nearN', 'far', 'farN'].map(k => [k, tookAt()])
    );
    const run = over =>
      step('densities-and-counts').validate({ ...v, ...over }, {}, got);
    // The square root of the count, in galaxies, and not as a share of it.
    const root = run({ nearErr: Math.sqrt(v.nearN) });
    expect(root.level).toBe('error');
    expect(root.message).toMatch(/in galaxies/);
    expect(run({ farErr: 20 }).level).toBe('error');
    // Readings taken at two matter densities are not one set of shells.
    const moved = step('densities-and-counts').validate(
      v,
      {},
      { ...got, far: tookAt(0.5) }
    );
    expect(moved.level).toBe('warn');
    // A reading the step cannot place is not judged.
    const gone = { ...v };
    delete gone.far;
    expect(step('densities-and-counts').validate(gone, {}, got)).toBeNull();
  });
  test('the densities step refuses readings that cannot be a fall of the densities, typed or taken', () => {
    const run = v => step('densities-and-counts').validate(v, {}, {});
    const v = counts();
    // Typed over, with no capture to compare: the same six numbers that once passed.
    const equal = {
      near: 100,
      nearN: 92,
      far: 100,
      farN: 217,
      nearErr: 10.4,
      farErr: 6.8,
    };
    expect(run(equal).level).toBe('error');
    expect(run(equal).message).toMatch(/volume/);
    // A negative or fractional count, a zero or negative density.
    for (const bad of [
      { nearN: -92 },
      { farN: -217 },
      { nearN: 92.5 },
      { farN: 0 },
    ]) {
      const r = run({ ...v, ...bad });
      expect(r.level).toBe('error');
      expect(r.message).toMatch(/whole number/);
      expect(r.message).not.toMatch(/-92|NaN/);
    }
    for (const bad of [
      { near: 0 },
      { far: -4860 },
      { nearErr: -10.4 },
      { farErr: 0 },
    ])
      expect(run({ ...v, ...bad }).level).toBe('error');
    // Each pair has to fit its own shell's volume: the near pair read in the far shell does not.
    expect(run({ ...v, far: v.near, farN: v.nearN }).message).toMatch(
      /shell’s volume/
    );
    // The densities the counts give, swapped: a rise, which is not a fall.
    expect(run({ ...v, near: v.far, far: v.near }).level).toBe('error');
    // Counts that fit the volumes and give equal densities: no fall, so no verdict of one.
    const d = 17222;
    const even = run({
      near: d,
      nearN: 100,
      far: d,
      farN: 769,
      nearErr: 10,
      farErr: 100 / Math.sqrt(769),
    });
    expect(even.level).toBe('error');
    expect(even.message).toMatch(/1 times the far one/);
    expect(even.message).not.toMatch(/too large for an accident/);
    // The instrument's own reading at every matter density it offers is a fall well clear of the scatter.
    for (const om of [0.1, 0.2, 0.3, 0.4, 0.5]) {
      const c = counts(om);
      const r = run(c);
      expect(r.level).toBe('ok');
      const sigma = Math.hypot(c.near * c.nearErr, c.far * c.farErr) / 100;
      expect((c.near - c.far) / sigma).toBeGreaterThan(5);
      expect(r.message).toMatch(/times the far one, a difference of/);
    }
    near(counts().near / counts().far, 3.26, 0.01);
    // The shell volumes in the check are the ones the panel divides by.
    const sr = ((120 * Math.PI) / 180) * ((0.5 * Math.PI) / 180);
    near((sr / 3) * (125 ** 3 - 100 ** 3), 5806.8, 0.1);
    near((sr / 3) * (325 ** 3 - 300 ** 3), 44645.5, 0.1);
  });
  const reach = M => 10 ** ((17.77 - M - 25) / 5);
  test('the distance a galaxy can be seen is graded from the student’s own absolute magnitude, and a choice outside the shells is told so', () => {
    const run = (M, d) => step('how-far-can-it-be-seen').validate({ M, d });
    expect(run(-19, reach(-19)).level).toBe('ok');
    expect(run(-18.5, Math.round(reach(-18.5))).level).toBe('ok');
    // Arithmetic right, choice wrong: the greatest distance is not between the shells.
    const faint = run(-17, reach(-17));
    expect(faint.level).toBe('warn');
    expect(faint.message).toMatch(/inside the near shell/);
    const bright = run(-21, reach(-21));
    expect(bright.level).toBe('warn');
    expect(bright.message).toMatch(/beyond the far shell/);
    expect(run(-19, reach(-19) * 1e6).message).toMatch(/parsecs/);
    expect(run(-19, 10 ** ((17.77 + -19 - 25) / 5)).message).toMatch(/sign/);
    expect(run(-19, 5).level).toBe('error');
    expect(run(5, 100).level).toBe('error');
  });
  test('the sentences about the numbers are true', () => {
    const b = w(0.12);
    near(b.vmr, 9.79, 0.01);
    near(Math.sqrt(b.vmr), 3.13, 0.01);
    near(b.near.density / b.far.density, 3.26, 0.01);
    expect(b.near.total).toBe(92);
    expect(b.far.total).toBe(217);
    near(100 / Math.sqrt(92), 10.4, 0.05);
    near(100 / Math.sqrt(217), 6.8, 0.05);
    // The two shells’ own ratio of variance to mean are close to each other and well above 1.
    near(b.near.vmr, 5.0, 0.05);
    near(b.far.vmr, 4.6, 0.05);
    // Other shells run from about 4 to 18 on the same data.
    const all = b.shells.map(s => s.vmr);
    expect(Math.min(...all)).toBeGreaterThan(4);
    expect(Math.max(...all)).toBeLessThan(19);
    near(w(0.12).shown.length / w(0.04).shown.length, 8.02, 0.01);
    near(w(0.12).rmax / w(0.04).rmax, 2.94, 0.01);
    // The farthest galaxy moves by under 4 percent across the matter densities offered.
    const r = [0.1, 0.5].map(om => w(0.12, om).rmax);
    expect(Math.abs(r[0] - r[1]) / r[0]).toBeLessThan(0.04);
    // The galaxy of the example, M = -19, is seen out to 226 Mpc, between the two shells.
    near(reach(-19), 226, 1);
    // The edges of the choice: the near shell’s outer edge and the far shell’s inner edge.
    near(17.77 - 25 - 5 * Math.log10(125), -17.7, 0.05);
    near(17.77 - 25 - 5 * Math.log10(300), -19.6, 0.05);
  });
  test('the luminosity distance and the comoving distance differ as the lesson says, and the shells keep the comoving one', () => {
    const c = createCosmology({ H0: 70, Om: 0.3, OL: 0.7 });
    // At z = 0.12 the moduli differ by 5 log10(1 + z), whatever Ωm in a flat model.
    for (const om of [0.1, 0.3, 0.5]) {
      const f = createCosmology({ H0: 70, Om: om, OL: 1 - om });
      const mu = 5 * Math.log10((f.comovingDistance(0.12) * 1e6) / 10);
      near(f.distanceModulus(0.12) - mu, 5 * Math.log10(1.12), 1e-6);
    }
    near(5 * Math.log10(1.12), 0.2461, 0.0001);
    // At 300 Mpc comoving the luminosity distance is about 7 percent larger.
    const z = zOf(c, 300);
    near(c.luminosityDistance(z) / c.comovingDistance(z), 1 + z, 1e-9);
    near(z, 0.07, 0.003);
    // The shell volume of the density is the comoving one.
    const omega = ((120 * Math.PI) / 180) * ((0.5 * Math.PI) / 180);
    const b = w(0.12);
    near(
      (b.near.total / ((omega / 3) * (125 ** 3 - 100 ** 3))) * 1e6,
      b.near.density,
      1
    );
    // Between the 100 and 300 Mpc shells the Euclidean modulus is 2.39 and the luminosity-distance one about 2.5.
    const dm = r => c.distanceModulus(zOf(c, r));
    near(5 * Math.log10(3), 2.386, 0.001);
    near(dm(300) - dm(100), 2.485, 0.02);
  });
  test('depth', () => {
    const b = w(0.12);
    near(
      deep(WHERE_DEEP, 'the-density-ratio').answer,
      three(b.near.density) / three(b.far.density),
      0.01
    );
    const omega = ((120 * Math.PI) / 180) * ((0.5 * Math.PI) / 180);
    near(
      deep(WHERE_DEEP, 'the-volume-of-a-shell').answer,
      (omega / 3) * (125 ** 3 - 100 ** 3),
      1
    );
    near(
      (b.near.total / ((omega / 3) * (125 ** 3 - 100 ** 3))) * 1e6,
      b.near.density,
      1
    );
    near(deep(WHERE_DEEP, 'the-fainter-galaxy').answer, 10 ** -0.5, 0.001);
    near(
      reach(-19 + 2.5) / reach(-19),
      deep(WHERE_DEEP, 'the-fainter-galaxy').answer,
      0.001
    );
    expect(deep(WHERE_DEEP, 'how-much-brighter').answer).toBe((300 / 100) ** 2);
    near(
      deep(WHERE_DEEP, 'that-in-magnitudes').answer,
      2.5 * Math.log10(9),
      0.005
    );
    expect(deep(WHERE_DEEP, 'what-a-luminosity-function-adds').answer).toBe(0);
    expect(deep(WHERE_DEEP, 'what-the-statistic-cannot-say').answer).toBe(0);
  });
  test('no step, check or key names a cut by brightness or a column the strip does not hold', () => {
    const text = JSON.stringify([
      lesson(id).steps.map(s => [
        s.title,
        s.body,
        s.prompt,
        s.fields,
        s.options,
        s.tool,
      ]),
      WHERE_DEEP,
    ]);
    expect(text).not.toMatch(
      /rmag|petro|magnitude cut|cut the survey|absolute-magnitude limit/i
    );
    for (const s of lesson(id).steps)
      for (const f of s.fields ?? [])
        expect(f.source?.tool ?? '').not.toMatch(/mag|cut/i);
    expect(
      Object.keys(wedgeView({ zmax: 0.12, om: 0.3, view: 0 }, data)).join()
    ).not.toMatch(/mag/);
    expect(Object.keys(data.strip)).toEqual(
      expect.not.arrayContaining(['rmag'])
    );
  });
});

describe('The First Rung, the Hubble-constant step', () => {
  test('the answer is 70 times the distance error of 0.051 mag', () => {
    near(
      deep(RUNG_DEEP, 'from-the-rung-to-the-hubble-constant').answer,
      70 * 0.4605 * 0.051,
      0.01
    );
  });
});

describe('the two languages agree', () => {
  test.each(IDS)(
    '%s: the Spanish shadow follows the English step by step',
    id => {
      const en = lesson(id);
      const es = ES.lessons[id];
      expect(es.steps).toHaveLength(en.steps.length);
      expect(es.objectives).toHaveLength(en.objectives.length);
      en.steps.forEach((s, i) => {
        const e = es.steps[i];
        expect(e.title?.length).toBeGreaterThan(0);
        expect(e.body?.length).toBeGreaterThan(0);
        if (s.options) expect(e.options).toHaveLength(s.options.length);
        if (s.fields) expect(e.fields).toHaveLength(s.fields.length);
        if (s.hints) expect(e.hints).toHaveLength(s.hints.length);
        if (s.misconceptions)
          expect(e.misconceptions).toHaveLength(s.misconceptions.length);
      });
      const dd = ES.depth[id];
      expect(dd.steps.length).toBeGreaterThan(0);
      // A numeric deeper step carries its worked answer; a choice step its reason.
      dd.steps.forEach(s =>
        expect((s.worked ?? s.because)?.length).toBeGreaterThan(0)
      );
    }
  );
  test('depth steps do not give the answer away in their feedback', () => {
    for (const d of [EXPANDING_DEEP, CANDLES_DEEP, SHAPE_DEEP, WHERE_DEEP])
      for (const s of d.steps)
        for (const msg of Object.values(s.feedback ?? {}))
          expect(msg).not.toMatch(
            new RegExp(
              `(^|[^0-9.])${String(s.answer).replace('.', '\\.')}([^0-9]|$)`
            )
          );
  });
});
