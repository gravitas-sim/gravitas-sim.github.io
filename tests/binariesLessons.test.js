// =============================================================================
// The eclipsing-binary lesson, in two languages (Roadmap III, Prompt 217)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the panels the lesson draws
// (js/eclipseWidgets.js over js/eclipseField.js, js/inference/binaries.js and the
// inference core), read in the form the validator takes and fed to the step's own
// validator; the Spanish carries the same step structure.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared modules first: Jest's VM loses a module several imports link at once.
import '../js/inference/binaries.js';
import '../js/inference/infer.js';
import { curveView, fitView, sigmaOf, PRESETS } from '../js/eclipseField.js';
import { ECLIPSE_WIDGETS } from '../js/eclipseWidgets.js';
import {
  TWO_STARS_ECLIPSING as LESSON,
  TWO_STARS_ECLIPSING_ES as LESSON_ES,
  TWO_STARS_ECLIPSING_DEEPER as DEEP,
  TWO_STARS_ECLIPSING_DEEPER_ES as DEEP_ES,
} from '../js/data/investigations/binaries-sequence.js';

const all = [...LESSON.steps, ...DEEP.steps];
const step = sid => all.find(s => s.sid === sid);
const open = { rsum: 0.19, k: 1, inc: 90, J: 1, ecosw: 0, esinw: 0, data: 0 };
/** A reading taken by the panel's button: the controls at the moment it was taken. */
const reading = (moved = {}) => ({ s: { ...open, ...moved } });
const ecc = {
  rsum: 0.14,
  k: 0.8,
  inc: 88,
  J: 0.7,
  ecosw: 0.14,
  esinw: 0.1,
  data: 2,
};

describe('Two Stars Eclipsing: the numbers the steps state', () => {
  test('the panel opens neutral: equal stars, edge on, two nearly equal dips and no flat bottom', () => {
    const c = curveView(open);
    expect(Math.abs(c.primaryDepth - c.secondaryDepth)).toBeLessThan(0.025);
    expect(c.primaryFlat).toBe(false);
    expect(c.secondaryFlat).toBe(false);
    expect(c.secondaryPhase).toBe(0.5);
    // No opening of a measuring step is an accepted reading.
    for (const sid of [
      'set-the-brightness-ratio',
      'which-dip-is-flat',
      'find-the-tilt-limit',
    ])
      expect(step(sid).tool.values).toEqual(
        expect.objectContaining({ inc: 90, k: expect.any(Number) })
      );
    expect(step('set-the-brightness-ratio').tool.values.J).toBe(1);
    expect(step('which-dip-is-flat').tool.values.k).toBe(1);
  });
  test('setting J either way gives the deeper eclipse the model gives, and a wrong eclipse is refused', () => {
    const runs = J => {
      const c = curveView({ ...open, J });
      return { c, p: 100 * c.primaryDepth, s: 100 * c.secondaryDepth };
    };
    const lo = runs(0.5);
    const hi = runs(1.5);
    expect(lo.p).toBeGreaterThan(lo.s);
    expect(hi.s).toBeGreaterThan(hi.p);
    const v = {
      j1: 0.5,
      p1: lo.p,
      s1: lo.s,
      d1: 1,
      j2: 1.5,
      p2: hi.p,
      s2: hi.s,
      d2: 2,
    };
    const got = {
      p1: reading({ J: 0.5 }),
      s1: reading({ J: 0.5 }),
      p2: reading({ J: 1.5 }),
      s2: reading({ J: 1.5 }),
    };
    const check = (values, g = got) =>
      step('set-the-brightness-ratio').validate(values, null, g);
    expect(check(v).level).toBe('ok');
    // The wrong eclipse, in either run, is refused with the authored message.
    expect(check({ ...v, d1: 2 })).toEqual(
      expect.objectContaining({
        level: 'error',
        message: expect.stringContaining(
          'run 1 the other eclipse is the deeper'
        ),
      })
    );
    expect(check({ ...v, d2: 1 }).level).toBe('error');
    // Typed depths, a J that is not where the slider was, another slider moved, one side of 1 twice.
    expect(check(v, {}).level).toBe('warn');
    expect(check({ ...v, j1: 0.6 }).level).toBe('warn');
    expect(check(v, { ...got, p1: reading({ J: 0.5, k: 0.75 }) }).level).toBe(
      'warn'
    );
    expect(
      check(
        { ...v, j2: 0.4 },
        { ...got, p2: reading({ J: 0.4 }), s2: reading({ J: 0.4 }) }
      ).level
    ).toBe('warn');
    expect(step('set-the-brightness-ratio').validate({})).toBeNull();
  });
  test('the flat bottom follows the radius ratio, whatever the temperatures', () => {
    for (const k of [0.5, 0.75, 0.9, 1.1, 1.25, 1.5, 2]) {
      const c = curveView({ ...open, J: 0.55, k });
      expect(k < 1 ? c.secondaryFlat : c.primaryFlat).toBe(true);
      expect(k < 1 ? c.primaryFlat : c.secondaryFlat).toBe(false);
    }
    // With star 2 the cooler, the flat eclipse is the shallower one for k below 1 and the deeper one above.
    const small = curveView({ ...open, J: 0.55, k: 0.75 });
    const large = curveView({ ...open, J: 0.55, k: 1.5 });
    expect(small.secondaryDepth).toBeLessThan(small.primaryDepth);
    expect(large.primaryDepth).toBeGreaterThan(large.secondaryDepth);
    const at = (k, f) => {
      const c = curveView({ ...open, J: 0.55, k });
      return { p: 100 * c.primaryDepth, s: 100 * c.secondaryDepth, f };
    };
    const a = at(0.75, 2);
    const b = at(1.5, 1);
    const v = {
      k1: 0.75,
      p1: a.p,
      s1: a.s,
      f1: 2,
      k2: 1.5,
      p2: b.p,
      s2: b.s,
      f2: 1,
    };
    const got = {
      p1: reading({ J: 0.55, k: 0.75 }),
      s1: reading({ J: 0.55, k: 0.75 }),
      p2: reading({ J: 0.55, k: 1.5 }),
      s2: reading({ J: 0.55, k: 1.5 }),
    };
    const check = (values, g = got) =>
      step('which-dip-is-flat').validate(values, null, g);
    expect(check(v).level).toBe('ok');
    // A flat dip named for the wrong k is refused with the authored message.
    for (const wrong of [{ f1: 1 }, { f2: 2 }])
      expect(check({ ...v, ...wrong })).toEqual(
        expect.objectContaining({
          level: 'error',
          message: expect.stringContaining('has the flat bottom'),
        })
      );
    expect(check(v, {}).level).toBe('warn');
    expect(
      check(
        { ...v, k1: 0.95 },
        {
          ...got,
          p1: reading({ J: 0.55, k: 0.95 }),
          s1: reading({ J: 0.55, k: 0.95 }),
        }
      ).level
    ).toBe('warn');
    expect(check(v, { ...got, s2: reading({ J: 0.9, k: 1.5 }) }).level).toBe(
      'warn'
    );
    expect(step('which-dip-is-flat').validate({})).toBeNull();
  });
  test('the tilt limit: the eclipses vanish where the cosine of the inclination is the radii sum', () => {
    const limit = (Math.acos(0.19) * 180) / Math.PI;
    expect(limit).toBeCloseTo(79.05, 2);
    const depth = inc => curveView({ ...open, inc }).primaryDepth;
    expect(depth(79.1)).toBeGreaterThan(0);
    expect(depth(79.0)).toBeLessThan(1e-6 * 100);
    expect(depth(78)).toBeLessThan(depth(79.5));
    const check = (v, got = {}) =>
      step('find-the-tilt-limit').validate(v, null, got);
    // The slider's value within tolerance, with a prediction within the tolerance of the arithmetic.
    expect(check({ guess: limit, found: 79.1 }).level).toBe('ok');
    expect(check({ guess: 79.2, found: 79.0 }).level).toBe('ok');
    expect(check({ guess: limit, found: 85 }).level).toBe('warn');
    expect(check({ guess: limit, found: 75 }).level).toBe('warn');
    expect(check({ guess: 60, found: 79.1 }).level).toBe('warn');
    expect(
      check({ guess: limit, found: 79.1 }, { depth: reading({ inc: 85 }) })
        .level
    ).toBe('warn');
    expect(check({ guess: limit })).toBeNull();
    expect(check({ guess: 95, found: 79.1 }).level).toBe('error');
  });
  test('the unequal pair: R1/a, R2/a and the uncertainty of R2/a', () => {
    const m = fitView({ dataset: 0 });
    const r1 = m.derivedOf('r1');
    const r2 = m.derivedOf('r2');
    expect(
      step('fit-the-pair').validate({
        a: r1.value,
        b: r2.value,
        u: 1e4 * sigmaOf(r2),
      }).level
    ).toBe('ok');
    expect(m.fit.identifiability.status).toBe('constrained');
    expect(m.residualFail).toBe(false);
    // The truth is inside three standard deviations of each.
    expect(Math.abs(r1.value - 0.1086)).toBeLessThan(3 * sigmaOf(r1));
    expect(Math.abs(r2.value - 0.0814)).toBeLessThan(3 * sigmaOf(r2));
  });
  test('the spotted pair fails the residual test: 25.6 and 1.80', () => {
    const m = fitView({ dataset: 3 });
    expect(m.residualFail).toBe(true);
    expect(
      step('the-residual-test').validate({
        c: m.fit.reducedChi2,
        b: m.fit.redNoise.beta,
      }).level
    ).toBe('ok');
    expect(m.param('k').value).toBeCloseTo(0.758, 2);
  });
  test('the eccentric pair: the secondary at 0.5893 and e cos w 0.1402 to first order', () => {
    const c = curveView(ecc);
    const first = (Math.PI / 2) * (c.secondaryPhase - 0.5);
    expect(
      step('the-secondary-phase').validate({ p: c.secondaryPhase, e: first })
        .level
    ).toBe('ok');
    const m = fitView({ dataset: 1 });
    expect(m.param('ecosw').value).toBeCloseTo(0.14, 3);
    expect(Math.abs(first - m.param('ecosw').value)).toBeLessThan(5e-4);
    // e sin w is far less certain than e cos w.
    expect(
      sigmaOf(m.param('esinw')) / sigmaOf(m.param('ecosw'))
    ).toBeGreaterThan(20);
  });
  test('the grazing pair: k 0.162 against a truth of 0.9, flagged, and its profile open above', () => {
    const m = fitView({ dataset: 2, profile: 1 });
    expect(m.fit.identifiability.parameters.k.status).toBe('not constrained');
    expect(PRESETS[2].truth.k).toBe(0.9);
    expect(
      step('the-grazing-fit').validate({
        k: m.param('k').value,
        l: m.profile.interval[0],
      }).level
    ).toBe('ok');
    expect(m.profile.interval[1] === null || m.profile.interval[1] > 0.5).toBe(
      true
    );
  });
});

describe('the lesson is graded and structured', () => {
  test('every question has an answer inside its options, and every measure a validator', () => {
    for (const s of all) {
      expect(typeof s.sid).toBe('string');
      if (s.options) {
        expect(s.answer).toBeGreaterThanOrEqual(0);
        expect(s.answer).toBeLessThan(s.options.length);
      }
      if (s.type === 'measure') {
        expect(typeof s.validate).toBe('function');
        expect(s.validate({})).toBeNull();
      }
    }
    expect(new Set(all.map(s => s.sid)).size).toBe(all.length);
  });
  test('the deeper steps hang on core steps or each other, at their own depth', () => {
    const sids = new Set(all.map(s => s.sid));
    for (const s of DEEP.steps) {
      expect(sids.has(s.after)).toBe(true);
      expect(['quantitative', 'advanced']).toContain(s.depth);
    }
  });
});

describe('the two languages agree', () => {
  const same = (en, es) => {
    expect(es.steps).toHaveLength(en.steps.length);
    en.steps.forEach((s, i) => {
      const e = es.steps[i];
      expect(e.title).toBeTruthy();
      expect(Boolean(e.options)).toBe(Boolean(s.options));
      if (s.options) expect(e.options).toHaveLength(s.options.length);
      expect(e.fields?.length ?? 0).toBe(s.fields?.length ?? 0);
      expect((e.misconceptions ?? []).length).toBe(
        (s.misconceptions ?? []).length
      );
    });
  };
  test('the lesson and its deeper steps', () => {
    same(LESSON, LESSON_ES);
    same(DEEP, DEEP_ES);
  });
});

describe('the panels', () => {
  test('two widgets, each with controls and a readout of the model and what it leaves out', () => {
    expect(ECLIPSE_WIDGETS.map(w => w.id)).toEqual([
      'eclipse-curve',
      'eclipse-fit',
    ]);
    for (const w of ECLIPSE_WIDGETS) {
      expect(w.controls.length).toBeGreaterThan(2);
      const rows = w.readout({});
      expect(rows.some(r => r.emphasis)).toBe(true);
      expect(rows[rows.length - 1].value).toMatch(/\S/);
    }
  });
  test('a fitted value prints with its uncertainty at the place the uncertainty sets, never as ± 0', () => {
    const fit = ECLIPSE_WIDGETS.find(w => w.id === 'eclipse-fit');
    const vals = Object.fromEntries(fit.controls.map(c => [c.id, c.value]));
    const rows = fit.readout(vals);
    const tc = rows.find(r => r.label === 'tc');
    // 0.399981 with a sigma of 2.0e-5, where four places once printed 0.4000 ± 0.0000.
    expect(tc.value).toBe('0.399981 ± 0.000020');
    const ecc = rows.find(r => /Eccentricity/.test(r.label));
    for (const r of rows)
      if (String(r.value).includes('±'))
        expect(r.value).not.toMatch(/± 0(\.0+)?(?![0-9.])/);
    if (ecc) expect(ecc.value).not.toMatch(/± 0\.000/);
  });
});
